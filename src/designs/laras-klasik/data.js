import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "laras-klasik", name: "Laras Klasik Modern", style: "Klasik Modern", gayaAset: "Klasik Modern",
  lot: [6, 12], bangunan: [6, 6], muka: 4, roof: "limas", roofLabel: "limas dengan teras berpilar",
  palette: { wall: "#f3e9d7", accent: "#8a6b4a", roof: "#5d4037", door: "#6d4c2f", trim: "#ffffff" },
  tagline: "Muka simetris berpilar, pintu di tengah, dan ruang makan sendiri di balik bukaan lengkung.",
  desc: "Ruang tamu di depan terpisah dari ruang makan dengan bukaan lengkung. Semua pintu membuka ke ruang bersama, dan dapur punya pintu ke halaman belakang 2 m.",
  features: ["Fasad simetris dengan teras empat pilar",
    "Ruang makan sendiri di antara ruang tamu dan dapur",
    "Halaman belakang 2 m untuk dapur basah kelak"],
  cocok: "Keluarga yang sering menerima tamu dan suka tampilan formal.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Ruang Tamu", "living", 0, 0, 3.6, 2.7, "Sofa di dinding kiri dengan dinding aksen panel."),
    R("Kamar Tidur Utama", "bed1", 3.6, 0, 2.4, 3, "Jendela lengkung ke depan."),
    R("Ruang Makan", "dining", 0, 2.7, 3.6, 1.7, "Meja empat kursi di balik bukaan lengkung."),
    R("Kamar Tidur Anak", "bed2", 3.6, 3, 2.4, 3, "Jendela ke halaman belakang."),
    R("Dapur", "kitchen", 0, 4.4, 2.2, 1.6, "Kitchen set di dinding kiri, pintu ke halaman belakang."),
    R("Kamar Mandi", "bath", 2.2, 4.4, 1.4, 1.6, "Pintu dari ruang makan, lubang angin ke belakang."),
  ],
  bukaan: [
    B(true, 0, 1.2, 1.2, "jendela"), B(true, 0, 3, 0.9, "pintu-utama"), B(true, 0, 4.8, 1.2, "jendela"),
    B(true, 6, 0.6, 0.6, "ventilasi"), { ...B(true, 6, 1.65, 0.75, "pintu"), aset: "pintu-geser" },
    B(true, 6, 2.9, 0.6, "ventilasi"), B(true, 6, 4.8, 1.2, "jendela"),
    B(true, 2.7, 1.8, 1.8, "lubang"), B(true, 4.4, 1.55, 1.2, "lubang"),
    { ...B(true, 4.4, 2.7, 0.7, "pintu-km"), aset: "pintu-lipat" },
    { ...B(false, 3.6, 2.2, 0.75, "pintu"), aset: "pintu-geser", balik: true }, { ...B(false, 3.6, 3.6, 0.75, "pintu"), aset: "pintu-lipat" },
  ],
  perabot: [
    P("sofa", 0.48, 1.35, 1.8, 0.85, "kiri"), P("karpet", 1.6, 1.35, 1.4, 1, "kiri"),
    { ...P("meja-makan", 0.55, 3.55, 0.7, 0.6, "kiri"), kursi: 2 },
    P("kitchen-set", 0.34, 5.2, 1.45, 0.6, "kiri"),
    P("shower", 3.15, 5.55, 0.75, 0.75, "belakang"), P("closet-duduk", 2.5, 5.62, 0.42, 0.66, "belakang"),
    P("wastafel-km", 3.38, 4.75, 0.45, 0.36, "kanan"),
    P("dipan-kayu", 4.95, 0.95, 1.5, 2, "kanan"), P("lemari-pakaian", 5.35, 2.7, 1.1, 0.55, "belakang"),
    P("kasur-single", 4.95, 5.5, 0.9, 2, "kanan"), P("lemari-pakaian", 5.4, 3.3, 1, 0.55),
    P("meja-kerja", 5.67, 4.4, 0.9, 0.55, "kanan"),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -4, w: 3, d: 4, note: "Taman dengan jalan setapak ke teras." },
    { name: "Carport", type: "carport", x: 3, y: -4, w: 3, d: 4, note: "4 × 3 m: pas untuk satu mobil kecil." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 6, w: 6, d: 2, note: "Bisa dikembangkan jadi dapur basah." },
  ] }],
};
