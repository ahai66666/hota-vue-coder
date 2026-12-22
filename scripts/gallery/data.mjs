import { guideFiles } from "../asset-directories.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { excludedElementPlusComponents } from "../element-plus-policy.mjs";
import { listFiles } from "../project.mjs";

const colorName = /^--(?:color-|brand(?:-|$)|primary(?:-|$)|on-|surface(?:-|$)|inverse-|interactive-|text-|scrim$|divider$|selected$|focus-ring$|outline$|outline-variant$|(?:gray|red|rose|orange|yellow|green|mint|cyan|blue|indigo|purple|pink|border|icon)-)/;
const layers = ["base","light","theme"];
function tokenRows(root, layer) {
  const css = readFileSync(path.join(root,"assets/style",layer+".css"),"utf8");
  const declarations = [...css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)];
  const tokens = new Map();
  for (const [,name,raw] of declarations) {
    const value = raw.trim();
    const color = /^(?:#|rgba?\(|transparent$)/i.test(value) || (colorName.test(name) && !name.startsWith("--border-width"));
    tokens.set(name,{name,value,color});
  }
  return [...tokens.values()];
}

function officialInventory(root) {
  const context = vm.createContext({console:{log(){},warn(){},error(){}},setTimeout,clearTimeout});
  for (const file of ["vue.global.prod.js","element-plus.full.min.js"]) {
    vm.runInContext(readFileSync(path.join(root,"assets/library",file),"utf8"),context,{timeout:5000});
  }
  const sampleFiles = listFiles(path.join(root, "src/views/controls")).filter(file => file.endsWith(".vue"));
  const tags = [path.join(root, "app.vue"), ...sampleFiles, ...listFiles(path.join(root, "src/components"))]
    .map(file => readFileSync(file, "utf8")).join("\n");
  const seen = new Set([...tags.matchAll(/<(el-[a-z0-9-]+)(?=[\s/>])/g)].map(match =>
    match[1].replace(/(^|-)([a-z])/g,(_,prefix,letter) => letter.toUpperCase())
  ));
  for (const match of tags.matchAll(/import \{ (El[A-Z]\w*) \} from "element-plus"/g)) seen.add(match[1]);
  const interactive = new Map([["ElLoading","v-loading"],["ElMessage","ElMessage"],["ElNotification","ElNotification"],["ElPopoverDirective","v-popover"]]);
  const internal = new Set(["ElPopper"]);
  const hidden = new Set(["ElCollapseTransition", "ElWatermark"]);
  const components = Object.keys(context.ElementPlus).filter(name => /^El[A-Z]/.test(name) && !excludedElementPlusComponents.has(name) && !hidden.has(name) && typeof context.ElementPlus[name]?.install === "function").sort();
  const inventory = components.map(name => {
    const call = interactive.get(name);
    const demo = seen.has(name) || (call && tags.includes(call));
    return {name, status:demo ? "有示例" : internal.has(name) ? "底层辅助" : "未展示"};
  });
  return {vue:context.Vue.version,elementPlus:context.ElementPlus.version,inventory};
}

export function readProductAssetGuides(directory, { includeExamples = false } = {}) {
  const guides = new Map();
  for (const file of guideFiles(directory)) {
    const guide = JSON.parse(readFileSync(file, "utf8"));
    const id = path.basename(file, ".json");
    if (guide.id !== id || guides.has(id)) {
      throw new Error("Invalid or duplicate product asset ID: " + file);
    }
    if (includeExamples && guide.exampleFile) {
      guide.fullExample = readFileSync(path.resolve(path.dirname(file), guide.exampleFile), "utf8").trimEnd();
    }
    guides.set(id, guide);
  }
  return guides;
}

