import * as THREE from "three";
import { registerAsset } from "./registry.js";
import { aMat, aBox, glassMat } from "./bahan.js";
import { addOpenable, fabricVariants, FRAME_VARIANTS, windowFrame, grilleBars } from "./bagian.js";

/* ================= JENDELA ================= */
registerAsset({id:"jendela-geser",cat:"Jendela",name:"Jendela Geser Aluminium",
  size:[1.2,1.2,0.1],dims:"1,2 × 1,2 m · 2 daun geser",
  desc:"Dua daun kaca bergeser di rel, hemat ruang buka. Pilihan paling umum di perumahan subsidi dan mudah dipasang teralis.",
  usage:"Fasad depan dan kamar. Daun bisa digeser dari kontrol Buka–Tutup di katalog ini.",
  variants:FRAME_VARIANTS,openable:true,grilleOption:true,
  build:function(g,o){
    windowFrame(g,o,o.c.main,0.1);
    var pw=o.w/2-0.05,ph=o.h-0.16;
    [-1,1].forEach(function(s,i){
      var leaf=new THREE.Group();
      leaf.position.set(s*(o.w/4-0.01),0,i===0?-0.022:0.022);g.add(leaf);
      aBox(leaf,pw,ph,0.035,glassMat(),0,0,0);
      aBox(leaf,pw,0.055,0.05,o.c.main,0,ph/2-0.027,0,0.55);
      aBox(leaf,pw,0.055,0.05,o.c.main,0,-ph/2+0.027,0,0.55);
      aBox(leaf,0.055,ph,0.05,o.c.main,-s*(pw/2-0.027),0,0,0.55);
      aBox(leaf,0.04,0.22,0.045,o.c.accent,s*(pw/2-0.07),0,0.045,0.4);
      if(i===1)addOpenable(g,{type:"slide",obj:leaf,from:leaf.position.x,delta:-o.w/2+0.12});
    });
    grilleBars(g,o);
  }});
registerAsset({id:"jendela-casement",cat:"Jendela",name:"Jendela Casement Buka Samping",
  size:[1.2,1.2,0.1],dims:"1,2 × 1,2 m · 2 daun engsel samping",
  desc:"Daun jendela berengsel di sisi dan membuka keluar, menangkap angin lebih baik daripada jendela geser.",
  usage:"Kamar dan ruang tamu yang butuh sirkulasi maksimal. Sediakan ruang ayun di luar fasad.",
  variants:FRAME_VARIANTS,openable:true,grilleOption:true,
  build:function(g,o){
    windowFrame(g,o,o.c.main,0.1);
    aBox(g,0.05,o.h-0.14,0.07,o.c.main,0,0,0,0.55);
    [-1,1].forEach(function(s){
      var pivot=new THREE.Group();
      pivot.position.set(s*(o.w/2-0.08),0,0.01);g.add(pivot);
      var pw=o.w/2-0.11,ph=o.h-0.18,cx=-s*pw/2;
      aBox(pivot,pw,ph,0.03,glassMat(),cx,0,0);
      aBox(pivot,pw,0.05,0.045,o.c.main,cx,ph/2-0.025,0,0.55);
      aBox(pivot,pw,0.05,0.045,o.c.main,cx,-ph/2+0.025,0,0.55);
      aBox(pivot,0.05,ph,0.045,o.c.main,cx+s*(pw/2-0.025),0,0,0.55);
      aBox(pivot,0.035,0.18,0.04,o.c.accent,cx-s*(pw/2-0.06),0,0.04,0.4);
      addOpenable(g,{type:"hinge",pivot:pivot,closed:0,angle:-s*1.15});
    });
    grilleBars(g,o);
  }});
registerAsset({id:"jendela-jalusi",cat:"Jendela",name:"Jendela Jalusi / Louver",
  size:[1.1,1.3,0.1],dims:"1,1 × 1,3 m · bilah miring",
  desc:"Bilah-bilah miring yang tetap mengalirkan udara saat hujan gerimis dan menjaga privasi. Ikon rumah tropis.",
  usage:"Fasad tropis, kamar mandi, dan dapur. Bilah bisa diputar lewat kontrol Buka–Tutup.",
  variants:fabricVariants(
    ["Kayu cokelat",0x8a5a36,0x6d4525,0xd9b98c],
    ["Aluminium putih",0xf5f5f2,0xd8d8d2,0x8a8f8a],
    ["Hitam doff",0x2e3236,0x1e2124,0x9aa0a4]),
  openable:true,grilleOption:true,
  build:function(g,o){
    windowFrame(g,o,o.c.main,0.1);
    aBox(g,o.w-0.12,o.h-0.12,0.02,glassMat(),0,0,-0.035);
    var n=Math.max(6,Math.round(o.h/0.13));
    for(var i=0;i<n;i++){
      var y=o.h/2-0.14-(o.h-0.28)*(n===1?0.5:i/(n-1));
      var slat=aBox(g,o.w-0.16,0.09,0.018,o.c.main,0,y,0.01,0.6);
      slat.rotation.x=0.65;
      addOpenable(g,{type:"slat",obj:slat,closed:0.65,angle:-0.6});
    }
    grilleBars(g,o);
  }});
