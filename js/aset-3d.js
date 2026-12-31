/* js/aset-3d.js — Library aset 3D reusable prosedural: kasur, jendela, pintu, furnitur, dapur & kamar mandi.
   Bagian dari Galeri Desain Rumah KPR Subsidi. Script klasik, dimuat berurutan dari index.html;
   urutan muat penting karena file-file ini berbagi scope global. */
"use strict";
/* ============================================================
   LIBRARY ASET 3D REUSABLE (prosedural, low-poly)
   ------------------------------------------------------------
   Satu registry untuk semua aset: katalog "Aset 3D" dan interior
   model rumah memakai factory yang sama persis (createAsset),
   jadi aset di katalog = aset di dalam rumah.

   Konvensi origin & arah (semua ukuran meter, skala realistis):
   - Furnitur : origin di tengah alas, y=0 di lantai.
                Sisi belakang menempel dinding di -Z, muka menghadap +Z
                (kasur: headboard di -Z, kaki kasur di +Z).
   - Pintu & jendela: origin di tengah bukaan, bidang XY,
                muka menghadap +Z, ketebalan di sumbu Z.
   Rotasi penempatan cukup rotation.y; ukuran bisa dioverride
   lewat opts.w / opts.h / opts.d, warna lewat opts.variant
   (indeks varian) atau opts.colors, teralis lewat opts.grille.
   Geometri & material di-cache dan dipakai ulang antar instance
   agar mode 2 rumah tetap ringan di mobile.
   Pintu/jendela yang bisa dibuka mendaftarkan "openables" di
   group.userData; gerakkan dengan setAssetOpen(group, 0..1).
   ============================================================ */
var ASSET_REGISTRY={};
var ASSET_ORDER=[];
var ASSET_CATEGORIES=["Kasur","Jendela","Pintu","Furnitur","Dapur & Kamar Mandi"];
function registerAsset(def){ASSET_REGISTRY[def.id]=def;ASSET_ORDER.push(def.id);}
function assetDef(id){return ASSET_REGISTRY[id];}

