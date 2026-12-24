#!/usr/bin/env node
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { createReadStream, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureEnvironment } from "./environment.mjs";
import { listFiles } from "./project.mjs";
import { readIconLibrary } from "./icon-library.mjs";
import { writeGalleryData } from "./gallery/data.mjs";

import { assetDirectories as productAssets } from "./asset-directories.mjs";

ensureEnvironment();
const scripts = path.dirname(fileURLToPath(import.meta.url));
const skill = path.dirname(scripts);
const gallery = path.join(scripts, "gallery");
const template = path.join(gallery, "template");
const catalogFile = path.join(skill, "references/asset-catalog.json");
const args = process.argv.slice(2);
const check = args.length === 1 && args[0] === "--check";
const output = args.length === 2 && args[0] === "--out" && args[1].trim()
  ? path.resolve(args[1])
  : null;
const validArgs = args.length === 0 || check || Boolean(output) || (args.length === 2 && args[0] === "--port");
const port = !output && !check && args.length ? Number(args[1]) : 4173;
if (!validArgs || !Number.isInteger(port) || port < 1024 || port > 65535) {
  throw new Error("Usage: node preview-components.mjs [--port 1024-65535 | --check | --out <directory>]");
}

const temp = mkdtempSync(path.join(tmpdir(), "hota-gallery-"));
process.on("exit", () => rmSync(temp, { recursive: true, force: true }));
const folders = [gallery, ...productAssets, path.join(scripts, "preview/assets")];
const samples = new Set();
let revision = 0;
let current;
let lastAttempt = "";
let buildError = "";
let building = false;
let timer;
let stopped = false;

function fingerprint() {
  const files = [...folders.flatMap(listFiles), catalogFile, ...["init.mjs","build.mjs","copy-assets.mjs","project.mjs","icon-library.mjs","preview-icons.mjs"].map(file => path.join(scripts,file))];
  return files.map(file => {
    const stat = statSync(file, { bigint: true });
    return file + ":" + stat.size + ":" + stat.mtimeNs + ":" + stat.ctimeNs;
  }).join("\n");
}

function run(file, ...args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(scripts,file), ...args], { stdio: ["ignore","pipe","pipe"] });
    let output = "";
    function append(chunk) { output = (output + chunk).slice(-12000); }
    child.stdout.on("data", append);
    child.stderr.on("data", append);
    child.on("error", reject);
    child.on("close", code => {
      if (code === 0) resolve();
      else reject(new Error(file + " failed\n" + output));
    });
  });
}

async function buildGallery() {
  const nextRevision = Math.max(Date.now(),revision + 1);
  const next = path.join(temp, "build-" + nextRevision);
  try {
    const catalog = JSON.parse(readFileSync(catalogFile,"utf8")).assets;
    samples.clear();
    for (const item of catalog) samples.add(item.id);
    const assets = catalog.filter(item => item.kind !== "builtin").map(item => item.id);
    await run("init.mjs","--legacy-layout","--project-dir",next);
    if (assets.length) await run("copy-assets.mjs","--dir",next,"--assets",assets.join(","));
    cpSync(template, next, { recursive: true });
    const projectFile = path.join(next,"hota-project.json");
    const project = JSON.parse(readFileSync(projectFile,"utf8"));
    project.icons.include = [...readIconLibrary(path.join(next,"assets")).entries.keys()];
    writeFileSync(projectFile,JSON.stringify(project,null,2)+"\n");
    writeGalleryData(next, catalog, samples, productAssets);
    await run("preview-icons.mjs","--module",path.join(next,"src/views/icon-library/data.ts"));
    await run("build.mjs","--dir",next);
    await run("verify-build.mjs","--dir",next);
    await run("preview-icons.mjs","--out",path.join(next,"icon-library.html"));
    const html = readFileSync(path.join(next,"index.page.html"),"utf8");
    writeFileSync(path.join(next,"live.html"),html.replace("</body>",
      '<script src="/reload.js" data-revision="' + nextRevision + '"></script></body>'
    ));
    const old = current;
    current = next;
    revision = nextRevision;
    if (old) rmSync(old,{recursive:true,force:true});
    console.log("HOTA gallery updated (" + revision + ")");
  } catch (error) {
    rmSync(next,{recursive:true,force:true});
    throw error;
  }
}

