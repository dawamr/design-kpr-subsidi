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
