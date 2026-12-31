import test from "node:test";
import assert from "node:assert/strict";
import { DESIGNS, byId } from "../src/lib/data/index.js";
import { bedCount, roomCount, jumlahRumah, jumlahLantai, luasBangunan, tipe } from "../src/lib/rumah.js";
import { lotLabel } from "../src/lib/format.js";
import { R } from "../src/lib/data/ruang.js";

test("delapan desain dengan urutan tetap", () => {
  assert.deepEqual(DESIGNS.map((d) => d.id), ["aruna-minimalis", "kala-japandi", "senja-tropis",
    "batu-industrial", "lumi-skandinavia", "laras-klasik", "teduh-lebar", "teras-langit"]);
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

test("helper untuk desain 2 rumah dan berlantai", () => {
  const d = { lot: [12, 10], rumah: 2, lantai: [{ rooms: [R("A", "bed1", 0, 0, 12, 3), R("B", "bath", 0, 3, 12, 3)] }] };
  assert.equal(jumlahRumah(d), 2);
  assert.equal(jumlahLantai(d), 1);
  assert.equal(luasBangunan(d), 72);
  assert.equal(tipe(d), "72/120");
  assert.equal(bedCount(d), 1);
});
test("tipe desain lama tidak berubah", () => {
  for (const d of DESIGNS.slice(0, 6)) assert.equal(tipe(d), lotLabel(d), d.id);
});