registerAsset({id:"jendela-kaca-mati",cat:"Jendela",name:"Jendela Kaca Mati (Fixed)",
  size:[1.3,1.4,0.09],dims:"1,3 × 1,4 m · tidak bisa dibuka",
  desc:"Kaca lebar tanpa daun buka untuk cahaya dan view maksimal, dipadukan ventilasi/roster terpisah untuk udara.",
  usage:"Fasad industrial/minimalis dan dinding tangga. Pasangkan dengan roster agar ruangan tetap bernafas.",
  variants:FRAME_VARIANTS,grilleOption:true,
  build:function(g,o){
    windowFrame(g,o,o.c.main,0.09);
    aBox(g,o.w-0.12,o.h-0.12,0.025,glassMat(),0,0,0);
    aBox(g,0.045,o.h-0.14,0.05,o.c.main,-o.w/6,0,0.005,0.55);
    aBox(g,0.045,o.h-0.14,0.05,o.c.main, o.w/6,0,0.005,0.55);
    aBox(g,o.w-0.14,0.045,0.05,o.c.main,0,o.h/6,0.005,0.55);
    grilleBars(g,o);
  }});
registerAsset({id:"roster",cat:"Jendela",name:"Roster / Bata Angin",
  size:[0.9,0.9,0.12],dims:"0,9 × 0,9 m · lubang angin permanen",
  desc:"Panel bata berlubang untuk ventilasi permanen dan permainan cahaya-bayangan di fasad tropis.",
  usage:"Di atas jendela/pintu, dinding kamar mandi, dan fasad tropis. Tidak perlu kaca dan teralis.",
  variants:fabricVariants(
    ["Terakota",0xb5651d,0x9a4416,0xd9a37e],
    ["Beton abu",0xb9b4aa,0x9a958a,0xd8d2c4],
    ["Putih",0xf2ede2,0xd9d2c2,0xffffff]),
  build:function(g,o){
    aBox(g,o.w,o.h,0.05,0x3d4a42,0,0,-0.045,1); /* bayangan lubang */
    var cols=Math.max(3,Math.round(o.w/0.22)),rows=Math.max(3,Math.round(o.h/0.22));
    var cw=o.w/cols,ch=o.h/rows;
    for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){
      var x=-o.w/2+cw*(i+0.5),y=-o.h/2+ch*(j+0.5);
      aBox(g,cw-0.035,ch-0.035,0.1,o.c.main,x,y,0,0.95);
      aBox(g,cw*0.46,ch*0.46,0.115,0x2e3a33,x,y,0.004,1);
    }
  }});
registerAsset({id:"jendela-lengkung",cat:"Jendela",name:"Jendela Lengkung (Arch)",
  size:[1.0,1.6,0.1],dims:"1,0 × 1,6 m · atas melengkung",
  desc:"Jendela dengan busur di bagian atas, memberi kesan klasik dan plafon terasa lebih tinggi.",
  usage:"Fasad Klasik Modern dan ruang tamu. Perlu kusen custom, siapkan budget lebih dari jendela kotak.",
  variants:FRAME_VARIANTS,grilleOption:true,
  build:function(g,o){
    var w=o.w,h=o.h,r=w/2,straight=h-r;
    function archShape(ww,hh){
      var s=new THREE.Shape(),rr=ww/2,st=hh-rr;
      s.moveTo(-rr,-hh/2);s.lineTo(rr,-hh/2);s.lineTo(rr,-hh/2+st);
      s.absarc(0,-hh/2+st,rr,0,Math.PI,false);s.lineTo(-rr,-hh/2);
      return s;
    }
    var outer=archShape(w,h);
    outer.holes.push(archShape(w-0.14,h-0.14));
    var frame=new THREE.Mesh(new THREE.ExtrudeGeometry(outer,{depth:0.09,bevelEnabled:false}),
      aMat(o.c.main,0.55));
    frame.position.z=-0.045;frame.castShadow=true;frame.receiveShadow=true;g.add(frame);
    var glass=new THREE.Mesh(new THREE.ShapeGeometry(archShape(w-0.14,h-0.14)),glassMat());
    glass.position.z=0;g.add(glass);
    aBox(g,0.045,straight,0.05,o.c.main,0,-h/2+straight/2,0.005,0.55);
    aBox(g,w-0.16,0.045,0.05,o.c.main,0,-h/2+straight,0.005,0.55);
    aBox(g,w+0.1,0.05,0.17,o.c.main,0,-h/2-0.01,0.01,0.55);
    grilleBars(g,o);
  }});
