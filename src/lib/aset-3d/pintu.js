import * as THREE from "three";
import { registerAsset } from "./registry.js";
import { aBox, aCyl, glassMat } from "./bahan.js";
import { addOpenable, fabricVariants, WOOD_VARIANTS, FRAME_VARIANTS, doorHandle } from "./bagian.js";

/* ================= PINTU ================= */
export function doorFrame(parent,o,color){
  var w=o.w,h=o.h;
  aBox(parent,0.09,h,0.14,color,-w/2-0.02,0,0,0.65);
  aBox(parent,0.09,h,0.14,color, w/2+0.02,0,0,0.65);
  aBox(parent,w+0.13,0.09,0.14,color,0,h/2+0.02,0,0.65);
}
export function hinges(parent,x,ys){
  ys.forEach(function(y){
    var hg=aCyl(parent,0.018,0.018,0.11,0x9aa0a4,x,y,0.045,0.35,8);});
}
registerAsset({id:"pintu-panel-kayu",cat:"Pintu",name:"Pintu Panel Kayu",
  size:[0.92,2.1,0.12],dims:"0,92 × 2,10 m · 1 daun engsel",
  desc:"Pintu kayu panel klasik dengan handle lever dan engsel terlihat. Bisa dibuka-tutup dari kontrol di katalog dan slider di Model 3D.",
  usage:"Pintu utama dan kamar. Lebar 80 cm cukup untuk kamar, 90 cm lebih nyaman untuk pintu utama.",
  variants:fabricVariants(
    ["Kayu jati",0x8a5a36,0x6d4525,0xd9b98c],
    ["Kayu terang Japandi",0xc8a87e,0xa97c50,0xe3cda8],
    ["Cat putih",0xf2ede2,0xd9d2c2,0xb08954]),
  openable:true,
  build:function(g,o){
    doorFrame(g,o,o.c.accent);
    var pivot=new THREE.Group();pivot.position.set(-o.w/2,0,0);g.add(pivot);
    aBox(pivot,o.w,o.h,0.05,o.c.main,o.w/2,0,0,0.7);
    [0.62,0,-0.62].forEach(function(py){
      var y=py*(o.h/2.1);
      aBox(pivot,o.w-0.34,0.44,0.02,o.c.accent,o.w/2,y,0.033,0.7);
      aBox(pivot,o.w-0.44,0.34,0.02,o.c.main,o.w/2,y,0.04,0.7);
    });
    doorHandle(pivot,o.w-0.11,-0.02,0.04,0xd9b45c,true);
    doorHandle(pivot,o.w-0.11,-0.02,-0.04,0xd9b45c,true).rotation.y=Math.PI;
    hinges(g,-o.w/2+0.01,[-o.h/2+0.3,0,o.h/2-0.3]);
    addOpenable(g,{type:"hinge",pivot:pivot,closed:0,angle:-1.85});
  }});
registerAsset({id:"pintu-kaca-aluminium",cat:"Pintu",name:"Pintu Kaca Aluminium",
  size:[0.95,2.1,0.12],dims:"0,95 × 2,10 m · rangka + kaca",
  desc:"Rangka aluminium dengan kaca besar dan handle tarik vertikal. Terang, modern, dan tahan cuaca.",
  usage:"Pintu utama gaya Industrial/Minimalis dan pintu ke taman belakang. Pakai kaca tempered untuk keamanan.",
  variants:FRAME_VARIANTS,openable:true,
  build:function(g,o){
    doorFrame(g,o,o.c.main);
    var pivot=new THREE.Group();pivot.position.set(-o.w/2,0,0);g.add(pivot);
    var w=o.w,h=o.h;
    aBox(pivot,0.07,h,0.055,o.c.main,0.035,0,0,0.5);
    aBox(pivot,0.07,h,0.055,o.c.main,w-0.035,0,0,0.5);
    aBox(pivot,w,0.07,0.055,o.c.main,w/2,h/2-0.035,0,0.5);
    aBox(pivot,w,0.16,0.055,o.c.main,w/2,-h/2+0.08,0,0.5);
    aBox(pivot,w,0.06,0.055,o.c.main,w/2,-0.18,0,0.5);
    aBox(pivot,w-0.14,h-0.3,0.02,glassMat(),w/2,0.05,0);
    var bar=aCyl(pivot,0.018,0.018,0.62,0xc9ced2,w-0.14,0,0.075,0.3,10);
    aBox(pivot,0.03,0.03,0.06,0xc9ced2,w-0.14,0.28,0.04,0.3);
    aBox(pivot,0.03,0.03,0.06,0xc9ced2,w-0.14,-0.28,0.04,0.3);
    hinges(g,-o.w/2+0.01,[-o.h/2+0.3,0,o.h/2-0.3]);
    addOpenable(g,{type:"hinge",pivot:pivot,closed:0,angle:-1.85});
  }});
