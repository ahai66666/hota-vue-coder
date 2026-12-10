import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
export const SKILL_VERSION = "0.4.0";
export const previewName = project => project.layout === "src" ? "index.hotal.html" : "index.page.html";
export const libraryDir = project => project.layout === "src" ? "public/library" : "assets/library";
export const hash = data => crypto.createHash("sha256").update(data).digest("hex");
export const slash = value => value.split(path.sep).join("/");
export function assertInside(root, target) {
  const relative = path.relative(root, target);
  if (relative.startsWith(".." + path.sep) || relative === ".." || path.isAbsolute(relative)) throw new Error("Path escapes project: " + target);
}
export function assertNoLinks(root, target) {
  assertInside(root, target);
  let current = root;
  for (const part of path.relative(root, target).split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    if (fs.existsSync(current) && fs.lstatSync(current).isSymbolicLink()) throw new Error("Linked resource is not portable: " + current);
  }
}
export function listFiles(root) {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a,b) => a.name.localeCompare(b.name))) {
      if (entry.name === "node_modules" || entry.name === ".git" || entry.name === ".DS_Store") continue;
      const file = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) throw new Error("Linked resource is not portable: " + file);
      if (entry.isDirectory()) walk(file);
      else if (entry.isFile()) files.push(file);
    }
  }
  if (fs.lstatSync(root).isSymbolicLink()) throw new Error("Linked directory is not portable: " + root);
  walk(root);
  return files;
}
export function sourceSnapshot(root) {
  const targets = ["app.vue", "app.css", "src", "assets", "public", "hota-project.json", "hota-asset-plan.json"];
  const files = targets.flatMap(name => {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) return [];
    return fs.statSync(file).isDirectory() ? listFiles(file) : [file];
  });
  return files.sort().map(file => {
    assertNoLinks(root, file);
    return { path: slash(path.relative(root, file)), sha256: hash(fs.readFileSync(file)) };
  });
}
export function readProject(root) {
  const file = path.join(root, "hota-project.json");
  assertNoLinks(root, file);
  const project = JSON.parse(fs.readFileSync(file, "utf8"));
  if (project.skill !== "hota-vue-coder" || project.schemaVersion !== 1) throw new Error("Not a supported HOTA project: " + root);
  return project;
}
export function verifyBuildInfo(root) {
  const infoPath = path.join(root, "build-info.json");
  assertNoLinks(root, infoPath);
  const info = JSON.parse(fs.readFileSync(infoPath, "utf8"));
  if (info.skill !== "hota-vue-coder" || info.schemaVersion !== 1) throw new Error("Invalid build-info.json");
  if (JSON.stringify(info.sources) !== JSON.stringify(sourceSnapshot(root))) throw new Error("STALE_BUILD: source or assets changed; run build before verify/package");
  if (hash(fs.readFileSync(path.join(root, previewName(readProject(root))))) !== info.htmlSha256) throw new Error("STALE_BUILD: preview HTML changed; rebuild from source");
  return info;
}
export function validateLocalResources(root, html) {
  const urls = [];
  for (const match of html.matchAll(/<(?:script|link|img|source|video|audio)\b[^>]*?\s(?:src|href|poster)\s*=\s*["']([^"']+)["']/gi)) urls.push(match[1]);
  for (const style of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    for (const match of style[1].matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)]+))\s*\)/gi)) urls.push(match[1] ?? match[2] ?? match[3]);
  }
  for (const url of urls) {
    if (/^(?:data:|blob:|https?:|#|\/\/)/i.test(url)) continue;
    const clean = decodeURIComponent(url.split(/[?#]/)[0]);
    if (!clean || clean.startsWith("#")) continue;
    const file = path.resolve(root, clean);
    assertNoLinks(root, file);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) throw new Error("Missing local resource: " + url);
  }
}
