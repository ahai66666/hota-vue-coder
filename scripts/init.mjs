#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureEnvironment } from "./environment.mjs";
import { SKILL_VERSION, hash, listFiles, slash } from "./project.mjs";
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
  for (let i=0; i<args.length; i+=2) if (!["--artifact-folder","--name","--project-dir"].includes(args[i])) throw new Error("Unknown option: " + args[i]);
  const exact = option("--project-dir");
  if (exact && option("--artifact-folder")) throw new Error("Use --project-dir or --artifact-folder, not both");
  const base = path.resolve(option("--artifact-folder") || process.cwd());
  if (!exact && (!fs.existsSync(base) || !fs.statSync(base).isDirectory())) throw new Error("Artifact folder must already exist: " + base);
  const name = option("--name") || "hota-page";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error("--name must use lowercase letters, numbers and hyphens");
  let dest = exact ? path.resolve(exact) : path.join(base, name);
  if (exact && fs.existsSync(dest)) throw new Error("PROJECT_CONFLICT: existing path preserved: " + dest);
  if (!exact) {
    let suffix = 2;
    while (fs.existsSync(dest)) dest = path.join(base, name + "-" + suffix++);
  }
  const assets = path.join(here, "preview", "assets");
  for (const file of ["library/vue.global.prod.js","library/element-plus.full.min.js","library/echarts.min.js","library/lucide-icon-nodes.json","style/base.css","style/light.css","style/theme.css","style/dark.css","shared/icon.js","shared/chart.js","shared/ip-input.js"]) {
    if (!fs.existsSync(path.join(assets,file))) throw new Error("Skill resource missing: " + file);
  }
  listFiles(assets);
  fs.mkdirSync(dest, { recursive: false });
  fs.cpSync(assets, path.join(dest,"assets"), { recursive:true, errorOnExist:true, force:false });
  for (const dir of ["api/mock","components","views"]) fs.mkdirSync(path.join(dest,"src",dir), { recursive:true });
  const app = "<template>\n  <el-config-provider :locale=\"zhCn\">\n    <main class=\"hota-page\"><h1>页面准备就绪</h1><p>请根据业务需求编写页面。</p></main>\n  </el-config-provider>\n</template>\n<script lang=\"ts\">\nimport zhCn from \"./assets/shared/element-zh.js\";\nimport \"./app.css\";\nexport default {\n  name: \"App\",\n  setup() { return { zhCn }; },\n};\n</script>\n";
  const context = "import { reactive, watchEffect } from \"vue\";\ninterface AppState { isDark: boolean }\nconst state: AppState = reactive({ isDark: false });\nwatchEffect(() => {\n  if (typeof document !== \"undefined\") document.documentElement.classList.toggle(\"dark\", state.isDark);\n});\nexport function useApp(): AppState { return state; }\nexport function toggleDark(): void { state.isDark = !state.isDark; }\n";
  fs.writeFileSync(path.join(dest,"app.vue"), app, { flag:"wx" });
  fs.writeFileSync(path.join(dest,"src/context.ts"), context, { flag:"wx" });
  fs.writeFileSync(path.join(dest,"app.css"), ".hota-page { min-height: 100vh; padding: var(--spacing-inset); box-sizing: border-box; background: var(--surface-container-lowest); color: var(--on-surface); font: var(--font-body-2); }\n.hota-page *, .hota-page *::before, .hota-page *::after { box-sizing: border-box; }\n.hota-page { min-width: 0; }\n", { flag:"wx" });
  const assetFiles = listFiles(path.join(dest,"assets")).map(file => ({ path:slash(path.relative(dest,file)), sha256:hash(fs.readFileSync(file)) }));
  const project = { schemaVersion:1, skill:"hota-vue-coder", skillVersion:SKILL_VERSION, name:path.basename(dest), createdAt:new Date().toISOString(), icons:{ online:false, baseUrl:"https://octo.hdesign.huawei.com", timeoutMs:2500 }, assets:{ mode:"copied", files:assetFiles }, installedAssets:[] };
  fs.writeFileSync(path.join(dest,"hota-project.json"),JSON.stringify(project,null,2)+"\n",{flag:"wx"});
  fs.copyFileSync(path.join(here,"preview/HANDOFF.md"),path.join(dest,"HANDOFF.md"));
  console.log("RESULT: OK\nSCAFFOLD_DIR: " + dest + "\nHTML_PATH: " + path.join(dest,"index.page.html") + "\nASSETS: copied (project-local snapshot)");
} catch (error) {
  console.error("RESULT: FAIL | " + error.message);
  process.exitCode = 1;
}