registerAsset({id:"pintu-geser",cat:"Pintu",name:"Pintu Geser (Sliding)",
  size:[0.9,2.05,0.14],dims:"0,90 × 2,05 m · rel atas",
  desc:"Daun pintu bergeser di rel atas tanpa ayunan, menghemat ruang di kamar sempit. Rel dan roda terlihat di atas.",
  usage:"Kamar tidur, kamar mandi kering, dan sekat ruang keluarga. Butuh dinding kosong selebar daun di satu sisi.",
  variants:WOOD_VARIANTS,openable:true,
  build:function(g,o){
    aBox(g,o.w*2+0.15,0.07,0.06,0x3a3f42,o.w/2,o.h/2+0.09,0.09,0.4); /* rel */
    var leaf=new THREE.Group();leaf.position.set(0,0,0.075);g.add(leaf);
    aBox(leaf,o.w,o.h,0.045,o.c.main,0,0,0,0.7);
    for(var i=0;i<4;i++)aBox(leaf,0.035,o.h-0.24,0.02,o.c.accent,-o.w/2+0.18+i*(o.w-0.36)/3,0,0.032,0.7);
    aBox(leaf,0.05,0.34,0.03,0x3a3f42,o.w/2-0.1,0,0.04,0.4);
    [-0.3,0.3].forEach(function(x){
      aCyl(leaf,0.045,0.045,0.03,0x3a3f42,x,o.h/2+0.06,0.015,0.4,12).rotation.x=Math.PI/2;});
    aBox(g,0.08,o.h,0.1,o.c.accent,-o.w/2-0.02,0,0,0.65);
    aBox(g,0.08,o.h,0.1,o.c.accent, o.w/2+0.02,0,0,0.65);
    addOpenable(g,{type:"slide",obj:leaf,from:0,delta:o.w-0.06});
  }});
registerAsset({id:"pintu-lipat",cat:"Pintu",name:"Pintu Lipat (Folding)",
  size:[1.2,2.05,0.12],dims:"1,20 × 2,05 m · 3 daun lipat",
  desc:"Tiga daun melipat zigzag ke satu sisi sehingga bukaan hampir selebar penuh. Cocok membuka ruang ke teras.",
  usage:"Pintu ke taman/teras dan sekat fleksibel ruang tamu–keluarga. Mekanisme lipat perlu rel atas-bawah yang rapi.",
  variants:fabricVariants(
    ["Kayu + kaca",0x8a5a36,0x6d4525,0xd9b98c],
    ["Aluminium hitam + kaca",0x2e3236,0x1e2124,0x9aa0a4],
    ["Putih + kaca",0xf2ede2,0xd9d2c2,0xb08954]),
  openable:true,
  build:function(g,o){
    doorFrame(g,o,o.c.accent);
    var pw=o.w/3,parent=g,px=-o.w/2;
    var angles=[-1.5,2.7,-2.7];
    for(var i=0;i<3;i++){
      var pivot=new THREE.Group();
      pivot.position.set(i===0?px:pw,0,0);parent.add(pivot);
      aBox(pivot,0.055,o.h,0.05,o.c.main,0.028,0,0,0.55);
      aBox(pivot,0.055,o.h,0.05,o.c.main,pw-0.028,0,0,0.55);
      aBox(pivot,pw,0.07,0.05,o.c.main,pw/2,o.h/2-0.035,0,0.55);
      aBox(pivot,pw,0.12,0.05,o.c.main,pw/2,-o.h/2+0.06,0,0.55);
      aBox(pivot,pw-0.11,o.h-0.22,0.018,glassMat(),pw/2,0.02,0);
      if(i===2)doorHandle(pivot,pw-0.09,-0.02,0.045,0xd9b45c,true);
      addOpenable(g,{type:"fold",pivot:pivot,closed:0,angle:angles[i]});
      parent=pivot;
    }
  }});