var _geoCache={},_matCache={};
function aGeo(key,make){if(!_geoCache[key])_geoCache[key]=make();return _geoCache[key];}
function aMat(color,rough,extra){
  var key=color+"|"+(rough==null?0.85:rough)+"|"+(extra?JSON.stringify(extra):"");
  if(!_matCache[key]){
    var p={color:color,roughness:rough==null?0.85:rough,metalness:0};
    if(extra)for(var k in extra)p[k]=extra[k];
    _matCache[key]=new THREE.MeshStandardMaterial(p);
  }
  return _matCache[key];
}
function aBox(parent,w,h,d,color,x,y,z,rough){
  var m=new THREE.Mesh(
    aGeo("b"+w.toFixed(3)+","+h.toFixed(3)+","+d.toFixed(3),
      function(){return new THREE.BoxGeometry(w,h,d);}),
    typeof color==="object"?color:aMat(color,rough));
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;
  parent.add(m);return m;
}
function aCyl(parent,rTop,rBot,h,color,x,y,z,rough,seg){
  var m=new THREE.Mesh(
    aGeo("c"+rTop+","+rBot+","+h+","+(seg||14),
      function(){return new THREE.CylinderGeometry(rTop,rBot,h,seg||14);}),
    typeof color==="object"?color:aMat(color,rough));
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;
  parent.add(m);return m;
}
function aSph(parent,r,color,x,y,z,sx,sy,sz){
  var m=new THREE.Mesh(
    aGeo("s"+r,function(){return new THREE.SphereGeometry(r,16,12);}),
    typeof color==="object"?color:aMat(color,0.9));
  m.position.set(x||0,y||0,z||0);m.scale.set(sx||1,sy||1,sz||1);
  m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
var GLASS_MAT=null;
function glassMat(){
  if(!GLASS_MAT)GLASS_MAT=new THREE.MeshStandardMaterial(
    {color:0x9fc6d4,roughness:0.12,metalness:0.25,transparent:true,opacity:0.45});
  return GLASS_MAT;
}
function addOpenable(group,item){
  if(!group.userData.openables)group.userData.openables=[];
  group.userData.openables.push(item);
}
/* t: 0 tertutup penuh, 1 terbuka penuh */
function setAssetOpen(group,t){
  var list=(group&&group.userData.openables)||[];
  list.forEach(function(o){
    if(o.type==="hinge")o.pivot.rotation.y=o.closed+o.angle*t;
    else if(o.type==="slide")o.obj.position.x=o.from+o.delta*t;
    else if(o.type==="slat")o.obj.rotation.x=o.closed+o.angle*t;
    else if(o.type==="fold")o.pivot.rotation.y=o.closed+o.angle*t;
  });
}
function createAsset(id,opts){
  opts=opts||{};
  var def=ASSET_REGISTRY[id];
  if(!def)throw new Error("Aset tidak dikenal: "+id);
  var variant=def.variants[Math.min(opts.variant||0,def.variants.length-1)];
  var colors={};
  for(var k in variant.colors)colors[k]=variant.colors[k];
  if(opts.colors)for(var k2 in opts.colors)colors[k2]=opts.colors[k2];
  var g=new THREE.Group();
  g.userData.assetId=id;
  def.build(g,{
    w:opts.w||def.size[0],h:opts.h||def.size[1],d:opts.d||def.size[2],
    c:colors,grille:!!opts.grille,open:opts.open||0
  });
  if(opts.open)setAssetOpen(g,opts.open);
  return g;
}
/* varian warna bersama agar konsisten antar aset sejenis */
function fabricVariants(a,b,c){return[
  {label:a[0],colors:{main:a[1],accent:a[2],wood:a[3]}},
  {label:b[0],colors:{main:b[1],accent:b[2],wood:b[3]}},
  {label:c[0],colors:{main:c[1],accent:c[2],wood:c[3]}}];}
var BED_VARIANTS=fabricVariants(
  ["Sprei putih · selimut sage",0xf4f1e8,0x8fae94,0xb08954],
  ["Sprei krem · selimut terakota",0xf1e6d2,0xc65d2e,0x8a5a36],
  ["Sprei abu · selimut biru",0xe8eaec,0x5b7d99,0x6e5540]);
var WOOD_VARIANTS=fabricVariants(
  ["Kayu terang",0xc8a87e,0xa97c50,0xe3cda8],
  ["Kayu walnut",0x7a5230,0x5d3d22,0xa97c50],
  ["Putih + kayu muda",0xf2ede2,0xd9b98c,0xc8a87e]);
var FRAME_VARIANTS=fabricVariants(
  ["Rangka putih",0xf5f5f2,0xd8d8d2,0x8a8f8a],
  ["Rangka hitam doff",0x2e3236,0x1e2124,0x9aa0a4],
  ["Rangka cokelat kayu",0x8a5a36,0x6d4525,0xd9b98c]);
var SOFA_VARIANTS=fabricVariants(
  ["Kain sage",0x8fae94,0xe8dcc4,0xb08954],
  ["Kain krem",0xe3d5bc,0xc65d2e,0x8a5a36],
  ["Kain abu kebiruan",0x7d8fa3,0xf0e6d2,0x5d4a38]);

/* ---------- pembangun bersama ---------- */
function pillow(parent,w,x,y,z,color){
  var p=aBox(parent,w,0.13,0.4,color,x,y,z,0.95);
  p.rotation.x=-0.18;return p;
}
function blanket(parent,w,len,y,z,color){
  aBox(parent,w,0.07,len,color,0,y,z,0.95);
  aBox(parent,w,0.09,0.22,color,0,y+0.015,z-len/2+0.11,0.95); /* lipatan */
}
function bedBase(parent,o,frameH,headH,headColor){
  var w=o.w,d=o.d;
  aBox(parent,w,frameH,d,o.c.wood,0,frameH/2,0,0.8);                       /* dipan/platform */
  aBox(parent,w-0.06,0.2,d-0.1,o.c.main,0,frameH+0.1,0.02,0.95);          /* kasur */
  blanket(parent,w-0.02,d*0.58,frameH+0.225,d*0.18,o.c.accent);
  var pw=w>1.25?(w/2-0.14):(w-0.24);
  if(w>1.25){pillow(parent,pw,-w/4,frameH+0.26,-d/2+0.34,0xffffff);
             pillow(parent,pw, w/4,frameH+0.26,-d/2+0.34,0xffffff);}
  else pillow(parent,pw,0,frameH+0.26,-d/2+0.34,0xffffff);
  if(headH>0)aBox(parent,w,headH,0.09,headColor,0,headH/2,-d/2+0.045,0.8);/* headboard */
  return frameH+0.2;
}
function chair(parent,x,z,rotY,color,wood){
  var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotY;parent.add(g);
  aBox(g,0.44,0.05,0.42,color,0,0.45,0,0.9);
  aBox(g,0.44,0.5,0.05,color,0,0.72,-0.2,0.9);
  [[-0.19,-0.18],[0.19,-0.18],[-0.19,0.18],[0.19,0.18]].forEach(function(p){
    aCyl(g,0.02,0.02,0.45,wood,p[0],0.225,p[1],0.7,8);});
  return g;
}
function doorHandle(parent,x,y,z,color,lever){
  var g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
  aCyl(g,0.028,0.028,0.03,color,0,0,0,0.35,10).rotation.x=Math.PI/2;
  if(lever)aBox(g,0.13,0.025,0.025,color,-0.055,0,0.035,0.35);
  else aSph(g,0.035,color,0,0,0.045);
  return g;
}
function windowFrame(parent,o,frameColor,depth){
  var w=o.w,h=o.h,t=0.07,dep=depth||0.09;
  aBox(parent,w,t,dep,frameColor,0,h/2-t/2,0,0.6);
  aBox(parent,w,t,dep,frameColor,0,-h/2+t/2,0,0.6);
  aBox(parent,t,h-2*t,dep,frameColor,-w/2+t/2,0,0,0.6);
  aBox(parent,t,h-2*t,dep,frameColor,w/2-t/2,0,0,0.6);
  aBox(parent,w+0.1,0.05,dep+0.08,frameColor,0,-h/2-0.01,0.01,0.6); /* ambang */
}
function grilleBars(parent,o){
  if(!o.grille)return;
  var n=Math.max(3,Math.round(o.w/0.16));
  for(var i=0;i<n;i++){
    var x=-o.w/2+0.1+(o.w-0.2)*(n===1?0.5:i/(n-1));
    aCyl(parent,0.012,0.012,o.h-0.1,0x3a3f42,x,0,0.075,0.4,6);
  }
  aBox(parent,o.w-0.08,0.03,0.03,0x3a3f42,0,0,0.075,0.4);
}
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
/* ================= PINTU ================= */
function doorFrame(parent,o,color){
  var w=o.w,h=o.h;
  aBox(parent,0.09,h,0.14,color,-w/2-0.02,0,0,0.65);
  aBox(parent,0.09,h,0.14,color, w/2+0.02,0,0,0.65);
  aBox(parent,w+0.13,0.09,0.14,color,0,h/2+0.02,0,0.65);
}
function hinges(parent,x,ys){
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
    chair(g,-o.w/4,-o.d/2-0.32,0,o.c.accent,o.c.main);
    chair(g, o.w/4,-o.d/2-0.32,0,o.c.accent,o.c.main);
    chair(g,-o.w/4, o.d/2+0.32,Math.PI,o.c.accent,o.c.main);
    chair(g, o.w/4, o.d/2+0.32,Math.PI,o.c.accent,o.c.main);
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

/* pemetaan gaya desain -> aset & varian (data-driven, bukan hardcode halaman) */
var STYLE_ASSETS={
  "Minimalis Modern":{bedMain:"kasur-queen",bedChild:"kasur-single",window:"jendela-geser",
    windowSide:"jendela-casement",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:0,frameVariant:0,grille:true,sofaVariant:0},
  "Japandi":{bedMain:"kasur-platform",bedChild:"kasur-platform",window:"jendela-geser",
    windowSide:"jendela-geser",door:"pintu-panel-kayu",innerDoor:"pintu-geser",
    bathDoor:"pintu-pvc",variant:0,frameVariant:2,grille:false,sofaVariant:1},
  "Tropis Modern":{bedMain:"dipan-kayu",bedChild:"kasur-single",window:"jendela-jalusi",
    windowSide:"jendela-jalusi",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:0,frameVariant:0,grille:true,sofaVariant:0,roster:true},
  "Industrial":{bedMain:"kasur-platform",bedChild:"kasur-tingkat",window:"jendela-kaca-mati",
    windowSide:"jendela-kaca-mati",door:"pintu-kaca-aluminium",innerDoor:"pintu-geser",
    bathDoor:"pintu-pvc",variant:2,frameVariant:1,grille:false,sofaVariant:2},
  "Skandinavia":{bedMain:"kasur-platform",bedChild:"kasur-single",window:"jendela-casement",
    windowSide:"jendela-casement",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:1,frameVariant:0,grille:false,sofaVariant:1},
  "Klasik Modern":{bedMain:"dipan-kayu",bedChild:"kasur-queen",window:"jendela-lengkung",
    windowSide:"jendela-casement",door:"pintu-kupu-tarung",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:1,frameVariant:2,grille:true,sofaVariant:1}
};
function styleAssets(d){return STYLE_ASSETS[d.style]||STYLE_ASSETS["Minimalis Modern"];}
