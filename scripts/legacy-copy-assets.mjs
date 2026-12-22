#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertNoLinks, readProject, hash } from "./project.mjs";
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(skill,"references/asset-catalog.json"),"utf8"));
const args = process.argv.slice(2);
function option(name) { const i=args.indexOf(name); if(i<0)return undefined; if(!args[i+1]||args[i+1].startsWith("--"))throw new Error("Missing "+name); return args[i+1]; }
try {
  for(let i=0;i<args.length;i++){if(["--list","--check"].includes(args[i]))continue;if(["--dir","--assets"].includes(args[i])){i++;continue;}throw new Error("Unknown option "+args[i]);}
  if(args.includes("--list")) {
    console.log(JSON.stringify(catalog,null,2));
  } else {
    if(!option("--dir")||!option("--assets"))throw new Error("Usage: --dir <project> --assets <id,id> [--check]");
    const root=fs.realpathSync(path.resolve(option("--dir"))), project=readProject(root);
    const ids=option("--assets").split(",");
    if(ids.some(id=>!id)||new Set(ids).size!==ids.length)throw new Error("Duplicate or empty asset ID");
    const selected=new Map();
    const runtimeAssets = new Map();
    const visiting = new Set();
    function select(id, pathIds = []) {
      if (visiting.has(id)) throw new Error("ASSET_CYCLE: " + [...pathIds, id].join(" -> "));
      if (selected.has(id) || runtimeAssets.has(id)) return;
      const asset = catalog.assets.find(item => item.id === id);
      if (!asset) throw new Error("Unknown asset: " + id);
      if (asset.kind === "builtin") {
        runtimeAssets.set(id, asset);
        return;
      }
      const installed = project.installedAssets.find(item => item.id === id);
      if (installed && Number(installed.version.split(".")[0]) > Number(asset.version.split(".")[0])) {
        throw new Error("ASSET_VERSION: refusing downgrade of " + id);
      }
      visiting.add(id);
      for (const dep of asset.dependencies) select(dep, [...pathIds, id]);
      visiting.delete(id);
      selected.set(id,asset);
    }
    ids.forEach(id => select(id));
    if ((selected.has("header-block") || selected.has("card-block")) && !fs.existsSync(path.join(root,"assets/icons/catalog.json"))) {
      throw new Error("HOTA_ICON_SNAPSHOT_REQUIRED: initialize a HOTA 0.3+ project or deliberately migrate its icon runtime before updating these assets.");
    }
    const plans=[];
    for(const asset of selected.values())for(const file of asset.files){
      const source=path.resolve(skill,file.source),target=path.resolve(root,file.target);
      assertNoLinks(skill,source);assertNoLinks(root,target);
      const bytes=fs.readFileSync(source),sha256=hash(bytes);
      if(fs.existsSync(target)&&hash(fs.readFileSync(target))!==sha256)throw new Error("ASSET_CONFLICT: preserved modified file "+file.target+"; inspect differences and merge deliberately");
      plans.push({asset,icons:file.icons,source,target,path:file.target,sha256,bytes,existing:fs.existsSync(target)});
    }
    if(!args.includes("--check")){
      for(const plan of plans)if(!plan.existing){fs.mkdirSync(path.dirname(plan.target),{recursive:true});assertNoLinks(root,plan.target);fs.writeFileSync(plan.target,plan.bytes,{flag:"wx"});}
      for(const asset of selected.values()){
        const entry={id:asset.id,version:asset.version,files:plans.filter(plan=>plan.asset.id===asset.id).map(plan=>({path:plan.path,sha256:plan.sha256,...(plan.icons ? {icons:plan.icons} : {})}))};
        const i=project.installedAssets.findIndex(item=>item.id===asset.id);
        if(i<0)project.installedAssets.push(entry);else project.installedAssets[i]=entry;
      }
      fs.writeFileSync(path.join(root,"hota-project.json"),JSON.stringify(project,null,2)+"\n");
    }
    console.log("RESULT: OK\nMODE: "+(args.includes("--check")?"check (no writes)":"copy"));
    for (const asset of runtimeAssets.values()) {
      const runtime = asset.runtimeTag || asset.runtimeExport || asset.runtimeDirective || asset.id;
      console.log("RUNTIME: " + asset.id + " -> " + runtime);
    }
    for(const plan of plans)console.log((plan.existing?"REUSED: ":"PLANNED/COPIED: ")+plan.asset.id+" -> "+plan.path);
  }
} catch(error){console.error("RESULT: FAIL | "+error.message);process.exitCode=1;}
