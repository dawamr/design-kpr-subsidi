import test from "node:test";
import assert from "node:assert/strict";
import { DESIGNS } from "../src/lib/data/index.js";
import { tumpang, diLuar, garisDinding } from "../src/lib/studio/geometri.js";

const tapak = (p) => {
  const putar = p.sandar === "kiri" || p.sandar === "kanan";
  const w = putar ? p.d : p.w, dl = putar ? p.w : p.d;
  return { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - dl / 2, y1: p.y + dl / 2 };
};
const kena = (a, b) => a.x0 < b.x1 - 1e-6 && b.x0 < a.x1 - 1e-6 && a.y0 < b.y1 - 1e-6 && b.y0 < a.y1 - 1e-6;

for (const d of DESIGNS.filter((d) => d.lantai)) d.lantai.forEach((L) => {
  const nama = `${d.name}, ${L.nama}`;
  test(`${nama}: ruangan tidak tumpang tindih dan pas di bangunan`, () => {
    assert.deepEqual(tumpang(L.rooms), []);
    assert.deepEqual(diLuar(L.rooms, d.bangunan), []);
  });
  test(`${nama}: setiap bukaan berada pada dinding`, () => {
    const g = garisDinding(L.rooms);
    for (const b of L.bukaan) assert.ok(g.some((s) => s.datar === b.datar && Math.abs(s.di - b.di) < 1e-6 &&
      b.pos - b.lebar / 2 >= s.dari - 1e-6 && b.pos + b.lebar / 2 <= s.ke + 1e-6), JSON.stringify(b));
  });
  test(`${nama}: perabot di dalam bangunan dan tidak di tangga`, () => {
    for (const p of L.perabot) {
      const t = tapak(p);
      assert.ok(t.x0 >= 0 && t.x1 <= d.bangunan[0] && t.y0 >= 0 && t.y1 <= d.bangunan[1], JSON.stringify(p));
      for (const r of L.rooms.filter((r) => r.type === "stair"))
        assert.ok(!kena(t, { x0: r.x, x1: r.x + r.w, y0: r.y, y1: r.y + r.d }), `${p.aset} di tangga`);
    }
  });
  test(`${nama}: ruang ayun di kedua sisi pintu bebas perabot`, () => {
    for (const b of L.bukaan.filter((b) => b.jenis.startsWith("pintu"))) {
      /* pintu geser tidak berayun: cukup ruang untuk berdiri di depannya */
      const dalam = b.aset === "pintu-geser" ? 0.35 : b.lebar;
      const [a, z] = [b.pos - b.lebar / 2, b.pos + b.lebar / 2], [c, e] = [b.di - dalam, b.di + dalam];
      const zona = b.datar ? { x0: a, x1: z, y0: c, y1: e } : { x0: c, x1: e, y0: a, y1: z };
      for (const p of L.perabot) if (p.aset !== "karpet") assert.ok(!kena(zona, tapak(p)), `${p.aset} ${p.x},${p.y} menghalangi pintu ${b.di},${b.pos}`);
    }
  });
  test(`${nama}: jendela tidak tertutup kabinet atau lemari`, () => {
    for (const b of L.bukaan.filter((b) => b.jenis === "jendela" && b.datar)) {
      const zona = { x0: b.pos - b.lebar / 2, x1: b.pos + b.lebar / 2, y0: b.di - 0.1, y1: b.di + 0.1 };
      for (const p of L.perabot) if (p.aset === "kitchen-set" || p.aset === "lemari-pakaian")
        assert.ok(!kena(zona, tapak(p)), `${p.aset} ${p.x},${p.y} menutup jendela ${b.di},${b.pos}`);
    }
  });
});
