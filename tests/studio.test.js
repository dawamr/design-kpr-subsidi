import test from "node:test";
import assert from "node:assert/strict";
import { tumpang, diLuar, potongDinding, garisDinding } from "../src/lib/studio/geometri.js";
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
