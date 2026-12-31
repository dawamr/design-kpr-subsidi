import { R } from "./ruang.js";

export default {
  id:"aruna-minimalis", name:"Aruna Minimalis", style:"Minimalis Modern", lot:[6,10],
  tagline:"Denah paling umum di perumahan subsidi, dirapikan: ruang keluarga di tengah jadi penghubung semua ruangan.",
  desc:"Cocok sebagai titik awal renovasi bertahap. Fasad bersih dua warna, carport di kiri, dan sisa halaman belakang 1 m untuk jemuran atau dapur basah.",
  roof:"limas", carport:"kiri",
  palette:{wall:"#f5f1e8",accent:"#7d9b76",roof:"#5b4a3f",door:"#8a5a36",trim:"#ffffff"},
  budget:[18,35],
  budgetItems:[["Cat fasad + aksen dinding",6],["Kanopi carport baja ringan",7],["Kitchen set sederhana",8],["Pagar + taman depan",5],["Lampu & detail interior",4]],
  features:["Ruang keluarga di tengah, tidak ada lorong terbuang","Dapur memanjang di belakang, dekat area jemur","Fasad dua warna mudah dicat ulang sendiri"],
  cocok:"Keluarga muda 3–4 orang yang renovasi bertahap dari tampilan depan dulu.",
  rooms:[
    R("Ruang Tamu","living",0,0,3,3,"Sofa 2–3 seat menghadap dinding aksen; sisakan jalur jalan ke ruang keluarga."),
    R("Kamar Tidur 1","bed1",3,0,3,3,"Kasur queen 160×200 masih menyisakan ruang lemari 2 pintu."),
    R("Kamar Tidur 2","bed2",0,3,3,3,"Kasur single + meja belajar, atau kasur double untuk anak yang lebih besar."),
    R("Ruang Keluarga","family",3,3,1.8,1.8,"Ruang penghubung: TV kecil / area duduk santai di depan dapur."),
    R("Kamar Mandi","bath",4.8,3,1.2,1.8,"Kloset duduk + shower; bak mandi membuat ruangan terasa sempit."),
    R("Dapur","kitchen",3,4.8,3,1.2,"Kitchen set lurus 3 m: kompor, sink, dan kulkas di ujung.")
  ]
};
