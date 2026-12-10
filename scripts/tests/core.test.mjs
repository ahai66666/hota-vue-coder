import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createDemo } from "./create-demo.mjs";
import { expandIpv6, isValidAddress } from "../preview/assets/shared/address.mjs";
const scripts=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
function run(name,args) { return spawnSync(process.execPath,[path.join(scripts,name),...args],{encoding:"utf8",timeout:30000,maxBuffer:4*1024*1024}); }
function pass(name,args) { const result=run(name,args);assert.equal(result.status,0,result.stdout+"\n"+result.stderr);return result.stdout; }
function temp(t) { const root=fs.mkdtempSync(path.join(os.tmpdir(),"hota-skill-test-"));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root; }
function project(t) { const root=temp(t);pass("init.mjs",["--legacy-layout","--artifact-folder",root,"--name","test-page"]);return path.join(root,"test-page"); }
function write(root,rel,body) { const file=path.join(root,rel);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body); }
function app(root,script,template="<div>{{ result }}</div>",style="") { write(root,"app.vue",'<template>'+template+'</template>\n<script lang="ts">\n'+script+'\n</script>\n'+(style?'<style>'+style+'</style>':"")); }
function capture(root) { const html=fs.readFileSync(path.join(root,"index.page.html"),"utf8");const code=html.match(/<script data-page-script[^>]*>([\s\S]*?)<\/script>/)[1];let component;const Vue={createApp(value){component=value;return {use(){},mount(){}}}};new Function("Vue","ElementPlus","dayjs",code)(Vue,{},()=> "date-value");return component; }

test("module-local exports retain same-named defaults and named bindings",t=>{
  const root=project(t);
  write(root,"src/a.ts",'export const label = "A";\nconst config = {title:"A"};\nexport default config;\nexport async function load() { return label; }');
  write(root,"src/b.ts",'export const label = "B";\nconst config = {title:"B"};\nexport default config;');
  app(root,'import First from "./src/a.ts";\nimport Second from "./src/b.ts";\nimport { label, load } from "./src/a.ts";\nimport date from "dayjs";\nexport default { setup() { return { First, Second, label, load, result:date() }; } };');
  pass("build.mjs",["--dir",root]);
  const actual=capture(root).setup();
  assert.deepEqual({first:actual.First.title,second:actual.Second.title,label:actual.label,date:actual.result},{first:"A",second:"B",label:"A",date:"date-value"});
  return actual.load().then(value=>assert.equal(value,"A"));
});

test("missing named exports and cyclic imports fail before delivery",t=>{
  const root=project(t);
  write(root,"src/a.ts","export const available = 1;");
  app(root,'import { missing } from "./src/a.ts";\nexport default { setup() { return { result:missing }; } };');
  let result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/has no export missing/);
  write(root,"src/a.ts",'import B from "./b.ts";\nexport default {B};');
  write(root,"src/b.ts",'import A from "./a.ts";\nexport default {A};');
  app(root,'import A from "./src/a.ts";\nexport default { setup() { return { result:A }; } };');
  result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/Circular imports/);
});

test("project allocation preserves existing files and copies resources independently",t=>{
  const root=temp(t);
  const first=pass("init.mjs",["--legacy-layout","--artifact-folder",root,"--name","demo"]);
  const second=pass("init.mjs",["--legacy-layout","--artifact-folder",root,"--name","demo"]);
  assert.match(first,/SCAFFOLD_DIR:.*demo\n/);assert.match(second,/SCAFFOLD_DIR:.*demo-2\n/);
  const assets=path.join(root,"demo/assets");assert.equal(fs.lstatSync(assets).isSymbolicLink(),false);
  write(path.join(root,"demo"),"sentinel.txt","user content");
  const result=run("init.mjs",["--legacy-layout","--project-dir",path.join(root,"demo")]);
  assert.notEqual(result.status,0);assert.equal(fs.readFileSync(path.join(root,"demo/sentinel.txt"),"utf8"),"user content");
});

