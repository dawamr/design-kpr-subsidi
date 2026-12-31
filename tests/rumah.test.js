import test from "node:test";
import assert from "node:assert/strict";
import { DESIGNS, byId } from "../src/lib/data/index.js";
import { bedCount, roomCount } from "../src/lib/rumah.js";

test("enam desain dengan urutan tetap", () => {
  assert.deepEqual(DESIGNS.map((d) => d.id), ["aruna-minimalis", "kala-japandi", "senja-tropis",
    "batu-industrial", "lumi-skandinavia", "laras-klasik"]);
  assert.equal(byId("tidak-ada"), null);
});
test("jumlah kamar satu rumah", () => {
  assert.equal(bedCount(byId("aruna-minimalis")), 2);
  assert.equal(roomCount(byId("aruna-minimalis"), "bath"), 1);
});
test("data desain tanpa perkiraan renovasi", () => {
  for (const d of DESIGNS) {
    assert.equal(d.budget, undefined, d.id);
    assert.equal(d.budgetItems, undefined, d.id);
    assert.doesNotMatch(d.tagline, /budget/i, d.id);
  }
});
