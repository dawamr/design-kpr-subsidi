import { R } from "./ruang.js";

export default {
  id:"batu-industrial", name:"Batu Industrial", style:"Industrial", lot:[6,10],
  tagline:"Bata ekspos, hitam doff, dan atap miring satu arah. Tegas, maskulin, perawatan fasad minim.",
  desc:"Denah dibalik dari standar: kamar utama di depan kiri, ruang tamu di kanan dekat carport. Cocok kalau ingin fasad beda dari tetangga tanpa bongkar struktur.",
  roof:"miring", carport:"kanan",
  palette:{wall:"#e8e2d8",accent:"#9c4a2f",roof:"#33383d",door:"#2e3236",trim:"#f2ede4"},
  budget:[35,55],
  budgetItems:[["Bata ekspos / wall panel fasad",13],["Kanopi besi hollow + spandek",9],["Kitchen set hitam doff",12],["Pagar besi + carport keramik",8],["Lighting industrial",5]],
  features:["Bata ekspos tidak perlu dicat ulang bertahun-tahun","Atap miring satu arah memberi kesan modern tanpa ubah denah","Palet hitam–bata–beton, furnitur kayu tinggal mengikuti"],
  cocok:"Yang ingin tampilan beda dan tidak mau ribet perawatan cat fasad.",
  rooms:[
    R("Kamar Tidur 1","bed1",0,0,3,2.8,"Di depan kiri, lebih privat dari ruang tamu."),
    R("Ruang Tamu","living",3,0,3,2.8,"Dekat pintu masuk dan carport di kanan."),
    R("Kamar Tidur 2","bed2",0,2.8,2.6,3.2,"Memanjang: kasur + meja kerja/belajar di ujung."),
    R("Ruang Keluarga","family",2.6,2.8,3.4,1.7,"Area TV dan santai di tengah rumah."),
    R("Dapur","kitchen",2.6,4.5,2,1.5,"Kitchen set bentuk L kecil di sudut belakang."),
    R("Kamar Mandi","bath",4.6,4.5,1.4,1.5,"Shower + kloset; dinding semen ekspos ala industrial.")
  ]
};
