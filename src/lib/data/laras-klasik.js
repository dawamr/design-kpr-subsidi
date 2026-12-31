import { R } from "./ruang.js";

export default {
  id:"laras-klasik", name:"Laras Klasik Modern", style:"Klasik Modern", lot:[6,12],
  tagline:"Pilar dan lis profil, warna krem–cokelat, ruang makan khusus. Kesan mapan tanpa terlihat tua.",
  desc:"Untuk yang suka tampilan rumah 'jadi': fasad simetris, teras berpilar, dan di dalam ada ruang makan terpisah dari dapur. Halaman belakang 2 m untuk pengembangan dapur basah kelak.",
  roof:"limas", carport:"kanan",
  palette:{wall:"#f3e9d7",accent:"#8a6b4a",roof:"#5d4037",door:"#6d4c2f",trim:"#ffffff"},
  budget:[55,85],
  budgetItems:[["Pilar + lis profil fasad",16],["Kanopi carport + pagar klasik",13],["Kitchen set panel klasik",17],["Interior: plafon & lampu gantung",12],["Taman + batu alam teras",10]],
  features:["Fasad simetris berpilar, kesan mapan dan rapi","Ruang makan khusus, tidak menyatu dengan dapur","Halaman belakang siap dikembangkan jadi dapur basah"],
  cocok:"Keluarga yang sering menerima tamu dan suka tampilan formal.",
  rooms:[
    R("Ruang Tamu","living",0,0,3,3,"Sofa set formal menghadap pintu; dinding aksen panel."),
    R("Kamar Tidur 1","bed1",3,0,3,3,"Kasur queen + meja rias di sisi jendela."),
    R("Kamar Tidur 2","bed2",0,3,2.6,3,"Kasur double + lemari; memanjang ke belakang."),
    R("Ruang Makan","dining",2.6,3,3.4,1.4,"Meja makan 4–6 kursi, lampu gantung di tengah."),
    R("Dapur","kitchen",2.6,4.4,2,1.6,"Kitchen set panel, kompor dan sink sejajar."),
    R("Kamar Mandi","bath",4.6,4.4,1.4,1.6,"Kloset + shower; keramik motif klasik.")
  ]
};
