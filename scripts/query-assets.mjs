import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { relative } from "node:path";
import { listFiles } from "./project.mjs";
import { ensureEnvironment } from "./environment.mjs";

// Node 22.13 supports stripping types but may not load .ts directly.
const source = new URL("./gallery/template/src/views/asset-search.ts", import.meta.url);
const { assetSearchScore } = await import(process.features.typescript ? source.href :
  "data:text/javascript;base64," + Buffer.from(ensureEnvironment()(readFileSync(source, "utf8"))).toString("base64"));

const root = fileURLToPath(new URL("../", import.meta.url));
const query = process.argv.slice(2).join(" ").trim().toLowerCase();
if (!query) {
  console.error("Usage: node scripts/query-assets.mjs <场景或资产 ID>");
  process.exit(1);
}
const terms = query.split(/\s+/);
const guides = listFiles(root + "references/product-assets").filter(p => p.endsWith(".json")).map(file => {
  const guide = JSON.parse(readFileSync(file, "utf8"));
  const score = assetSearchScore({
    label: guide.name, english: guide.english, keywords: guide.keywords,
    route: guide.preview.slice(1), description: [guide.when, guide.api].join(" "),
  }, terms);
  return { guide, score, path: relative(root, file).split("\\").join("/") };
});
const matches = guides.filter(item => item.score > 0).sort((a,b) => b.score - a.score);
const registry = new Map(JSON.parse(readFileSync(root + "references/asset-catalog.json", "utf8")).assets.map(asset => [asset.id, asset]));
const results = matches.slice(0, 4).map(({ guide: g, path, score }) => ({
  guide: g.id,
  entry: registry.get(g.assetId)?.files?.find(file => file.source === g.implementation?.source)?.target ?? registry.get(g.assetId)?.source?.replace(/^scripts\/preview\//, ""),
  dependencies: registry.get(g.assetId)?.dependencies, example: g.example,
  assetId: g.assetId ?? null, implementation: g.implementation, name: g.name, path, when: g.when, preview: g.preview,
  match: score >= 3 ? "名称或关键词" : score === 2.5 ? "业务场景" : "文本相关",
  related: g.related, avoid: g.avoid
}));
console.log(JSON.stringify({ query, results, ambiguous: matches.length > 1 && matches[0].score === matches[1].score,
  ...(!results.length && { fallback: "按入口、操作、结果拆分查询，参考 references/components_index.md" })
}, null, 2));
