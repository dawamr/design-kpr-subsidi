import { R } from "./ruang.js";

export default {
  id:"senja-tropis", name:"Senja Tropis", style:"Tropis Modern", lot:[6,12],
  tagline:"Bukaan lebar, roster dan tanaman di depan, atap limas tinggi — dirancang untuk udara dan cahaya.",
  desc:"Fasad menghadap jalan dibuat bernafas: jendela besar, roster bata, dan taman depan yang tidak ditutup beton semua. Di dalam, dapur dan area cuci sejajar di belakang.",
  roof:"limas", carport:"kiri",
  palette:{wall:"#f7efe2",accent:"#b5651d",roof:"#6e3b2a",door:"#7a4a2b",trim:"#fffaf0"},
  budget:[60,95],
  budgetItems:[["Roster + fasad bata ekspos",18],["Jendela aluminium besar",16],["Kanopi + carport batu alam",14],["Kitchen set + meja island mini",18],["Taman tropis + pagar",11]],
  features:["Roster membantu sirkulasi udara tanpa membuka jendela lebar-lebar","Taman depan dipertahankan, rumah tidak terasa pengap","Atap limas tinggi: plafon bisa lebih tinggi, ruangan lebih adem"],
  cocok:"Lahan menghadap barat / terasa panas, dan yang suka tanaman di rumah.",
  rooms:[
    R("Ruang Tamu","living",0,0,2.8,3.4,"Memanjang ke dalam; jendela besar di depan untuk cahaya pagi/sore."),
    R("Kamar Tidur 1","bed1",2.8,0,3.2,3,"Kamar terluas di desain ini, muat kasur king 180×200."),
    R("Kamar Tidur 2","bed2",0,3.4,2.8,2.6,"Kasur single/double + lemari; jendela ke halaman belakang."),
    R("Dapur","kitchen",2.8,3,3.2,1.5,"Kitchen set lurus panjang, bisa tambah meja sarapan kecil."),
    R("Kamar Mandi","bath",2.8,4.5,1.6,1.5,"Lebih lega dari standar subsidi: shower + kloset + wastafel kecil."),
    R("Area Cuci","laundry",4.4,4.5,1.6,1.5,"Cuci-jemur di belakang, dekat dapur dan kamar mandi (jalur air pendek).")
  ]
};
