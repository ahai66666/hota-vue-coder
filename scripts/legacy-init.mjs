#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureEnvironment } from "./environment.mjs";
import { SKILL_VERSION, hash, listFiles, previewName, slash } from "./project.mjs";
const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
function option(name) {
  const i = args.indexOf(name);
  if (i < 0) return undefined;
  if (!args[i+1] || args[i+1].startsWith("--")) throw new Error("Missing value for " + name);
  return args[i+1];
}
try {
  ensureEnvironment();
  for (let i=0; i<args.length; i++) {
    if (["--require-asset-plan", "--legacy-layout", "--i18n"].includes(args[i])) continue;
    if (!args[i].startsWith("--")) continue;
    if (!["--artifact-folder","--name","--project-dir"].includes(args[i])) throw new Error("Unknown option: " + args[i]);
    i++;
  }
  const exact = option("--project-dir");
  if (exact && option("--artifact-folder")) throw new Error("Use --project-dir or --artifact-folder, not both");
  const positional = args.filter((arg, index) => !arg.startsWith("--") && !["--artifact-folder","--name","--project-dir"].includes(args[index - 1]));
  if (positional.length !== 0 && (positional.length !== 2 || exact || option("--artifact-folder") || option("--name"))) {
    throw new Error("Usage: init.mjs <artifact-folder> <slug> [--i18n]");
  }
  const base = path.resolve(positional[0] || option("--artifact-folder") || process.env.ARTIFACT_FOLDER || process.cwd());
  const legacy = args.includes("--legacy-layout");
  const i18n = args.includes("--i18n");
  if (legacy && i18n) throw new Error("--i18n requires the src layout");
  if (!exact && (!fs.existsSync(base) || !fs.statSync(base).isDirectory())) throw new Error("Artifact folder must already exist: " + base);
  const name = positional[1] || option("--name") || "hota-page";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error("--name must use lowercase letters, numbers and hyphens");
  let dest = exact ? path.resolve(exact) : path.join(base, name);
  if (exact && fs.existsSync(dest)) throw new Error("PROJECT_CONFLICT: existing path preserved: " + dest);
  if (!exact) {
    let suffix = 2;
    while (fs.existsSync(dest)) dest = path.join(base, name + "-" + suffix++);
  }
  const assets = path.join(here, "preview", "assets");
  for (const file of ["library/vue.global.prod.js","library/element-plus.full.min.js","library/echarts.min.js","library/lucide-icon-nodes.json","icons/catalog.json","style/base.css","style/light.css","style/theme.css","shared/icon.js","shared/chart.js","shared/ip-input.js"]) {
    if (!fs.existsSync(path.join(assets,file))) throw new Error("Skill resource missing: " + file);
  }
  listFiles(assets);
  fs.mkdirSync(dest, { recursive: false });
  fs.cpSync(assets, path.join(dest,"assets"), { recursive:true, errorOnExist:true, force:false });
  for (const dir of ["api/mock","components",legacy ? "views" : "pages"]) fs.mkdirSync(path.join(dest,"src",dir), { recursive:true });
  const app = "<template>\n  <el-config-provider :locale=\"zhCn\">\n    <main class=\"hota-page\"><h1>页面准备就绪</h1><p>请根据业务需求编写页面。</p></main>\n  </el-config-provider>\n</template>\n<script lang=\"ts\">\nimport zhCn from \"./assets/shared/element-zh.js\";\nimport \"./app.css\";\nexport default {\n  name: \"App\",\n  setup() { return { zhCn }; },\n};\n</script>\n";
  if (legacy) {
  fs.writeFileSync(path.join(dest,"app.vue"), app, { flag:"wx" });
  fs.writeFileSync(path.join(dest,"app.css"), ".hota-page { min-height: 100vh; padding: var(--spacing-inset); box-sizing: border-box; background: var(--surface-container-lowest); color: var(--on-surface); font: var(--font-body-2); }\n.hota-page *, .hota-page *::before, .hota-page *::after { box-sizing: border-box; }\n.hota-page { min-width: 0; }\n", { flag:"wx" });
  } else {
    fs.mkdirSync(path.join(dest,"public/library"),{recursive:true});
    for (const file of fs.readdirSync(path.join(dest,"assets/library"))) {
      if (file.endsWith(".js")) fs.renameSync(path.join(dest,"assets/library",file),path.join(dest,"public/library",file));
    }
    const scaffold = path.join(here,"preview/src");
    fs.cpSync(scaffold,path.join(dest,"src"),{recursive:true,filter:file => path.basename(file) !== "starter.vue"});
    const page = name.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
    const pagePath = path.join(dest,"src/pages",page);
    fs.mkdirSync(pagePath);
    let starter = fs.readFileSync(path.join(scaffold,"starter.vue"),"utf8");
    if (i18n) {
      fs.cpSync(path.join(here,"preview/i18n-scaffold/i18n"),path.join(dest,"src/i18n"),{recursive:true});
      starter = starter.replace("页面准备就绪", "{{ t('msg.hota.starter.title') }}")
        .replace("请根据业务需求编写页面。", "{{ t('msg.hota.starter.description') }}")
        .replace('export default {};', 'import { useI18n } from "vue-i18n";\nexport default { setup() { return useI18n(); } };');
    }
    fs.writeFileSync(path.join(pagePath,"index.vue"),starter);
    const template = i18n
      ? '<el-config-provider :locale="epLocale"><Page /></el-config-provider>'
      : '<el-config-provider :locale="zhCn"><Page /></el-config-provider>';
    const localeCode = i18n
      ? 'import { computed } from "vue";\nimport i18n from "./i18n/index.js";\nimport { EP_LOCALES } from "./i18n/index.js";\nexport default { components: { Page }, setup() { return { epLocale: computed(() => EP_LOCALES[i18n.global.locale.value]) }; } };'
      : 'import zhCn from "element-plus/es/locale/lang/zh-cn";\nexport default { components: { Page }, setup() { return { zhCn }; } };';
    fs.writeFileSync(path.join(dest,"src/App.vue"),'<template>' + template + '</template>\n<script>\nimport Page from "./pages/' + page + '/index.vue";\n' + localeCode + '\n</script>\n');
    const i18nImport = i18n ? 'import { installI18n } from "./i18n/index.js";\n' : "";
    fs.writeFileSync(path.join(dest,"src/main.js"),'import { createApp } from "vue";\nimport ElementPlus from "element-plus";\nimport App from "./App.vue";\n' + i18nImport + '\nconst app = createApp(App);\napp.use(ElementPlus);\n' + (i18n ? 'installI18n(app);\n' : "") + 'app.mount("#root");\n');
    console.log("SRC_DIR: " + path.join(dest,"src") + "\nPAGE: " + page);
  }
  const assetFiles = ["assets",...(!legacy ? ["public"] : [])].flatMap(dir => listFiles(path.join(dest,dir))).map(file => ({ path:slash(path.relative(dest,file)), sha256:hash(fs.readFileSync(file)) }));
  const project = { schemaVersion:1, ...(!legacy ? {layout:"src"} : {}), skill:"hota-vue-coder", skillVersion:SKILL_VERSION, name:path.basename(dest), createdAt:new Date().toISOString(), icons:{ online:false, baseUrl:"https://octo.hdesign.huawei.com", timeoutMs:2500 }, assets:{ mode:"copied", files:assetFiles }, installedAssets:[], ...(args.includes("--require-asset-plan") ? {requireAssetPlan:true} : {}) };
  fs.writeFileSync(path.join(dest,"hota-project.json"),JSON.stringify(project,null,2)+"\n",{flag:"wx"});
  fs.copyFileSync(path.join(here,legacy ? "preview/HANDOFF.md" : "preview/HANDOFF-src.md"),path.join(dest,"HANDOFF.md"));
  console.log("RESULT: OK\nSCAFFOLD_DIR: " + dest + "\nHTML_PATH: " + path.join(dest,previewName(project)) + "\nASSETS: copied (project-local snapshot)");
} catch (error) {
  console.error("RESULT: FAIL | " + error.message);
  process.exitCode = 1;
}
