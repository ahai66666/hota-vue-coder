#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import { readIconLibrary } from "./icon-library.mjs";

const bundled = fileURLToPath(new URL("./preview/assets/",import.meta.url));
const args=process.argv.slice(2);
if (!(args.length===1 && args[0]==="--list") && !(args.length===2 && ["--out","--module"].includes(args[0])) && args.length!==0) {
  throw Error("Usage: node preview-icons.mjs [--list | --out <file.html> | --module <file.ts>]");
}
const { raw, entries } = readIconLibrary(bundled);
const rows = [...entries.values()];
if (args[0] === "--list") {
  console.log(rows.map(row=>[row.id,row.category,row.label,row.usage || "", row.aliases?.join("、")].filter(Boolean).join("\t")).join("\n"));
  process.exit(0);
}
const escape = value => String(value).replace(/[&<>"']/g, char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const attrs = value => Object.entries(value).map(([k,v])=>k+'="'+escape(v)+'"').join(" ");
function artwork(row) {
  if (row.kind==="file") {
    const ext=path.extname(row.file);
    return {buffer:fs.readFileSync(path.join(bundled,"icons",row.file)),type:ext===".svg"?"image/svg+xml":"image/png",ext};
  }
  const color = {"dialog-info":"#1263d6","dialog-success":"#16854b","dialog-warning":"#a55e06","dialog-error":"#ba2837"}[row.id] || "#24282e";
  const defaults={xmlns:"http://www.w3.org/2000/svg",viewBox:row.viewBox||"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.5,"stroke-linecap":"round","stroke-linejoin":"round",color,...row.attrs};
  const nodes=(row.nodes||raw[row.id]).map(([name,shape])=>{
    const resolved=Object.fromEntries(Object.entries(shape).map(([k,v])=>[k,typeof v==="string"?v.replace("var(--dialog-status-fill, currentColor)",color).replace("var(--color-text-inverse, #fff)","#fff"):v]));
    return '<'+name+' '+attrs(resolved)+'/>';
  }).join("");
  return {buffer:Buffer.from('<svg '+attrs(defaults)+'>'+nodes+'</svg>'),type:"image/svg+xml",ext:".svg"};
}
if (args[0] === "--module") {
  const icons = rows.map(({id,label,category,usage,aliases,kind,file}) => {
    const {buffer,type,ext} = artwork(entries.get(id));
    return {id,label,category,usage,aliases,kind,file,ext,downloadUrl:"data:"+type+";base64,"+buffer.toString("base64")};
  });
  fs.writeFileSync(path.resolve(args[1]),"export const icons = "+JSON.stringify(icons,null,2)+";\n",{flag:"wx"});
  process.exit(0);
}
const categories=[...new Set(rows.map(row=>row.category))];
const counters=categories.map(cat=>'<option value="'+escape(cat)+'">'+escape(cat)+' · '+rows.filter(row=>row.category===cat).length+'</option>').join("");
const cards=rows.map(row=>{
  const {buffer,type,ext}=artwork(row);
  const src="data:"+type+";base64,"+buffer.toString("base64");
  return '<article data-category="'+escape(row.category)+'" data-keywords="'+escape([row.id,row.label,row.category,row.usage,...(row.aliases ?? [])].filter(Boolean).join(" "))+'"><div class="icon"><img src="'+src+'" alt=""></div><div class="meta"><small>'+escape(row.category)+'</small><h2>'+escape(row.label)+'</h2><code tabindex="0">'+escape(row.id)+'</code>'+(row.usage?'<p>'+escape(row.usage)+'</p>':'')+'</div><div class="actions"><button type="button" data-copy="'+escape(row.id)+'">复制 ID</button><a download="'+escape(row.id+ext)+'" href="'+src+'">下载'+ext.toUpperCase().slice(1)+'</a></div></article>';
}).join("\n");
const html='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HOTA 图标库</title><style>'+
':root{font:16px system-ui,sans-serif;color:#202632;background:#f5f7fa}*{box-sizing:border-box}body{margin:0}main{max-width:1180px;margin:auto;padding:clamp(20px,5vw,52px)}header{margin-bottom:24px}h1{margin:8px 0;font-size:clamp(28px,4vw,42px)}header p{color:#536178;line-height:1.55;margin:0}.eyebrow{font-size:12px;font-weight:700;letter-spacing:.12em;color:#1258b4}.toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:20px}input,select,button{font:inherit}input,select{border:1px solid #aab6c8;padding:9px 11px;border-radius:6px;background:white;color:#1e2838}input{min-width:200px;flex:1}#count{font-size:14px;color:#536178}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px}article{display:flex;flex-direction:column;gap:12px;background:white;padding:14px;border:1px solid #dbe3ef;border-radius:9px}article[hidden]{display:none}.icon{display:grid;place-items:center;width:46px;height:46px;background:#edf2f9;border-radius:7px}.icon img{width:27px;height:27px;object-fit:contain}.meta{flex:1}h2{font-size:16px;margin:4px 0}small,p{color:#536178}article p{margin:7px 0 0;font-size:13px;line-height:1.4}code{font-size:12px;overflow-wrap:anywhere}.actions{display:flex;gap:9px;align-items:center}.actions a,.actions button{border:1px solid #c5d2e5;border-radius:5px;padding:6px 8px;background:#fff;color:#124c9d;font-size:13px;text-decoration:none;cursor:pointer}.actions :is(a,button):hover{background:#edf4ff}:focus-visible{outline:2px solid #1b69d0;outline-offset:2px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'+
'</style></head><body><main><header><div class="eyebrow">HOTA · DESIGN ASSETS</div><h1>HOTA 图标库</h1><p>按用途查找，复制 ID 用于 HOTA；也可以下载单个源图形。此页无需联网。</p></header><div class="toolbar"><input id="q" type="search" aria-label="搜索名称、场景或 ID" placeholder="搜索名称、场景或 ID"><select id="category" aria-label="筛选图标分类"><option value="">全部分类</option>'+counters+'</select><span id="count" aria-live="polite">'+rows.length+' 个图标</span></div><div class="grid">'+cards+'</div><p id="empty" hidden>没有匹配的图标，试试更短的关键词。</p><div class="sr" id="status" role="status"></div></main>'+
'<script>const q=document.querySelector("#q"),category=document.querySelector("#category"),cards=[...document.querySelectorAll("article")];function filter(){let n=0;for(const card of cards){card.hidden=!(card.dataset.keywords.toLowerCase().includes(q.value.trim().toLowerCase())&&(!category.value||card.dataset.category===category.value));if(!card.hidden)n++;}document.querySelector("#count").textContent=n+" 个图标";document.querySelector("#empty").hidden=n>0;}q.addEventListener("input",filter);category.addEventListener("change",filter);document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);}catch{const s=getSelection(),r=document.createRange();r.selectNodeContents(b.closest("article").querySelector("code"));s.removeAllRanges();s.addRange(r);if(!document.execCommand("copy")){document.querySelector("#status").textContent="已选中，可手动复制";return;}}b.textContent="已复制";document.querySelector("#status").textContent="已复制 "+b.dataset.copy;setTimeout(()=>b.textContent="复制 ID",900);});</script></body></html>';
const out=path.resolve(args[1]||"hota-icon-library.html");
fs.writeFileSync(out,html,{encoding:"utf8",flag:"wx"});
console.log("HOTA_ICON_LIBRARY: "+out+" | "+rows.length+" icons");
