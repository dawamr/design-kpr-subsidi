import * as THREE from "three";
import { bahan, kotak, pohon } from "../../lib/studio/bangun.js";
import { pasangAset } from "../../lib/studio/aset.js";
import { mountModel } from "../../lib/studio/model-satu.js";

const TINGGI = 2.9, LANTAI = 0.22;
const VIEWS = {
  fasad: { pos: [-4.5, 4.6, 14], target: [0, 1.5, -1.5], atap: true, depan: true },
  interior: { pos: [-4, 12, 7], target: [0, 0.3, 0], atap: false, depan: false },
  atas: { pos: [0, 19, -0.2], target: [0, 0, -0.3], atap: false, depan: true },
};

export function mount3D(root, d) {
  return mountModel(root, d, { views: VIEWS, hias: (b) => hias(d, b) });
}

function hias(d, { world, atap, depanPenuh, F }) {
  const P = d.palette, [lw, dalam] = d.bangunan;
  const atapM = bahan(P.roof, 0.75), aksen = bahan(P.accent, 0.9), tembok = bahan(P.wall, 0.9);
  const pintu = d.lantai[0].bukaan.find((b) => b.jenis === "pintu-utama");
  const dalamnya = d.lantai[0].luar.find((z) => z.name === "Taman Dalam");

  /* muka: dua pilaster terakota, roster di tepi kanan, kanopi di atas pintu */
  for (const x of [1.62, 2.87]) kotak(depanPenuh, 0.22, TINGGI, 0.08, aksen, x, LANTAI + TINGGI / 2, F - 0.1);
  for (let baris = 0; baris < 4; baris++)
    pasangAset(depanPenuh, "roster", 5.65, 0.75 + baris * 0.55, F - 0.1, Math.PI, { w: 0.5, h: 0.52 });
  kotak(depanPenuh, pintu.lebar + 0.5, 0.09, 0.8, atapM, pintu.pos, 2.55, F - 0.45);

  for (const z of d.lantai[0].luar) {
    const cx = z.x + z.w / 2, cz = F + z.y + z.d / 2;
    if (z === dalamnya) {
      /* taman dalam: hamparan di atas pelat lantai, dinding batas tetangga setinggi rumah */
      kotak(world, z.w - 0.1, 0.06, z.d - 0.1, 0x86ad6b, cx, 0.19, cz);
      for (let i = 0; i < 3; i++) kotak(world, 0.5, 0.05, 0.4, 0xd8d3c6, z.x + 0.45 + i * 0.6, 0.24, cz);
      kotak(world, 0.13, TINGGI, z.d, tembok, z.x + z.w, LANTAI + TINGGI / 2, cz);
      pasangAset(world, "tanaman-pot", z.x + z.w - 0.4, 0.22, cz - 0.6, 0, { variant: 0 });
      pasangAset(world, "tanaman-pot", z.x + z.w - 0.4, 0.22, cz + 0.6, 0, { variant: 0 });
    } else if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.08, z.d, 0xcac3b2, cx, 0.04, cz);
      for (let k = 1; k < 3; k++) kotak(world, 0.05, 0.1, z.d, 0xb0a890, z.x + (z.w * k) / 3, 0.05, cz);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, cx, 0.04, cz);
    }
  }
  pohon(world, d.pohon, 1.4);

  /* atap: limas depan, limas belakang, dan pelana sempit di sisi kiri taman dalam */
  const kaki = LANTAI + TINGGI, JOROK = 0.45;
  const limas = (z0, z1, naik) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT2, naik, 4, 1).rotateY(Math.PI / 4), atapM);
    m.scale.set(lw / 2, 1, (z1 - z0) / 2);
    m.position.set(lw / 2, kaki + naik / 2 + 0.06, F + (z0 + z1) / 2);
    m.castShadow = true;
    atap.add(m);
    kotak(atap, lw, 0.12, z1 - z0, atapM, lw / 2, kaki + 0.06, F + (z0 + z1) / 2);
  };
  limas(-JOROK, dalamnya.y, 1.4);
  limas(dalamnya.y + dalamnya.d, dalam + JOROK, 1.2);
  const lebar = dalamnya.x, NAIK = 0.7, miring = Math.hypot(lebar / 2, NAIK);
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, miring, 0.1, dalamnya.d, atapM, lebar / 2 + (sisi * lebar) / 4, kaki + NAIK / 2 + 0.06, F + dalamnya.y + dalamnya.d / 2);
    m.rotation.z = -sisi * Math.atan(NAIK / (lebar / 2));
  }
}
