#!/usr/bin/env node
// build.mjs — ICT Vue 页面的零依赖 "mini bundler"(hota-vue-coder)。
//
// What it does:
//   1. 加载 src/App.vue（旧工程为 app.vue）,递归跟随相对 import(.vue/.ts/.js 模块、.css 文件)
//   2. SFC 拆块: .vue 拆为 template / script / style(顶层块,template 嵌套感知);
//      script lang="ts" 与 .ts 模块先经 Node 内置 stripTypeScriptTypes 剥离类型
//      (可擦除语法;enum/namespace 等不支持),再进入剥 import 流水线;
//      template 挂为字符串交给浏览器端 Vue 编译器(vue.global.prod.js full 版自带,无需 Babel)
//   3. 外部库 import 映射为全局:
//        vue         → Vue          (命名导入)
//        element-plus→ ElementPlus  (命名导入;ElMessage 等)
//        vue-i18n    → VueI18n      (命名导入;多语言页面按需)
//        dayjs / echarts → 全局标识符直接可用(default import 剥离)
//        @element-plus/icons-vue → ElementPlusIconsVue（新工程支持 IconPlus 构建期覆盖）
//   4. 剥离 import/export 语句(固定模式),模块包进 IIFE 按文件隔离 __modules 导出;
//      .vue 的 export default → const __sfc = {...} + template 字符串注入,
//      以模块相对路径字符串为 key 注册(匿名 default 导出同机制)
//   5. 提取使用到的 Lucide 图标(扫描 <Icon name="x" /> / :name="{...}" / icon: "x"),
//      在 lucide-icon-nodes.json(1777 icons)中校验,非 Lucide 名 → WARN,
//      将图标 nodes 注入 shared/icon.js 模块(const LUCIDE = {...})
//   6. 内联全部产物 — base/light/theme 三层 token + element/ 换肤文件夹 CSS 进 <style>
//      进 <style>(font url() 重写为 HTML 根相对路径)
//   7. CSS lint: 组件 CSS 禁止 :root 块、禁止未知 token、hex 硬编码 → WARN
//   8. 产出可直接双击打开(file://)的 index.hotal.html(inline 脚本为普通 classic
//      script,浏览器端由 Vue 编译器编译各组件 template)
//
// Usage:  node build.mjs --dir "<scaffold path>"

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import { extname, resolve, dirname, basename } from "node:path";
import vm from "node:vm";
import { excludedElementPlusComponents } from "./element-plus-policy.mjs";
import { ensureEnvironment } from "./environment.mjs";
import { readProject, previewName, libraryDir, assertNoLinks, sourceSnapshot, hash, SKILL_VERSION, validateLocalResources } from "./project.mjs";
import { resolveIconPlus } from "./legacy-fetch-icons.mjs";
import { readIconLibrary } from "./icon-library.mjs";
import { checkAssetPlan } from "./asset-plan.mjs";
import { compilerRequire } from "./standard/scripts/source-tools.mjs";
const stripTypeScriptTypes = ensureEnvironment();
let cachedSfcCompiler;
function getSfcCompiler() {
  if (!cachedSfcCompiler) cachedSfcCompiler = compilerRequire()("@vue/compiler-sfc");
  return cachedSfcCompiler;
}

// 静默 stripTypeScriptTypes 的实验性警告(功能在 Node 22.13+ 稳定可用,警告噪音会干扰输出协议)
process.removeAllListeners("warning");
process.on("warning", (w) => {
  if (w.name === "ExperimentalWarning" && /stripTypeScriptTypes|Type Stripping/i.test(w.message)) return;
  console.error(w.stack);
});

// --- parse --dir argument (the scaffold path to build) ---
const args = process.argv.slice(2);
const dirIdx = args.findIndex((a) => a === "--dir" || a === "-d");
if (dirIdx === -1 || !args[dirIdx + 1]) {
  console.error('FAIL  Missing --dir <scaffold path>. Usage: node build.mjs --dir "<path>"');
  process.exit(1);
}
const ROOT = resolve(args[dirIdx + 1]);
const project = readProject(ROOT);

const sourceLayout = project.layout === "src";
const ENTRY = resolve(ROOT, sourceLayout ? "src/App.vue" : "app.vue");
const OUT = resolve(ROOT, previewName(project));
const LIB = libraryDir(project);
const STYLE_DIR = resolve(ROOT, "assets/style");
// 样式加载顺序：基础 Token、浅色语义 Token、页面语义别名，再加载 Element Plus 基础样式和组件样式。
const TOKEN_FILES = ["base.css", "light.css", "theme.css"].map((f) => resolve(STYLE_DIR, f));
const ELEMENT_DIR = resolve(STYLE_DIR, "element");
function listElementCss() {
  if (!existsSync(ELEMENT_DIR)) {
    throw new Error(`style/element folder missing: ${ELEMENT_DIR}`);
  }
  const others = readdirSync(ELEMENT_DIR).filter((f) => f.endsWith(".css") && f !== "base.css").sort();
  return [resolve(ELEMENT_DIR, "base.css"), ...others.map((f) => resolve(ELEMENT_DIR, f))];
}
const STYLE_FILES = [...TOKEN_FILES, ...listElementCss()];
const iconLibrary = readIconLibrary(resolve(ROOT, "assets"));
const dynamicIconUses = new Set();
const ICONS_MODULE = "assets/shared/icon.js";

// Matches: import [Def,] [Def2] [{ named, names }] from "source";
const IMPORT_RE = /^[ \t]*import\s+(?:(\w+)\s*,\s*)?(?:(\w+)\s+)?(?:\{([^}]*)\})?\s*from\s*["']([^"']+)["'];?[ \t]*$/gm;
// Matches: import "source";  (side-effect, used for CSS)
const SIDE_EFFECT_RE = /^[ \t]*import\s*["']([^"']+)["'];?[ \t]*$/gm;

