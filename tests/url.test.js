import test from "node:test";
import assert from "node:assert/strict";
import { parseState, designUrl } from "../src/lib/url.js";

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
