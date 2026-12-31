import * as THREE from "three";
import { potongDinding } from "./geometri.js";

export function bahan(warna, kasar = 0.85) {
  return new THREE.MeshStandardMaterial({ color: warna, roughness: kasar, metalness: 0 });
}

export function kotak(parent, w, h, d, warna, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), warna.isMaterial ? warna : bahan(warna));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/* Dinding lurus sejajar sumbu x atau z. bukaan.pos diukur dari titik `dari`. */
export function dinding(parent, { dari, ke, tinggi, tebal = 0.13, warna, bukaan = [], lantai = 0.22 }) {
  const datar = dari[1] === ke[1];
  const panjang = datar ? ke[0] - dari[0] : ke[1] - dari[1];
  for (const p of potongDinding(panjang, tinggi, bukaan)) {
    const pj = p.u1 - p.u0, tengah = (p.u0 + p.u1) / 2, h = p.v1 - p.v0, y = lantai + (p.v0 + p.v1) / 2;
    if (datar) kotak(parent, pj, h, tebal, warna, dari[0] + tengah, y, dari[1]);
    else kotak(parent, tebal, h, pj, warna, dari[0], y, dari[1] + tengah);
  }
}

export function pohon(world, x, z) {
  kotak(world, 0.14, 1.2, 0.14, 0x7a5230, x, 0.6, z);
  const daun = new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 14), bahan(0x5d8a4e, 1));
  daun.position.set(x, 1.75, z);
  daun.castShadow = true;
  world.add(daun);
}

/* tanah, lahan, jalan di depan, dan pagar samping-belakang */
export function lingkungan(scene, world, [lw, ld]) {
  const tanah = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), bahan(0xa9c493, 1));
  tanah.rotation.x = -Math.PI / 2;
  tanah.position.y = -0.03;
  tanah.receiveShadow = true;
  scene.add(tanah);
  kotak(world, lw, 0.06, ld, 0x93b57c, lw / 2, 0, ld / 2);
  kotak(world, lw + 10, 0.05, 3.2, 0x7d8280, lw / 2, 0, -1.7);
  kotak(world, lw + 10, 0.07, 0.16, 0xf3e9b8, lw / 2, 0.01, -1.7);
  for (const x of [0.05, lw - 0.05]) kotak(world, 0.1, 0.75, ld, 0xffffff, x, 0.42, ld / 2);
  kotak(world, lw, 0.75, 0.1, 0xffffff, lw / 2, 0.42, ld - 0.05);
}
