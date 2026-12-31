import * as THREE from "three";
import { registerAsset } from "./registry.js";
import { aGeo, aMat, aBox, aCyl, aSph } from "./bahan.js";
import { fabricVariants, WOOD_VARIANTS, SOFA_VARIANTS, chair } from "./bagian.js";

/* ================= FURNITUR ================= */
registerAsset({id:"sofa",cat:"Furnitur",name:"Sofa 2–3 Dudukan",
  size:[1.9,0.85,0.88],dims:"1,9 × 0,88 m · 2 dudukan + bantal",
  desc:"Sofa kain dengan dua dudukan, sandaran empuk, dan bantal aksen. Lebar bisa diskalakan 1,5–2,2 m lewat parameter ukuran.",
  usage:"Ruang tamu/keluarga menghadap meja TV. Untuk ruang sempit pakai lebar 1,5 m.",
  variants:SOFA_VARIANTS,
  build:function(g,o){
    var w=o.w,d=o.d;
    aBox(g,w,0.36,d,o.c.main,0,0.27,0,0.95);
    aBox(g,w/2-0.26,0.17,d-0.32,o.c.main,-w/4+0.06,0.52,0.09,0.95);
    aBox(g,w/2-0.26,0.17,d-0.32,o.c.main, w/4-0.06,0.52,0.09,0.95);
    var b1=aBox(g,w/2-0.26,0.5,0.17,o.c.main,-w/4+0.06,0.68,-d/2+0.15,0.95);b1.rotation.x=-0.13;
    var b2=aBox(g,w/2-0.26,0.5,0.17,o.c.main, w/4-0.06,0.68,-d/2+0.15,0.95);b2.rotation.x=-0.13;
    aBox(g,0.22,0.58,d,o.c.main,-w/2+0.11,0.52,0,0.95);
    aBox(g,0.22,0.58,d,o.c.main, w/2-0.11,0.52,0,0.95);
    var p1=aBox(g,0.38,0.38,0.13,o.c.accent,-w/2+0.46,0.64,-d/2+0.32,0.95);p1.rotation.z=0.16;
    var p2=aBox(g,0.38,0.38,0.13,0xffffff,w/2-0.46,0.64,-d/2+0.32,0.95);p2.rotation.z=-0.16;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aCyl(g,0.025,0.02,0.1,o.c.wood,p[0]*(w/2-0.13),0.05,p[1]*(d/2-0.13),0.7,8);});
  }});
registerAsset({id:"meja-makan",cat:"Furnitur",name:"Meja Makan + 4 Kursi",
  size:[1.4,0.75,0.9],dims:"Meja 1,4 × 0,9 m · 4 kursi",
  desc:"Meja makan kayu empat kursi, sudah termasuk kursi di keempat sisi agar mudah ditempatkan sebagai satu set.",
  usage:"Ruang makan / dapur-makan menyatu. Butuh ruang bebas ±2,2 × 1,7 m termasuk tarikan kursi.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.05,o.d,o.c.main,0,0.73,0,0.7);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aBox(g,0.06,0.71,0.06,o.c.accent,p[0]*(o.w/2-0.09),0.355,p[1]*(o.d/2-0.09),0.7);});
    aCyl(g,0.09,0.06,0.16,o.c.accent,0,0.84,0,0.8,12);
    aSph(g,0.13,0x6f9d5c,0,1.0,0,1,0.85,1);
    /* kursi: 2 = satu di tiap sisi panjang; default 4 */
    (o.kursi===2?[0]:[-o.w/4,o.w/4]).forEach(function(x){
      chair(g,x,-o.d/2-0.32,0,o.c.accent,o.c.main);
      chair(g,x, o.d/2+0.32,Math.PI,o.c.accent,o.c.main);
    });
  }});
registerAsset({id:"meja-bar",cat:"Furnitur",name:"Meja Bar + 2 Bangku",
  size:[1,1,0.35],dims:"Meja 1 × 0,35 m, tinggi 1 m · 2 bangku",
  desc:"Meja sempit tinggi dengan dua bangku di satu sisi, menempel di dinding pendek.",
  usage:"Sarapan di dapur yang tidak muat meja makan.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.05,o.d,o.c.main,0,0.98,0,0.6);
    [-1,1].forEach(function(s){
      aBox(g,0.05,0.96,o.d-0.08,o.c.accent,s*(o.w/2-0.06),0.48,0,0.7);
      aCyl(g,0.15,0.15,0.05,o.c.accent,s*o.w/4,0.66,o.d/2+0.2,0.8,16);
      aCyl(g,0.025,0.025,0.64,0x33383d,s*o.w/4,0.32,o.d/2+0.2,0.4,8);
      aCyl(g,0.13,0.13,0.02,0x33383d,s*o.w/4,0.01,o.d/2+0.2,0.4,16);
    });
  }});