registerAsset({id:"pintu-kupu-tarung",cat:"Pintu",name:"Pintu Kupu Tarung (Double)",
  size:[1.25,2.15,0.12],dims:"1,25 × 2,15 m · 2 daun simetris",
  desc:"Dua daun pintu simetris membuka ke dua sisi, memberi kesan megah di fasad sempit sekalipun.",
  usage:"Pintu utama gaya Klasik Modern. Bukaan lebar memudahkan memasukkan furnitur besar.",
  variants:fabricVariants(
    ["Kayu jati + kaca atas",0x8a5a36,0x6d4525,0xd9b98c],
    ["Cat krem klasik",0xf1e6d2,0xb08954,0x8a5a36],
    ["Hitam doff + kaca",0x2e3236,0x1e2124,0xd9b45c]),
  openable:true,
  build:function(g,o){
    doorFrame(g,o,o.c.accent);
    [-1,1].forEach(function(s){
      var pivot=new THREE.Group();pivot.position.set(s*o.w/2,0,0);g.add(pivot);
      var lw=o.w/2,cx=-s*lw/2;
      aBox(pivot,lw,o.h,0.05,o.c.main,cx,0,0,0.7);
      aBox(pivot,lw-0.2,0.52,0.02,glassMat(),cx,o.h/2-0.42,0.032);
      aBox(pivot,lw-0.2,0.62,0.02,o.c.accent,cx,-0.32,0.033,0.7);
      aBox(pivot,lw-0.3,0.5,0.02,o.c.main,cx,-0.32,0.04,0.7);
      doorHandle(pivot,cx+s*(lw/2-0.11),-0.02,0.04,0xd9b45c,true);
      hinges(g,s*o.w/2-s*0.01,[-o.h/2+0.3,o.h/2-0.3]);
      addOpenable(g,{type:"hinge",pivot:pivot,closed:0,angle:s*1.8});
    });
  }});
registerAsset({id:"pintu-pvc",cat:"Pintu",name:"Pintu Kamar Mandi PVC",
  size:[0.72,2.0,0.1],dims:"0,72 × 2,00 m · anti air + ventilasi",
  desc:"Pintu PVC ringan anti air dengan kisi ventilasi atas-bawah dan knob bulat. Standar kamar mandi rumah subsidi.",
  usage:"Kamar mandi dan area cuci basah. Ventilasi membantu kamar mandi cepat kering.",
  variants:fabricVariants(
    ["Putih",0xf5f5f2,0xd8d8d2,0x9aa0a4],
    ["Krem",0xf1e6d2,0xd9c8a8,0xb08954],
    ["Abu muda",0xd8dcde,0xb9bfc4,0x7d8280]),
  openable:true,
  build:function(g,o){
    doorFrame(g,o,o.c.accent);
    var pivot=new THREE.Group();pivot.position.set(-o.w/2,0,0);g.add(pivot);
    aBox(pivot,o.w,o.h,0.04,o.c.main,o.w/2,0,0,0.6);
    [o.h/2-0.28,-o.h/2+0.28].forEach(function(y){
      for(var i=0;i<4;i++){
        var slat=aBox(pivot,o.w-0.2,0.045,0.02,o.c.accent,o.w/2,y-0.09+i*0.06,0.03,0.6);
        slat.rotation.x=0.6;
      }
    });
    aBox(pivot,o.w-0.18,0.7,0.015,o.c.accent,o.w/2,-0.05,0.028,0.6);
    aBox(pivot,o.w-0.28,0.58,0.015,o.c.main,o.w/2,-0.05,0.036,0.6);
    doorHandle(pivot,o.w-0.1,-0.02,0.035,0x9aa0a4,false);
    hinges(g,-o.w/2+0.01,[-o.h/2+0.3,o.h/2-0.3]);
    addOpenable(g,{type:"hinge",pivot:pivot,closed:0,angle:-1.85});
  }});
