import { R } from "./ruang.js";

export default {
  id:"lumi-skandinavia", name:"Lumi Skandinavia", style:"Skandinavia", lot:[6,10],
  tagline:"Putih, kayu muda, atap pelana curam. Terang dan rapi, budget renovasi paling bersahabat.",
  desc:"Mengandalkan cat putih, lantai vinyl motif kayu, dan furnitur ramping. Ruang tamu memanjang membuat rumah terasa dalam, bukan sempit.",
  roof:"pelana", carport:"kiri",
  palette:{wall:"#ffffff",accent:"#d9b98c",roof:"#7a7f84",door:"#c9a876",trim:"#ffffff"},
  budget:[25,45],
  budgetItems:[["Cat putih fasad + aksen kayu",7],["Kanopi carport simpel",6],["Kitchen set putih",10],["Lantai vinyl motif kayu",9],["Pagar kayu + taman mini",6]],
  features:["Palet terang membuat 36 m² terasa lebih besar","Atap pelana curam: loteng bisa untuk penyimpanan ringan","Furnitur ramping IKEA-style banyak pilihan murah"],
  cocok:"Budget terbatas tapi ingin hasil terlihat bersih dan terang.",
  rooms:[
    R("Ruang Tamu","living",0,0,2.7,3.6,"Memanjang ke dalam; sofa 2 seat + rak TV ramping."),
    R("Kamar Tidur 1","bed1",2.7,0,3.3,3,"Kasur queen + lemari geser agar hemat ruang buka pintu."),
    R("Kamar Tidur 2","bed2",0,3.6,2.7,2.4,"Kamar anak: kasur single, meja belajar, lemari kecil."),
    R("Ruang Keluarga","family",2.7,3,3.3,1.5,"Sudut baca / area main anak di depan dapur."),
    R("Dapur","kitchen",2.7,4.5,1.9,1.5,"Kitchen set L mungil, kulkas di sisi ruang keluarga."),
    R("Kamar Mandi","bath",4.6,4.5,1.4,1.5,"Putih bersih, cermin besar agar terasa lega.")
  ]
};