test("asset dry run is read-only; copies dependencies and preserves modified files",t=>{
  const root=project(t),manifest=fs.readFileSync(path.join(root,"hota-project.json"),"utf8");
  pass("copy-assets.mjs",["--dir",root,"--assets","first-level-page","--check"]);
  assert.equal(fs.existsSync(path.join(root,"src/views/first-level-page")),false);
  assert.equal(fs.readFileSync(path.join(root,"hota-project.json"),"utf8"),manifest);
  pass("copy-assets.mjs",["--dir",root,"--assets","first-level-page"]);
  assert.equal(fs.existsSync(path.join(root,"src/components/aside-block/index.vue")),true);
  const modified="<!-- user adaptation -->\n"+fs.readFileSync(path.join(root,"src/views/first-level-page/index.vue"),"utf8");
  write(root,"src/views/first-level-page/index.vue",modified);
  const result=run("copy-assets.mjs",["--dir",root,"--assets","first-level-page"]);
  assert.notEqual(result.status,0);assert.match(result.stderr,/ASSET_CONFLICT/);assert.equal(fs.readFileSync(path.join(root,"src/views/first-level-page/index.vue"),"utf8"),modified);
});

test("verify detects modified source and modified runtime assets",t=>{
  const root=project(t);
  pass("build.mjs",["--dir",root]);pass("verify-build.mjs",["--dir",root]);
  const original=fs.readFileSync(path.join(root,"app.vue"),"utf8");
  write(root,"app.vue",original+"\n<!-- changed -->");
  let result=run("verify-build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/STALE_BUILD/);
  write(root,"app.vue",original);pass("build.mjs",["--dir",root]);
  fs.appendFileSync(path.join(root,"assets/style/theme.css"),"\n/* changed */");
  result=run("verify-build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/STALE_BUILD/);
});

test("size tokens with underscores are available in project CSS",t=>{
  const root=project(t);
  const template='<div class="size-test">{{ result }}</div>';
  const source='export default { setup() { return {result:1}; } };';
  app(root,source,template,".size-test { height: var(--size_level16); }");
  pass("build.mjs",["--dir",root]);
  app(root,source,template,".size-test { height: var(--size_level51); }");
  const missing=run("build.mjs",["--dir",root]);
  assert.notEqual(missing.status,0);
  assert.match(missing.stdout+missing.stderr,/unknown token var\(--size_level51\)/);
});

test("unsupported Element Plus components are excluded from HOTA project builds",t=>{
  const root=project(t);
  for (const tag of ["el-color-picker", "el-color-picker-panel", "el-rate", "el-time-select", "el-calendar", "el-descriptions", "el-descriptions-item", "el-result", "el-popconfirm", "el-card"]) {
    app(root,"export default {};", "<"+tag+" />");
    const result=run("build.mjs",["--dir",root]);
    assert.notEqual(result.status,0);
    assert.ok(result.stderr.includes("excluded from HOTA component library: "+tag),result.stderr);
  }
  app(root, "export default {};", '<ul v-infinite-scroll="loadMore"></ul>');
  const directive = run("build.mjs", ["--dir",root]);
  assert.notEqual(directive.status,0);
  assert.ok(directive.stderr.includes("excluded from HOTA component library: v-infinite-scroll"),directive.stderr);
  for (const name of ["ElColorPicker","ElColorPickerPanel","ElRate","ElTimeSelect","ElCalendar","ElInfiniteScroll","ElDescriptions","ElDescriptionsItem","ElResult","ElPopconfirm","ElCard"]) {
    app(root,'import { '+name+' } from "element-plus";\nexport default { components: { '+name+' } };',"<div />");
    const result=run("build.mjs",["--dir",root]);
    assert.notEqual(result.status,0);
    assert.ok(result.stderr.includes("excluded from HOTA component library: "+name),result.stderr);
  }
});

test("unknown tokens, unknown icons and missing local images block build",t=>{
  const root=project(t);
  app(root,"export default { setup() { return {result:1}; } };","<div>{{ result }}</div>",".test-root { color: var( --hota-nonexistent); }");
  let result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/unknown token/);
  app(root,'import { Icon } from "./assets/shared/icon.js";\nexport default { components:{Icon} };','<Icon name="not-a-real-hota-icon" />');
  result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/not found in Lucide/);
  app(root,"export default {};",'<el-unknown-hota />');
  result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/unknown Element Plus component/);
  app(root,"export default {};",'<img src="./assets/uploads/missing.png" alt="missing" />');
  result=run("build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/Missing local resource/);
});

test("component errors cannot be mistaken for a passing stub mount",t=>{
  const root=project(t);
  app(root,"export default { setup() { return {}; } };","<div>{{ missing.method() }}</div>");
  pass("build.mjs",["--dir",root]);
  const result=run("verify-build.mjs",["--dir",root]);assert.notEqual(result.status,0);assert.match(result.stdout+result.stderr,/component error|Runtime error/);
});

