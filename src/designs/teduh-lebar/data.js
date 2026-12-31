import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "teduh-lebar", name: "Teduh Lebar", style: "Tropis Kontemporer", gayaAset: "Tropis Modern",
  lot: [12, 10], bangunan: [12, 6], muka: 3, rumah: 2, roof: "pelana", roofLabel: "pelana rendah 12 m",
  palette: { wall: "#f4efe4", accent: "#a5633a", roof: "#4b3a32", door: "#8a5a36", trim: "#ffffff" },
  tagline: "Dua kavling jadi satu rumah melebar: ruang bersama di tengah, kamar di dua sayap, satu atap panjang.",
  desc: "Lebar muka 12 m dipakai untuk tiga lajur: sayap kamar utama di kiri, ruang tamu, keluarga, dan dapur menyatu di tengah, serta dua kamar anak di kanan.",
  features: ["Kamar utama terpisah dari kamar anak, dengan kamar mandi dan ruang kerja sendiri",
    "Ruang tamu, keluarga, dan dapur menyatu 4,4 × 6 m dengan pintu ke halaman belakang",
    "Teras tengah, bidang roster, carport di kanan, dan taman di kiri"],
  cocok: "Keluarga dengan dua anak yang menggabungkan dua kavling bersebelahan.",
  lantai: [{ rooms: [
    R("Kamar Tidur Utama", "bed1", 0, 0, 4, 3.8, "Jendela ke taman depan dan samping, punya kamar mandi sendiri."),
    R("Kamar Mandi Utama", "bath", 0, 3.8, 2, 2.2, "Hanya dari kamar utama."),
    R("Ruang Kerja", "work", 2, 3.8, 2, 2.2, "Meja menghadap halaman belakang."),
    R("Ruang Tamu & Keluarga", "living", 4, 0, 4.4, 3.6, "Pintu utama kupu tarung, menyambung ke dapur tanpa sekat."),
    R("Dapur & Makan", "kitchen", 4, 3.6, 4.4, 2.4, "Pintu belakang ke halaman jemur."),
    R("Kamar Tidur 2", "bed2", 8.4, 0, 3.6, 2.4, "Jendela ke depan dan samping."),
    R("Kamar Tidur 3", "bed2", 8.4, 2.4, 3.6, 2.2, "Jendela samping."),
    R("Kamar Mandi", "bath", 8.4, 4.6, 2, 1.4, "Untuk kamar anak dan tamu, masuk dari dapur."),
    R("Area Cuci", "laundry", 10.4, 4.6, 1.6, 1.4, "Masuk dari halaman belakang."),
  ] }],
  bukaan: [
    B(true, 0, 1.2, 1.6, "jendela"), B(true, 0, 5.6, 1.3, "pintu-utama"), B(true, 0, 7.35, 1.2, "jendela"),
    B(true, 0, 10.2, 1.6, "jendela"),
    B(false, 0, 1.9, 1.2, "jendela"), B(false, 12, 1.2, 1, "jendela"), B(false, 12, 3.5, 1, "jendela"),
    B(true, 6, 1, 0.6, "ventilasi"), B(true, 6, 3, 1, "jendela"), B(true, 6, 5, 0.9, "pintu"),
    B(true, 6, 7, 1.2, "jendela"), B(true, 6, 9.4, 0.6, "ventilasi"), B(true, 6, 11.2, 0.8, "pintu-km"),
    B(false, 4, 2.9, 0.85, "pintu"), B(true, 3.8, 1, 0.75, "pintu-km"), B(true, 3.8, 3, 0.8, "pintu"),
    B(false, 8.4, 1.2, 0.85, "pintu"), B(false, 8.4, 3, 0.85, "pintu"), B(false, 8.4, 5.3, 0.72, "pintu-km"),
    B(true, 3.6, 6.2, 3.8, "lubang"),
  ],
  perabot: [
    P("dipan-kayu", 1.1, 1.4, 1.6, 2, "kiri"), P("lemari-pakaian", 3.2, 0.35, 1.2, 0.55),
    P("shower", 1.55, 5.55, 0.8, 0.8, "belakang"), P("closet-duduk", 0.35, 5.6, 0.42, 0.66, "belakang"),
    P("wastafel-km", 0.3, 4.5, 0.6, 0.46, "kiri"),
    P("meja-kerja", 3, 5.6, 1.4, 0.6, "belakang"), P("tanaman-pot", 3.65, 4.2, 0.4, 0.4),
    P("karpet", 5.4, 1.6, 1.7, 1.2, "kiri"), P("meja-tv", 4.3, 1.2, 1.6, 0.42, "kiri"),
    P("sofa", 6.7, 1.6, 1.9, 0.88, "kanan"), P("tanaman-pot", 8.05, 2.05, 0.4, 0.4),
    P("kitchen-set", 6.7, 5.65, 2.2, 0.62, "belakang"), P("meja-makan", 5.5, 4.35, 1.2, 0.85),
    P("kasur-single", 10.9, 1.85, 0.9, 2, "kanan"), P("lemari-pakaian", 11.5, 0.35, 0.85, 0.55),
    P("kasur-single", 10.9, 4.05, 0.9, 2, "kanan"), P("lemari-pakaian", 9.9, 2.75, 1, 0.55),
    P("shower", 9.95, 5.55, 0.8, 0.8, "belakang"), P("closet-duduk", 9.3, 4.97, 0.42, 0.66),
    P("wastafel-km", 8.75, 4.87, 0.55, 0.46),
    P("mesin-cuci", 10.8, 4.92, 0.6, 0.58),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -3, w: 4, d: 3, note: "Resapan dan peneduh di depan kamar utama." },
    { name: "Teras", type: "teras", x: 4, y: -1.8, w: 4.4, d: 1.8, note: "Teras tengah yang menaungi pintu utama." },
    { name: "Carport", type: "carport", x: 8.4, y: -3, w: 3.6, d: 3, note: "Satu mobil atau dua motor dan sepeda." },
    { name: "Halaman Belakang", type: "belakang", x: 0, y: 6, w: 12, d: 1, note: "Jemuran dan akses area cuci." },
  ],
};
