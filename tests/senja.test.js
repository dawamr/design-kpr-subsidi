import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount } from "../src/lib/rumah.js";
import { pecahDinding } from "../src/lib/studio/geometri.js";
import { fasad } from "../src/designs/senja-tropis/fasad.js";
import { ujiUkuranAsli } from "./ukur.js";

const d = byId("senja-tropis"), L = () => d.lantai[0];
const taman = () => L().luar.find((z) => z.name === "Taman Dalam");
const sisi = (b) => L().rooms.filter((r) => b.datar
  ? (Math.abs(r.y - b.di) < 1e-6 || Math.abs(r.y + r.d - b.di) < 1e-6) && b.pos > r.x && b.pos < r.x + r.w
  : (Math.abs(r.x - b.di) < 1e-6 || Math.abs(r.x + r.w - b.di) < 1e-6) && b.pos > r.y && b.pos < r.y + r.d);
const jalan = () => L().bukaan.filter((b) => b.jenis.startsWith("pintu") || b.jenis === "lubang");

test("dinding di tepi taman dalam dipecah dan dianggap dinding luar", () => {
  const hasil = pecahDinding({ datar: false, di: 3, dari: 0, ke: 7 }, [{ x: 3, y: 2.8, w: 3, d: 2 }], [6, 7]);
  assert.deepEqual(hasil.map((g) => [g.dari, g.ke, g.luar]), [[0, 2.8, false], [2.8, 4.8, true], [4.8, 7, false]]);
  assert.deepEqual(pecahDinding({ datar: true, di: 7, dari: 0, ke: 6 }, [], [6, 7]).map((g) => g.luar), [true]);
});
test("Senja: tipe 36/72, 2 kamar tidur, 1 kamar mandi", () => {
  assert.equal(tipe(d), "36/72");
  assert.equal(bedCount(d), 2);
  assert.equal(roomCount(d, "bath"), 1);
});
test("Senja: semua ruangan tersambung dan kamar membuka ke ruang bersama", () => {
  const sampai = new Set(sisi(L().bukaan.find((b) => b.jenis === "pintu-utama")));
  for (let i = 0; i < L().rooms.length; i++)
    for (const b of jalan()) { const s = sisi(b); if (s.some((r) => sampai.has(r))) s.forEach((r) => sampai.add(r)); }
  assert.equal(sampai.size, L().rooms.length);
  const privat = (r) => ["bed1", "bed2", "bath"].includes(r.type);
  for (const r of L().rooms.filter(privat)) {
    const p = jalan().filter((b) => sisi(b).includes(r));
    assert.equal(p.length, 1, r.name);
    assert.ok(sisi(p[0]).some((x) => !privat(x)), r.name);
  }
});
test("Senja: jendela hanya di muka, belakang, atau menghadap taman dalam", () => {
  const t = taman();
  for (const b of L().bukaan.filter((b) => b.jenis === "jendela" || b.jenis === "ventilasi"))
    assert.ok(b.datar && [0, d.bangunan[1], t.y, t.y + t.d].some((y) => Math.abs(b.di - y) < 1e-6), JSON.stringify(b));
});
test("Senja: kedua kamar punya jendela ke taman dalam dan dapur punya pintu ke sana", () => {
  const t = taman();
  for (const y of [t.y, t.y + t.d]) assert.ok(L().bukaan.some((b) => b.jenis === "jendela" && b.di === y), `y=${y}`);
  assert.ok(L().bukaan.some((b) => b.jenis === "pintu" && !b.datar && b.di === t.x && b.pos > t.y && b.pos < t.y + t.d));
});
test("Senja: fasad mengikuti data", () => {
  const svg = fasad(d);
  assert.match(svg, new RegExp(`data-pintu="${L().bukaan.find((x) => x.jenis === "pintu-utama").pos}"`));
  assert.match(svg, new RegExp(`data-pohon="${d.pohon}"`));
});

ujiUkuranAsli(test, d, [
  ["dapur", [1.5, 4.9], 0.6], ["kamar mandi", [1.0, 5.85], 0.55], ["kamar utama", [3.5, 2.1], 0.6],
  ["kamar anak", [3.5, 5.2], 0.6], ["pintu belakang", [2.4, 6.6], 0.55], ["taman dalam", [3.6, 4.1], 0.6],
]);