export function writeGalleryData(root,catalog,samples,productAssets) {
  const tokenLayers = Object.fromEntries(layers.map(layer => [layer,tokenRows(root,layer)]));
  const values = new Map([...tokenLayers.base,...tokenLayers.theme].map(row => [row.name,row.value]));
  function resolve(value) {
    const match = /^var\((--[\w-]+)\)$/.exec(value || "");
    if (!match) return value || "";
    const seen = new Set();
    while (value.startsWith("var(")) {
      const name = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
      if (!name || !values.has(name) || seen.has(name)) break;
      seen.add(name);
      value = values.get(name);
    }
    return value;
  }
  const typeSamples = tokenLayers.theme.filter(row => /^--font-(display|headline|body|caption)-\d+$/.test(row.name)).map(({name,value}) => {
    const parts = /^(\S+)\s+([^\s/]+)\s*\/\s*(\S+)\s+/.exec(value);
    const [weight,size,line] = parts ? parts.slice(1).map(resolve) : [];
    const px = size?.endsWith("rem") ? parseFloat(size)*16+"px" : size;
    return {name,details:weight && size && line ? px+" · "+({600:"Bold ",500:"Medium ",400:"Regular "}[weight] || "")+weight+" · 行高 "+line : ""};
  });
  const entries = catalog.map(({id,kind,version,description}) => ({id,kind,version,description,hasDemo:samples.has(id)}));
  const out = path.join(root,"src/views/foundations/data.ts");
  const literal = value => JSON.stringify(value,null,2).replaceAll("<","\\u003c");
  const guides = [...readProductAssetGuides(productAssets, { includeExamples: true })];
  for (const [, guide] of guides) {
    const entry = catalog.find(item => item.id === guide.assetId);
    if (entry) guide.contract = { dependencies: entry.dependencies, events: entry.events, slots: entry.slots, variants: entry.variants };
  }
  const sampleDirectory = path.join(root, "src/views/controls");
  const samplePrefix = "scripts/gallery/template/src/views/controls/";
  const primaryGuides = guides.filter(([, guide]) => !guide.parent);
  const variants = Object.fromEntries(guides.filter(([, guide]) => guide.parent).map(([, guide]) => [guide.preview, guide]));
  const routes = [...primaryGuides.map(([id, guide]) => [id, guide.source]), ["index", samplePrefix + "index/index.vue"]];
  const imports = routes.map(([id, source], index) => {
    if (source !== samplePrefix + id + "/index.vue" || !existsSync(path.join(sampleDirectory, id, "index.vue"))) {
      throw new Error("Missing independent gallery source for " + id + ": " + source);
    }
    return `import Sample${index} from "./${id}/index.vue";`;
  });
  const registrations = routes.map(([id], index) => `  ${JSON.stringify(id)}: Sample${index},`);
  writeFileSync(path.join(sampleDirectory, "samples-data.ts"), [
    ...imports, "", "export const gallerySamples = {", ...registrations, "};", "",
  ].join("\n"));
  const components = Object.fromEntries(
    guides.filter(([id, guide]) => guide.preview === "#controls/" + id)
  );
  const composites = Object.fromEntries(["blocks", "patterns"].map(section => [
    section,
    primaryGuides.filter(([id, guide]) => guide.preview === "#" + section + "/" + id).map(([, guide]) => guide),
  ]));
  const patternOrder = ["first-level-page", "second-level-page", "third-level-page", "step-task", "drawer-page"];
  const patternsById = new Map(composites.patterns.map(guide => [guide.id, guide]));
  composites.patterns = [
    ...patternOrder.map(id => patternsById.get(id)).filter(Boolean),
    ...composites.patterns.filter(guide => !patternOrder.includes(guide.id)),
  ];
  const guideFile = path.join(root,"src/views/controls/guide-data.ts");
  writeFileSync(guideFile, "export const componentGuide = " + literal({components, composites, variants}) + ";\n");
  const exports = Object.entries({tokenLayers,typeSamples,galleryCatalog:entries,officialCatalog:officialInventory(root)});
  writeFileSync(out,exports.map(([name,value]) => "export const "+name+" = "+literal(value)+";\n").join(""));
}
