import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "aruna-minimalis", name: "Aruna Minimalis", style: "Minimalis Modern", gayaAset: "Minimalis Modern",
  lot: [6, 10], bangunan: [6, 6], muka: 3, pohon: 5.4, roof: "limas", roofLabel: "limas",
  palette: { wall: "#f5f1e8", accent: "#7d9b76", roof: "#5b4a3f", door: "#8a5a36", trim: "#ffffff" },
  tagline: "Tipe 36 tanpa lorong: ruang tamu, makan, dan dapur menyatu, semua pintu membuka ke sana.",
  desc: "Dua kamar 3×3 m di sisi kanan, ruang bersama memanjang di sisi kiri, kamar mandi dan dapur di belakang. Jendela hanya di muka dan belakang karena dinding samping menempel tetangga.",
  features: ["Ruang tamu, makan, dan dapur menyatu dari depan sampai belakang",
    "Kamar tidur dan kamar mandi membuka ke ruang bersama, tidak ada lorong",
    "Pintu belakang dari dapur ke halaman jemur"],
  cocok: "Keluarga muda 3–4 orang di kavling subsidi 6×10 m.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Ruang Tamu & Keluarga", "living", 0, 0, 3, 3, "Sofa di dinding kiri menghadap TV; jalur dari pintu depan tetap lega."),
    R("Ruang Makan", "dining", 0, 3, 3, 1.2, "Meja kecil di antara ruang tamu dan dapur."),
    R("Kamar Mandi", "bath", 0, 4.2, 1.5, 1.8, "Pintu dari ruang makan, lubang angin ke halaman belakang."),
    R("Dapur", "kitchen", 1.5, 4.2, 1.5, 1.8, "Kitchen set di dinding kanan, pintu ke halaman jemur."),
    R("Kamar Tidur Utama", "bed1", 3, 0, 3, 3, "Jendela ke taman depan."),
    R("Kamar Tidur Anak", "bed2", 3, 3, 3, 3, "Jendela ke halaman belakang, ada meja belajar."),
  ],
  bukaan: [
    B(true, 0, 0.95, 1.1, "jendela"), B(true, 0, 2.3, 0.9, "pintu-utama"), B(true, 0, 4.5, 1.4, "jendela"),
    B(true, 6, 0.75, 0.6, "ventilasi"), B(true, 6, 1.95, 0.75, "pintu"), B(true, 6, 4.5, 1.4, "jendela"),
    B(true, 3, 1.5, 2.8, "lubang"), B(true, 4.2, 2.25, 1.4, "lubang"), B(true, 4.2, 0.75, 0.7, "pintu-km"),
    B(false, 3, 2.4, 0.8, "pintu"), B(false, 3, 3.55, 0.8, "pintu"),
  ],
  perabot: [
    P("sofa", 0.48, 1.5, 1.8, 0.85, "kiri"), P("meja-tv", 2.78, 1.3, 0.8, 0.4, "kanan"), P("karpet", 1.6, 1.5, 1.4, 1, "kiri"),
    { ...P("meja-makan", 1.2, 3.2, 0.6, 0.5, "kiri"), kursi: 2 },
    P("shower", 1.1, 5.55, 0.75, 0.8, "belakang"), P("closet-duduk", 0.35, 5.55, 0.42, 0.66, "belakang"),
    P("wastafel-km", 1.3, 4.6, 0.45, 0.36, "kanan"),
    P("kitchen-set", 2.68, 5.05, 1.5, 0.6, "kanan"),
    P("dipan-kayu", 4.95, 0.9, 1.6, 2, "kanan"), P("lemari-pakaian", 5.2, 2.7, 1.2, 0.55, "belakang"),
    P("kasur-single", 4.95, 3.6, 0.9, 2, "kanan"), P("lemari-pakaian", 3.3, 5.4, 1, 0.55, "kiri"),
    P("meja-kerja", 5.5, 5.65, 0.9, 0.55, "belakang"),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Parkir Motor", type: "carport", x: 0, y: -3, w: 3, d: 3, note: "Dua motor; dalamnya 3 m, tidak cukup untuk mobil." },
    { name: "Taman Depan", type: "taman", x: 3, y: -3, w: 3, d: 3, note: "Resapan dan peneduh di depan kamar utama." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 6, w: 6, d: 1, note: "Jemuran, dicapai lewat pintu dapur." },
  ] }],
};
