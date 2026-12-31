import test from "node:test";
import assert from "node:assert/strict";
import { parseState, designUrl, legacyUrl } from "../src/lib/url.js";

test("nilai tidak dikenal jatuh ke bawaan, mode lama diabaikan", () => {
  assert.deepEqual(parseState("?mode=samping&tab=xyz&ruang=x"), { tab: "overview", ruang: null });
});
test("membaca tab dan ruang", () => {
  assert.deepEqual(parseState("?tab=2d&ruang=2"), { tab: "2d", ruang: 2 });
});
test("url desain menghilangkan nilai bawaan", () => {
  assert.equal(designUrl("/b/", "kala-japandi", { tab: "overview" }), "/b/desain/kala-japandi/");
  assert.equal(designUrl("/b/", "kala-japandi", { tab: "2d", ruang: 2 }), "/b/desain/kala-japandi/?tab=2d&ruang=2");
});
test("tautan lama dialihkan tanpa mode", () => {
  assert.equal(legacyUrl("/b/", "#/desain/kala-japandi/3d?mode=samping"), "/b/desain/kala-japandi/?tab=3d");
  assert.equal(legacyUrl("/b/", "#/desain/tidak-ada"), "/b/");
  assert.equal(legacyUrl("/b/", "#/aset/sofa"), "/b/aset/?id=sofa");
  assert.equal(legacyUrl("/b/", "#/panduan"), "/b/panduan/");
  assert.equal(legacyUrl("/b/", "#/?mode=samping"), "/b/");
  assert.equal(legacyUrl("/b/", "#galeri"), null);
});
