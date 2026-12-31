/* Mengukur aset 3D yang sebenarnya: tapak di data tidak memuat kursi, daun pintu, dan sejenisnya. */
import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { styleAssets, setAssetOpen } from "../src/lib/aset-3d/index.js";
import { pasangAset, TINGGI_BUKAAN, SUDUT } from "../src/lib/studio/aset.js";
import { dinding, bahan } from "../src/lib/studio/bangun.js";
import { garisDinding } from "../src/lib/studio/geometri.js";
import d from "../src/designs/aruna-minimalis/data.js";
import { fasad } from "../src/designs/aruna-minimalis/fasad.js";

const L = d.lantai[0], SA = styleAssets({ style: d.gayaAset }), dunia = new THREE.Group();
const tembok = new THREE.Group();
dunia.add(tembok);
for (const g of garisDinding(L.rooms)) {
  const titik = (u) => (g.datar ? [u, g.di] : [g.di, u]);
  const bukaan = L.bukaan.filter((b) => b.datar === g.datar && b.di === g.di && b.pos > g.dari && b.pos < g.ke)
    .map((b) => ({ pos: b.pos - g.dari, lebar: b.lebar, bawah: TINGGI_BUKAAN[b.jenis][0], tinggi: TINGGI_BUKAAN[b.jenis][1] }));
  dinding(tembok, { dari: titik(g.dari), ke: titik(g.ke), tinggi: 2.9, warna: bahan(1), bukaan });
}
const pintu = L.bukaan.filter((b) => b.jenis.startsWith("pintu")).map((b) => {
  const [bawah, tinggi] = TINGGI_BUKAAN[b.jenis];
  const putar = b.datar ? (b.di === 0 ? Math.PI : 0) : -Math.PI / 2;
  const id = b.jenis === "pintu" ? SA.innerDoor : b.jenis === "pintu-km" ? SA.bathDoor : SA.door;
  return { nama: `${b.jenis} ${b.di}/${b.pos}`, a: pasangAset(dunia, id, b.datar ? b.pos : b.di, 0.22 + bawah + tinggi / 2,
    b.datar ? b.di : b.pos, putar, { w: b.lebar, h: tinggi, variant: SA.variant }) };
});
const perabot = L.perabot.filter((p) => p.aset !== "karpet").map((p) => ({ nama: `${p.aset} ${p.x},${p.y}`,
  a: pasangAset(dunia, p.aset, p.x, 0.27, p.y, SUDUT[p.sandar], { w: p.w, d: p.d, kursi: p.kursi, variant: SA.variant }) }));

/* kotak berorientasi tiap mesh: empat sudut di denah, rentang tinggi, dan sumbunya */
function kotak(obj, saring = () => true) {
  dunia.updateMatrixWorld(true);
  const hasil = [];
  obj.traverse((m) => {
    if (!m.isMesh || !saring(m)) return;
    m.geometry.computeBoundingBox();
    const b = m.geometry.boundingBox, c = [];
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z])
      c.push(new THREE.Vector3(x, y, z).applyMatrix4(m.matrixWorld));
    const e = m.matrixWorld.elements;
    const sumbu = [[e[0], e[2]], [e[8], e[10]]].map(([x, z]) => { const n = Math.hypot(x, z) || 1; return [x / n, z / n]; });
    hasil.push({ c: c.map((v) => [v.x, v.z]), y0: Math.min(...c.map((v) => v.y)), y1: Math.max(...c.map((v) => v.y)), sumbu });
  });
  return hasil;
}
const tembus = (A, B) => A.some((a) => B.some((b) => {
  if (Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) <= 0.02) return false;
  return [...a.sumbu, ...b.sumbu].every(([x, z]) => {
    const p = a.c.map((q) => q[0] * x + q[1] * z), r = b.c.map((q) => q[0] * x + q[1] * z);
    return Math.min(Math.max(...p), Math.max(...r)) - Math.max(Math.min(...p), Math.min(...r)) > 0.02;
  });
}));

test("Aruna 3D: perabot tidak saling menembus", () => {
  const salah = [];
  perabot.forEach((a, i) => perabot.slice(i + 1).forEach((b) => { if (tembus(kotak(a.a), kotak(b.a))) salah.push(`${a.nama} x ${b.nama}`); }));
  assert.deepEqual(salah, []);
});

test("Aruna 3D: daun pintu tidak menabrak perabot selama diayun", () => {
  const salah = new Set();
  for (const p of pintu) {
    const poros = new Set(p.a.userData.openables.map((o) => o.pivot));
    const daun = (m) => { for (let q = m; q; q = q.parent) if (poros.has(q)) return true; return false; };
    for (let t = 0; t <= 20; t++) {
      setAssetOpen(p.a, t / 20);
      for (const q of perabot) if (tembus(kotak(p.a, daun), kotak(q.a))) salah.add(`${p.nama} x ${q.nama}`);
    }
    setAssetOpen(p.a, 0);
  }
  assert.deepEqual([...salah], []);
});

/* Lebar jalur tersempit pada rute terlega dari pintu depan ke tujuan (grid 2,5 cm). */
function lebarJalur(tujuan) {
  const halangan = [...kotak(tembok), ...perabot.flatMap((p) => kotak(p.a))].filter((b) => b.y0 < 1.8 && b.y1 > 0.35)
    .map((b) => { const x = b.c.map((q) => q[0]), y = b.c.map((q) => q[1]); return [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)]; });
  const s = 0.025, N = 240, jarak = new Float64Array(N * N);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = i * s, y = j * s;
    jarak[i * N + j] = Math.min(...halangan.map(([a, b, c, e]) => Math.hypot(Math.max(a - x, 0, x - b), Math.max(c - y, 0, y - e))));
  }
  const sel = ([x, y]) => Math.round(x / s) * N + Math.round(y / s);
  const depan = L.bukaan.find((b) => b.jenis === "pintu-utama");
  const terhubung = (r) => {
    const tuju = sel(tujuan), tumpuk = [sel([depan.pos, 0.4])], lihat = new Uint8Array(N * N);
    while (tumpuk.length) {
      const k = tumpuk.pop();
      if (lihat[k] || jarak[k] < r) continue;
      lihat[k] = 1;
      if (k === tuju) return true;
      const i = (k / N) | 0, j = k % N;
      if (i > 0) tumpuk.push(k - N);
      if (i < N - 1) tumpuk.push(k + N);
      if (j > 0) tumpuk.push(k - 1);
      if (j < N - 1) tumpuk.push(k + 1);
    }
    return false;
  };
  let lebar = 0;
  while (lebar < 1.2 && terhubung((lebar + 0.05) / 2)) lebar += 0.05;
  return +lebar.toFixed(2);
}
for (const [nama, titik, min] of [
  ["dapur", [1.95, 5.0], 0.6], ["kamar mandi", [0.75, 4.55], 0.55], ["kamar utama", [3.5, 2.4], 0.6],
  ["kamar anak", [3.6, 3.55], 0.6], ["depan lemari utama", [5.2, 2.05], 0.5], ["shower", [1.1, 5.4], 0.45],
]) test(`Aruna 3D: jalur dari pintu depan ke ${nama} minimal ${min} m`, () => {
  assert.ok(lebarJalur(titik) >= min, `hanya ${lebarJalur(titik)} m`);
});

test("Aruna: fasad sama dengan model (atap tidak menjorok ke samping, posisi pohon)", () => {
  const svg = fasad(d);
  assert.match(svg, /points="86,122 200,58 314,122"/);
  assert.match(svg, new RegExp(`data-pohon="${d.pohon}"`));
});