registerAsset({id:"meja-kerja",cat:"Furnitur",name:"Meja Kerja / Belajar + Kursi",
  size:[1.2,0.75,0.6],dims:"Meja 1,2 × 0,6 m · laci + laptop",
  desc:"Meja kerja ramping dengan unit laci, kursi, dan laptop di atasnya. Pas untuk sudut kerja di kamar atau ruang keluarga.",
  usage:"Sudut kerja WFH / meja belajar anak. Dekatkan ke jendela dan stopkontak.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.045,o.d,o.c.main,0,0.735,0,0.7);
    aBox(g,0.42,0.68,o.d-0.08,o.c.accent,o.w/2-0.24,0.36,0,0.75);
    [0.18,0.4,0.6].forEach(function(y){
      aBox(g,0.34,0.02,0.02,0x3a3f42,o.w/2-0.24,y,o.d/2-0.03,0.4);});
    aBox(g,0.05,0.71,0.05,o.c.accent,-o.w/2+0.06,0.355,-o.d/2+0.06,0.7);
    aBox(g,0.05,0.71,0.05,o.c.accent,-o.w/2+0.06,0.355, o.d/2-0.06,0.7);
    var lap=new THREE.Group();lap.position.set(-0.12,0.76,0.02);lap.rotation.y=0.12;g.add(lap);
    aBox(lap,0.34,0.02,0.24,0x9aa0a4,0,0.01,0,0.4);
    var scr=aBox(lap,0.34,0.23,0.015,0x2e3236,0,0.12,-0.13,0.35);scr.rotation.x=-0.18;
    aBox(lap,0.31,0.2,0.008,0x7fc3d8,0,0.12,-0.118,0.25).rotation.x=-0.18;
    aCyl(g,0.07,0.09,0.02,0x3a3f42,o.w/2-0.18,0.77,-o.d/2+0.14,0.4,12);
    aCyl(g,0.012,0.012,0.34,0x3a3f42,o.w/2-0.18,0.94,-o.d/2+0.14,0.4,8);
    aCyl(g,0.05,0.09,0.12,0xf2d38a,o.w/2-0.18,1.14,-o.d/2+0.14,0.6,12);
    chair(g,-0.1,o.d/2+0.34,Math.PI,o.c.accent,o.c.main);
  }});
registerAsset({id:"lemari-pakaian",cat:"Furnitur",name:"Lemari Pakaian 2 Pintu",
  size:[1.2,2.0,0.55],dims:"1,2 × 0,55 m · tinggi 2,0 m",
  desc:"Lemari dua pintu dengan cermin di satu sisi dan handle vertikal. Pintu geser hemat ruang buka di kamar sempit.",
  usage:"Kamar tidur menempel dinding. Kedalaman 55 cm cukup untuk gantungan baju dewasa.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,o.h,o.d,o.c.main,0,o.h/2,0,0.75);
    aBox(g,o.w+0.04,0.06,o.d+0.03,o.c.accent,0,o.h+0.02,0,0.75);
    aBox(g,o.w/2-0.05,o.h-0.18,0.03,o.c.accent,-o.w/4,o.h/2,o.d/2+0.012,0.7);
    aBox(g,o.w/2-0.16,o.h-0.5,0.02,0xbcd4dc,o.w/4,o.h/2+0.08,o.d/2+0.02,0.15);
    aBox(g,o.w/2-0.05,o.h-0.18,0.015,o.c.main,o.w/4,o.h/2,o.d/2+0.004,0.7);
    aBox(g,0.03,0.5,0.03,0x3a3f42,-0.06,o.h/2,o.d/2+0.045,0.4);
    aBox(g,0.03,0.5,0.03,0x3a3f42, 0.06,o.h/2,o.d/2+0.045,0.4);
  }});
registerAsset({id:"meja-tv",cat:"Furnitur",name:"Meja TV + Televisi",
  size:[1.6,1.25,0.42],dims:"Konsol 1,6 m · TV ±43 inci",
  desc:"Konsol TV rendah dua pintu dengan televisi dan soundbar. Tinggi konsol menjaga layar sejajar mata saat duduk di sofa.",
  usage:"Ruang tamu/keluarga berhadapan sofa, jarak ideal 2–2,5 m untuk TV 43 inci.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.42,o.d,o.c.main,0,0.28,0,0.75);
    aBox(g,o.w/2-0.08,0.3,0.025,o.c.accent,-o.w/4,0.28,o.d/2+0.01,0.7);
    aBox(g,o.w/2-0.08,0.3,0.025,o.c.accent, o.w/4,0.28,o.d/2+0.01,0.7);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aCyl(g,0.02,0.016,0.08,o.c.accent,p[0]*(o.w/2-0.1),0.04,p[1]*(o.d/2-0.08),0.7,8);});
    aBox(g,0.5,0.03,0.24,0x2e3236,0,0.51,-0.02,0.4);
    aBox(g,0.07,0.12,0.05,0x2e3236,0,0.58,-0.04,0.4);
    aBox(g,1.18,0.68,0.04,0x14181a,0,0.98,-0.04,0.3);
    aBox(g,1.1,0.6,0.015,0x33505e,0,0.98,-0.015,0.2);
    aBox(g,0.72,0.055,0.07,0x2e3236,0,0.53,0.13,0.45);
  }});
