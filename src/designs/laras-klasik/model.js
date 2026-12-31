import * as THREE from "three";
import { bahan, kotak } from "../../lib/studio/bangun.js";
import { pasangAset } from "../../lib/studio/aset.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22, TERAS = 1.1;
const VIEWS = {
  fasad: { pos: [-3, 4.2, 14.5], target: [0, 1.6, -1], atap: true, depan: true },
  interior: { pos: [-4, 11, 7], target: [0, 0.3, 0], atap: false, depan: false },
  atas: { pos: [0, 18, -0.2], target: [0, 0, -0.3], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan, kaki = LANTAI + TINGGI;
  const atapM = bahan(P.roof, 0.7), putih = bahan(P.trim, 0.7), aksen = bahan(P.accent, 0.85), tembok = bahan(P.wall, 0.9);

  /* teras berpilar: lantai, empat pilar, balok, dan pedimen */
  kotak(world, lw, 0.12, TERAS + 0.1, 0xd8cdb8, lw / 2, 0.08, F - TERAS / 2 - 0.05);
  for (const x of [0.25, 2.2, 3.8, 5.75]) {
    kotak(depanPenuh, 0.34, 0.18, 0.34, aksen, x, 0.23, F - TERAS);
    const pilar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, TINGGI - 0.35, 20), putih);
    pilar.position.set(x, 0.3 + (TINGGI - 0.35) / 2, F - TERAS);
    pilar.castShadow = true;
    depanPenuh.add(pilar);
    kotak(depanPenuh, 0.3, 0.12, 0.3, putih, x, kaki - 0.2, F - TERAS);
  }
  kotak(atap, lw, 0.22, TERAS + 0.35, putih, lw / 2, kaki, F - (TERAS + 0.35) / 2 + 0.15);
  const segitiga = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(lw, 0), new THREE.Vector2(lw / 2, 0.85)]);
  const pedimen = new THREE.Mesh(new THREE.ExtrudeGeometry(segitiga, { depth: 0.2, bevelEnabled: false }), tembok);
  pedimen.position.set(0, kaki + 0.1, F - TERAS - 0.12);
  pedimen.castShadow = true;
  atap.add(pedimen);
  const miring = Math.hypot(lw / 2, 0.85);
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, miring, 0.09, TERAS + 0.5, atapM, lw / 2 + (sisi * lw) / 4, kaki + 0.55, F - TERAS / 2);
    m.rotation.z = -sisi * Math.atan(0.85 / (lw / 2));
  }

  /* lengkung di atas bukaan ruang makan, dan dinding panel ruang tamu */
  const buka = d.lantai[0].bukaan.find((b) => b.jenis === "lubang" && b.di === 2.7);
  const lengkung = new THREE.Mesh(new THREE.TorusGeometry(buka.lebar / 2, 0.06, 10, 40, Math.PI), putih);
  lengkung.scale.y = 0.55;
  lengkung.position.set(buka.pos, 1.35, F + buka.di);
  world.add(lengkung);
  for (const sisi of [-1, 1]) kotak(world, 0.12, 1.15, 0.16, putih, buka.pos + (sisi * buka.lebar) / 2, LANTAI + 0.575, F + buka.di);
  for (let i = 0; i < 3; i++) kotak(world, 0.03, 0.8, 0.66, aksen, 0.1, LANTAI + 0.55, F + 0.55 + i * 0.8);
  pasangAset(world, "tanaman-pot", 0.35, 0.27, F + 0.35, 0, { variant: 0 });

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0xcac3b2, cx, 0.04, cz);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, cx, 0.04, cz);
      if (z.y < 0) for (let i = 0; i < 4; i++) kotak(world, 0.6, 0.05, 0.35, 0xd8d3c6, 2.6, 0.1, F - TERAS - 0.45 - i * 0.65);
    }
  }
  for (const x of [0.5, lw - 0.5]) pasangAset(world, "tanaman-pot", x, 0.14, F - TERAS - 0.4, 0, { variant: 0 });

  /* atap limas */
  const JOROK = 0.35, NAIK = 1.5;
  const limas = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT2, NAIK, 4, 1).rotateY(Math.PI / 4), atapM);
  limas.scale.set(lw / 2 + JOROK, 1, dalam / 2 + JOROK);
  limas.position.set(lw / 2, kaki + NAIK / 2 + 0.1, F + dalam / 2);
  limas.castShadow = true;
  atap.add(limas);
  kotak(atap, lw + JOROK * 2, 0.12, dalam + JOROK * 2, atapM, lw / 2, kaki + 0.08, F + dalam / 2);
}