test("all reusable assets combine with service data in an actual Vue/EP mount",t=>{
  const parent=temp(t),root=path.join(parent,"combined-demo");
  createDemo(root);
  const output=pass("verify-build.mjs",["--dir",root]);
  assert.match(output,/index.page.html verified/);
  assert.match(output,/BROWSER: not-run/);
});

test("delivery remains valid after source project is moved away",t=>{
  const root=project(t),parent=path.dirname(root),out=path.join(parent,"delivered");
  pass("build.mjs",["--dir",root]);pass("package.mjs",["--dir",root,"--out",out]);
  fs.renameSync(root,path.join(parent,"source-moved"));
  pass("verify-build.mjs",["--dir",out]);
  assert.equal(fs.lstatSync(path.join(out,"assets")).isSymbolicLink(),false);
  assert.equal(fs.existsSync(path.join(out,"delivery-info.json")),true);
});

test("IPv6 compressed values expand without moving the final address groups",()=>{
  assert.deepEqual(expandIpv6("2001:db8::1"),["2001","db8","0","0","0","0","0","1"]);
  assert.deepEqual(expandIpv6("::"),Array(8).fill("0"));
  assert.equal(expandIpv6("2001::db8::1"),null);
  assert.equal(isValidAddress("192.168.1.256"),false);
  assert.equal(isValidAddress("00:1A:2B:3C:4D:5E","mac"),true);
});

function iconRuntime(options,fetchImpl) {
  let source=fs.readFileSync(path.join(scripts,"preview/assets/shared/icon.js"),"utf8").replace(/^import[^\n]*;\r?\n/gm,"").replace(/^export (?=const )/gm,"");
  return new Function("h","fetch","__HOTA_ICON_OPTIONS__","LUCIDE",source+"\nreturn { Icon, ensurePlus };")((tag,props,children)=>({tag,props,children}),fetchImpl,options,{search:[["circle",{cx:10,cy:10,r:5}]]});
}
test("local icons render while online probe is pending, and default mode performs no fetch",async()=>{
  let calls=0;
  const local=iconRuntime({online:false},()=>{calls++;return new Promise(()=>{});});
  assert.equal(await local.ensurePlus(),false);assert.equal(calls,0);
  const online=iconRuntime({online:true},()=>new Promise(()=>{}));
  const rendered=online.Icon.render.call({src:"",plus:null,name:"search",resolvedSize:"1rem",strokeWidth:2,color:"",cursorStyle:null});
  assert.equal(rendered.tag,"svg");
});

test("unresponsive online icon requests reach the bounded local fallback",async()=>{
  const runtime=iconRuntime({online:true,timeoutMs:50},()=>new Promise(()=>{}));
  const start=Date.now();assert.equal(await runtime.ensurePlus(),false);assert.ok(Date.now()-start<1000);
});

test("strict asset plan rejects missing plan, wrong variant, raw control and unused import",t=>{
  const dir=temp(t),root=path.join(dir,"strict");
  pass("init.mjs",["--legacy-layout","--project-dir",root,"--require-asset-plan"]);
  const build=()=>run("build.mjs",["--dir",root]);
  const expectFail=(pattern)=>{const r=build();assert.notEqual(r.status,0);assert.match(r.stderr,pattern);};
  const plan=(guide)=>write(root,"hota-asset-plan.json",JSON.stringify({schemaVersion:1,items:[{role:"结果区",guide,in:"app.vue"}]}));
  expectFail(/缺少 hota-asset-plan/);
  plan("button");
  app(root,"export default {}","<button>创建</button>");
  expectFail(/未找到 button/);
  app(root,"export default {}","<el-button>创建</el-button>");
  pass("build.mjs",["--dir",root]);
  pass("verify-build.mjs",["--dir",root]);
  pass("copy-assets.mjs",["--dir",root,"--assets","card-block"]);
  plan("tabbed-device-table-card");
  app(root,'import Card from "./src/components/card-block/device-table-card.vue";\nexport default { components: { Card } };',"<Card />");
  expectFail(/未找到 tabbed-device-table-card/);
  const script='import Card from "./src/components/card-block/tabbed-device-table-card.vue";\nexport default { components: { Card } };';
  app(root,script,"<main><!-- <Card /> -->设备</main>");
  expectFail(/未找到 tabbed-device-table-card/);
  app(root,script,"<Card />");
  pass("build.mjs",["--dir",root]);
  const out=path.join(dir,"delivery");
  pass("package.mjs",["--dir",root,"--out",out]);
  assert.ok(fs.existsSync(path.join(out,"hota-asset-plan.json")));
  pass("verify-build.mjs",["--dir",out]);
  fs.appendFileSync(path.join(root,"hota-asset-plan.json"),"\n");
  assert.match(run("verify-build.mjs",["--dir",root]).stderr,/STALE_BUILD/);
});

