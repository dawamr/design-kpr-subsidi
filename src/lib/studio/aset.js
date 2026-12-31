import { createAsset } from "../aset-3d/index.js";

/* [ambang bawah, tinggi] tiap jenis bukaan */
export const TINGGI_BUKAAN = {
  "pintu-utama": [0, 2.15], pintu: [0, 2.05], "pintu-balkon": [0, 2.1], "pintu-km": [0, 2], jendela: [0.9, 1.2], ventilasi: [1.7, 0.5], lubang: [0, 3.2],
};
/* aset untuk sebuah bukaan; dipakai model 3D dan tes ukuran */
export const idBukaan = (jenis, SA, pintuUtama) =>
  jenis === "pintu-utama" ? pintuUtama ?? SA.door : jenis === "pintu" ? SA.innerDoor :
  jenis === "pintu-km" ? SA.bathDoor : jenis === "ventilasi" ? "roster" : SA.window;
export const SUDUT = { depan: 0, belakang: Math.PI, kiri: Math.PI / 2, kanan: -Math.PI / 2 };

export function pasangAset(parent, id, x, y, z, putar, opsi) {
  const a = createAsset(id, opsi);
  a.position.set(x, y, z);
  a.rotation.y = putar;
  parent.add(a);
  return a;
}
