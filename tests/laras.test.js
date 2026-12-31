import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount } from "../src/lib/rumah.js";
import { fasad } from "../src/designs/laras-klasik/fasad.js";
import { ujiUkuranAsli } from "./ukur.js";

const d = byId("laras-klasik"), L = () => d.lantai[0];
const sisi = (b) => L().rooms.filter((r) => b.datar
  ? (Math.abs(r.y - b.di) < 1e-6 || Math.abs(r.y + r.d - b.di) < 1e-6) && b.pos > r.x && b.pos < r.x + r.w
  : (Math.abs(r.x - b.di) < 1e-6 || Math.abs(r.x + r.w - b.di) < 1e-6) && b.pos > r.y && b.pos < r.y + r.d);
const jalan = () => L().bukaan.filter((b) => b.jenis.startsWith("pintu") || b.jenis === "lubang");

test("Laras: tipe 36/72, 2 kamar tidur, 1 kamar mandi, ada ruang makan", () => {
  assert.equal(tipe(d), "36/72");
  assert.equal(bedCount(d), 2);
  assert.equal(roomCount(d, "bath"), 1);
  assert.equal(roomCount(d, "dining"), 1);
});
test("Laras: semua ruangan tersambung dan kamar membuka ke ruang bersama", () => {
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
test("Laras: jendela hanya di dinding depan dan belakang", () => {
  for (const b of L().bukaan.filter((b) => b.jenis === "jendela" || b.jenis === "ventilasi"))
    assert.ok(b.datar && (b.di === 0 || b.di === 6), JSON.stringify(b));
});
test("Laras: muka simetris dengan pintu di tengah", () => {
  const muka = L().bukaan.filter((b) => b.datar && b.di === 0);
  const cermin = (list) => list.map((b) => `${b.jenis}:${b.lebar}:${b.pos.toFixed(2)}`).sort();
  assert.deepEqual(cermin(muka), cermin(muka.map((b) => ({ ...b, pos: d.bangunan[0] - b.pos }))));
  assert.equal(muka.find((b) => b.jenis === "pintu-utama").pos, 3);
});
test("Laras: fasad punya empat pilar dan mengikuti data", () => {
  const svg = fasad(d);
  assert.equal(svg.match(/data-pilar=/g).length, 4);
  assert.match(svg, /data-pintu="3"/);
});

ujiUkuranAsli(test, d, [
  ["kamar utama", [4.2, 2.2], 0.6], ["kamar anak", [4.2, 3.6], 0.6], ["dapur", [1.3, 5.1], 0.6],
  ["kamar mandi", [2.9, 4.75], 0.55], ["pintu belakang", [1.6, 5.55], 0.55],
]);
