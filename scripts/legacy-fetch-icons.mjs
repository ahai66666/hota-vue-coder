#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { assertNoLinks } from "./project.mjs";

// The generated preview embeds SVG as images and performs no network requests.
export async function resolveIconPlus(root, project, names, fetchIcons) {
  const cacheDir = resolve(root, "public/icons/hm-symbol");
  assertNoLinks(root, cacheDir);
  const result = {};
  const cachePaths = new Map(names.map(name => [name, resolve(cacheDir, name + ".light.svg")]));
  function cacheIcon(name, svg) {
    if (typeof svg !== "string" || !/^\s*<svg\b[\s\S]*<\/svg>\s*$/i.test(svg) || svg.length > 150_000) return false;
    result[name] = "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
    return true;
  }
  for (const [name, file] of cachePaths) {
    assertNoLinks(root, file);
    if (existsSync(file)) cacheIcon(name, readFileSync(file, "utf8"));
  }
  const missing = names.filter(name => !Object.hasOwn(result, name));
  if (!fetchIcons || !missing.length) return result;
  const base = String(project.icons?.baseUrl || "https://octo.hdesign.huawei.com").replace(/\/+$/, "");
  const timeout = Math.max(100, Math.min(15000, Number(project.icons?.timeoutMs) || 5000));
  async function request(method, params = {}) {
    const url = new URL(base + "/assetRepository/iconPlus/" + method);
    url.search = new URLSearchParams(params);
    const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    if (!response.ok) throw new Error("IconPlus HTTP " + response.status);
    return response.json();
  }
  try {
    const config = await request("getConfig");
    const style = config.style?.find(item => item.key === "border")?.value || config.style?.[0]?.value || "线性";
    const color = config.colors?.find(item => item.style === style)?.id || config.colors?.[0]?.id || "";
    const matches = await request("getIconInfo", { keyword: missing.join(","), topK: "5", source_id: "6", group_id: "74,77,93" });
    const picks = new Map();
    for (const group of [matches].flat()) {
      const name = missing.find(item => item.toLowerCase() === String(group.keyword).toLowerCase());
      if (!name) continue;
      const candidates = (group.icons || []).filter(icon => {
        const sources = [icon.sourceName, icon.groupName, icon.libraryName, icon.category];
        return icon.url && sources.some(source => typeof source === "string"
          && /^(?:hm\s*symbols?|harmonyos\s*symbols?|鸿蒙图标库(?:[ ·（(]+hm\s*symbols?[）)]?)?)$/i.test(source.trim()));
      });
      const icon = candidates.find(item => item.englishName?.toLowerCase() === name.toLowerCase())
        || candidates.sort((a,b) => (b.score || 0) - (a.score || 0))[0];
      if (icon) picks.set(name, icon);
    }
    if (!picks.size) {
      console.log("INFO  No verified HM Symbol matches; using Element Plus.");
      return result;
    }
    const items = [...picks.values()];
    const icons = await request("getIcon", {
      url: [...new Set(items.map(icon => icon.url))].join(","),
      size: "24", theme: "light", style, color, fileType: "svg",
      name: items.map(icon => icon.name).filter(Boolean).join(","),
      category: [...new Set(items.map(icon => icon.category).filter(Boolean))].join(","),
    });
    for (const [name, icon] of picks) {
      const svg = [icons].flat().find(item => item.url === icon.url)?.data;
      if (!cacheIcon(name, svg)) continue;
      mkdirSync(cacheDir, { recursive:true });
      const target = cachePaths.get(name);
      const temp = target + "." + randomUUID();
      writeFileSync(temp, svg, { flag:"wx" });
      renameSync(temp, target);
    }
  } catch {
    console.log("INFO  HM Symbol lookup unavailable; missing icons will use Element Plus.");
  }
  return result;
}


if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const child = spawnSync(process.execPath, [
    fileURLToPath(new URL("./build.mjs", import.meta.url)),
    ...process.argv.slice(2),
    "--icons-only",
  ], { stdio:"inherit" });
  process.exitCode = child.status ?? 1;
}
