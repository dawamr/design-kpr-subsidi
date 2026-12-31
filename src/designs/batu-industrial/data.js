import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "batu-industrial", name: "Batu Industrial", style: "Industrial", gayaAset: "Industrial",
  lot: [6, 10], bangunan: [6, 6], muka: 3, pohon: 0.6, roof: "miring", roofLabel: "miring satu arah, tinggi di depan",
  lantaiWarna: 0xa9a7a1,
  palette: { wall: "#e8e2d8", accent: "#9c4a2f", roof: "#33383d", door: "#2e3236", trim: "#f2ede4" },
  tagline: "Kamar di dua sudut yang berseberangan, dapur dan meja bar di tengah, atap miring dengan jendela atas.",
  desc: "Kamar utama di depan, kamar anak di belakang, keduanya terpisah oleh ruang bersama. Atap tinggi di depan memberi deretan jendela atas, jadi ada cahaya tambahan tanpa jendela samping.",
  features: ["Kamar utama dan kamar anak tidak bersebelahan",
    "Dapur terbuka ke ruang tamu, dengan meja bar dua bangku",
    "Bata ekspos, lantai abu seperti beton, jendela atas di bawah atap tinggi"],
  cocok: "Yang ingin tampilan tegas dan perawatan fasad ringan.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Kamar Tidur Utama", "bed1", 0, 0, 2.6, 3, "Di depan kiri, pintu dari dapur."),
    R("Ruang Tamu & Keluarga", "living", 2.6, 0, 3.4, 3, "Pintu utama, sofa menghadap TV."),
    R("Dapur & Bar", "kitchen", 0, 3, 3.6, 1.6, "Kitchen set di dinding kiri, meja bar dua kursi."),
    R("Kamar Mandi", "bath", 0, 4.6, 1.6, 1.4, "Pintu geser dari dapur, lubang angin ke belakang."),
    R("Area Cuci", "laundry", 1.6, 4.6, 2, 1.4, "Mesin cuci dan pintu ke halaman jemur."),
    R("Kamar Tidur Anak", "bed2", 3.6, 3, 2.4, 3, "Jendela ke halaman belakang, ada meja belajar."),
  ],
  bukaan: [
    B(true, 0, 1.3, 1.4, "jendela"), B(true, 0, 3.4, 0.9, "pintu-utama"), B(true, 0, 5, 1.4, "jendela"),
    B(true, 6, 0.8, 0.6, "ventilasi"), { ...B(true, 6, 2.45, 0.75, "pintu"), aset: "pintu-geser" }, B(true, 6, 4.8, 1.4, "jendela"),
    B(true, 3, 3.1, 0.9, "lubang"), B(true, 4.6, 2.6, 1.4, "lubang"),
    { ...B(true, 4.6, 1.15, 0.7, "pintu-km"), aset: "pintu-geser", balik: true },
    { ...B(true, 3, 1.1, 0.75, "pintu"), aset: "pintu-lipat" }, { ...B(false, 3.6, 3.8, 0.75, "pintu"), aset: "pintu-lipat" },
  ],
  perabot: [
    P("kasur-platform", 1.05, 1.0, 1.4, 2, "kiri"), P("lemari-pakaian", 2.25, 2.4, 1.1, 0.55, "kanan"),
    P("sofa", 5.52, 1.6, 1.8, 0.85, "kanan"), P("meja-tv", 2.82, 1.5, 0.7, 0.4, "kiri"), P("karpet", 4.3, 1.6, 1.5, 1, "kiri"),
    P("kitchen-set", 0.34, 3.75, 1.3, 0.6, "kiri"),
    P("meja-bar", 2.05, 3.25, 1, 0.35),
    P("shower", 0.4, 5.55, 0.75, 0.75, "belakang"), P("closet-duduk", 1.25, 5.62, 0.42, 0.66, "belakang"),
    P("wastafel-km", 0.22, 4.9, 0.45, 0.36, "kiri"),
    P("mesin-cuci", 3.25, 5.6, 0.6, 0.58, "kanan"),
    P("kasur-single", 4.95, 5.55, 0.9, 2, "kanan"), P("lemari-pakaian", 3.9, 4.7, 0.8, 0.55, "kiri"),
    P("meja-kerja", 5.45, 3.35, 0.9, 0.55),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -3, w: 3, d: 3, note: "Kerikil dan tanaman di depan kamar utama." },
    { name: "Parkir Motor", type: "carport", x: 3, y: -3, w: 3, d: 3, note: "Dua motor; dalamnya 3 m, tidak cukup untuk mobil." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 6, w: 6, d: 1, note: "Jemuran, dicapai lewat area cuci." },
  ] }],
};
