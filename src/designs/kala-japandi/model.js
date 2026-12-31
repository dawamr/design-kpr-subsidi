import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { pasangAset } from "../../lib/studio/aset.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22;
const VIEWS = {
  fasad: { pos: [4.5, 4.4, 13.5], target: [0, 1.5, -1.5], atap: true, depan: true },
  interior: { pos: [4, 11, 7], target: [0, 0.3, 0], atap: false, depan: false },
  atas: { pos: [0, 18, -0.2], target: [0, 0, -0.3], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan;
  const atapM = bahan(P.roof, 0.75), kayu = bahan(P.accent, 0.9), dek = bahan(0xc19a6b, 0.9), tiang = bahan(0x4c554e, 0.5);
  const pintu = d.lantai[0].bukaan.find((b) => b.jenis === "pintu-utama");

  /* muka: kisi kayu di antara kamar dan pintu, kanopi kayu tipis */
  for (let i = 0; i < 6; i++) kotak(depanPenuh, 0.06, TINGGI - 0.3, 0.08, kayu, 2.25 + i * 0.13, LANTAI + (TINGGI - 0.3) / 2, F - 0.11);
  kotak(depanPenuh, pintu.lebar + 0.6, 0.08, 0.7, kayu, pintu.pos, 2.55, F - 0.4);

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0xcac3b2, cx, 0.04, cz);
      for (let k = 1; k < 3; k++) kotak(world, 0.05, 0.1, z.d, 0xb0a890, z.x + (z.w * k) / 3, 0.05, cz);
    } else if (z.type === "teras") {
      for (let x = z.x + 0.15; x < z.x + z.w - 0.1; x += 0.3) kotak(world, 0.27, 0.12, z.d - 0.1, dek, x, 0.1, cz);
      pasangAset(world, "meja-makan", z.x + 1.3, 0.16, cz + 0.1, 0, { w: 1.2, d: 0.7, variant: 0 });
    } else if (z.type === "belakang") {
      kotak(world, z.w - 0.1, 0.08, z.d - 0.06, 0xcac3b2, cx, 0.04, cz);
      pasangAset(world, "mesin-cuci", cx + 0.45, 0.08, cz + 0.4, Math.PI, { variant: 0 });
      kotak(world, z.w - 0.1, 0.07, z.d - 0.5, atapM, cx, 2.3, cz - 0.1);
      for (const x of [z.x + 0.1, z.x + z.w - 0.1]) kotak(world, 0.07, 2.3, 0.07, tiang, x, 1.15, cz + 0.6);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0xd8d3c6, cx, 0.04, cz); /* kerikil */
    }
  }
  pohon(world, d.pohon, 1.3);

  /* atap pelana, bubungan tegak lurus jalan; menjorok di muka dan belakang saja */
  const NAIK = 1.5, kaki = LANTAI + TINGGI, JOROK = 0.45, miring = Math.hypot(lw / 2, NAIK);
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, miring, 0.12, dalam + JOROK * 2, atapM, lw / 2 + (sisi * lw) / 4, kaki + NAIK / 2 + 0.06, F + dalam / 2);
    m.rotation.z = -sisi * Math.atan(NAIK / (lw / 2));
  }
  const gunung = new THREE.BufferGeometry();
  gunung.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, lw, 0, 0, lw / 2, NAIK, 0], 3));
  gunung.computeVertexNormals();
  const gunungM = bahan(P.wall, 0.9);
  gunungM.side = THREE.DoubleSide;
  for (const z of [F, F + dalam]) {
    const m = new THREE.Mesh(gunung, gunungM);
    m.position.set(0, kaki, z);
    atap.add(m);
  }
}
