import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22, NAIK = 2;
const VIEWS = {
  fasad: { pos: [-5, 4.8, 13], target: [0, 1.9, -1], atap: true, depan: true },
  interior: { pos: [-4, 11, -6], target: [0, 0.3, 0], atap: false, depan: true },
  atas: { pos: [0, 17, -0.2], target: [0, 0, -0.3], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan, kaki = LANTAI + TINGGI;
  const atapM = bahan(P.roof, 0.6), kayu = bahan(P.accent, 0.8), tembok = bahan(P.wall, 0.9);

  /* bilah kayu di kiri-kanan pintu */
  for (const x0 of [2.22, 3.66])
    for (let i = 0; i < 4; i++) kotak(depanPenuh, 0.045, TINGGI, 0.06, kayu, x0 + i * 0.1, LANTAI + TINGGI / 2, F - 0.1);
  const pintu = d.lantai[0].bukaan.find((b) => b.jenis === "pintu-utama");
  kotak(depanPenuh, pintu.lebar + 0.45, 0.08, 0.7, kayu, pintu.pos, 2.5, F - 0.4);

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0xc4c2bc, cx, 0.04, cz);
    } else if (z.type === "belakang") {
      for (let i = 0; i < 9; i++) kotak(world, z.w - 0.2, 0.08, z.d / 9 - 0.02, kayu, cx, 0.06, F + z.y + ((i + 0.5) * z.d) / 9);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x8fb472, cx, 0.04, cz);
      for (let i = 0; i < 4; i++) kotak(world, 0.5, 0.05, 0.3, 0xd8d3c6, pintu.pos - 0.2, 0.1, F - 0.35 - i * 0.5);
    }
  }
  pohon(world, 0.35, 0.8);

  /* pelana curam, bubungan dari depan ke belakang */
  const JOROK = 0.35, miring = Math.hypot(lw / 2, NAIK), sudut = Math.atan(NAIK / (lw / 2));
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, miring + 0.2, 0.12, dalam + JOROK * 2, atapM, lw / 2 + (sisi * lw) / 4, kaki + NAIK / 2 + 0.08, F + dalam / 2);
    m.rotation.z = -sisi * sudut;
  }
  const segitiga = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(lw, 0), new THREE.Vector2(lw / 2, NAIK)]);
  const geo = new THREE.ExtrudeGeometry(segitiga, { depth: 0.13, bevelEnabled: false });
  for (const z of [F - 0.065, F + dalam - 0.065]) {
    const m = new THREE.Mesh(geo, tembok);
    m.position.set(0, kaki, z);
    m.castShadow = true;
    atap.add(m);
  }
  const bingkai = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 10, 28), kayu);
  const kaca = new THREE.Mesh(new THREE.CircleGeometry(0.34, 28).rotateY(Math.PI), bahan(0x6f93a3, 0.2));
  bingkai.position.set(lw / 2, kaki + 0.75, F - 0.09);
  kaca.position.copy(bingkai.position);
  atap.add(bingkai, kaca);
}
