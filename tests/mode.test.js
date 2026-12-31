import test from "node:test";
import assert from "node:assert/strict";
import { DESIGNS, byId } from "../src/lib/data/index.js";
import { totalLot, typeLabel, totalBudget, bedCount, budgetBucket, unitPlacements } from "../src/lib/mode.js";

const aruna = () => byId("aruna-minimalis"), japandi = () => byId("kala-japandi");

test("enam desain dengan urutan tetap", () => {
  assert.deepEqual(DESIGNS.map((d) => d.id), ["aruna-minimalis", "kala-japandi", "senja-tropis",
    "batu-industrial", "lumi-skandinavia", "laras-klasik"]);
  assert.equal(byId("tidak-ada"), null);
});
test("mode sampingan menggandakan lebar dan budget", () => {
  assert.deepEqual(totalLot(aruna(), "samping"), [12, 10]);
  assert.equal(typeLabel(aruna(), "samping"), "72/120");
  assert.deepEqual(totalBudget(aruna(), "samping"), [36, 70]);
  assert.equal(bedCount(aruna(), "samping"), 4);
  assert.equal(unitPlacements(aruna(), "samping")[1].mirror, true);
});
test("mode depan-belakang menggandakan kedalaman", () => {
  assert.deepEqual(totalLot(japandi(), "depanbelakang"), [6, 24]);
  assert.equal(typeLabel(japandi(), "depanbelakang"), "72/144");
});
test("bucket budget", () => {
  assert.equal(budgetBucket(aruna(), "1"), "hemat");
  assert.equal(budgetBucket(japandi(), "1"), "menengah");
  assert.equal(budgetBucket(byId("senja-tropis"), "1"), "premium");
});
