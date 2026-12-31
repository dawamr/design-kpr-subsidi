import * as THREE from "three";
import { registerAsset } from "./registry.js";
import { aGeo, aMat, aBox, aCyl, aSph, glassMat } from "./bahan.js";
import { fabricVariants, WOOD_VARIANTS, FRAME_VARIANTS } from "./bagian.js";

/* ================= DAPUR & KAMAR MANDI ================= */
registerAsset({id:"kitchen-set",cat:"Dapur & Kamar Mandi",name:"Kitchen Set Lurus + Kompor & Wastafel",
  size:[2.4,2.1,0.62],dims:"Panjang 2,4 m (bisa 1,8–3,0 m) · kabinet atas-bawah",
  desc:"Kitchen set lurus lengkap: kabinet bawah, meja dapur, kompor 4 tungku + oven, wastafel + keran, backsplash, dan kabinet atas.",
  usage:"Dapur memanjang di belakang rumah. Urutan kerja ideal: kulkas – wastafel – kompor dalam satu garis.",
  variants:fabricVariants(
    ["Kayu terang · meja putih",0xc8a87e,0xf5f1e8,0xa97c50],
    ["Putih · meja kayu",0xf2ede2,0xc8a87e,0xd9d2c2],
    ["Hitam doff · meja abu",0x33383d,0x8b9096,0x1e2124]),
  build:function(g,o){
    var w=o.w,d=o.d;
    aBox(g,w,0.82,d-0.04,o.c.main,0,0.45,0,0.75);
    aBox(g,w+0.04,0.05,d,o.c.accent,0,0.885,0,0.45);              /* meja dapur */
    aBox(g,w,0.55,0.03,0xdfe8e2,0,1.18,-d/2+0.015,0.35);          /* backsplash */
    for(var i=1;i<6;i++)aBox(g,0.015,0.55,0.035,0xb9c8be,-w/2+w*i/6,1.18,-d/2+0.018,0.35);
    aBox(g,w*0.72,0.72,0.34,o.c.main,-w*0.1,1.82,-d/2+0.19,0.75); /* kabinet atas */
    aBox(g,w*0.72-0.06,0.6,0.02,o.c.wood,-w*0.1,1.82,-d/2+0.37,0.7);
    var doors=Math.max(2,Math.round(w/0.6));
    for(var j=0;j<doors;j++){
      var x=-w/2+w*(j+0.5)/doors;
      aBox(g,w/doors-0.06,0.66,0.025,o.c.wood,x,0.46,d/2-0.005,0.7);
      aBox(g,0.16,0.025,0.03,0x3a3f42,x,0.76,d/2+0.02,0.4);
    }
    /* kompor + oven di kiri */
    var sx=w>=2.3?-w/2+0.95:-w/2+0.42;
    aBox(g,0.62,0.02,0.52,0x1e2124,sx,0.92,0,0.35);
    [[-0.15,-0.13,0.09],[0.15,-0.13,0.07],[-0.15,0.14,0.07],[0.15,0.14,0.1]].forEach(function(b){
      aCyl(g,b[2],b[2],0.015,0x3a3f42,sx+b[0],0.935,b[1],0.4,16);});
    aBox(g,0.56,0.5,0.03,0x2e3236,sx,0.42,d/2+0.012,0.35);
    aBox(g,0.44,0.32,0.015,0x14181a,sx,0.42,d/2+0.03,0.25);
    aBox(g,0.5,0.03,0.03,0xc9ced2,sx,0.72,d/2+0.04,0.3);
    /* wastafel + keran di kanan */
    var kx=w/2-0.45;
    aBox(g,0.68,0.03,0.46,0x9aa0a4,kx,0.905,0,0.3);
    aBox(g,0.58,0.1,0.36,0x6e757a,kx,0.87,0,0.3);
    aCyl(g,0.022,0.022,0.3,0xc9ced2,kx,1.06,-d/2+0.12,0.25,10);
    var spout=aCyl(g,0.018,0.018,0.3,0xc9ced2,kx,1.2,-d/2+0.26,0.25,10);
    spout.rotation.x=Math.PI/2;
    aCyl(g,0.016,0.016,0.09,0xc9ced2,kx,1.16,-d/2+0.4,0.25,10);
    /* kulkas mini di ujung bila cukup panjang */
    if(w>=2.3){
      aBox(g,0.55,1.35,0.55,0xd8dcde,-w/2+0.28,0.675,-0.02,0.4);
      aBox(g,0.5,0.02,0.02,0x9aa0a4,-w/2+0.28,0.95,0.27,0.4);
      aBox(g,0.03,0.34,0.03,0x9aa0a4,-w/2+0.5,0.78,0.28,0.4);
    }
  }});
