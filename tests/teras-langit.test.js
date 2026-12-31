import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount, jumlahRumah, jumlahLantai, letakRuang } from "../src/lib/rumah.js";

const d = byId("teras-langit");

test("Teras Langit: 2 rumah jadi satu, 2 lantai, 4 kamar tidur, 3 kamar mandi", () => {
  assert.equal(tipe(d), "138/120");
  assert.equal(jumlahRumah(d), 2);
  assert.equal(jumlahLantai(d), 2);
  assert.equal(bedCount(d), 4);
  assert.equal(roomCount(d, "bath"), 3);
});
test("tangga kedua lantai berada di posisi yang sama", () => {
  const [a, b] = d.lantai.map((L) => L.rooms.find((r) => r.type === "stair"));
  assert.deepEqual([a.x, a.y, a.w, a.d], [b.x, b.y, b.w, b.d]);
});
test("indeks ruangan dipetakan ke lantai yang benar", () => {
  assert.deepEqual(letakRuang(d, 0), { lantai: 0, ruang: 0 });
  assert.deepEqual(letakRuang(d, 7), { lantai: 1, ruang: 0 });
  assert.equal(letakRuang(d, 99), null);
  assert.equal(letakRuang(d, null), null);
});