registerAsset({id:"karpet",cat:"Furnitur",name:"Karpet Ruang",
  size:[1.8,0.03,1.25],dims:"1,8 × 1,25 m · motif garis tepi",
  desc:"Karpet datar dengan garis tepi dan motif garis tengah, penanda zona duduk tanpa sekat.",
  usage:"Di bawah meja sofa atau sisi kasur. Kaki depan sofa sebaiknya menimpa tepi karpet.",
  variants:fabricVariants(
    ["Krem · garis sage",0xe8dcc4,0x8fae94,0xc8a87e],
    ["Terakota · garis krem",0xc98a5e,0xf1e6d2,0x8a5a36],
    ["Abu biru · garis putih",0x9db2c4,0xffffff,0x5b7d99]),
  build:function(g,o){
    aBox(g,o.w,0.025,o.d,o.c.main,0,0.013,0,1);
    aBox(g,o.w-0.18,0.028,o.d-0.18,o.c.accent,0,0.014,0,1);
    aBox(g,o.w-0.34,0.031,o.d-0.34,o.c.main,0,0.015,0,1);
    for(var i=-2;i<=2;i++)aBox(g,0.05,0.033,o.d-0.5,o.c.accent,i*o.w/6,0.016,0,1);
  }});
registerAsset({id:"lampu-lantai",cat:"Furnitur",name:"Lampu Lantai",
  size:[0.36,1.55,0.36],dims:"Tinggi 1,55 m · kap kain",
  desc:"Lampu lantai tiang ramping dengan kap kain dan bohlam menyala hangat untuk sudut baca.",
  usage:"Sudut sofa / samping kasur. Cahaya hangat 2700–3000K terasa nyaman di malam hari.",
  variants:fabricVariants(
    ["Kap krem · tiang hitam",0xf1e6d2,0x2e3236,0xd9b45c],
    ["Kap putih · tiang kayu",0xffffff,0xb08954,0xd9b45c],
    ["Kap sage · tiang hitam",0x8fae94,0x2e3236,0xd9b45c]),
  build:function(g,o){
    aCyl(g,0.16,0.18,0.03,o.c.accent,0,0.015,0,0.5,18);
    aCyl(g,0.016,0.016,1.32,o.c.accent,0,0.69,0,0.4,10);
    var shade=new THREE.Mesh(
      aGeo("shade",function(){return new THREE.CylinderGeometry(0.14,0.19,0.26,20,1,true);}),
      aMat(o.c.main,0.9,{side:THREE.DoubleSide}));
    shade.position.set(0,1.42,0);shade.castShadow=true;g.add(shade);
    var bulb=new THREE.Mesh(aGeo("s0.045",function(){return new THREE.SphereGeometry(0.045,14,10);}),
      aMat(0xffe2a8,0.4,{emissive:0xffc46b,emissiveIntensity:0.9}));
    bulb.position.set(0,1.4,0);g.add(bulb);
  }});
registerAsset({id:"tanaman-pot",cat:"Furnitur",name:"Tanaman Pot Indoor",
  size:[0.5,0.95,0.5],dims:"Pot Ø0,34 m · tinggi ±1,1 m",
  desc:"Tanaman daun lebar dalam pot tanah liat, pengisi sudut kosong dan penyejuk visual ruangan.",
  usage:"Sudut ruang tamu, dekat jendela, atau teras. Pilih tanaman toleran cahaya tidak langsung.",
  variants:fabricVariants(
    ["Pot terakota",0xb5651d,0x5d8a4e,0x6f9d5c],
    ["Pot putih",0xf2ede2,0x4e7a42,0x7fae67],
    ["Pot abu beton",0x9aa0a4,0x5d8a4e,0x93bf7c]),
  build:function(g,o){
    aCyl(g,0.17,0.13,0.32,o.c.main,0,0.16,0,0.9,16);
    aCyl(g,0.185,0.185,0.05,o.c.main,0,0.325,0,0.9,16);
    aCyl(g,0.155,0.155,0.03,0x4a3826,0,0.35,0,1,16);
    for(var i=0;i<7;i++){
      var a=i/7*Math.PI*2,tilt=0.35+((i*37)%10)/28;
      var stem=aCyl(g,0.012,0.016,0.5,0x4e7a42,Math.cos(a)*0.07,0.58,Math.sin(a)*0.07,0.9,6);
      stem.rotation.z=Math.cos(a)*tilt;stem.rotation.x=-Math.sin(a)*tilt;
      var leaf=aSph(g,0.16,i%2?o.c.accent:o.c.wood,
        Math.cos(a)*0.2,0.82+((i*53)%10)/40,Math.sin(a)*0.2,1,0.45,0.65);
      leaf.rotation.y=-a;leaf.rotation.z=0.5;
    }
    aSph(g,0.19,o.c.accent,0,0.92,0,1,0.7,1);
  }});
