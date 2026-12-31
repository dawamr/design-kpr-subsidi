import { registerAsset } from "./registry.js";
import { aBox, aCyl } from "./bahan.js";
import { fabricVariants, BED_VARIANTS, SOFA_VARIANTS, pillow, blanket, bedBase } from "./bagian.js";

/* ================= KASUR ================= */
registerAsset({id:"kasur-single",cat:"Kasur",name:"Kasur Single + Dipan Rendah",
  size:[0.9,0.85,2.0],dims:"0,9 × 2,0 m · tinggi dipan ±0,3 m",
  desc:"Kasur satu orang dengan dipan rendah dan headboard panel. Ukuran standar kamar anak rumah subsidi.",
  usage:"Kamar tidur anak / kamar tamu. Sisakan ±60 cm di sisi kasur untuk jalur jalan dan lemari.",
  variants:BED_VARIANTS,
  build:function(g,o){bedBase(g,o,0.28,0.85,o.c.wood);}});
registerAsset({id:"kasur-queen",cat:"Kasur",name:"Kasur Double / Queen",
  size:[1.6,0.95,2.0],dims:"1,6 × 2,0 m · headboard empuk",
  desc:"Kasur queen dua bantal dengan headboard berlapis kain. Muat di kamar 3×3 m dengan sisa ruang lemari.",
  usage:"Kamar tidur utama. Untuk kamar di bawah 2,7 m lebar, pertimbangkan kasur platform agar tidak sesak.",
  variants:BED_VARIANTS,
  build:function(g,o){
    bedBase(g,o,0.3,0,o.c.wood);
    aBox(g,o.w,0.95,0.1,o.c.accent,0,0.475,-o.d/2+0.05,0.95);
    aBox(g,o.w-0.16,0.62,0.06,o.c.main,0,0.6,-o.d/2+0.12,0.95);
  }});
registerAsset({id:"kasur-platform",cat:"Kasur",name:"Kasur Platform Kayu (Japandi)",
  size:[1.6,0.62,2.1],dims:"Tapak ±1,84 × 2,26 m (kasur 1,6 m) · platform rendah",
  desc:"Platform kayu rendah tanpa dipan tinggi, headboard slat horizontal. Kesan ringan dan terang khas Japandi/Skandinavia.",
  usage:"Kamar utama gaya Japandi/Skandinavia; platform rendah membuat plafon terasa lebih tinggi.",
  variants:fabricVariants(
    ["Kayu terang · selimut sage",0xf4f1e8,0x8fae94,0xc8a87e],
    ["Kayu terang · selimut krem",0xfaf6ee,0xd9b98c,0xc8a87e],
    ["Kayu walnut · selimut abu",0xe8eaec,0x7d8fa3,0x7a5230]),
  build:function(g,o){
    aBox(g,o.w+0.24,0.2,o.d+0.16,o.c.wood,0,0.13,0.02,0.8);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aBox(g,0.07,0.08,0.07,o.c.wood,p[0]*(o.w/2),0.04,p[1]*(o.d/2-0.06),0.8);});
    aBox(g,o.w-0.06,0.2,o.d-0.1,o.c.main,0,0.33,0.04,0.95);
    blanket(g,o.w-0.02,o.d*0.56,0.455,o.d*0.19,o.c.accent);
    pillow(g,o.w/2-0.14,-o.w/4,0.49,-o.d/2+0.36,0xffffff);
    pillow(g,o.w/2-0.14, o.w/4,0.49,-o.d/2+0.36,0xffffff);
    for(var i=0;i<3;i++)aBox(g,o.w+0.24,0.11,0.05,o.c.wood,0,0.36+i*0.17,-o.d/2-0.03,0.8);
  }});
registerAsset({id:"dipan-kayu",cat:"Kasur",name:"Dipan Kayu Klasik + Headboard Panel",
  size:[1.6,1.15,2.05],dims:"1,6 × 2,05 m · headboard ±1,15 m",
  desc:"Dipan kayu solid dengan headboard panel berbingkai dan kaki dipan terlihat. Kesan mapan untuk gaya klasik/tropis.",
  usage:"Kamar utama gaya Klasik Modern / Tropis. Ruang bawah dipan bisa untuk kotak penyimpanan.",
  variants:fabricVariants(
    ["Kayu jati · selimut krem",0xf1e6d2,0xb08954,0x8a5a36],
    ["Kayu walnut · selimut sage",0xf4f1e8,0x8fae94,0x5d3d22],
    ["Kayu terang · selimut terakota",0xfaf6ee,0xc65d2e,0xc8a87e]),
  build:function(g,o){
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aBox(g,0.09,0.24,0.09,o.c.wood,p[0]*(o.w/2-0.07),0.12,p[1]*(o.d/2-0.09),0.75);});
    aBox(g,o.w,0.16,o.d,o.c.wood,0,0.3,0,0.75);
    aBox(g,o.w-0.06,0.2,o.d-0.1,o.c.main,0,0.48,0.02,0.95);
    blanket(g,o.w-0.02,o.d*0.56,0.605,o.d*0.18,o.c.accent);
    pillow(g,o.w/2-0.14,-o.w/4,0.64,-o.d/2+0.36,0xffffff);
    pillow(g,o.w/2-0.14, o.w/4,0.64,-o.d/2+0.36,0xffffff);
    aBox(g,o.w,1.15,0.08,o.c.wood,0,0.575,-o.d/2+0.04,0.75);
    aBox(g,o.w-0.3,0.62,0.04,o.c.main,0,0.78,-o.d/2+0.1,0.9);
    aBox(g,o.w+0.06,0.07,0.12,o.c.wood,0,1.16,-o.d/2+0.04,0.75);
    aBox(g,o.w,0.42,0.07,o.c.wood,0,0.42,o.d/2-0.035,0.75); /* papan kaki */
  }});
