import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { pasangAset } from "../../lib/studio/aset.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22;
const VIEWS = {
  fasad: { pos: [6, 4.6, 16.5], target: [0, 1.6, 0], atap: true, depan: true },
  interior: { pos: [4, 11, 11], target: [0, 0.4, -0.5], atap: false, depan: false },
  atas: { pos: [0, 19, -0.9], target: [0, 0, -1], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, pintuUtama: "pintu-kupu-tarung", hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw] = d.lot, areaLuar = d.lantai[0].luar;
  const atapM = bahan(P.roof, 0.75), aksen = bahan(P.accent, 0.9), tiang = bahan(0x4c554e, 0.5);

  /* bidang roster di depan kamar utama */
  for (let kolom = 0; kolom < 2; kolom++)
    for (let baris = 0; baris < 3; baris++)
      pasangAset(depanPenuh, "roster", 2.7 + kolom * 0.7, 0.75 + baris * 0.7, F - 0.1, Math.PI, { w: 0.68, h: 0.68 });

  /* area luar */
  for (const z of areaLuar) {
    const cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.09, z.d, 0xcac3b2, z.x + z.w / 2, 0.045, cz);
      kotak(world, z.w - 0.2, 0.09, 2.8, atapM, z.x + z.w / 2, 2.45, F - 1.45);
      for (const x of [z.x + 0.2, z.x + z.w - 0.2]) kotak(world, 0.1, 2.4, 0.1, tiang, x, 1.2, F - 2.7);
    } else if (z.type === "teras") {
      kotak(world, z.w, 0.18, z.d, 0xd9c9a8, z.x + z.w / 2, 0.09, cz);
      kotak(atap, z.w + 0.3, 0.14, z.d + 0.2, atapM, z.x + z.w / 2, 2.72, cz - 0.1);
      for (const x of [z.x + 0.15, z.x + z.w - 0.15]) kotak(world, 0.14, 2.55, 0.14, aksen, x, 1.4, F + z.y + 0.15);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, z.x + z.w / 2, 0.04, cz);
    }
  }
  pohon(world, 1.1, 1.2);
  pohon(world, 3, 0.8);

  /* atap pelana rendah, bubungan sejajar jalan */
  const PANJANG = lw + 0.3, SETENGAH = d.bangunan[1] / 2 + 0.55, NAIK = 1.35;
  const puncak = F + d.bangunan[1] / 2, kaki = LANTAI + TINGGI;
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, PANJANG, 0.12, Math.hypot(SETENGAH, NAIK), atapM, lw / 2, kaki + NAIK / 2, puncak + (sisi * SETENGAH) / 2);
    m.rotation.x = sisi * Math.atan(NAIK / SETENGAH);
  }
  const gunung = new THREE.BufferGeometry();
  const tinggiGunung = NAIK * (d.bangunan[1] / 2) / SETENGAH + 0.12;
  gunung.setAttribute("position", new THREE.Float32BufferAttribute(
    [0, 0, F, 0, 0, F + d.bangunan[1], 0, tinggiGunung, puncak], 3));
  gunung.computeVertexNormals();
  const gunungM = bahan(P.accent, 0.9);
  gunungM.side = THREE.DoubleSide;
  for (const x of [0.02, lw - 0.02]) {
    const m = new THREE.Mesh(gunung, gunungM);
    m.position.set(x, kaki, 0);
    atap.add(m);
  }
}
