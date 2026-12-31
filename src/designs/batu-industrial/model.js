import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22, NAIK = 1.1;
const VIEWS = {
  fasad: { pos: [5, 4.6, 13], target: [0, 1.8, -1], atap: true, depan: true },
  interior: { pos: [4, 11, 7], target: [0, 0.3, 0], atap: false, depan: false },
  atas: { pos: [0, 17, -0.2], target: [0, 0, -0.3], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan, kaki = LANTAI + TINGGI;
  const atapM = bahan(P.roof, 0.6), bata = bahan(P.accent, 0.95), tembok = bahan(P.wall, 0.9);
  const kaca = bahan(0x6f93a3, 0.2);

  /* bata ekspos di muka (antara bukaan) dan di dinding kanan ruang tamu */
  const susunBata = (parent, w, tebal, x, z, tinggi) => {
    for (let y = 0.05; y < tinggi - 0.05; y += 0.16) kotak(parent, w, 0.13, tebal, bata, x, LANTAI + y + 0.065, z);
  };
  susunBata(depanPenuh, 0.65, 0.05, 2.475, F - 0.09, TINGGI);
  susunBata(depanPenuh, 0.3, 0.05, 4.1, F - 0.09, TINGGI);
  susunBata(world, 0.04, 2.9, lw - 0.09, F + 1.55, 1.15);

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0x8f8d88, cx, 0.04, cz);
    } else if (z.type === "taman") {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0xb8b4aa, cx, 0.04, cz);
      for (let i = 0; i < 3; i++) kotak(world, 0.5, 0.35, 0.3, atapM, z.x + 0.5 + i * 0.8, 0.22, F - 0.45);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, cx, 0.04, cz);
    }
  }
  pohon(world, d.pohon, 1);

  /* atap miring satu arah: tinggi di muka, turun ke belakang */
  const JOROK = 0.45, panjang = dalam + JOROK * 2, sudut = Math.atan(NAIK / dalam);
  const lembar = kotak(atap, lw, 0.14, panjang / Math.cos(sudut), atapM, lw / 2, kaki + NAIK / 2 + 0.08, F + dalam / 2);
  lembar.rotation.x = sudut;

  /* dinding atas: muka dengan deretan jendela, samping berbentuk baji */
  kotak(atap, lw, 0.18, 0.13, tembok, lw / 2, kaki + 0.09, F);
  kotak(atap, lw, 0.2, 0.13, tembok, lw / 2, kaki + NAIK - 0.1, F);
  kotak(atap, lw, NAIK - 0.38, 0.05, kaca, lw / 2, kaki + (NAIK - 0.02) / 2, F);
  for (let i = 0; i <= 4; i++) kotak(atap, 0.14, NAIK, 0.15, tembok, 0.07 + (i * (lw - 0.14)) / 4, kaki + NAIK / 2, F);
  const baji = new THREE.BufferGeometry();
  baji.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, F, 0, 0, F + dalam, 0, NAIK, F], 3));
  baji.computeVertexNormals();
  const bajiM = bahan(P.wall, 0.9);
  bajiM.side = THREE.DoubleSide;
  for (const x of [0.02, lw - 0.02]) {
    const m = new THREE.Mesh(baji, bajiM);
    m.position.set(x, kaki, 0);
    atap.add(m);
  }
}