test("a copied page pattern and card block build and mount together",t=>{
  const root=project(t);
  pass("copy-assets.mjs",["--dir",root,"--assets","first-level-page,card-group"]);
  write(root,"hota-asset-plan.json",JSON.stringify({schemaVersion:1,items:[
    {role:"page shell",guide:"first-level-page",in:"app.vue"},
    {role:"statistics tabs",guide:"device-statistic-tabs",in:"app.vue"},
  ]}));
  const script = `
import FirstLevelPage from "./src/views/first-level-page/index.vue";
import CardGroup from "./src/components/card-group/index.vue";
import DeviceTableCard from "./src/components/card-block/device-table-card.vue";
export default { components:{FirstLevelPage,CardGroup,DeviceTableCard}, setup(){
  return { activeTab:"online", tabs:[{id:"online",label:"在线设备",records:[{id:1,name:"网关 01",location:"台北机房",status:"在线"}]}] };
} };`;
  app(root,script,`<FirstLevelPage title="设备总览">
    <CardGroup :model-value="activeTab" :tabs="tabs">
      <template #default="{ tab }"><DeviceTableCard :records="tab.records" /></template>
    </CardGroup>
  </FirstLevelPage>`);
  const build = ["--dir",root,"--require-asset-plan"];
  assert.match(pass("build.mjs",build),/static references 2/);
  pass("verify-build.mjs",["--dir",root]);
  app(root,script,'<FirstLevelPage title="设备总览"><p>普通内容</p></FirstLevelPage>');
  assert.match(run("build.mjs",build).stderr,/未找到 device-statistic-tabs/);
});

test("curated icon builds include registered glyphs and assets, reject missing registrations and require dynamic IDs",t=>{
  const root=project(t);
  const catalog="assets/icons/catalog.json";
  const src='import { Icon } from "./assets/shared/icon.js";\nexport default { components:{Icon}, setup(){return {chosen:"search"};} };';
  app(root,src,'<main><Icon name="server-filled" /><Icon name="brand-hota-server" /></main>');
  assert.match(pass("build.mjs",["--dir",root]),/brand-hota-server.*server-filled/);
  const bundle=fs.readFileSync(path.join(root,"index.page.html"),"utf8");
  assert.match(bundle,/HOTA_ICON_DEFINITIONS/);
  pass("verify-build.mjs",["--dir",root]);
  app(root,src,'<Icon name="arrow-left" />');
  assert.match(run("build.mjs",["--dir",root]).stderr,/not found in HOTA icon library/);
  app(root,src,'<Icon :name="chosen" />');
  assert.match(run("build.mjs",["--dir",root]).stderr,/dynamic icons require explicit/);
  const config=JSON.parse(fs.readFileSync(path.join(root,"hota-project.json"),"utf8"));
  config.icons.include=["search"];write(root,"hota-project.json",JSON.stringify(config));
  pass("build.mjs",["--dir",root]);pass("verify-build.mjs",["--dir",root]);
  fs.rmSync(path.join(root,"assets/icons/hota-server-logo.png"));
  assert.match(run("build.mjs",["--dir",root]).stderr,/Missing registered icon file/);
  // Legacy projects keep their old embedded icon table and uncurated list.
  fs.copyFileSync(path.join(scripts,"preview/assets/icons/hota-server-logo.png"),path.join(root,"assets/icons/hota-server-logo.png"));
  fs.rmSync(path.join(root,catalog));
  app(root,src,'<Icon name="arrow-left" />');
  pass("build.mjs",["--dir",root]);
  assert.match(fs.readFileSync(path.join(root,"index.page.html"),"utf8"),/const LUCIDE =/);
});

