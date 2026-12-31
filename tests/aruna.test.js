import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount } from "../src/lib/rumah.js";
import { fasad } from "../src/designs/aruna-minimalis/fasad.js";

const d = byId("aruna-minimalis");
const L = () => d.lantai[0];
/* ruangan di kedua sisi sebuah bukaan */
const sisi = (b) => L().rooms.filter((r) => b.datar
  ? (Math.abs(r.y - b.di) < 1e-6 || Math.abs(r.y + r.d - b.di) < 1e-6) && b.pos > r.x && b.pos < r.x + r.w
  : (Math.abs(r.x - b.di) < 1e-6 || Math.abs(r.x + r.w - b.di) < 1e-6) && b.pos > r.y && b.pos < r.y + r.d);
const jalan = () => L().bukaan.filter((b) => b.jenis.startsWith("pintu") || b.jenis === "lubang");

test("Aruna: tipe 36/60, 2 kamar tidur, 1 kamar mandi", () => {
  assert.equal(tipe(d), "36/60");
  assert.equal(bedCount(d), 2);
  assert.equal(roomCount(d, "bath"), 1);
});
test("Aruna: semua ruangan bisa dicapai dari pintu depan", () => {
  const depan = L().bukaan.find((b) => b.jenis === "pintu-utama");
  const sampai = new Set(sisi(depan));
  for (let i = 0; i < L().rooms.length; i++)
    for (const b of jalan()) { const s = sisi(b); if (s.some((r) => sampai.has(r))) s.forEach((r) => sampai.add(r)); }
  assert.equal(sampai.size, L().rooms.length);
});
test("Aruna: kamar tidur dan kamar mandi membuka ke ruang bersama", () => {
  const privat = (r) => ["bed1", "bed2", "bath"].includes(r.type);
  for (const r of L().rooms.filter(privat)) {
    const pintu = jalan().filter((b) => sisi(b).includes(r));
    assert.equal(pintu.length, 1, r.name);
    assert.ok(sisi(pintu[0]).some((x) => !privat(x)), r.name);
  }
});
test("Aruna: jendela hanya di dinding depan dan belakang", () => {
  for (const b of L().bukaan.filter((b) => b.jenis === "jendela" || b.jenis === "ventilasi"))
    assert.ok(b.datar && (b.di === 0 || b.di === 6), JSON.stringify(b));
});
test("Aruna: pintu di fasad mengikuti data", () => {
  const b = L().bukaan.find((x) => x.jenis === "pintu-utama");
  assert.match(fasad(d), new RegExp(`data-pintu="${b.pos}"`));
});
