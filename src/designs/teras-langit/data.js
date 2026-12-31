import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });
const kamarMandiTengah = () => [
  P("shower", 7.95, 5.55, 0.8, 0.8, "belakang"), P("closet-duduk", 6.95, 5.6, 0.42, 0.66, "belakang"),
  P("wastafel-km", 6.85, 4.55, 0.6, 0.46, "kiri"),
];

const bawah = {
  nama: "Lantai 1",
  rooms: [
    R("Ruang Tamu", "living", 0, 0, 4.4, 3.4, "Pintu utama di bawah kanopi kecil."),
    R("Dapur & Makan", "kitchen", 0, 3.4, 4.4, 2.6, "Pintu ke halaman belakang."),
    R("Ruang Keluarga", "family", 4.4, 0, 4, 3.4, "Menyatu dengan ruang tamu, dekat tangga."),
    R("Tangga", "stair", 4.4, 3.4, 2.2, 2.6, "Tangga U dengan bordes."),
    R("Kamar Mandi", "bath", 6.6, 3.4, 1.8, 2.6, "Untuk lantai bawah dan tamu."),
    R("Kamar Orang Tua", "bed1", 8.4, 0, 3.6, 4, "Tanpa naik tangga."),
    R("Area Cuci", "laundry", 8.4, 4, 3.6, 2, "Masuk dari halaman belakang."),
  ],
  bukaan: [
    B(true, 0, 1.4, 1.6, "jendela"), B(true, 0, 3.4, 1.3, "pintu-utama"), B(true, 0, 6.4, 2.4, "jendela"),
    B(true, 0, 10.2, 1.6, "jendela"),
    B(false, 0, 1.7, 1.2, "jendela"), B(false, 0, 4.7, 1.2, "jendela"),
    B(false, 12, 1.8, 1.2, "jendela"), B(false, 12, 5, 0.8, "jendela"),
    B(true, 6, 3.6, 0.9, "pintu"), B(true, 6, 5.5, 1, "ventilasi"), B(true, 6, 7.5, 0.6, "ventilasi"),
    B(true, 6, 9.2, 0.8, "pintu-km"),
    B(false, 4.4, 1.7, 2.6, "lubang"), B(true, 3.4, 2.2, 3.4, "lubang"), B(true, 3.4, 4.9, 0.9, "lubang"),
    B(true, 3.4, 7.5, 0.75, "pintu-km"), B(false, 8.4, 2.6, 0.9, "pintu"),
  ],
  perabot: [
    P("sofa", 0.55, 1.7, 1.9, 0.88, "kiri"), P("karpet", 2, 1.7, 1.7, 1.2, "kiri"),
    P("kitchen-set", 1.4, 5.65, 2.4, 0.62, "belakang"), P("meja-makan", 1.2, 4.35, 1.2, 0.85, "kiri"),
    P("meja-tv", 8.18, 1.1, 1.6, 0.42, "kanan"), P("sofa", 6, 1.4, 1.9, 0.88, "kiri"), P("karpet", 7.1, 1.2, 1.5, 1, "kiri"),
    ...kamarMandiTengah(),
    P("dipan-kayu", 10.9, 1.9, 1.6, 2, "kanan"), P("lemari-pakaian", 11.2, 3.7, 1.4, 0.55, "belakang"),
    P("mesin-cuci", 11.4, 4.4, 0.6, 0.58),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -3, w: 2.4, d: 3, note: "Peneduh di depan ruang tamu." },
    { name: "Teras", type: "teras", x: 2.4, y: -1.4, w: 6, d: 1.4, note: "Teras depan dengan kanopi di atas pintu utama." },
    { name: "Jalan Setapak", type: "teras", x: 2.4, y: -3, w: 6, d: 1.6, note: "Dari gerbang ke teras." },
    { name: "Carport", type: "carport", x: 8.4, y: -3, w: 3.6, d: 3, note: "Satu mobil atau dua motor." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 6, w: 12, d: 1, note: "Jemuran dan akses area cuci." },
  ],
};

