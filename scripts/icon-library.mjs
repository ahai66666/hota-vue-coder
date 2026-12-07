import fs from "node:fs";
import path from "node:path";
import { assertNoLinks } from "./project.mjs";

const iconId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const tags = new Set(["path","circle","rect","ellipse","line","polyline","polygon"]);
const svgAttrs = new Set(["d","cx","cy","r","rx","ry","x","y","width","height","x1","x2","y1","y2","points","class","fill","fill-rule","clip-rule","stroke","stroke-width","stroke-linecap","stroke-linejoin","opacity","transform"]);
function validAttrs(attrs) {
  return attrs && typeof attrs === "object" && !Array.isArray(attrs) && Object.entries(attrs).every(([key,value]) =>
    svgAttrs.has(key) && (typeof value === "number" ? Number.isFinite(value) : typeof value === "string" && !/url\s*\(|[<>]/i.test(value)));
}
export function readIconLibrary(assets) {
  const dir = path.join(assets,"icons");
  const file = path.join(dir,"catalog.json");
  assertNoLinks(assets,file);
  const raw = JSON.parse(fs.readFileSync(path.join(assets,"library/lucide-icon-nodes.json"),"utf8"));
  if (!fs.existsSync(file)) return { raw, entries: null }; // previous project snapshots
  const catalog = JSON.parse(fs.readFileSync(file,"utf8"));
  if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.icons) || !catalog.icons.length) throw Error("Invalid HOTA icon catalog");
  const entries = new Map();
  for (const row of catalog.icons) {
    if (!row || typeof row.id !== "string" || !iconId.test(row.id) || entries.has(row.id) || !row.label?.trim() || !row.category?.trim()) {
      throw Error("Invalid or duplicate HOTA icon ID: " + row?.id);
    }
    if (row.aliases !== undefined && (!Array.isArray(row.aliases) ||
      row.aliases.some(alias => typeof alias !== "string" || !alias.trim()))) {
      throw Error("Invalid HOTA icon aliases: " + row.id);
    }
    if (row.kind === "lucide") {
      if (!Object.hasOwn(raw,row.id)) throw Error("Missing local Lucide geometry for " + row.id);
    } else if (row.kind === "glyph") {
      if (!validAttrs(row.attrs ?? {}) || (row.viewBox && !/^-?\d+(?:\.\d+)?(?: +-?\d+(?:\.\d+)?){3}$/.test(row.viewBox)) ||
        !Array.isArray(row.nodes) || !row.nodes.length || !row.nodes.every(node => Array.isArray(node) && tags.has(node[0]) && validAttrs(node[1]))) {
        throw Error("Invalid HOTA icon geometry: " + row.id);
      }
    } else if (row.kind === "file") {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:svg|png)$/.test(row.file)) throw Error("Invalid icon filename: " + row.id);
      const image = path.join(dir,row.file);
      assertNoLinks(dir,image);
      if (!fs.existsSync(image) || !fs.statSync(image).isFile()) throw Error("Missing registered icon file: " + row.file);
    } else throw Error("Unknown HOTA icon kind: " + row.id);
    entries.set(row.id,row);
  }
  return { raw, entries };
}