registerAsset({id:"closet-duduk",cat:"Dapur & Kamar Mandi",name:"Kloset Duduk",
  size:[0.42,0.78,0.66],dims:"0,42 × 0,66 m · tangki belakang",
  desc:"Kloset duduk dengan tangki, dudukan tertutup, dan alas pedestal. Jauh lebih hemat ruang daripada bak mandi.",
  usage:"Kamar mandi 1,2 × 1,8 m standar subsidi. Sisakan ±40 cm bebas di depan kloset.",
  variants:fabricVariants(
    ["Putih",0xffffff,0xe8eaec,0xc9ced2],
    ["Krem",0xf1e6d2,0xe3d5bc,0xb08954],
    ["Abu muda",0xd8dcde,0xc2c8cc,0x7d8280]),
  build:function(g,o){
    aBox(g,0.4,0.42,0.16,o.c.main,0,0.57,-o.d/2+0.09,0.35);       /* tangki */
    aBox(g,0.42,0.04,0.18,o.c.accent,0,0.8,-o.d/2+0.09,0.35);
    aCyl(g,0.035,0.035,0.02,o.c.wood,0,0.83,-o.d/2+0.09,0.3,12);
    aSph(g,0.21,o.c.main,0,0.36,0.06,0.92,0.72,1.45);               /* mangkuk */
    var seat=aCyl(g,0.2,0.2,0.045,o.c.accent,0,0.45,0.07,0.35,20);
    seat.scale.z=1.35;
    aBox(g,0.24,0.34,0.34,o.c.main,0,0.17,-0.06,0.35);              /* pedestal */
    aBox(g,0.3,0.05,0.44,o.c.accent,0,0.025,0,0.35);
  }});
registerAsset({id:"shower",cat:"Dapur & Kamar Mandi",name:"Shower Set + Partisi Kaca",
  size:[0.85,2.05,0.85],dims:"Area 0,85 × 0,85 m · rain shower",
  desc:"Set shower tiang dengan kepala hujan, shower tangan, keran mixer, alas, dan partisi kaca samping.",
  usage:"Sudut kamar mandi. Partisi kaca menjaga area kloset tetap kering tanpa bak mandi.",
  variants:FRAME_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.05,o.d,0xdfe8e2,0,0.025,0,0.4);
    aCyl(g,0.05,0.05,0.015,0x9aa0a4,0,0.055,0,0.3,14);
    aBox(g,0.02,1.9,o.d-0.06,glassMat(),o.w/2-0.02,1.0,0);
    aBox(g,0.04,1.9,0.04,o.c.main,o.w/2-0.02,1.0,o.d/2-0.05,0.4);
    aCyl(g,0.02,0.02,1.85,0xc9ced2,-o.w/2+0.14,0.98,-o.d/2+0.14,0.25,10);
    var arm=aCyl(g,0.016,0.016,0.42,0xc9ced2,-o.w/2+0.14,1.92,-o.d/2+0.34,0.25,10);
    arm.rotation.x=Math.PI/2;
    aCyl(g,0.13,0.13,0.03,0xc9ced2,-o.w/2+0.14,1.9,-o.d/2+0.55,0.25,20);
    aCyl(g,0.045,0.045,0.06,0xc9ced2,-o.w/2+0.14,1.05,-o.d/2+0.2,0.25,14).rotation.x=Math.PI/2;
    var hand=aCyl(g,0.035,0.045,0.2,0xc9ced2,-o.w/2+0.3,1.25,-o.d/2+0.14,0.25,12);
    hand.rotation.z=0.25;
    aBox(g,0.3,0.03,0.12,0xc9ced2,o.w/2-0.2,1.15,-o.d/2+0.1,0.3);
    aBox(g,0.07,0.18,0.07,0x8fae94,o.w/2-0.26,1.26,-o.d/2+0.1,0.6);
    aBox(g,0.07,0.14,0.07,0xc65d2e,o.w/2-0.14,1.24,-o.d/2+0.1,0.6);
  }});