test("new projects assemble bilingual pages and package the HOTA offline entry", t => {
  const folder = temp(t);
  pass("init.mjs", [folder, "device-list", "--i18n"]);
  const root = path.join(folder, "device-list");
  const pagePath = "src/pages/DeviceList/index.vue";
  const starter = fs.readFileSync(path.join(root,pagePath), "utf8");
  write(root,pagePath,starter
    .replace("</main>", '<ElButton :icon="Search">{{ total }}</ElButton></main>')
    .replace('export default { setup() { return useI18n(); } };', `
import { ref, onMounted } from "vue";
import { Search } from "@element-plus/icons-vue";
import { getDeviceList } from "../../api/demo.js";
export default {
  setup() {
    const total = ref(0);
    onMounted(async () => { total.value = (await getDeviceList()).total; });
    return { ...useI18n(), Search, total };
  },
};
`));
  const build = () => pass("build.mjs", ["--dir",root]);
  assert.match(build(), /HM_SYMBOL: 0 \| ELEMENT_PLUS: 1/);
  assert.match(pass("verify-build.mjs",["--dir",root]), /ElementPlus 2\.13\.1 loaded/);
  write(root,"public/icons/hm-symbol/Search.light.svg",'<svg xmlns="http://www.w3.org/2000/svg"><circle r="4"/></svg>');
  assert.match(build(), /HM_SYMBOL: 1 \| ELEMENT_PLUS: 0/);
  assert.match(pass("package.mjs",["--dir",root]), /index\.hotal\.html/);
  assert.ok(fs.existsSync(path.join(root+"-delivery","public/library/element-plus.full.min.js")));
});

test("business search phrases rank the intended HOTA asset first", async () => {
  const { assetSearchScore } = await import("../gallery/template/src/views/asset-search.ts");
  const { readProductAssetGuides } = await import("../gallery/data.mjs");
  const guides = readProductAssetGuides(fileURLToPath(new URL("../../references/product-assets/", import.meta.url)));
  const assets = [...guides.values()].map(guide => ({
    id: guide.id,
    label: guide.name,
    english: guide.english,
    route: guide.preview.slice(1),
    keywords: guide.keywords,
    description: [guide.when, guide.api].join(" "),
  }));
  const cases = {
    "批量删除": "device-table-card",
    "确认批量删除": "dialog",
    "按区域筛选设备": "advanced-filter",
    "多条件筛选": "advanced-filter",
    "按设备代码搜索": "search-input",
    "查看单台设备的详情": "device-detail-drawer",
    "点击设备行查看详情": "device-detail-drawer",
    "列表打开详情抽屉": "device-detail-drawer",
    "从二级页面进入独立详情": "third-level-page",
    "两级面包屑页面": "second-level-page",
    "从主导航直接进入模块": "first-level-page",
    "统计卡片切换表格": "device-statistic-tabs",
    "左树右表": "device-group-columns",
    "文字页签切换表格": "tabbed-device-table-card",
    "详情概览日志切换": "tabs",
    "分步配置": "step-task",
    "只展示步骤": "steps",
    "按时间看处理记录": "timeline",
    "自由输入并联想": "autocomplete",
    "从固定列表选中状态": "select",
    "下拉树选择组织节点": "tree-select",
    "先选区域再选机房": "cascader",
    "普通分页表格": "table",
    "大量记录连续滚动": "table-v2",
    "保存成功短提示": "message",
    "后台任务完成通知": "notification",
    "页面持续显示警告": "alert",
    "表格刷新时显示加载遮罩": "loading",
    "首次加载列表占位": "skeleton",
    "表格加载失败重试": "content-state",
  };
  for (const [phrase, expected] of Object.entries(cases)) {
    const ranked = assets.map(asset => ({ id: asset.id, score: assetSearchScore(asset, [phrase]) }))
      .filter(asset => asset.score > 0)
      .sort((a, b) => b.score - a.score);
    assert.equal(ranked[0]?.id, expected, phrase);
    assert.equal(ranked[0]?.score, 3, phrase);
    assert.ok((ranked[1]?.score ?? 0) < ranked[0].score, "Ambiguous first result: " + phrase);
  }
});

test("new dynamic device groups apply their chosen rule within the selected region", async () => {
  const { devicesInGroup, groupDeviceRecords } = await import("../gallery/template/src/api/group-devices.ts");
  const group = { id:"dynamic-new", region:"台北机房" };
  const online = devicesInGroup(groupDeviceRecords,{ ...group, rule:"online-switches" });
  assert.ok(online.length > 0);
  assert.ok(online.every(row => row.location === group.region && row.name.startsWith("交换机") && row.status === "在线"));
  const recent = devicesInGroup(groupDeviceRecords,{ ...group, rule:"recently-active" });
  assert.ok(recent.length > 0);
  assert.ok(recent.every(row => row.location === group.region && row.lastActiveAt >= "2026-12-02"));
  assert.deepEqual(devicesInGroup(groupDeviceRecords,{ ...group,id:"static-new" }), []);
});
