import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { assertNoLinks, listFiles } from "./project.mjs";

const refs = fileURLToPath(new URL("../references/", import.meta.url));
const fail = message => { throw new Error("HOTA_ASSET_PLAN: " + message); };
const canonical = value => value.toLowerCase().replaceAll("-", "");
const nonempty = value => typeof value === "string" && value.trim().length > 0;
const tagNames = template => new Set([...template.matchAll(/<!--[\s\S]*?-->|<([\w-]+)(?=[\s/>])(?:[^"'<>]|"[^"]*"|'[^']*')*>/g)]
  .filter(match => match[1]).map(match => canonical(match[1])));

export function checkAssetPlan(root, project, modules, required) {
  const file = resolve(root, "hota-asset-plan.json");
  assertNoLinks(root, file);
  if (!existsSync(file)) {
    if (required) fail("缺少 hota-asset-plan.json；先按 Skill 选择本次用到的资产或记录例外。");
    return;
  }
  let plan;
  try { plan = JSON.parse(readFileSync(file, "utf8")); } catch { fail("hota-asset-plan.json 不是有效的 JSON。"); }
  if (plan?.schemaVersion !== 1 || !Array.isArray(plan.items) || !plan.items.length) fail("需要 schemaVersion: 1 和非空 items。");
  const catalog = JSON.parse(readFileSync(resolve(refs, "asset-catalog.json"), "utf8")).assets;
  const guides = new Map(listFiles(resolve(refs, "product-assets")).filter(p => p.endsWith(".json")).map(p => {
    const guide = JSON.parse(readFileSync(p, "utf8"));
    return [guide.id, guide];
  }));
  const labels = new Map(modules.map(mod => [mod.label, mod]));
  // Follow only registered project components rendered by the selected page.
  const installed = new Set(project.installedAssets?.flatMap(asset => asset.files.map(file => file.path)));
  function renders(mod, target, seen = new Set()) {
    if (!mod?.template || seen.has(mod.label)) return false;
    seen.add(mod.label);
    const tags = tagNames(mod.template);
    return mod.defImports.some(({ key, local }) => {
      if (!installed.has(key)) return false;
      if (key === target && /\/(message|notification)\/index\.ts$/.test(key)) {
        return new RegExp("\\b" + local + "(?:\\.[a-zA-Z]+)?\\s*\\(").test(mod.code);
      }
      if (!tags.has(canonical(local))) return false;
      return key === target || renders(labels.get(key), target, seen);
    });
  }
  const roles = new Set();
  let reused = 0;
  for (const item of plan.items) {
    if (!item || !nonempty(item.role) || roles.has(item.role.trim())) fail("每项需要唯一的 role（对应一个页面角色）。");
    const role = item.role.trim();
    roles.add(role);
    const mod = labels.get(item.in);
    if (!mod?.template) fail(role + "：in 应指向从项目入口可达的实际 Vue 源码：" + item.in);
    const byGuide = nonempty(item.guide);
    const exception = nonempty(item.customReason);
    if (byGuide === exception) fail(role + "：guide 或 customReason 只填一项。");
    if (exception) continue;
    const guide = guides.get(item.guide);
    if (!guide) fail(role + "：未知说明 ID " + item.guide);
    const tags = tagNames(mod.template);
    const hasTag = name => tags.has(canonical(name));
    const impl = guide.implementation ?? {};
    const asset = catalog.find(entry => entry.id === guide.assetId);
    let matched = false;
    if (impl.source && asset?.kind === "builtin") {
      const target = impl.source.replace(/^scripts\/preview\//, "");
      matched = [...mod.defImports.map(entry => ({key:entry.key, names:[entry.local]})), ...mod.namedImports]
        .some(entry => entry.key === target && entry.names.some(hasTag));
    } else if (impl.source && asset) {
      const target = asset.files?.find(entry => entry.source === impl.source)?.target;
      const installed = project.installedAssets?.find(entry => entry.id === asset.id);
      matched = Boolean(target && installed?.files?.some(entry => entry.path === target) &&
        renders(mod, target));
    }
    if (!matched && guide.id === "tag") {
      matched = asset.files.some(file => renders(mod, file.target));
    }
    const legacy = project.layout !== "src" || !Number.parseInt(project.skillVersion, 10);
    if (!matched && impl.runtime && (legacy || !impl.source || guide.id === "loading")) {
      const names = impl.runtime.split("·")[0].split("/").map(name => name.trim());
      matched = names.some(name => /^El[A-Za-z0-9]+$/.test(name) && (hasTag(name) || (mod.epNames.includes(name) && new RegExp("\\b" + name + "\\s*(?:[.(])").test(mod.code))));
      if (names.includes("v-loading")) matched ||= /<[^>]*\sv-loading(?=[\s=>])/.test(mod.template.replace(/<!--[\s\S]*?-->/g, ""));
      if (matched && guide.id === "datetime-picker") {
        matched = /<el-?date-?picker\b[^>]*\stype\s*=\s*["'](?:datetime|datetimerange)["']/i.test(mod.template.replace(/<!--[\s\S]*?-->/g, ""));
      }
    }
    if (!matched) fail(role + "：在 " + item.in + " 未找到 " + item.guide + " 对应的组件使用；核对说明、复制登记及模板，或如实记录例外。");
    reused++;
  }
  console.log("HOTA_ASSET_PLAN: OK | static references " + reused + " | documented exceptions " + (roles.size - reused));
}