registerAsset({id:"wastafel-km",cat:"Dapur & Kamar Mandi",name:"Wastafel + Kabinet & Cermin",
  size:[0.6,1.85,0.46],dims:"0,6 × 0,46 m · cermin di atas",
  desc:"Wastafel di atas kabinet penyimpanan dengan keran dan cermin dinding. Kabinet menyembunyikan pipa dan stok sabun.",
  usage:"Kamar mandi, dekat pintu agar bisa dipakai tanpa masuk area basah.",
  variants:WOOD_VARIANTS,
  build:function(g,o){
    aBox(g,o.w,0.62,o.d-0.04,o.c.main,0,0.33,0,0.75);
    aBox(g,o.w/2-0.05,0.5,0.025,o.c.accent,-o.w/4,0.33,o.d/2-0.005,0.7);
    aBox(g,o.w/2-0.05,0.5,0.025,o.c.accent, o.w/4,0.33,o.d/2-0.005,0.7);
    aBox(g,o.w+0.03,0.04,o.d,0xffffff,0,0.69,0,0.35);
    var basin=aCyl(g,0.19,0.13,0.13,0xffffff,0,0.76,0.02,0.3,20);
    basin.scale.z=0.82;
    aCyl(g,0.02,0.02,0.24,0xc9ced2,0,0.83,-o.d/2+0.09,0.25,10);
    var sp=aCyl(g,0.015,0.015,0.2,0xc9ced2,0,0.94,-o.d/2+0.18,0.25,10);
    sp.rotation.x=Math.PI/2;
    aBox(g,0.52,0.72,0.03,o.c.accent,0,1.42,-o.d/2+0.03,0.6);
    aBox(g,0.45,0.65,0.015,0xbcd4dc,0,1.42,-o.d/2+0.05,0.12);
    aCyl(g,0.035,0.035,0.14,0x8fae94,o.w/2-0.1,0.78,-0.08,0.6,12);
  }});
registerAsset({id:"mesin-cuci",cat:"Dapur & Kamar Mandi",name:"Mesin Cuci Front Loading",
  size:[0.6,0.85,0.58],dims:"0,6 × 0,58 m · pintu depan",
  desc:"Mesin cuci bukaan depan dengan pintu kaca bundar, panel program, dan kenop putar.",
  usage:"Area cuci di belakang, dekat jalur air dan jemuran. Bukaan depan bisa ditumpuk pengering.",
  variants:fabricVariants(
    ["Putih",0xf5f5f2,0x2e3236,0x9aa0a4],
    ["Abu metalik",0x9aa0a4,0x1e2124,0xc9ced2],
    ["Hitam",0x2e3236,0x14181a,0x7d8280]),
  build:function(g,o){
    aBox(g,o.w,o.h,o.d,o.c.main,0,o.h/2,0,0.45);
    aBox(g,o.w-0.04,0.14,0.02,o.c.accent,0,o.h-0.09,o.d/2+0.005,0.4);
    aCyl(g,0.045,0.045,0.04,o.c.wood,-o.w/2+0.13,o.h-0.09,o.d/2+0.02,0.35,16).rotation.x=Math.PI/2;
    aBox(g,0.2,0.07,0.015,0x7fc3d8,o.w/2-0.17,o.h-0.09,o.d/2+0.018,0.25);
    var ring=new THREE.Mesh(
      aGeo("torus",function(){return new THREE.TorusGeometry(0.19,0.035,12,28);}),
      aMat(o.c.wood,0.35));
    ring.position.set(0,0.42,o.d/2+0.01);ring.castShadow=true;g.add(ring);
    aCyl(g,0.185,0.185,0.03,0x33505e,0,0.42,o.d/2+0.005,0.2,24).rotation.x=Math.PI/2;
    aSph(g,0.13,0xdfe8e2,0,0.36,o.d/2-0.06,1,0.75,0.6);
  }});