const atas = {
  nama: "Lantai 2",
  rooms: [
    R("Kamar Tidur Utama", "bed1", 0, 0, 4.4, 3.8, "Jendela lebar ke depan."),
    R("Kamar Mandi Utama", "bath", 0, 3.8, 2.4, 2.2, "Hanya dari kamar utama."),
    R("Ruang Kerja", "work", 2.4, 3.8, 2, 2.2, "Meja menghadap halaman belakang."),
    R("Ruang Santai", "family", 4.4, 1.4, 4, 2, "Membuka ke balkon."),
    R("Tangga", "stair", 4.4, 3.4, 2.2, 2.6, "Turun ke ruang keluarga."),
    R("Kamar Mandi Anak", "bath", 6.6, 3.4, 1.8, 2.6, "Dipakai dua kamar anak."),
    R("Kamar Anak 1", "bed2", 8.4, 0, 3.6, 2.6, "Jendela ke depan dan samping."),
    R("Kamar Anak 2", "bed2", 8.4, 2.6, 3.6, 3.4, "Jendela samping."),
  ],
  bukaan: [
    B(true, 0, 2.2, 2.2, "jendela"), B(true, 0, 10.2, 1.6, "jendela"),
    B(true, 1.4, 5.6, 1.2, "pintu-balkon"), B(true, 1.4, 7.4, 1.2, "jendela"),
    B(false, 0, 1.9, 1.2, "jendela"), B(false, 12, 1.3, 1, "jendela"), B(false, 12, 4.3, 1.2, "jendela"),
    B(true, 6, 1.2, 0.6, "ventilasi"), B(true, 6, 3.4, 1, "jendela"), B(true, 6, 5.5, 1, "jendela"),
    B(true, 6, 7.5, 0.6, "ventilasi"),
    B(false, 4.4, 2.6, 0.9, "pintu"), B(true, 3.8, 1.2, 0.75, "pintu-km"), B(true, 3.8, 3.4, 0.8, "pintu"),
    B(true, 3.4, 6, 0.9, "lubang"), B(true, 3.4, 7.5, 0.75, "pintu-km"),
    B(false, 8.4, 2, 0.8, "pintu"), B(false, 8.4, 3, 0.75, "pintu"),
  ],
  perabot: [
    P("kasur-platform", 1.2, 1.9, 1.6, 2, "kiri"), P("lemari-pakaian", 4.1, 0.9, 1.4, 0.55, "kanan"),
    P("shower", 1.95, 5.55, 0.8, 0.8, "belakang"), P("closet-duduk", 0.35, 5.6, 0.42, 0.66, "belakang"),
    P("wastafel-km", 0.3, 4.93, 0.6, 0.46, "kiri"),
    P("meja-kerja", 3.4, 5.6, 1.4, 0.6, "belakang"),
    P("sofa", 6.9, 1.9, 1.2, 0.88), P("karpet", 6.4, 2.4, 1.6, 1),
    ...kamarMandiTengah(),
    P("kasur-single", 10.9, 1.85, 0.9, 2, "kanan"), P("lemari-pakaian", 11.45, 0.35, 0.9, 0.55),
    P("kasur-single", 10.9, 4, 0.9, 2, "kanan"), P("lemari-pakaian", 10.2, 5.7, 1.2, 0.55, "belakang"),
  ],
  luar: [{ name: "Balkon", type: "balkon", x: 4.4, y: 0, w: 4, d: 1.4, note: "Balkon tengah berpagar kayu." }],
};

export default {
  id: "teras-langit", name: "Teras Langit", style: "Modern Tropis", gayaAset: "Japandi",
  lot: [12, 10], bangunan: [12, 6], muka: 3, rumah: 2, roof: "pelana", roofLabel: "dua pelana kembar",
  palette: { wall: "#f3efe6", accent: "#b5653f", roof: "#33363a", door: "#8a5a36", trim: "#ffffff" },
  tagline: "Dua kavling jadi satu rumah dua lantai: dua atap pelana mengapit balkon tengah.",
  desc: "Lantai bawah untuk ruang bersama dan kamar orang tua; lantai atas untuk kamar utama, dua kamar anak, dan ruang santai yang membuka ke balkon.",
  features: ["Kamar orang tua di lantai 1, tanpa naik tangga", "Balkon tengah yang mundur di antara dua pelana",
    "Tiga kamar mandi, kamar mandi tengah bertumpuk agar pipa sederhana"],
  cocok: "Keluarga tiga generasi yang menggabungkan dua kavling bersebelahan.",
  lantai: [bawah, atas],
};
