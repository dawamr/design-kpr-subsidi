import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22;
const VIEWS = {
  fasad: { pos: [-4.5, 4.4, 12.5], target: [0, 1.4, -1], atap: true, depan: true },
  interior: { pos: [-3, 10, 7], target: [0, 0.3, -0.3], atap: false, depan: false },
  atas: { pos: [0, 15, -0.6], target: [0, 0, -0.7], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan;
  const atapM = bahan(P.roof, 0.75), aksen = bahan(P.accent, 0.9);
  const pintu = d.lantai[0].bukaan.find((b) => b.jenis === "pintu-utama");

  /* muka: bidang aksen di kiri-kanan jendela kamar utama, kanopi di atas pintu */
  for (const x of [3.36, 5.64]) kotak(depanPenuh, 0.6, TINGGI, 0.06, aksen, x, LANTAI + TINGGI / 2, F - 0.09);
  kotak(depanPenuh, pintu.lebar + 0.5, 0.09, 0.8, atapM, pintu.pos, 2.55, F - 0.45);
  kotak(world, pintu.lebar + 0.3, 0.14, 0.7, 0xd9c9a8, pintu.pos, 0.07, F - 0.35);

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0xcac3b2, cx, 0.04, cz);
      for (let k = 1; k < 3; k++) kotak(world, 0.05, 0.1, z.d, 0xb0a890, z.x + (z.w * k) / 3, 0.05, cz);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, cx, 0.04, cz);
    }
  }
  pohon(world, d.pohon, 1.1);

  /* atap limas: menjorok di muka dan belakang saja, samping menempel tetangga */
  const NAIK = 1.6, kaki = LANTAI + TINGGI, JOROK = 0.45;
  const limas = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT2, NAIK, 4, 1).rotateY(Math.PI / 4), atapM);
  limas.scale.set(lw / 2, 1, dalam / 2 + JOROK);
  limas.position.set(lw / 2, kaki + NAIK / 2 + 0.06, F + dalam / 2);
  limas.castShadow = true;
  atap.add(limas);
  kotak(atap, lw, 0.12, dalam + JOROK * 2, atapM, lw / 2, kaki + 0.06, F + dalam / 2);
}
