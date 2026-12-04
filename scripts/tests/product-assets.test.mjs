import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readProductAssetGuides } from "../gallery/data.mjs";
import { componentGroups } from "../gallery/template/src/views/controls/catalog.ts";

const skill = fileURLToPath(new URL("../../", import.meta.url));
const entry = path.join(skill, "references/assets.md");
const directory = path.join(skill, "references/product-assets");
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
  const guides = readProductAssetGuides(directory);
  const galleryEntries = componentGroups.flatMap(category => category.items).filter(item => item.id !== "index");
  const expected = new Set([...galleryEntries.map(item => item.id), ...manifest.assets.map(item => item.id)]);

  assert.deepEqual(new Set(guides.keys()), expected);
  assert.equal(records.length, expected.size);
  assert.deepEqual(new Set(records.map(file => path.basename(file, ".json"))), expected);
  for (const index of indexes) {
    const category = path.basename(path.dirname(index));
    const routeSection = category === "blocks" || category === "patterns" ? category : "controls";
    for (const file of localLinks(index, ".json")) {
      assert.ok(existsSync(file), file);
      assert.equal(path.dirname(file), path.dirname(index), file);
      const id = path.basename(file, ".json");
      const guide = guides.get(id);
      assert.equal(guide.preview, "#" + routeSection + "/" + id, id);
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
  for (const [id, guide] of guides) {
    const expectedSource = "scripts/gallery/template/src/views/controls/" + id + "/index.vue";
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
