import test from "node:test";
import assert from "node:assert/strict";
import { ASSET_REGISTRY, ASSET_ORDER, createAsset, styleAssets } from "../src/lib/aset-3d/index.js";
import { DESIGNS } from "../src/lib/data/index.js";

test("31 aset, semuanya bisa dibuat", () => {
  assert.equal(ASSET_ORDER.length, 31);
  for (const id of ASSET_ORDER) assert.ok(createAsset(id, {}).children.length > 0, id);
});
test("urutan katalog tetap per kategori", () => {
  assert.equal(ASSET_ORDER[0], "kasur-single");
  assert.equal(ASSET_ORDER.at(-1), "mesin-cuci");
});
test("setiap gaya desain menunjuk aset yang ada", () => {
  for (const d of DESIGNS) assert.ok(ASSET_REGISTRY[styleAssets(d).bedMain], d.style);
});
