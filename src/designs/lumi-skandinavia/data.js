import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "lumi-skandinavia", name: "Lumi Skandinavia", style: "Skandinavia", gayaAset: "Skandinavia",
  lot: [6, 10], bangunan: [6, 6], muka: 2.5, roof: "pelana", roofLabel: "pelana curam",
  lantaiWarna: 0xd9c29a,
  palette: { wall: "#ffffff", accent: "#d9b98c", roof: "#7a7f84", door: "#c9a876", trim: "#ffffff" },
  tagline: "Dua kamar di depan, ruang keluarga selebar rumah di belakang yang terbuka ke teras kayu.",
  desc: "Foyer di tengah memisahkan kedua kamar dan mengantar ke ruang keluarga, makan, dan dapur yang menghadap halaman belakang. Cat putih dan lantai motif kayu muda.",
  features: ["Ruang bersama 4,6 × 3 m menghadap teras belakang",
    "Kedua kamar berjendela ke depan dan dipisahkan foyer",
    "Atap pelana curam dengan jendela loteng di muka"],
  cocok: "Yang sering berkumpul di rumah dan ingin ruang keluarga yang tenang, jauh dari jalan.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Kamar Tidur Utama", "bed1", 0, 0, 2.6, 3, "Jendela ke depan, pintu dari foyer."),
    R("Foyer", "living", 2.6, 0, 1, 3, "Pintu utama dan akses ke kedua kamar."),
    R("Kamar Tidur Anak", "bed2", 3.6, 0, 2.4, 3, "Kasur single dan meja belajar."),
    R("Ruang Keluarga & Dapur", "family", 0, 3, 4.6, 3, "Duduk, makan, dan memasak dalam satu ruang."),
    R("Area Cuci", "laundry", 4.6, 3, 1.4, 1.4, "Mesin cuci dan jemuran dalam."),
    R("Kamar Mandi", "bath", 4.6, 4.4, 1.4, 1.6, "Pintu geser, lubang angin ke belakang."),
  ],
  bukaan: [
    B(true, 0, 1.3, 1.4, "jendela"), { ...B(true, 0, 3.1, 0.85, "pintu-utama"), varian: 1 }, B(true, 0, 4.8, 1.4, "jendela"),
    B(true, 6, 1.2, 1.6, "jendela"), { ...B(true, 6, 3, 0.9, "pintu"), aset: "pintu-kaca-aluminium" }, B(true, 6, 5.3, 0.6, "ventilasi"),
    B(true, 3, 3.1, 0.9, "lubang"), B(false, 4.6, 3.7, 1, "lubang"),
    { ...B(true, 4.4, 5.05, 0.7, "pintu-km"), aset: "pintu-lipat" },
    { ...B(false, 2.6, 2.3, 0.75, "pintu"), aset: "pintu-geser", balik: true }, { ...B(false, 3.6, 2.3, 0.75, "pintu"), aset: "pintu-geser" },
  ],
  perabot: [
    P("kasur-platform", 1.05, 0.88, 1.4, 2, "kiri"), P("lemari-pakaian", 0.7, 2.7, 1.2, 0.55, "belakang"),
    P("kasur-single", 4.95, 0.55, 0.9, 2, "kanan"), P("lemari-pakaian", 5.4, 2.7, 0.9, 0.55, "belakang"),
    P("meja-kerja", 5.67, 1.6, 0.9, 0.55, "kanan"),
    P("sofa", 1.2, 5.55, 1.8, 0.85, "belakang"), P("meja-tv", 1.2, 3.22, 0.7, 0.4), P("karpet", 1.2, 4.4, 1.4, 1),
    { ...P("meja-makan", 2.7, 4.4, 0.6, 0.5), kursi: 2 },
    P("kitchen-set", 4.26, 5.2, 1.45, 0.6, "kanan"),
    P("mesin-cuci", 5.68, 3.4, 0.6, 0.58, "kanan"),
    P("shower", 5.55, 5.55, 0.75, 0.75, "belakang"), P("closet-duduk", 4.9, 5.62, 0.42, 0.66, "belakang"),
    P("wastafel-km", 5.78, 4.9, 0.45, 0.36, "kanan"),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -2.5, w: 3, d: 2.5, note: "Rumput dan jalan setapak ke pintu." },
    { name: "Parkir Motor", type: "carport", x: 3, y: -2.5, w: 3, d: 2.5, note: "Dua motor; dalamnya 2,5 m, tidak cukup untuk mobil." },
    { name: "Teras Belakang", type: "belakang", x: 0, y: 6, w: 6, d: 1.5, note: "Dek kayu di depan ruang keluarga." },
  ] }],
};