// Icon usage patterns scanned across all module sources:
// 只匹配 <Icon ...> 标签自身的 name 属性 — el-form 表单字段等组件的 name="field"
// 是表单字段名,不能当图标名扫描。
const ICON_SCAN_PATTERNS = [
  /<[Ii]con\b[^>]*?\sname=["']([a-z0-9-]+)["']/gs,  // <Icon name="chevron-down" (属性任意顺序)
  /\bicon[a-z]*\s*:\s*["']([a-z0-9-]+)["']/g,
  /\bh\(Icon,\s*\{[^}]*?\bname\s*:\s*["']([a-z0-9-]+)["']/g,    // icon: "grid" data fields; official component icon props have their own API
];
// Dynamic name expressions — extract every string literal inside: <Icon :name="a ? 'x' : 'y'">
// 属性值由同种引号定界(双引号内可含单引号,反之亦然),故用双分支匹配
const NAME_EXPR_RE = /<[Ii]con\b[^>]*?:name=(?:"([^"]*)"|'([^']*)')/gs;
const STRING_LIT_RE = /["']([a-z0-9-]+)["']/g;

// 资源文件扩展 — 不可 import,须用运行时路径字符串
const ASSET_EXTS = [".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".woff", ".woff2", ".ttf", ".eot", ".json"];

function splitNames(named, label) {
  return (named || "").split(",").map((s) => s.trim()).filter(Boolean).map((n) => {
    if (/\s+as\s+/.test(n)) {
      throw new Error(`${label}: aliased imports ({ a as b }) are not supported — import under its own name`);
    }
    return n;
  });
}
function camelToKebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

// ---------------- SFC 解析 ----------------

// 顶层 <template> 块内容定位:嵌套感知(内层 <template v-if> 合法)+ 跳过 HTML 注释
function findTemplateClose(raw, from, label) {
  let i = from, depth = 1;
  while (i < raw.length) {
    if (raw.startsWith("<!--", i)) {
      const e = raw.indexOf("-->", i);
      if (e === -1) return null;
      i = e + 3;
      continue;
    }
    const lt = raw.indexOf("<", i);
    if (lt === -1) return null;
    const rest = raw.slice(lt);
    let m;
    if ((m = /^<template\b[^>]*>/i.exec(rest))) {
      if (!m[0].endsWith("/>")) depth++;
      i = lt + m[0].length;
    } else if ((m = /^<\/template\s*>/i.exec(rest))) {
      depth--;
      if (depth === 0) return { contentEnd: lt, blockEnd: lt + m[0].length };
      i = lt + m[0].length;
    } else {
      i = lt + 1;
    }
  }
  return null;
}

// SFC 块属性校验:template/style 禁止任何属性;script 仅允许 lang="ts"
function assertNoBlockAttrs(tag, attrs, label) {
  if (attrs && attrs.trim()) {
    if (tag === "script" && /\bsetup\b/.test(attrs)) {
      throw new Error(`${label}: <script setup> 不支持 — 写显式 setup() 或 Options API(export default { setup() { ... return {...} } })`);
    }
    throw new Error(`${label}: <${tag}${attrs}> 不支持 — 该块不允许属性(lang/scoped/setup 等均禁用;组件样式用全局 class 或同目录 index.css)`);
  }
}

// script 块属性:无属性 → "js";lang="ts" → "ts";其余报错
function parseScriptLang(attrs, label) {
  const a = (attrs || "").trim();
  if (!a) return "js";
  if (/^lang\s*=\s*["']ts["']$/.test(a)) return "ts";
  if (/\bsetup\b/.test(a)) {
    throw new Error(`${label}: <script setup> 不支持 — 写显式 setup() 或 Options API(export default { setup() { ... return {...} } })`);
  }
  throw new Error(`${label}: <script${attrs}> 不支持 — 仅允许 lang="ts"`);
}

// TS 类型剥离(Node ≥ 22.13 内置,mode: strip = 可擦除语法)
function stripTs(code, label) {
  try {
    return stripTypeScriptTypes(code);
  } catch (e) {
    throw new Error(`${label}: TS 语法错误或使用了不可擦除语法(enum/namespace/参数属性/import 等) — ${e.message}`);
  }
}

function parseSfc(raw, label) {
  if (/<script\b[^>]*\bsetup\b/i.test(raw)) {
    const sfc = getSfcCompiler();
    const { descriptor: d, errors } = sfc.parse(raw, { filename: label });
    if (errors.length) throw new Error(`${label}: ${errors.map(String).join("; ")}`);
    const compiled = sfc.compileScript(d, { id: label.replace(/[^a-z0-9]/gi, "_"), inlineTemplate: false });
    const compNames = Object.entries(compiled.imports || {})
      .filter(([name, meta]) => !meta.isType && /^[A-Z]/.test(name))
      .map(([name]) => name);
    let js = stripTypeScriptTypes(compiled.content, { mode: "transform" })
      .replace(/Object\.defineProperty\(__returned__,\s*['"]__isScriptSetup['"],\s*\{[\s\S]*?\}\);?/g, "");
    if (compNames.length) {
      js = js.replace(/(_defineComponent\s*\(\s*\{)/, `$1\n  components: { ${compNames.join(", ")} },`);
    }
    const aliases = [];
    js = js.replace(/import\s*\{([^}]+)\}\s*from\s*(['"])vue\2/g, (all, spec, q) => {
      const cleaned = spec.replace(/\b(\w+)\s+as\s+(_\w+)\b/g, (_, orig, alias) => {
        aliases.push([alias, orig]);
        return orig;
      });
      return `import {${cleaned}} from ${q}vue${q}`;
    });
    for (const [alias, orig] of aliases) {
      js = js.replace(new RegExp("\\b" + alias + "\\b", "g"), orig);
    }
    return {
      template: d.template ? d.template.content : null,
      script: js,
      scriptLang: d.scriptSetup?.lang === "ts" || d.script?.lang === "ts" ? "ts" : "js",
      styles: d.styles.map((s) => s.content),
    };
  }
  const out = { template: null, script: null, scriptLang: "js", styles: [] };
  let i = 0;
  while (i < raw.length) {
    if (raw.startsWith("<!--", i)) {
      const e = raw.indexOf("-->", i);
      if (e === -1) break;
      i = e + 3;
      continue;
    }
    if (raw[i] !== "<") { i++; continue; }
    const m = /^<(template|script|style)\b([^>]*)>/i.exec(raw.slice(i));
    if (!m) { i++; continue; }
    const tag = m[1].toLowerCase();
    const attrs = m[2] || "";
    const contentStart = i + m[0].length;
    if (tag === "template") {
      assertNoBlockAttrs(tag, attrs, label);
      if (out.template !== null) throw new Error(`${label}: 仅允许一个 <template> 块`);
      const close = findTemplateClose(raw, contentStart, label);
      if (!close) throw new Error(`${label}: <template> 块未闭合`);
      out.template = raw.slice(contentStart, close.contentEnd);
      i = close.blockEnd;
    } else {
      // script/style 内容直到第一个闭合标签(模板/脚本内不会出现同名闭合串)
      const closeRe = new RegExp(`</${tag}\\s*>`, "i");
      const rest = raw.slice(contentStart);
      const cm = closeRe.exec(rest);
      if (!cm) throw new Error(`${label}: <${tag}> 块未闭合`);
      const content = rest.slice(0, cm.index);
      if (tag === "script") {
        if (out.script !== null) throw new Error(`${label}: 仅允许一个 <script> 块`);
        out.scriptLang = parseScriptLang(attrs, label);
        out.script = content;
      } else {
        assertNoBlockAttrs(tag, attrs, label);
        out.styles.push(content);
      }
      i = contentStart + cm.index + cm[0].length;
    }
  }
  return out;
}

// SFC 友好组件名:src/views/device-table/index.vue → DeviceTable;app.vue → App
function sfcFriendlyName(label) {
  const parts = label.split("/");
  let stem = parts.pop().replace(/\.vue$/i, "");
  if ((stem === "index" || stem === "Index") && parts.length) stem = parts.pop();
  const name = stem
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");
  return /^[A-Za-z]/.test(name) ? name : "AnonymousComponent";
}

// ---------------- 模块加载 ----------------

const modules = [];            // in topological order (dependencies first)
const moduleByPath = new Map(); // resolved path -> module record
const loaded = new Set();
const loading = new Set();
const cssEntries = [];          // component css in collection order: { label, text, isSfc }
let entryKey = null;            // module path of app.vue default export
const iconRefs = new Map();     // kebab-name -> Set of "file (usage)"

function recordIconRef(rawName, label) {
  const kebab = camelToKebab(rawName);
  if (!iconRefs.has(kebab)) iconRefs.set(kebab, new Set());
  iconRefs.get(kebab).add(`${label} ("${rawName}")`);
}

function scanIconUsage(raw, label) {
  const code = raw.replace(/<!--[\s\S]*?-->/g, "");
  for (const re of ICON_SCAN_PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(code)) !== null) recordIconRef(m[1], label);
  }
  NAME_EXPR_RE.lastIndex = 0;
  let em;
  while ((em = NAME_EXPR_RE.exec(code)) !== null) {
    const expr = (em[1] ?? em[2] ?? "").trim();
    const literal = /^(["'])([a-z0-9-]+)\1$/i.exec(expr);
    const conditional = /\?\s*(["'])([a-z0-9-]+)\1\s*:\s*(["'])([a-z0-9-]+)\3$/i.exec(expr);
    if (literal) recordIconRef(literal[2], label);
    else if (conditional) {
      recordIconRef(conditional[2], label);
      recordIconRef(conditional[4], label);
    } else {
      dynamicIconUses.add(label);
      STRING_LIT_RE.lastIndex = 0;
      let lm;
      while ((lm = STRING_LIT_RE.exec(expr)) !== null) recordIconRef(lm[1], label);
    }
  }
}

async function loadModule(filePath) {
  filePath = resolve(filePath);
  assertNoLinks(ROOT, filePath);
  if (loading.has(filePath)) throw new Error("Circular imports are unsupported: " + relLabel(filePath));
  if (loaded.has(filePath)) return;
  loading.add(filePath);
  const ext = extname(filePath).toLowerCase();
  if (ext === ".css") {
    const label = relLabel(filePath);
    if (!cssEntries.some((e) => e.label === label)) {
      cssEntries.push({ label, text: (await readFile(filePath, "utf8")).replace(/^\uFEFF/, ""), isSfc: false });
    }
    loading.delete(filePath);
    loaded.add(filePath);
    return;
  }
  if (ASSET_EXTS.includes(ext)) {
    throw new Error(`${relLabel(filePath)}: 资源文件不可 import — 用运行时路径字符串(如 <img src="./assets/uploads/x.png" />)`);
  }

  const raw = (await readFile(filePath, "utf8")).replace(/^\uFEFF/, ""); // 容错 UTF-8 BOM
  const label = relLabel(filePath);
  const deps = [];
  const vueNames = new Set();
  const epNames = new Set();
  const i18nNames = new Set();
  const epIconNames = new Set();
  const namedImports = [];
  const runtimeImports = [];
  const defImports = []; // { local, dep } — default import 的本地名与依赖路径
  let isSfc = false;
  let template = null;
  let sfcStyles = [];
  let code = raw;

  // --- SFC: 拆块(script lang="ts" 先剥离类型再进流水线) ---
  if (ext === ".vue") {
    const sfc = parseSfc(raw, label);
    isSfc = true;
    template = sfc.template;
    sfcStyles = sfc.styles;
    let script = sfc.script && sfc.script.trim() ? sfc.script : "export default {};";
    if (sfc.scriptLang === "ts") script = stripTs(script, label);
    if (!sourceLayout && sfc.script !== null && sfc.scriptLang !== "ts") throw new Error(label + ': page scripts require lang="ts"');
    if (!template) throw new Error(label + ": missing template");
    code = script;
  } else if (ext === ".ts") {
    code = stripTs(raw, label);
  }

  // --- strip & map imports ---
  code = code.replace(IMPORT_RE, (_match, def1, def2, named, source) => {
    const def = def1 || def2;
    if (source === "vue") {
      if (def) throw new Error(`${label}: "vue" 仅支持命名导入(import { ref, computed } from "vue")`);
      splitNames(named, label).forEach((n) => vueNames.add(n));
      return "";
    }
    if (source === "element-plus") {
      if (def) throw new Error(`${label}: "element-plus" 仅支持命名导入(import { ElMessage } from "element-plus")`);
      splitNames(named, label).forEach((n) => epNames.add(n));
      return "";
    }
    if (source === "vue-i18n") {
      if (def) throw new Error(`${label}: "vue-i18n" 仅支持命名导入(import { createI18n } from "vue-i18n")`);
      splitNames(named, label).forEach((n) => i18nNames.add(n));
      return "";
    }
    if (source === "dayjs" || source === "echarts") {
      if (splitNames(named, label).length) throw new Error(label + ": use a default import for " + source);
      if (def && def !== source) runtimeImports.push({ local: def, global: source });
      return "";
    }
    if (source === "@element-plus/icons-vue" && sourceLayout) {
      if (def) throw new Error(label + ": use named Element Plus icon imports");
      splitNames(named, label).forEach(name => epIconNames.add(name));
      return "";
    }
    const locale = { "element-plus/es/locale/lang/zh-cn": "ElementPlusLocaleZhCn", "element-plus/es/locale/lang/en": "ElementPlusLocaleEn" }[source];
    if (sourceLayout && locale && def && !named) {
      runtimeImports.push({ local:def, global:locale });
      return "";
    }
    if (!source.startsWith(".")) throw new Error(label + ": unmapped package " + source);
    const dep = resolve(dirname(filePath), source);
    assertNoLinks(ROOT, dep);
    if (!existsSync(dep)) {
      // 省略扩展名时自动补全 .ts(./device → ./device.ts);仍不存在再报错
      const tsCandidate = dep + ".ts";
      if (extname(dep) === "" && existsSync(tsCandidate)) {
        deps.push(tsCandidate);
        if (def) defImports.push({ local: def, dep: tsCandidate });
        if (named) namedImports.push({ names: splitNames(named, label), dep: tsCandidate });
        return "";
      }
      throw new Error(`${label}: dependency not found: ${relLabel(dep) || dep} (import 路径必须包含扩展名 .vue/.ts/.js/.css)`);
    }
    deps.push(dep);
    if (def) defImports.push({ local: def, dep });
    if (named) namedImports.push({ names: splitNames(named, label), dep });
    return "";
  });

  code = code.replace(SIDE_EFFECT_RE, (_match, source) => {
    if (!source.startsWith(".")) throw new Error(label + ": unmapped side-effect import " + source);
    let dep = resolve(dirname(filePath), source);
    assertNoLinks(ROOT, dep);
    if (!existsSync(dep)) {
      const tsCandidate = dep + ".ts";
      if (extname(dep) === "" && existsSync(tsCandidate)) dep = tsCandidate;
      else throw new Error(`${label}: dependency not found: ${relLabel(dep) || dep} (import 路径必须包含扩展名 .vue/.ts/.js/.css)`);
    }
    deps.push(dep);
    return "";
  });

  if (/^[ \t]*import\b/m.test(code) || /\bimport\s*\(/.test(code)) throw new Error(label + ": unsupported import syntax; use documented static imports");
  // Load dependencies first so the concatenation order is valid.
  for (const dep of deps) {
    await loadModule(dep);
  }

  // resolve default imports against the loaded dependency modules
  for (const di of defImports) {
    const depMod = moduleByPath.get(di.dep);
    if (!depMod) throw new Error(`${label}: dependency not found: ${di.dep}`);
    if (!depMod.defaultPoolKey) throw new Error(`${label}: dependency has no default export: ${depMod.label}`);
    di.key = depMod.label;
  }
  for (const ni of namedImports) {
    const depMod = moduleByPath.get(ni.dep);
    if (!depMod) throw new Error(label + ": missing imported module " + ni.dep);
    for (const name of ni.names) if (!depMod.exportNames.includes(name)) throw new Error(label + ": " + depMod.label + " has no export " + name);
    ni.key = depMod.label;
  }

  // --- strip & collect exports ---
  const exportAssigns = []; // module-local export key and expression
  let defaultPoolKey = null;

  if (isSfc) {
    // SFC: export default <expr> → const __sfc = <expr>;命名导出禁止(放同目录 .ts)
    const defaults = [...code.matchAll(/^[ \t]*export\s+default\b/gm)];
    if (defaults.length === 0) {
      throw new Error(`${label}: <script> 必须有 export default(组件 options 对象:export default { ... } 或 export default { setup() {...} })`);
    }
    if (defaults.length > 1) throw new Error(`${label}: 仅允许一个 export default`);
    if (/^[ \t]*export\s+(?!default\b)[\w{]/m.test(code)) {
      throw new Error(`${label}: SFC <script> 不支持命名导出(export const/function)— 提取到同目录 .ts 文件`);
    }
    code = code.replace(/^[ \t]*export\s+default\s*/m, "const __sfc = ");
    defaultPoolKey = label;
    exportAssigns.push({ key: "default", value: "__sfc" });
    if (filePath === ENTRY) entryKey = label;
  } else {
    // plain .js: 与 react 版同机制 + 匿名对象/表达式 default 导出支持
    const defaultFn = code.match(/^[ \t]*export\s+default\s+function\s+(\w+)/m);
    if (defaultFn) {
      code = code.replace(/^[ \t]*export\s+default\s+function\s+\w+/m, (m) => m.replace(/^[ \t]*export\s+default\s+/, ""));
      exportAssigns.push({ key: "default", value: defaultFn[1] });
      defaultPoolKey = label;
      if (filePath === ENTRY) entryKey = defaultFn[1];
    } else {
      const defaultIdent = code.match(/^[ \t]*export\s+default\s+([A-Za-z_$][\w$]*)\s*;?[ \t]*$/m);
      if (defaultIdent) {
        code = code.replace(/^[ \t]*export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/m, "");
        exportAssigns.push({ key: "default", value: defaultIdent[1] });
        defaultPoolKey = label;
      } else {
        const defaultExpr = code.match(/^[ \t]*export\s+default\s*(?=[{\[(])/m);
        if (defaultExpr) {
          code = code.replace(/^[ \t]*export\s+default\s*(?=[{\[(])/m, "const __default_export__ = ");
          defaultPoolKey = label;
          exportAssigns.push({ key: "default", value: "__default_export__" });
        } else if (/^[ \t]*export\s+default\b/m.test(code)) {
          throw new Error(`${filePath}: "export default" must be a function declaration, a plain identifier, or an object/array literal`);
        }
      }
    }
    code = code.replace(/^[ \t]*export\s+(async\s+)?function\s+(\w+)/gm, (_m, asyncPrefix, name) => {
      exportAssigns.push({ key: name, value: name });
      return (asyncPrefix || "") + "function " + name;
    });
    code = code.replace(/^[ \t]*export\s+const\s+(\w+)/gm, (_m, name) => {
      exportAssigns.push({ key: name, value: name });
      return `const ${name}`;
    });
    if (/^[ \t]*export\s+(?:let|var)\b/m.test(code)) throw new Error(label + ": export a stable ref/reactive object instead of a mutable module binding");
  }

  // 残留 export 检测:合法形态(default / function / const / let;TS 的 export type 已被剥离)
  // 全部替换后仍残留的 export(如 export { a, b } 列表、export * from、export class)
  // 在 classic script 里是语法错误 — 在构建期直接报错,不留到运行时
  const leftoverExport = code.match(/^[ \t]*export\s*(?:\{|,|\*|class\b|async\b)/m) || code.match(/^[ \t]*export\s+\w/m);
  if (leftoverExport) {
    throw new Error(
      `${label}: 不支持的 export 形式 ("${leftoverExport[0].trim().slice(0, 40)}") — 仅支持 export default / export function / export const / export let;export { a, b } 列表、export * from、export class 均不支持`
    );
  }

  if (!label.startsWith("assets/shared/")) scanIconUsage(raw, label);

  const mod = {
    label,
    isSfc,
    template,
    friendlyName: isSfc ? sfcFriendlyName(label) : null,
    vueNames: [...vueNames],
    epNames: [...epNames],
    i18nNames: [...i18nNames],
    epIconNames: [...epIconNames],
    namedImports,
    runtimeImports,
    exportNames: exportAssigns.map(item => item.key),
    defImports,
    exportAssigns,
    defaultPoolKey,
    code: code.trim(),
    prelude: "",
  };
  modules.push(mod);
  moduleByPath.set(filePath, mod);
  loading.delete(filePath);
  loaded.add(filePath);

  // SFC <style> 块并入 CSS 收集(依赖模块的样式先入,保持级联稳定)
  for (const [idx, text] of sfcStyles.entries()) {
    cssEntries.push({ label: `${label}<style#${idx + 1}>`, text, isSfc: true });
  }
}

function relLabel(p) {
  return p.slice(ROOT.length + 1).replace(/\\/g, "/");
}

function wrapModule(mod) {
  const lines = [`/* ===== ${mod.label} ===== */`, "(function () {", `  const __exports = __modules[${JSON.stringify(mod.label)}] = Object.create(null);`];
  if (mod.prelude) lines.push(mod.prelude);
  if (mod.vueNames.length) lines.push(`  const { ${mod.vueNames.join(", ")} } = Vue;`);
  if (mod.epNames.length) lines.push(`  const { ${mod.epNames.join(", ")} } = ElementPlus;`);
  if (mod.i18nNames.length) lines.push(`  const { ${mod.i18nNames.join(", ")} } = VueI18n;`);
  if (mod.epIconNames.length) lines.push(`  const { ${mod.epIconNames.join(", ")} } = __epIcons;`);
  for (const ni of mod.namedImports) lines.push(`  const { ${ni.names.join(", ")} } = __modules[${JSON.stringify(ni.key)}];`);
  for (const ri of mod.runtimeImports) lines.push(`  const ${ri.local} = ${ri.global};`);
  for (const di of mod.defImports) {
    lines.push(`  const ${di.local} = __modules[${JSON.stringify(di.key)}].default;`);
  }
  lines.push(mod.code);
  if (mod.isSfc) {
    lines.push(`  if (!__sfc.name) __sfc.name = ${JSON.stringify(mod.friendlyName)};`);
    lines.push(`  __sfc.template = ${JSON.stringify(mod.template)};`);
  }
  for (const ea of mod.exportAssigns) {
    lines.push(`  Object.defineProperty(__exports, ${JSON.stringify(ea.key)}, { enumerable: true, get: () => ${ea.value} });`);
  }
  lines.push("})();");
  return lines.join("\n");
}

await loadModule(ENTRY);

// i18n 门控:src/i18n.ts(.js 兼容旧脚手架)存在即打包(页面源码无需显式 import,epilogue 自动 app.use)
for (const i18nName of ["i18n.ts", "i18n.js"]) {
  const p = resolve(ROOT, "src", i18nName);
  if (existsSync(p)) {
    await loadModule(p);
    break;
  }
}

if (!entryKey) {
  throw new Error(relLabel(ENTRY) + " must default-export the root component");
}

checkAssetPlan(ROOT, project, modules, project.requireAssetPlan === true || args.includes("--require-asset-plan"));

// --- Icon size format check: must be rem string, not number ---
const iconSizeWarnings = [];
const sizeNumRes = [
  /<[Ii]con\b[^>]*?\bsize=["'](\d+(?:\.\d+)?)["']/gs,
  /<[Ii]con\b[^>]*?\b:size=["'](\d+(?:\.\d+)?)["']/gs,
];
for (const mod of modules) {
  for (const source of [mod.code, mod.template || ""]) {
    for (const re of sizeNumRes) {
      re.lastIndex = 0;
      let ism;
      while ((ism = re.exec(source)) !== null) {
        const px = parseFloat(ism[1]);
        const rem = `${parseFloat((px / 16).toFixed(4))}rem`;
        iconSizeWarnings.push(`  ${mod.label}: size="${px}" → use size="${rem}"`);
      }
    }
  }
}
if (iconSizeWarnings.length) {
  console.log("WARN  Icon size should be rem string, not number:");
  console.log(iconSizeWarnings.join("\n"));
}

// --- Icon color format check: 6-digit hex only (icon-plus matches by hex) ---
const iconColorWarnings = [];
const colorRes = [
  /<[Ii]con\b[^>]*?\bcolor=["']([^"']*)["']/gs,
  /<[Ii]con\b[^>]*?\b:color=["']([^"']*)["']/gs,
];
for (const mod of modules) {
  for (const source of [mod.code, mod.template || ""]) {
    for (const re of colorRes) {
      re.lastIndex = 0;
      let icm;
      while ((icm = re.exec(source)) !== null) {
        const val = icm[1].replace(/^['"]|['"]$/g, "");
        if (val.startsWith("#") && !/^#[0-9a-fA-F]{6}$/.test(val)) {
          iconColorWarnings.push(`  ${mod.label}: color="${val}" → use 6-digit hex like "#0067D1"`);
        }
      }
    }
  }
}
if (iconColorWarnings.length) {
  console.log("WARN  Icon color must be 6-digit hex (rgba/rgb/8-digit hex silently mismatch in icon-plus):");
  console.log(iconColorWarnings.join("\n"));
}

// --- HOTA icon library: validate and bundle only selected glyphs ---
const iconsMod = modules.find((m) => m.label === ICONS_MODULE);
const allow = project.icons?.include || [];
if (!Array.isArray(allow) || allow.some(id => typeof id !== "string")) throw new Error("icons.include must be an array of HOTA icon IDs");
// Only the shipped module owns these defaults. Application-level dynamic bindings still require explicit IDs.
for (const asset of project.installedAssets ?? []) {
  for (const file of asset.files) {
    if (!file.icons?.length || !dynamicIconUses.has(file.path)) continue;
    for (const id of file.icons) recordIconRef(id, file.path);
    dynamicIconUses.delete(file.path);
  }
}
if (iconLibrary.entries && dynamicIconUses.size && !allow.length) {
  throw new Error("HOTA dynamic icons require explicit project.icons.include: " + [...dynamicIconUses].join(", "));
}
for (const name of allow) recordIconRef(name, "hota-project.json");
if (iconsMod && iconLibrary.entries) recordIconRef("folder-filled", ICONS_MODULE);
const iconTableEntries = [];
const unknownIcons = [];
for (const [kebab, usages] of [...iconRefs.entries()].sort()) {
  const entry = iconLibrary.entries?.get(kebab);
  let icon;
  if (entry?.kind === "glyph") icon = { nodes: entry.nodes, attrs: entry.attrs, viewBox:entry.viewBox };
  else if (entry?.kind === "file") icon = { file: entry.file };
  else if (entry?.kind === "lucide" || !iconLibrary.entries) {
    if (Object.hasOwn(iconLibrary.raw,kebab)) icon = iconLibrary.entries ? { nodes: iconLibrary.raw[kebab] } : iconLibrary.raw[kebab];
  }
  if (icon) iconTableEntries.push(JSON.stringify(kebab) + ": " + JSON.stringify(icon).replaceAll("<","\\u003c"));
  else unknownIcons.push(kebab + " <- " + [...usages].join(", "));
}
if (unknownIcons.length) {
  throw new Error("Icon names not found in HOTA icon library (not found in Lucide on legacy projects): " + unknownIcons.join("; "));
}
if (iconsMod) iconsMod.prelude = "  const " + (iconLibrary.entries ? "HOTA_ICON_DEFINITIONS" : "LUCIDE") + " = {\n    " + iconTableEntries.join(",\n    ") + "\n  };";

// --- CSS collection: token vars (base/light/theme) + EP base/skin + component css ---
function rewriteCssUrls(css) {
  // 样式文件位于 assets/style/,字体位于 assets/font/ — 内联后 url 相对于
  // 脚手架根部的 HTML 解析。剥掉 "../" 但保留引号。
  return css.replace(/url\((\s*)(["']?)\.\.\/(font|library|icons)\//g, "url($1$2assets/$3/");
}

const cssParts = [];
for (const f of STYLE_FILES) {
  if (!existsSync(f)) throw new Error(`style layer missing: ${f}`);
  cssParts.push(rewriteCssUrls((await readFile(f, "utf8")).replace(/^\uFEFF/, "")));
}
for (const e of cssEntries) cssParts.push(e.text);

// --- CSS lint: validate component css against the defined token set ---
function extractDefinedVars(css) {
  const names = new Set();
  const re = /(--[\w-]+)\s*:/g;
  let m;
  while ((m = re.exec(css)) !== null) names.add(m[1]);
  return names;
}

const definedVars = new Set();
for (const f of STYLE_FILES) extractDefinedVars(await readFile(f, "utf8")).forEach((n) => definedVars.add(n));
for (const e of cssEntries) extractDefinedVars(e.text).forEach((n) => definedVars.add(n));

const cssLintErrors = [];
const cssLintWarnings = [];
for (const e of cssEntries) {
  e.text.split("\n").forEach((line, idx) => {
    const at = `${e.label}:${idx + 1}`;
    const bare = line.replace(/\/\*.*?\*\//g, "");
    if (/^\s*:root\s*\{/.test(bare)) {
      cssLintErrors.push(`${at}: component CSS must NOT define :root blocks`);
    }
    let vm;
    const varRe = /var\(\s*(--[\w-]+)/g;
    while ((vm = varRe.exec(bare)) !== null) {
      if (!definedVars.has(vm[1])) cssLintErrors.push(`${at}: unknown token var(${vm[1]})`);
    }
    if (/#[0-9a-fA-F]{3,8}\b/.test(bare)) {
      cssLintWarnings.push(`${at}: hardcoded hex color — prefer theme-layer tokens (intentional values are fine)`);
    }
  });
}
if (cssLintErrors.length) {
  console.error("FAIL  CSS lint errors:");
  for (const e of cssLintErrors) console.error(`  ${e}`);
  console.error("Fix :root blocks or unknown tokens — see references/design-language.md.");
  process.exit(1);
}
if (cssLintWarnings.length) {
  console.log("WARN  hardcoded hex colors (fine if intentional, prefer tokens otherwise):");
  for (const w of cssLintWarnings) console.log(`  ${w}`);
}

const epIconNames = [...new Set(modules.flatMap(mod => mod.epIconNames))].sort();
const epIcons = epIconNames.length > 0;
const iconsOnly = args.includes("--icons-only");
const iconOverrides = epIcons
  ? await resolveIconPlus(ROOT, project, epIconNames, iconsOnly || args.includes("--fetch-icons"))
  : {};
if (epIcons) console.log("HM_SYMBOL: " + Object.keys(iconOverrides).length + " | ELEMENT_PLUS: " + (epIconNames.length - Object.keys(iconOverrides).length));
if (iconsOnly) {
  console.log("RESULT: OK");
  process.exit(0);
}
const jsBody = modules.map(wrapModule).join("\n\n");
const script = [
  "var __modules = Object.create(null);",
  "var __HOTA_ICON_OPTIONS__ = " + JSON.stringify(project.icons || { online: false }) + ";",
  ...(epIcons ? [
    "const __epIcons = {...ElementPlusIconsVue};",
    "const __iconOverrides = " + JSON.stringify(iconOverrides) + ";",
    "for (const [name, src] of Object.entries(__iconOverrides)) { __epIcons[name] = { name, render() { return Vue.h('img', { src, alt: '', 'aria-hidden': 'true', style: { width: '1em', height: '1em' } }); } }; }",
  ] : []),
  jsBody,
  "/* ===== create app ===== */",
  `const __app = Vue.createApp(__modules[${JSON.stringify(entryKey)}].default);`,
  "__app.use(ElementPlus);",
  // Select V2 positions rows in JavaScript, so its default must include the visual gap.
  `if (ElementPlus.ElSelectV2 && typeof getComputedStyle === "function") {
    const style = getComputedStyle(document.documentElement);
    const height = parseFloat(style.getPropertyValue("--menu-option-height"));
    const gapToken = style.getPropertyValue("--spacing-0-5").trim();
    const gap = parseFloat(gapToken) * (gapToken.endsWith("rem") ? parseFloat(style.fontSize) : 1);
    if (Number.isFinite(height + gap)) {
      const select = ElementPlus.ElSelectV2;
      __app.component("ElSelectV2", {
        ...select,
        props: {
          ...select.props,
          itemHeight: { ...select.props.itemHeight, default: height + gap },
        },
      });
    }
  }`,
  // i18n 门控安装:src/i18n.ts(.js 兼容)default-export 一个 createI18n 实例时自动 app.use(多语言页面按需创建)
  'const __i18n = __modules["src/i18n.ts"]?.default || __modules["src/i18n.js"]?.default || __modules["src/i18n/index.js"]?.default;',
  'if (__i18n && typeof __i18n.install === "function") __app.use(__i18n);',
  '__app.mount("#root");',
].join("\n");

if (script.includes("</script>")) {
  throw new Error("Module code contains </script>, cannot inline into HTML");
}

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="color-scheme" content="light">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>HOTA 页面</title>
<!-- 1. Core Libraries (local; Vue full build 自带浏览器端模板编译器,无需 Babel) -->
<script src="./${LIB}/vue.global.prod.js"></script>
<script src="./${LIB}/dayjs.min.js"></script>
<!-- 2. UI Components (local UMD; Element Plus 内置 dayjs,仅需 Vue 全局) -->
<script src="./${LIB}/element-plus.full.min.js"></script>
<!-- 3. Element Plus zh-cn locale (global ElementPlusLocaleZhCn) -->
<script src="./${LIB}/element-zh-cn.min.js"></script>
${sourceLayout ? `<script src="./${LIB}/element-en.min.js"></script>` : ""}
${epIcons ? `<script src="./${LIB}/element-plus-icons-vue.iife.min.js"></script>` : ""}
<!-- 4. Charts (local UMD → 全局 echarts) -->
<script src="./${LIB}/echarts.min.js"></script>
<!-- 5. vue-i18n (offline, exposes VueI18n; 多语言页面按需使用) -->
<script src="./${LIB}/vue-i18n.global.prod.js"></script>
<!-- 6. CSS 内联:三层 token(base → light → theme)+ element/ 换肤文件夹(base 桥接 → 组件级) -->
<style>
${cssParts.join("\n\n")}
</style>
<!-- 7. Base styles -->
<style>
body, html { margin: 0; padding: 0; height: 100%; font-family: var(--font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); }
#root { height: 100%; }
</style>
</head>
<body>
<div id="root">Loading...</div>
<script data-page-script>
${script}
</script>
</body>
</html>
`;

new vm.Script(script, { filename: "hota-page.bundle.js" });
const runtimeContext = vm.createContext({ console: { log(){}, warn(){}, error(){} }, setTimeout, clearTimeout });
for (const file of ["vue.global.prod.js", "dayjs.min.js", "element-plus.full.min.js", "vue-i18n.global.prod.js"]) {
  vm.runInContext(await readFile(resolve(ROOT, LIB, file), "utf8"), runtimeContext, { timeout: 5000 });
}
if (epIcons) {
  vm.runInContext(await readFile(resolve(ROOT, LIB, "element-plus-icons-vue.iife.min.js"), "utf8"), runtimeContext, { timeout:5000 });
  for (const name of epIconNames) {
    if (!Object.hasOwn(runtimeContext.ElementPlusIconsVue, name)) throw new Error("Unknown Element Plus icon: " + name);
  }
}
const vueVersion = runtimeContext.Vue?.version;
const elementPlusVersion = runtimeContext.ElementPlus?.version;
if (!/^3\.5\.\d+$/.test(vueVersion) || (elementPlusVersion !== "2.13.1" && (sourceLayout || elementPlusVersion !== "2.13.5"))) {
  throw new Error("Runtime version mismatch. Expected Vue 3.5.x + Element Plus 2.13.1, got " + vueVersion + " + " + elementPlusVersion);
}
for (const mod of modules) {
  if (mod.template) {
    validateLocalResources(ROOT, mod.template);
    if (/<[a-z][^<>]*\sv-infinite-scroll(?=[\s=/>])/i.test(mod.template)) {
      throw new Error(mod.label + ": excluded from HOTA component library: v-infinite-scroll");
    }
    for (const match of mod.template.matchAll(/<(el-[a-z0-9-]+|El[A-Za-z0-9]+)(?=[\s/>])/g)) {
      const name = match[1].startsWith("el-") ? match[1].replace(/(^|-)([a-z])/g,(_,prefix,letter)=>letter.toUpperCase()) : match[1];
      if (excludedElementPlusComponents.has(name)) throw new Error(mod.label + ": excluded from HOTA component library: " + match[1]);
      if (!Object.hasOwn(runtimeContext.ElementPlus || {}, name)) throw new Error(mod.label + ": unknown Element Plus component " + match[1]);
    }
  }
  for (const [names, global] of [[mod.vueNames,"Vue"],[mod.epNames,"ElementPlus"],[mod.i18nNames,"VueI18n"]]) {
    for (const name of names) {
      if (global === "ElementPlus" && excludedElementPlusComponents.has(name)) throw new Error(mod.label + ": excluded from HOTA component library: " + name);
      if (!Object.hasOwn(runtimeContext[global] || {}, name)) throw new Error(mod.label + ": unknown " + global + " export " + name);
    }
  }
}
validateLocalResources(ROOT, html);
await writeFile(OUT, html, "utf8");
await writeFile(resolve(ROOT, "build-info.json"), JSON.stringify({ schemaVersion:1, skill:"hota-vue-coder", skillVersion:SKILL_VERSION, builtAt:new Date().toISOString(), typecheck:"not-run", runtime:"not-run", sources:sourceSnapshot(ROOT), htmlSha256:hash(html) }, null, 2) + "\n", "utf8");
if (sourceLayout) {
  const verify = spawnSync(process.execPath, [fileURLToPath(new URL("./verify-build.mjs",import.meta.url)), "--dir", ROOT], { stdio:"inherit", timeout:30000 });
  if (verify.status !== 0) {
    console.error("RESULT: FAIL | BUILD_VERIFICATION_FAILED: " + (verify.error?.message || "Preview mount failed"));
    process.exit(1);
  }
}
console.log(`RESULT: OK\nHTML_PATH: ${OUT}`);
console.log(`    modules (${modules.length}): ${modules.map((m) => m.label).join(", ")}`);
console.log(`    css     (${cssEntries.length + STYLE_FILES.length}): style/(base,light,theme) + element/(${STYLE_FILES.slice(TOKEN_FILES.length).map((f) => basename(f)).join(",")}) + ${cssEntries.map((c) => c.label).join(", ")}`);
console.log(`    icons   (${iconTableEntries.length}): ${[...iconRefs.keys()].sort().join(", ") || "none"}`);
console.log(`    entry   : __modules[${JSON.stringify(entryKey)}]`);
