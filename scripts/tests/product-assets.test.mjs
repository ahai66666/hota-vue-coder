import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readProductAssetGuides } from "../gallery/data.mjs";
import { componentGroups } from "../gallery/template/src/views/controls/catalog.ts";

const skill = fileURLToPath(new URL("../../", import.meta.url));
const entry = path.join(skill, "references/assets.md");
const directory = path.join(skill, "components");
const manifest = JSON.parse(readFileSync(path.join(skill, "references/asset-catalog.json"), "utf8"));

function localLinks(file, suffix) {
  return [...readFileSync(file, "utf8").matchAll(/\]\(([^)]+)\)/g)]
    .map(([, target]) => target)
    .filter(target => target.endsWith(suffix))
    .map(target => path.resolve(path.dirname(file), target));
}

test("every gallery component and reusable asset is reachable from the three-layer library", () => {
  const indexes = localLinks(entry, "/index.md");
  const records = indexes.flatMap(index => localLinks(index, ".json"));
  const guides = readProductAssetGuides();
  const galleryEntries = componentGroups.flatMap(category => category.items).filter(item => item.id !== "index");
  const expected = new Set([...galleryEntries.map(item => item.id), ...manifest.assets.map(item => item.id)]);

  assert.deepEqual(new Set([...guides.values()].filter(guide => !guide.parent).map(guide => guide.id)), expected);
  assert.equal(records.length, guides.size);
  assert.deepEqual(new Set(records.map(file => path.basename(file, ".json"))), new Set(guides.keys()));
  for (const index of indexes) {
    const category = path.basename(path.dirname(index));
    const routeSection = category === "blocks" || category === "patterns" ? category : "controls";
    for (const file of localLinks(index, ".json")) {
      assert.ok(existsSync(file), file);
      assert.equal(path.dirname(file), path.dirname(index), file);
      const id = path.basename(file, ".json");
      const guide = guides.get(id);
      if (guide.parent) {
        const parent = guides.get(guide.parent);
        assert.ok(parent && !parent.parent, id);
        assert.equal(guide.assetId, parent.assetId, id);
        assert.equal(guide.source, parent.source, id);
        assert.ok(guide.preview.startsWith(parent.preview + "/") && guide.preview.endsWith("/" + id), id);
        const bundle = manifest.assets.find(asset => asset.id === guide.assetId);
        assert.ok(bundle?.files.some(entry => entry.source === guide.implementation.source), id);
      } else {
        assert.equal(guide.preview, "#" + routeSection + "/" + id, id);
      }
      const row = readFileSync(index, "utf8").split("\n").find(line => line.includes("](" + id + ".json)"));
      assert.ok(row?.includes("(http://127.0.0.1:4173/" + guide.preview + ")"), id);
      if (guide.exampleFile) {
        const example = path.resolve(path.dirname(file), guide.exampleFile);
        assert.ok(example.startsWith(path.dirname(file) + path.sep), id);
        assert.ok(readFileSync(example, "utf8").trim(), id);
      }
      for (const field of ["when", "use", "api", "source", "example"]) {
        assert.ok(guide[field]?.trim(), id + " " + field);
      }
    }
  }

  for (const category of componentGroups) {
    const index = path.join(directory, category.id, "index.md");
    assert.ok(indexes.includes(index), index);
    const listed = new Set(localLinks(index, ".json").map(file => path.basename(file, ".json")));
    assert.deepEqual(listed, new Set(category.items.filter(item => item.id !== "index").map(item => item.id)));
  }
  for (const item of galleryEntries) {
    const guide = guides.get(item.id);
    assert.equal(guide.name, item.label);
    assert.equal(guide.english, item.english);
  }
  assert.equal(new Set([...guides.values()].map(guide => guide.preview)).size, guides.size);
  for (const [id, guide] of guides) {
    const expectedSource = "scripts/gallery/template/src/views/controls/" + (guide.parent || id) + "/index.vue";
    assert.equal(guide.source, expectedSource);
    assert.ok(existsSync(path.join(skill, expectedSource)), expectedSource);
    assert.ok(guide.implementation?.source || guide.implementation?.runtime, id);
    for (const file of [guide.implementation?.source, guide.implementation?.style].filter(Boolean)) {
      assert.ok(existsSync(path.join(skill, file)), file);
    }
  }
  for (const item of manifest.assets) {
    const guide = guides.get(item.id);
    assert.equal(guide.assetId, item.id);
    for (const source of guide.assetSources || []) assert.ok(existsSync(path.join(skill, source)), source);
    for (const file of item.files || []) {
      assert.ok(guide.assetSources?.includes(file.source), item.id + " " + file.source);
    }
  }
});

test("selection indexes cover every guide and match the generated search paths", () => {
  const index = JSON.parse(readFileSync(path.join(skill,"references/guide-index.json"),"utf8"));
  const guides = readProductAssetGuides();
  assert.deepEqual(index.map(g=>g.id).sort(), [...guides.keys()].sort());
  for (const layer of ["components","blocks","patterns"]) {
    const links = localLinks(path.join(skill,"references",layer+"_index.md"),".json");
    const records = index.filter(g=>g.path.startsWith(layer+"/"));
    for (const link of links) assert.ok(existsSync(link),link);
    const own = links.filter(link=>link.startsWith(path.join(skill,layer)+path.sep));
    assert.deepEqual(own.sort(),records.map(g=>path.join(skill,g.path)).sort());
    for (const record of records) {
      assert.equal(guides.get(record.id).when,record.when);
      assert.equal(path.basename(record.path,".json"),record.id);
    }
  }
});