function writeOfflinePreview() {
  const entry = path.join(output, "index.hotal.html");
  const html = readFileSync(path.join(current, "index.page.html"), "utf8")
    .replace("<title>HOTA 页面</title>", "<title>HOTA 组件预览</title>");
  mkdirSync(output, { recursive: true });
  cpSync(path.join(current, "assets"), path.join(output, "assets"), { recursive: true });
  writeFileSync(entry, html);
  console.log("HTML_PATH: " + entry);
}

async function refresh() {
  if (building || stopped) return;
  building = true;
  try {
    const stamp = fingerprint();
    if (stamp === lastAttempt) return;
    lastAttempt = stamp;
    await buildGallery();
    buildError = "";
  } catch (error) {
    const message = String(error.message || error);
    if (message !== buildError) console.error(message);
    buildError = message;
  } finally {
    building = false;
  }
}

const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".woff2":"font/woff2", ".svg":"image/svg+xml", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".png":"image/png", ".webp":"image/webp", ".ico":"image/x-icon" };
const server = createServer((req,res) => {
  res.setHeader("Cache-Control","no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  if (!["GET","HEAD"].includes(req.method)) { res.writeHead(405).end(); return; }
  if (req.headers.host !== "127.0.0.1:" + port) { res.writeHead(403).end(); return; }
  let route;
  try { route = decodeURIComponent(new URL(req.url,"http://127.0.0.1").pathname); }
  catch { res.writeHead(400).end(); return; }
  if (route === "/status" || route === "/reload.js") {
    const status = route === "/status";
    res.writeHead(200,{"Content-Type":status?types[".json"]:types[".js"]});
    res.end(req.method === "HEAD" ? undefined : status ? JSON.stringify({revision,error:buildError}) : readFileSync(path.join(gallery,"reload.js")));
    return;
  }
  const isEntry = route === "/" || route === "/index.page.html";
  const isIconLibrary = route === "/icon-library.html";
  if (!isEntry && !isIconLibrary && !route.startsWith("/assets/")) { res.writeHead(404).end(); return; }
  if (!current) {
    res.writeHead(503,{"Content-Type":"text/plain; charset=utf-8","Refresh":"2"});
    res.end(buildError || "正在生成 HOTA 组件预览…");
    return;
  }
  const page = isEntry ? "live.html" : isIconLibrary ? "icon-library.html" : null;
  const root = page ? current : path.join(current,"assets");
  const target = page ? path.join(root,page) : path.resolve(root, route.slice("/assets/".length));
  if (!target.startsWith(root + path.sep)) { res.writeHead(404).end(); return; }
  let stat;
  try { stat = statSync(target); }
  catch { res.writeHead(404).end(); return; }
  if (!stat.isFile()) { res.writeHead(404).end(); return; }
  res.writeHead(200,{"Content-Type":types[path.extname(target)] || "application/octet-stream", "Content-Length":stat.size});
  if (req.method === "HEAD") { res.end(); return; }
  const stream = createReadStream(target);
  stream.on("error", () => res.destroy());
  stream.pipe(res);
});
server.on("error", error => {
  console.error(error.code === "EADDRINUSE" ? "Preview port " + port + " is in use. Choose another with --port." : error.message);
  process.exitCode = 1;
});
if (output) {
  await buildGallery();
  writeOfflinePreview();
} else if (check) await buildGallery();
else server.listen(port,"127.0.0.1", () => {
  console.log("HOTA component preview: http://127.0.0.1:" + port + "/");
  void refresh();
  timer = setInterval(refresh,1000);
});
for (const signal of ["SIGINT","SIGTERM"]) process.once(signal,() => {
  stopped = true;
  clearInterval(timer);
  if (server.listening) server.close();
  server.closeAllConnections();
});
