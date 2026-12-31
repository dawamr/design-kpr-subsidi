import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "senja-tropis", name: "Senja Tropis", style: "Tropis Modern", gayaAset: "Tropis Modern",
  lot: [6, 12], bangunan: [6, 7], muka: 4, pohon: 4.8, roof: "limas", roofLabel: "limas mengelilingi taman dalam",
  palette: { wall: "#f7efe2", accent: "#b5651d", roof: "#6e3b2a", door: "#7a4a2b", trim: "#fffaf0" },
  tagline: "Taman dalam di tengah rumah: dua kamar dan dapur mendapat cahaya dan angin dari sana.",
  desc: "Dinding samping menempel tetangga, jadi udara dan cahaya diambil dari taman 3 × 2 m di tengah. Atap di sekeliling taman perlu talang air hujan.",
  features: ["Taman dalam terbuka ke langit, terlihat dari dapur dan kedua kamar",
    "Ruang tamu dan dapur menyatu, semua pintu membuka ke ruang bersama",
    "Roster dan jendela lebar di muka, atap limas"],
  cocok: "Lahan yang terasa panas dan pengap, dan yang suka tanaman di dalam rumah.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Ruang Tamu & Keluarga", "living", 0, 0, 3, 3.4, "Sofa menghadap TV, menyambung ke dapur tanpa sekat."),
    R("Dapur & Makan", "kitchen", 0, 3.4, 3, 2.2, "Kitchen set di dinding kiri, pintu kaca ke taman dalam."),
    R("Kamar Mandi", "bath", 0, 5.6, 1.8, 1.4, "Pintu geser dari dapur, lubang angin ke belakang."),
    R("Area Cuci", "laundry", 1.8, 5.6, 1.2, 1.4, "Mesin cuci dan pintu ke halaman jemur."),
    R("Kamar Tidur Utama", "bed1", 3, 0, 3, 2.8, "Jendela ke depan dan ke taman dalam."),
    R("Kamar Tidur Anak", "bed2", 3, 4.8, 3, 2.2, "Jendela ke taman dalam dan halaman belakang."),
  ],
  bukaan: [
    B(true, 0, 0.9, 1.2, "jendela"), B(true, 0, 2.2, 0.9, "pintu-utama"), B(true, 0, 4.5, 1.6, "jendela"),
    B(true, 2.8, 4.5, 1.6, "jendela"), B(true, 4.8, 4.5, 1.4, "jendela"),
    B(true, 7, 0.9, 0.6, "ventilasi"), { ...B(true, 7, 2.4, 0.75, "pintu"), aset: "pintu-geser" }, B(true, 7, 4.5, 1.4, "jendela"),
    B(true, 3.4, 1.5, 2.8, "lubang"), B(true, 5.6, 2.4, 0.9, "lubang"),
    { ...B(true, 5.6, 1.1, 0.7, "pintu-km"), aset: "pintu-geser", balik: true },
    { ...B(false, 3, 2.1, 0.8, "pintu"), aset: "pintu-lipat", balik: true }, { ...B(false, 3, 4.1, 0.9, "pintu"), aset: "pintu-geser" }, { ...B(false, 3, 5.2, 0.7, "pintu"), aset: "pintu-lipat" },
  ],
  perabot: [
    P("sofa", 0.48, 1.6, 1.8, 0.85, "kiri"), P("meja-tv", 2.78, 1.2, 0.6, 0.4, "kanan"), P("karpet", 1.6, 1.6, 1.4, 1, "kiri"),
    P("kitchen-set", 0.34, 4.5, 1.9, 0.6, "kiri"),
    { ...P("meja-makan", 2.0, 3.9, 0.6, 0.5, "depan"), kursi: 2 },
    P("shower", 0.4, 6.55, 0.75, 0.75, "belakang"), P("closet-duduk", 1.45, 6.6, 0.42, 0.66, "belakang"),
    P("wastafel-km", 0.22, 5.9, 0.45, 0.36, "kiri"),
    P("mesin-cuci", 2.12, 6.2, 0.6, 0.58, "kiri"),
    P("dipan-kayu", 4.95, 0.9, 1.6, 2, "kanan"), P("lemari-pakaian", 5.7, 2.2, 0.9, 0.55, "kanan"),
    P("kasur-single", 4.95, 6.45, 0.9, 2, "kanan"), P("lemari-pakaian", 3.3, 6.4, 0.9, 0.55, "kiri"),
    P("meja-kerja", 5.45, 5.15, 0.9, 0.55),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 3, y: -4, w: 3, d: 4, note: "Resapan dan peneduh di depan kamar utama." },
    { name: "Carport", type: "carport", x: 0, y: -4, w: 3, d: 4, note: "4 × 3 m: pas untuk satu mobil kecil." },
    { name: "Taman Dalam", type: "taman", x: 3, y: 2.8, w: 3, d: 2, note: "Terbuka ke langit; sumber cahaya dan angin untuk kamar dan dapur." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 7, w: 6, d: 1, note: "Jemuran, dicapai lewat area cuci." },
  ] }],
};
