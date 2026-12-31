import test from "node:test";
import assert from "node:assert/strict";
import { parseState, designUrl, legacyUrl } from "../src/lib/url.js";

test("nilai tidak dikenal jatuh ke bawaan", () => {
  assert.deepEqual(parseState("?mode=abc&tab=xyz&ruang=x"), { mode: "1", tab: "overview", ruang: null });
});
test("membaca tab, mode, ruang", () => {
  assert.deepEqual(parseState("?tab=2d&mode=samping&ruang=2"), { mode: "samping", tab: "2d", ruang: 2 });
});
test("url desain menghilangkan nilai bawaan", () => {
  assert.equal(designUrl("/b/", "kala-japandi", { tab: "overview", mode: "1" }), "/b/desain/kala-japandi/");
  assert.equal(designUrl("/b/", "kala-japandi", { tab: "2d", mode: "samping", ruang: 2 }),
    "/b/desain/kala-japandi/?tab=2d&mode=samping&ruang=2");
});
test("tautan lama dialihkan", () => {
  assert.equal(legacyUrl("/b/", "#/desain/kala-japandi/3d?mode=samping"), "/b/desain/kala-japandi/?tab=3d&mode=samping");
  assert.equal(legacyUrl("/b/", "#/desain/kala-japandi/2d?mode=1&ruang=2"), "/b/desain/kala-japandi/?tab=2d&ruang=2");
  assert.equal(legacyUrl("/b/", "#/desain/tidak-ada"), "/b/");
  assert.equal(legacyUrl("/b/", "#/aset/sofa"), "/b/aset/?id=sofa");
  assert.equal(legacyUrl("/b/", "#/panduan"), "/b/panduan/");
  assert.equal(legacyUrl("/b/", "#/?mode=samping"), "/b/?mode=samping");
  assert.equal(legacyUrl("/b/", "#/"), "/b/");
  assert.equal(legacyUrl("/b/", "#galeri"), null);
  assert.equal(legacyUrl("/b/", ""), null);
});