registerAsset({id:"kasur-tingkat",cat:"Kasur",name:"Kasur Tingkat (Bunk Bed)",
  size:[0.95,1.7,2.0],dims:"0,95 × 2,0 m · tinggi 1,7 m",
  desc:"Dua kasur single bertumpuk dengan tangga dan pagar pengaman atas. Solusi kamar anak berbagi di rumah tipe 36.",
  usage:"Kamar anak untuk 2 anak. Pastikan tinggi plafon minimal 2,6 m dan kasur atas memakai pagar.",
  variants:fabricVariants(
    ["Kayu terang · selimut biru",0xf4f1e8,0x5b7d99,0xc8a87e],
    ["Putih · selimut sage",0xffffff,0x8fae94,0xf2ede2],
    ["Kayu walnut · selimut terakota",0xf1e6d2,0xc65d2e,0x7a5230]),
  build:function(g,o){
    var w=o.w,d=o.d;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aBox(g,0.08,1.7,0.08,o.c.wood,p[0]*(w/2-0.04),0.85,p[1]*(d/2-0.04),0.8);});
    [0.32,1.22].forEach(function(y,lv){
      aBox(g,w,0.08,d,o.c.wood,0,y,0,0.8);
      aBox(g,w-0.1,0.16,d-0.12,o.c.main,0,y+0.12,0,0.95);
      blanket(g,w-0.08,d*0.55,y+0.225,d*0.17,o.c.accent);
      pillow(g,w-0.3,0,y+0.26,-d/2+0.34,0xffffff);
      if(lv===1){
        aBox(g,0.05,0.07,d-0.5,o.c.wood,w/2-0.03,y+0.42,-0.18,0.8);
        aBox(g,w,0.07,0.05,o.c.wood,0,y+0.42,-d/2+0.03,0.8);
        aBox(g,w,0.07,0.05,o.c.wood,0,y+0.42,d/2-0.03,0.8);
      }
    });
    for(var i=0;i<4;i++)aBox(g,0.34,0.045,0.05,o.c.wood,w/2-0.24,0.3+i*0.34,d/2+0.01,0.8);
    aBox(g,0.05,1.45,0.05,o.c.wood,w/2-0.42,0.78,d/2+0.01,0.8);
    aBox(g,0.05,1.45,0.05,o.c.wood,w/2-0.06,0.78,d/2+0.01,0.8);
  }});
registerAsset({id:"sofa-bed",cat:"Kasur",name:"Sofa Bed / Kasur Lipat",
  size:[1.7,0.85,0.95],dims:"1,7 × 0,95 m (jadi kasur ±1,7 × 1,9 m)",
  desc:"Sofa dua dudukan yang bisa dibuka jadi kasur tamu. Jahitan tengah dan bantal lepas menandai fungsi lipatnya.",
  usage:"Ruang keluarga / kamar multifungsi: duduk harian, kasur saat ada tamu menginap.",
  variants:SOFA_VARIANTS,
  build:function(g,o){
    var w=o.w,d=o.d;
    aBox(g,w,0.34,d,o.c.main,0,0.26,0,0.95);
    aBox(g,w/2-0.24,0.16,d-0.3,o.c.main,-w/4+0.05,0.5,0.08,0.95);
    aBox(g,w/2-0.24,0.16,d-0.3,o.c.main, w/4-0.05,0.5,0.08,0.95);
    var b1=aBox(g,w/2-0.24,0.48,0.16,o.c.main,-w/4+0.05,0.66,-d/2+0.14,0.95);b1.rotation.x=-0.12;
    var b2=aBox(g,w/2-0.24,0.48,0.16,o.c.main, w/4-0.05,0.66,-d/2+0.14,0.95);b2.rotation.x=-0.12;
    aBox(g,0.2,0.55,d,o.c.main,-w/2+0.1,0.5,0,0.95);
    aBox(g,0.2,0.55,d,o.c.main, w/2-0.1,0.5,0,0.95);
    var p1=aBox(g,0.36,0.36,0.12,o.c.accent,-w/2+0.42,0.62,-d/2+0.3,0.95);p1.rotation.z=0.15;
    var p2=aBox(g,0.36,0.36,0.12,0xffffff,w/2-0.42,0.62,-d/2+0.3,0.95);p2.rotation.z=-0.15;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){
      aCyl(g,0.025,0.025,0.1,o.c.wood,p[0]*(w/2-0.12),0.05,p[1]*(d/2-0.12),0.7,8);});
  }});
