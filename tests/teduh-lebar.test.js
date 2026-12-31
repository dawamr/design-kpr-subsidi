import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { ruangan, tipe, bedCount, roomCount, jumlahRumah } from "../src/lib/rumah.js";
import { tumpang, diLuar, garisDinding } from "../src/lib/studio/geometri.js";

const d = byId("teduh-lebar");

test("ruangan Teduh Lebar tidak tumpang tindih dan pas di bangunan", () => {
  assert.deepEqual(tumpang(ruangan(d)), []);
  assert.deepEqual(diLuar(ruangan(d), d.bangunan), []);
});
test("Teduh Lebar: 2 rumah jadi satu, 3 kamar tidur, 2 kamar mandi", () => {
  assert.equal(tipe(d), "72/120");
  assert.equal(bedCount(d), 3);
  assert.equal(roomCount(d, "bath"), 2);
  assert.equal(jumlahRumah(d), 2);
});
test("setiap bukaan berada pada dinding", () => {
  const g = garisDinding(ruangan(d));
  for (const b of d.bukaan) {
    const ada = g.some((s) => s.datar === b.datar && Math.abs(s.di - b.di) < 1e-6 &&
      b.pos - b.lebar / 2 >= s.dari - 1e-6 && b.pos + b.lebar / 2 <= s.ke + 1e-6);
    assert.ok(ada, JSON.stringify(b));
  }
});
test("perabot berada di dalam bangunan", () => {
  for (const p of d.perabot) {
    const putar = p.sandar === "kiri" || p.sandar === "kanan";
    const w = putar ? p.d : p.w, dl = putar ? p.w : p.d;
    assert.ok(p.x - w / 2 >= 0 && p.x + w / 2 <= 12 && p.y - dl / 2 >= 0 && p.y + dl / 2 <= 6, JSON.stringify(p));
  }
});
