import { R } from "../../lib/data/ruang.js";

/* Koordinat meter: x dari kiri lahan, y dari muka bangunan ke belakang. */
const B = (datar, di, pos, lebar, jenis) => ({ datar, di, pos, lebar, jenis });
const P = (aset, x, y, w, d, sandar = "depan") => ({ aset, x, y, w, d, sandar });

export default {
  id: "kala-japandi", name: "Kala Japandi", style: "Japandi", gayaAset: "Japandi",
  lot: [6, 12], bangunan: [6, 6], muka: 4, pohon: 0.5, roof: "pelana", roofLabel: "pelana menghadap jalan",
  palette: { wall: "#faf6ee", accent: "#c8a87e", roof: "#4a4238", door: "#a97c50", trim: "#ffffff" },
  tagline: "Kamar di sayap kiri, ruang bersama memanjang di kanan, berujung di teras kayu belakang.",
  desc: "Halaman belakang 2 m dipakai sebagai teras kayu untuk makan di luar, dengan tempat cuci beratap di sampingnya. Jendela hanya di muka dan belakang karena dinding samping menempel tetangga.",
  features: ["Ruang tamu, dapur, dan makan tersambung dari pintu depan sampai pintu belakang",
    "Teras kayu belakang sebagai ruang makan luar, cuci jemur terpisah di sampingnya",
    "Kisi kayu di muka, kayu terang dan putih hangat"],
  cocok: "Keluarga kecil yang suka interior terang dan makan bersama di teras.",
  lantai: [{ nama: "Lantai 1", rooms: [
    R("Kamar Tidur Utama", "bed1", 0, 0, 2.8, 3, "Jendela ke taman depan."),
    R("Kamar Tidur Anak", "bed2", 0, 3, 2.8, 3, "Jendela ke teras belakang, ada meja belajar."),
    R("Ruang Tamu & Keluarga", "living", 2.8, 0, 3.2, 3.2, "Sofa menghadap TV, karpet jadi pembatas zona."),
    R("Dapur", "kitchen", 2.8, 3.2, 1.7, 2.8, "Kitchen set di dinding kamar mandi, pintu ke teras belakang."),
    R("Ruang Makan", "dining", 4.5, 3.2, 1.5, 1.4, "Meja kecil dua kursi; makan ramai-ramai di teras belakang."),
    R("Kamar Mandi", "bath", 4.5, 4.6, 1.5, 1.4, "Pintu dari ruang makan, lubang angin ke belakang."),
  ],
  bukaan: [
    B(true, 0, 1.4, 1.4, "jendela"), B(true, 0, 3.5, 0.9, "pintu-utama"), B(true, 0, 4.9, 1.4, "jendela"),
    B(true, 6, 1.4, 1.4, "jendela"), B(true, 6, 3.4, 0.8, "pintu"), B(true, 6, 5.25, 0.5, "ventilasi"),
    B(true, 3.2, 4.4, 3, "lubang"), B(false, 4.5, 3.9, 1.3, "lubang"), 
    /* kamar mandi sempit: pintu geser di sisi ruang makan, tidak makan ruang */
    { ...B(true, 4.6, 5.25, 0.7, "pintu-km"), aset: "pintu-geser", balik: true },
   
    { ...B(false, 2.8, 2.4, 0.8, "pintu"), aset: "pintu-panel-kayu", balik: true }, B(false, 2.8, 3.75, 0.8, "pintu"),
  ],
  perabot: [
    P("sofa", 5.52, 1.7, 1.8, 0.85, "kanan"), P("meja-tv", 3.02, 1.3, 0.8, 0.4, "kiri"), P("karpet", 4.3, 1.7, 1.5, 1, "kiri"),
    P("kitchen-set", 4.18, 5.3, 1.35, 0.6, "kanan"),
    { ...P("meja-makan", 5.6, 3.4, 0.6, 0.5, "depan"), kursi: 2 },
    P("shower", 5.55, 5.55, 0.75, 0.75, "belakang"), P("closet-duduk", 4.85, 5.62, 0.42, 0.66, "belakang"),
    P("wastafel-km", 4.7, 4.95, 0.45, 0.36, "kiri"),
    P("dipan-kayu", 1.05, 0.9, 1.6, 2, "kiri"), P("lemari-pakaian", 0.75, 2.7, 1.2, 0.55, "belakang"),
    P("kasur-single", 1.0, 3.6, 0.9, 2, "kiri"), P("lemari-pakaian", 2.45, 5.5, 0.9, 0.55, "kanan"),
    P("meja-kerja", 1.4, 5.65, 0.9, 0.55, "belakang"),
  ],
  /* area luar; y negatif = di depan bangunan */
  luar: [
    { name: "Taman Depan", type: "taman", x: 0, y: -4, w: 3, d: 4, note: "Kerikil dan satu pohon peneduh di depan kamar utama." },
    { name: "Carport", type: "carport", x: 3, y: -4, w: 3, d: 4, note: "4 × 3 m: pas untuk satu mobil kecil." },
    { name: "Teras Kayu", type: "teras", x: 0, y: 6, w: 4.2, d: 2, note: "Ruang makan luar, dicapai lewat pintu dapur." },
    { name: "Cuci Beratap", type: "belakang", x: 4.2, y: 6, w: 1.8, d: 2, note: "Mesin cuci dan jemuran di bawah atap ringan." },
  ] }],
};
