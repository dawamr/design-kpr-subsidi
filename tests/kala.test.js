import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount } from "../src/lib/rumah.js";
import { fasad } from "../src/designs/kala-japandi/fasad.js";
import { ujiUkuranAsli } from "./ukur.js";

const d = byId("kala-japandi"), L = () => d.lantai[0];
const sisi = (b) => L().rooms.filter((r) => b.datar
  ? (Math.abs(r.y - b.di) < 1e-6 || Math.abs(r.y + r.d - b.di) < 1e-6) && b.pos > r.x && b.pos < r.x + r.w
  : (Math.abs(r.x - b.di) < 1e-6 || Math.abs(r.x + r.w - b.di) < 1e-6) && b.pos > r.y && b.pos < r.y + r.d);
const jalan = () => L().bukaan.filter((b) => b.jenis.startsWith("pintu") || b.jenis === "lubang");

test("Kala: tipe 36/72, 2 kamar tidur, 1 kamar mandi", () => {
  assert.equal(tipe(d), "36/72");
  assert.equal(bedCount(d), 2);
  assert.equal(roomCount(d, "bath"), 1);
});
test("Kala: semua ruangan tersambung dan kamar membuka ke ruang bersama", () => {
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
test("Kala: jendela hanya di dinding depan dan belakang", () => {
  for (const b of L().bukaan.filter((b) => b.jenis === "jendela" || b.jenis === "ventilasi"))
    assert.ok(b.datar && (b.di === 0 || b.di === 6), JSON.stringify(b));
});
test("Kala: fasad mengikuti data", () => {
  const svg = fasad(d);
  assert.match(svg, new RegExp(`data-pintu="${L().bukaan.find((x) => x.jenis === "pintu-utama").pos}"`));
  assert.match(svg, new RegExp(`data-pohon="${d.pohon}"`));
});

ujiUkuranAsli(test, d, [
  ["dapur", [3.5, 4.8], 0.6], ["kamar mandi", [5.25, 4.9], 0.55], ["kamar utama", [2.3, 2.4], 0.6],
  ["kamar anak", [2.3, 3.75], 0.6], ["pintu belakang", [3.5, 5.6], 0.6], ["shower", [5.5, 5.35], 0.45],
]);
