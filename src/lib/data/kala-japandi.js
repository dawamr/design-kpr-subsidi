import { R } from "./ruang.js";

export default {
  id:"kala-japandi", name:"Kala Japandi", style:"Japandi", lot:[6,12],
  tagline:"Ruang tamu dan keluarga menyatu memanjang, kayu terang dan putih hangat, halaman belakang lebih lega.",
  desc:"Lahan 72 memberi napas: carport lebih panjang dan halaman belakang 2 m bisa jadi taman kecil atau area cuci jemur tertutup.",
  roof:"pelana", carport:"kanan",
  palette:{wall:"#faf6ee",accent:"#c8a87e",roof:"#4a4238",door:"#a97c50",trim:"#ffffff"},
  budget:[45,75],
  budgetItems:[["Panel kayu fasad + cat",12],["Kanopi + deck carport",11],["Kitchen set kayu terang",16],["Interior: vinyl & lighting",14],["Taman belakang + pagar",9]],
  features:["Open plan tamu–keluarga terasa jauh lebih luas dari 36 m²","Area cuci terpisah di belakang, tidak makan dapur","Palet kayu terang + putih, minim dekorasi"],
  cocok:"Yang suka interior terang dan sering kumpul keluarga di satu ruang besar.",
  rooms:[
    R("Ruang Tamu & Keluarga","living",0,0,3.6,3.2,"Satu ruang besar: sofa menghadap TV, karpet jadi pembatas zona."),
    R("Kamar Tidur 1","bed1",3.6,0,2.4,3.2,"Kasur queen pas; lemari tanam di dinding ujung agar tidak makan ruang."),
    R("Kamar Tidur 2","bed2",0,3.2,3,2.8,"Cukup untuk kasur double dan lemari kecil."),
    R("Dapur & Makan","kitchen",3,3.2,3,1.6,"Meja makan 4 kursi menyatu dengan kitchen set bentuk L pendek."),
    R("Kamar Mandi","bath",3,4.8,1.5,1.2,"Shower tanpa bak; ventilasi ke halaman belakang."),
    R("Area Cuci","laundry",4.5,4.8,1.5,1.2,"Mesin cuci 1 tabung + rak deterjen, akses langsung ke jemuran.")
  ]
};
