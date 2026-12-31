import test from "node:test";
import assert from "node:assert/strict";
import { tumpang, diLuar, potongDinding, garisDinding } from "../src/lib/studio/geometri.js";
import { anakTangga } from "../src/lib/studio/tangga.js";
import { R } from "../src/lib/data/ruang.js";

test("ruangan yang bersebelahan tidak dianggap tumpang tindih", () => {
  assert.deepEqual(tumpang([R("A", "living", 0, 0, 2, 2), R("B", "bath", 2, 0, 2, 2)]), []);
  assert.deepEqual(tumpang([R("A", "living", 0, 0, 2, 2), R("B", "bath", 1, 1, 2, 2)]), [["A", "B"]]);
});
test("ruangan di luar bangunan terdeteksi", () => {
  assert.deepEqual(diLuar([R("A", "living", 11, 0, 2, 2)], [12, 6]), ["A"]);
});
test("dinding tanpa bukaan utuh", () => {
  assert.deepEqual(potongDinding(4, 3, []), [{ u0: 0, u1: 4, v0: 0, v1: 3 }]);
});
test("dinding dipotong di sekeliling bukaan", () => {
  assert.deepEqual(potongDinding(4, 3, [{ pos: 2, lebar: 1, bawah: 0, tinggi: 2 }]),
    [{ u0: 0, u1: 1.5, v0: 0, v1: 3 }, { u0: 1.5, u1: 2.5, v0: 2, v1: 3 }, { u0: 2.5, u1: 4, v0: 0, v1: 3 }]);
});
test("garis dinding menggabungkan tepi ruangan yang berimpit", () => {
  const g = garisDinding([R("A", "living", 0, 0, 2, 2), R("B", "bath", 2, 0, 2, 2)]);
  assert.deepEqual(g.filter((s) => s.datar && s.di === 0), [{ datar: true, di: 0, dari: 0, ke: 4 }]);
  assert.equal(g.filter((s) => !s.datar && s.di === 2).length, 1);
});

test("tangga U: pijakan naik terus sampai lantai atas dan tetap di dalam kotak", () => {
  const a = anakTangga({ x: 0, y: 0, w: 2.2, d: 2.6, tinggi: 3, jumlah: 16 });
  assert.equal(a.length, 16);
  a.forEach((p, i) => {
    if (i) assert.ok(p.z > a[i - 1].z);
    assert.ok(p.x >= 0 && p.x + p.w <= 2.2 + 1e-6 && p.y >= 0 && p.y + p.d <= 2.6 + 1e-6, JSON.stringify(p));
  });
  assert.equal(a.at(-1).z, 3);
});

test("tangga U: lajur tersambung ke bordes tanpa celah", () => {
  const a = anakTangga({ x: 0, y: 0, w: 2.2, d: 2.6, tinggi: 3, jumlah: 16 });
  const b = a.findIndex((p) => p.w === 2.2);
  const dekat = (p, q) => assert.ok(Math.abs(p - q) < 1e-6, `${p} != ${q}`);
  for (let i = 1; i <= b; i++) dekat(a[i - 1].y + a[i - 1].d, a[i].y);
  dekat(a[b + 1].y + a[b + 1].d, a[b].y);
  for (let i = b + 2; i < a.length; i++) dekat(a[i].y + a[i].d, a[i - 1].y);
});
