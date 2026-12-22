#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ensureEnvironment } from "./environment.mjs";
import { readProject, previewName, verifyBuildInfo, listFiles, hash, slash } from "./project.mjs";
const args=process.argv.slice(2);
function option(name){const i=args.indexOf(name);if(i<0)return undefined;if(!args[i+1]||args[i+1].startsWith("--"))throw new Error("Missing "+name);return args[i+1];}
try {
  ensureEnvironment();
  for(let i=0;i<args.length;i+=2)if(!["--dir","--out"].includes(args[i]))throw new Error("Unknown option "+args[i]);
  if(!option("--dir"))throw new Error("Usage: package.mjs --dir <project> [--out <new-directory>]");
  const root=fs.realpathSync(path.resolve(option("--dir")));
  const project=readProject(root);verifyBuildInfo(root);
  const verify=spawnSync(process.execPath,[path.join(path.dirname(fileURLToPath(import.meta.url)),"verify-build.mjs"),"--dir",root],{encoding:"utf8",timeout:30000,maxBuffer:4*1024*1024});
  if(verify.status!==0)throw new Error("Preview did not pass verification: "+verify.stdout+" "+verify.stderr);
  const exact=option("--out");
  let out=exact?path.resolve(exact):root+"-delivery";
  if(exact&&fs.existsSync(out))throw new Error("PACKAGE_CONFLICT: existing output preserved: "+out);
  let suffix=2;
  while(!exact&&fs.existsSync(out))out=root+"-delivery-"+suffix++;
  const relative=path.relative(root,out);
  if(!relative.startsWith(".."+path.sep)&&relative!=="..")throw new Error("Delivery directory must be outside the source project");
  listFiles(root);
  fs.mkdirSync(out);
  for(const name of ["app.vue","app.css","src","assets","public","hota-project.json","hota-asset-plan.json","build-info.json",previewName(project),"HANDOFF.md"]){
    const source=path.join(root,name);if(fs.existsSync(source))fs.cpSync(source,path.join(out,name),{recursive:true,errorOnExist:true,force:false});
  }
  const shipped=listFiles(out).map(file=>({path:slash(path.relative(out,file)),sha256:hash(fs.readFileSync(file))}));
  fs.writeFileSync(path.join(out,"delivery-info.json"),JSON.stringify({schemaVersion:1,skill:"hota-vue-coder",files:shipped},null,2)+"\n",{flag:"wx"});
  verifyBuildInfo(out);
  console.log("RESULT: OK\nDELIVERY_DIR: "+out+"\nHTML_PATH: "+path.join(out,previewName(project))+"\nRESOURCES: independent copies\nBROWSER: not-run by package script");
} catch(error){console.error("RESULT: FAIL | "+error.message);process.exitCode=1;}
