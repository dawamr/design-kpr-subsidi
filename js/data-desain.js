/* js/data-desain.js — Data desain (sumber tunggal 2D & 3D), konfigurasi mode 1/2 rumah, helper, dan ilustrasi fasad prosedural.
   Bagian dari Galeri Desain Rumah KPR Subsidi. Script klasik, dimuat berurutan dari index.html;
   urutan muat penting karena file-file ini berbagi scope global. */
"use strict";
/* ============================================================
   DATA-DRIVEN: satu objek per desain adalah sumber tunggal.
   Denah 2D (SVG) dan model 3D (Three.js) sama-sama digenerate
   dari daftar `rooms` (koordinat meter, y=0 di sisi depan rumah),
   jadi keduanya tidak pernah tidak sinkron.
   Bangunan selalu 6 x 6 m = tipe 36. Lahan 6x10 (36/60) atau 6x12 (36/72).
   ============================================================ */
var ROOM_STYLE = {
  living:{fill:"#f2d8a7",floor:0xe8cf9f,label:"Ruang tamu"},
  family:{fill:"#cfe3c0",floor:0xc4dcb2,label:"Ruang keluarga"},
  bed1:{fill:"#c9d9ec",floor:0xbccfe6,label:"Kamar tidur utama"},
  bed2:{fill:"#d9cdea",floor:0xcfc2e2,label:"Kamar tidur anak"},
  kitchen:{fill:"#f4c6a5",floor:0xeeb894,label:"Dapur"},
  bath:{fill:"#bfe0e2",floor:0xaed6d9,label:"Kamar mandi"},
  dining:{fill:"#f0dfae",floor:0xe6d29b,label:"Ruang makan"},
  laundry:{fill:"#d5e4d8",floor:0xc6d8cb,label:"Area cuci"},
  work:{fill:"#e8d5c4",floor:0xdec7ae,label:"Sudut kerja"}
};
function R(name,type,x,y,w,d,note){return{name:name,type:type,x:x,y:y,w:w,d:d,note:note||""};}

var DESIGNS = [
{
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
},
{
  id:"kala-japandi", name:"Kala Japandi", style:"Japandi", lot:[6,12],
  tagline:"Ruang tamu dan keluarga menyatu memanjang, kayu terang dan putih hangat, halaman belakang lebih lega.",
  desc:"Lahan 72 memberi napas: carport lebih panjang dan halaman belakang 2 m bisa jadi taman kecil atau area cuci jemur tertutup.",
  roof:"pelana", carport:"kanan",
  palette:{wall:"#faf6ee",accent:"#c8a87e",roof:"#4a4238",door:"#a97c50",trim:"#ffffff"},
  budget:[45,75],
  budgetItems:[["Panel kayu fasad + cat",12],["Kanopi + deck carport",11],["Kitchen set kayu terang",16],["Interior: vinyl & lighting",14],["Taman belakang + pagar",9]],
  features:["Open plan tamu–keluarga terasa jauh lebih luas dari 36 m²","Area cuci terpisah di belakang, tidak makan dapur","Palet kayu terang + putih, minim dekorasi"],
  cocok:"Yang suka interior terang dan sering kumpul keluarga di satu ruang besar.",
  rooms:[
    R("Ruang Tamu & Keluarga","living",0,0,3.6,3.2,"Satu ruang besar: sofa menghadap TV, karpet jadi pembatas zona."),
    R("Kamar Tidur 1","bed1",3.6,0,2.4,3.2,"Kasur queen pas; lemari tanam di dinding ujung agar tidak makan ruang."),
    R("Kamar Tidur 2","bed2",0,3.2,3,2.8,"Cukup untuk kasur double dan lemari kecil."),
    R("Dapur & Makan","kitchen",3,3.2,3,1.6,"Meja makan 4 kursi menyatu dengan kitchen set bentuk L pendek."),
    R("Kamar Mandi","bath",3,4.8,1.5,1.2,"Shower tanpa bak; ventilasi ke halaman belakang."),
    R("Area Cuci","laundry",4.5,4.8,1.5,1.2,"Mesin cuci 1 tabung + rak deterjen, akses langsung ke jemuran.")
  ]
},
{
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
},
{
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
},
{
  id:"lumi-skandinavia", name:"Lumi Skandinavia", style:"Skandinavia", lot:[6,10],
  tagline:"Putih, kayu muda, atap pelana curam. Terang dan rapi, budget renovasi paling bersahabat.",
  desc:"Mengandalkan cat putih, lantai vinyl motif kayu, dan furnitur ramping. Ruang tamu memanjang membuat rumah terasa dalam, bukan sempit.",
  roof:"pelana", carport:"kiri",
  palette:{wall:"#ffffff",accent:"#d9b98c",roof:"#7a7f84",door:"#c9a876",trim:"#ffffff"},
  budget:[25,45],
  budgetItems:[["Cat putih fasad + aksen kayu",7],["Kanopi carport simpel",6],["Kitchen set putih",10],["Lantai vinyl motif kayu",9],["Pagar kayu + taman mini",6]],
  features:["Palet terang membuat 36 m² terasa lebih besar","Atap pelana curam: loteng bisa untuk penyimpanan ringan","Furnitur ramping IKEA-style banyak pilihan murah"],
  cocok:"Budget terbatas tapi ingin hasil terlihat bersih dan terang.",
  rooms:[
    R("Ruang Tamu","living",0,0,2.7,3.6,"Memanjang ke dalam; sofa 2 seat + rak TV ramping."),
    R("Kamar Tidur 1","bed1",2.7,0,3.3,3,"Kasur queen + lemari geser agar hemat ruang buka pintu."),
    R("Kamar Tidur 2","bed2",0,3.6,2.7,2.4,"Kamar anak: kasur single, meja belajar, lemari kecil."),
    R("Ruang Keluarga","family",2.7,3,3.3,1.5,"Sudut baca / area main anak di depan dapur."),
    R("Dapur","kitchen",2.7,4.5,1.9,1.5,"Kitchen set L mungil, kulkas di sisi ruang keluarga."),
    R("Kamar Mandi","bath",4.6,4.5,1.4,1.5,"Putih bersih, cermin besar agar terasa lega.")
  ]
},
{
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
}
];

function lotLabel(d){return "36/"+(d.lot[0]*d.lot[1]);}
function frontOffset(d){return d.lot[1]===10?3:4;} /* jarak muka bangunan dari jalan */
function fmt(n){return (Math.round(n*100)/100).toString().replace(".",",");}
function rp(n){return "Rp"+n+" jt";}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function byId(id){for(var i=0;i<DESIGNS.length;i++)if(DESIGNS[i].id===id)return DESIGNS[i];return null;}

/* ============================================================
   MODE KONFIGURASI UNIT: "1" | "samping" | "depanbelakang"
   Satu data desain per unit; mode 2 rumah menduplikasi unit
   yang sama (sampingan dicerminkan, depan-belakang digeser
   ke belakang), jadi 2D, 3D, dan hitungan selalu konsisten.
   ============================================================ */
var unitMode="1";
var MODES={
  "1":{label:"1 Rumah",short:"1 rumah",count:1,
    desc:"Satu unit tipe 36 seperti standar perumahan subsidi."},
  "samping":{label:"2 Rumah Sampingan",short:"2 rumah sampingan",count:2,
    desc:"Dua unit berdampingan, masing-masing punya akses jalan sendiri."},
  "depanbelakang":{label:"2 Rumah Depan–Belakang",short:"2 rumah depan–belakang",count:2,
    desc:"Satu unit di depan menghadap jalan, satu unit di belakangnya."}
};
function modeCount(){return MODES[unitMode].count;}
function totalLot(d){
  if(unitMode==="samping")return[d.lot[0]*2,d.lot[1]];
  if(unitMode==="depanbelakang")return[d.lot[0],d.lot[1]*2];
  return[d.lot[0],d.lot[1]];
}
function totalTypeLabel(d){var t=totalLot(d);return (36*modeCount())+"/"+(t[0]*t[1]);}
function totalBudget(d){var c=modeCount();return[d.budget[0]*c,d.budget[1]*c];}
function roomCount(d,type){return d.rooms.filter(function(r){return r.type===type;}).length*modeCount();}
function bedCount(d){return roomCount(d,"bed1")+roomCount(d,"bed2");}
function modeQuery(){return "mode="+unitMode;}
function designHref(d,tab,extra){
  var h="#/desain/"+d.id+(tab&&tab!=="overview"?"/"+tab:"")+"?"+modeQuery();
  if(extra)h+="&"+extra;
  return h;
}
/* posisi tiap unit di lahan gabungan (meter, y=0 sisi jalan).
   Unit B sampingan dicerminkan agar fasad simetris dan dinding bersama di tengah. */
function unitPlacements(d){
  if(unitMode==="samping")return[
    {id:"A",label:"Unit A",ox:0,oy:0,mirror:false},
    {id:"B",label:"Unit B",ox:6,oy:0,mirror:true}];
  if(unitMode==="depanbelakang")return[
    {id:"A",label:"Unit A (Depan)",ox:0,oy:0,mirror:false},
    {id:"B",label:"Unit B (Belakang)",ox:0,oy:d.lot[1],mirror:false}];
  return[{id:"A",label:"Unit A",ox:0,oy:0,mirror:false}];
}
function modeIcon(mode){
  var house='<path d="M2 8 7 3.5 12 8" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linecap="round"/><path d="M3.6 7v5.4h6.8V7" fill="none" stroke="var(--primary)" stroke-width="1.8" stroke-linejoin="round"/>';
  if(mode==="1")return '<svg width="34" height="26" viewBox="0 0 14 14" aria-hidden="true"><g transform="translate(0,1)">'+house+'</g></svg>';
  if(mode==="samping")return '<svg width="44" height="26" viewBox="0 0 28 14" aria-hidden="true"><g transform="translate(0,1)">'+house+'</g><g transform="translate(14,1)">'+house+'</g></svg>';
  return '<svg width="34" height="34" viewBox="0 0 16 24" aria-hidden="true"><g transform="translate(1,0) scale(.85)">'+house+'</g><g transform="translate(1,11) scale(.85)">'+house+'</g></svg>';
}
function modePickerHTML(compact){
  var opts=Object.keys(MODES).map(function(k){
    return '<button type="button" class="mode-opt" data-mode="'+k+'" aria-pressed="'+(unitMode===k)+'">'+
      modeIcon(k)+'<span style="margin:0"><b>'+MODES[k].label+'</b><span>'+MODES[k].desc+'</span></span></button>';
  }).join("");
  return '<div class="mode-picker'+(compact?" compact":"")+'" role="group" aria-label="Pilih konfigurasi unit">'+
    '<p class="mp-label">KONFIGURASI UNIT — BERLAKU UNTUK GALERI, DENAH 2D, DAN MODEL 3D</p>'+
    '<div class="mode-options">'+opts+'</div><p class="mode-note" id="mode-note"></p></div>';
}
function modeNoteText(d){
  if(unitMode==="1")return "Mode <b>1 Rumah</b>: satu unit tipe "+lotLabel(d)+" (bangunan 36 m², lahan "+d.lot[0]+"×"+d.lot[1]+" m).";
  var t=totalLot(d);
  if(unitMode==="samping")return "Mode <b>2 Rumah Sampingan</b>: dua unit tipe "+lotLabel(d)+" berdampingan menjadi tipe "+totalTypeLabel(d)+
    " — bangunan total "+(36*2)+" m² di lahan gabungan "+t[0]+"×"+t[1]+" m ("+(t[0]*t[1])+" m²), berbagi satu dinding tengah, keduanya menghadap jalan.";
  return "Mode <b>2 Rumah Depan–Belakang</b>: dua unit tipe "+lotLabel(d)+" berurutan menjadi tipe "+totalTypeLabel(d)+
    " — bangunan total "+(36*2)+" m² di lahan gabungan "+t[0]+"×"+t[1]+" m ("+(t[0]*t[1])+" m²). Unit belakang tidak menghadap jalan; aksesnya lewat koridor samping (ditandai di denah).";
}
var preserveScrollY=null;
/* Navigasi internal TIDAK bergantung pada klik anchor bawaan browser +
   event hashchange: di panel/iframe Space keduanya bisa tidak terpicu
   (klik terasa tanpa respon). Semua tautan "#/..." dicegat handler
   delegasi di bawah, lalu route() dipanggil langsung dengan hash tujuan.
   Hash tetap ditulis (best-effort) agar tombol Back dan salin tautan
   tetap masuk akal, tapi kegagalannya tidak menghalangi navigasi. */
var currentRouteHash=null;
function navigate(hash){
  if(!hash)return;
  if(hash.charAt(0)!=="#")hash="#"+hash;
  currentRouteHash=hash;
  try{
    if(location.hash!==hash)location.hash=hash;
  }catch(e){/* panel bisa menolak penulisan hash; route tetap jalan */}
  route(hash);
}
function gotoMode(hash){
  preserveScrollY=window.scrollY||0;
  navigate(hash);
}
function wireModePicker(app,onChange){
  var note=document.getElementById("mode-note");
  app.querySelectorAll("[data-mode]").forEach(function(b){
    b.onclick=function(){
      if(unitMode===b.getAttribute("data-mode"))return;
      unitMode=b.getAttribute("data-mode");
      onChange();
    };
  });
  return note;
}

/* ---------- ilustrasi fasad prosedural (konsisten, tanpa gambar eksternal) ---------- */
var svgUid=0;
function nestedFacade(d,x,y,w,h){
  return facadeSVG(d,null,true).replace('<svg viewBox',
    '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox');
}
function unitTag(x,y,text){
  return '<g><rect x="'+x+'" y="'+y+'" width="62" height="22" rx="11" fill="rgba(18,36,26,.86)"/>'+
    '<text x="'+(x+31)+'" y="'+(y+15)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+text+'</text></g>';
}
function facadeSVG(d,label,single){
  if(!single&&unitMode==="samping"){
    return '<svg viewBox="0 0 800 260" role="img" aria-label="'+esc(label||("Ilustrasi fasad dua rumah sampingan "+d.name))+'">'+
      nestedFacade(d,0,0,400,260)+nestedFacade(d,400,0,400,260)+
      '<line x1="400" y1="30" x2="400" y2="244" stroke="rgba(18,36,26,.35)" stroke-width="3" stroke-dasharray="7 6"/>'+
      unitTag(14,228,"Unit A")+unitTag(414,228,"Unit B")+'</svg>';
  }
  if(!single&&unitMode==="depanbelakang"){
    return '<svg viewBox="0 0 400 310" role="img" aria-label="'+esc(label||("Ilustrasi dua rumah depan-belakang "+d.name))+'">'+
      nestedFacade(d,118,0,264,172)+
      '<polygon points="34,310 118,150 142,150 78,310" fill="#d8d2c4" stroke="#a9a294" stroke-width="2"/>'+
      nestedFacade(d,58,128,342,182)+
      unitTag(322,98,"Unit B")+unitTag(14,272,"Unit A")+
      '<text x="82" y="232" font-size="11" font-weight="700" fill="#5b5546" transform="rotate(-74 82 232)">koridor akses</text></svg>';
  }
  svgUid++;var u="g"+svgUid,p=d.palette;
  var roof="";
  if(d.roof==="limas"){
    roof='<polygon points="70,118 200,52 330,118" fill="'+p.roof+'"/>'+
         '<polygon points="200,52 330,118 300,118 200,66" fill="rgba(0,0,0,.18)"/>'+
         '<rect x="62" y="114" width="276" height="9" rx="3" fill="'+p.roof+'"/>';
  }else if(d.roof==="pelana"){
    roof='<polygon points="78,120 200,44 322,120" fill="'+p.roof+'"/>'+
         '<polygon points="104,120 200,62 296,120" fill="'+p.wall+'"/>'+
         '<rect x="70" y="116" width="260" height="8" rx="3" fill="'+p.roof+'"/>';
  }else{ /* miring */
    roof='<polygon points="66,96 334,66 334,84 66,114" fill="'+p.roof+'"/>'+
         '<rect x="66" y="96" width="268" height="6" fill="rgba(0,0,0,.25)"/>';
  }
  var bodyY = d.roof==="miring"?104:122;
  var carportX = d.carport==="kiri"?28:292;
  var doorX = d.carport==="kiri"?238:128;
  var winX  = d.carport==="kiri"?118:238;
  return '<svg viewBox="0 0 400 260" role="img" aria-label="'+esc(label||("Ilustrasi fasad "+d.name))+'">'+
  '<defs><linearGradient id="'+u+'" x1="0" y1="0" x2="0" y2="1">'+
  '<stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#eef5e6"/></linearGradient></defs>'+
  '<rect width="400" height="260" fill="url(#'+u+')"/>'+
  '<circle cx="348" cy="42" r="20" fill="#f6c453" opacity=".9"/>'+
  '<rect y="216" width="400" height="44" fill="#9db98a"/>'+
  '<rect y="216" width="400" height="7" fill="#87a874"/>'+
  /* pohon */
  '<rect x="'+(d.carport==="kiri"?356:36)+'" y="168" width="7" height="50" fill="#7a5230"/>'+
  '<circle cx="'+(d.carport==="kiri"?360:40)+'" cy="150" r="30" fill="#5d8a4e"/>'+
  '<circle cx="'+(d.carport==="kiri"?340:60)+'" cy="166" r="20" fill="#6f9d5c"/>'+
  /* badan rumah */
  '<rect x="86" y="'+bodyY+'" width="228" height="'+(218-bodyY)+'" fill="'+p.wall+'"/>'+
  '<rect x="'+(d.carport==="kiri"?86:262)+'" y="'+bodyY+'" width="52" height="'+(218-bodyY)+'" fill="'+p.accent+'" opacity=".85"/>'+
  roof+
  /* jendela besar */
  '<rect x="'+winX+'" y="140" width="58" height="52" rx="3" fill="#33505e"/>'+
  '<rect x="'+winX+'" y="140" width="58" height="52" rx="3" fill="none" stroke="'+p.trim+'" stroke-width="5"/>'+
  '<line x1="'+(winX+29)+'" y1="140" x2="'+(winX+29)+'" y2="192" stroke="'+p.trim+'" stroke-width="4"/>'+
  '<polygon points="'+winX+',192 '+(winX+24)+',140 '+(winX+40)+',140 '+(winX+16)+',192" fill="rgba(255,255,255,.18)"/>'+
  /* pintu */
  '<rect x="'+doorX+'" y="146" width="40" height="72" rx="3" fill="'+p.door+'"/>'+
  '<rect x="'+(doorX+7)+'" y="154" width="26" height="26" rx="2" fill="rgba(255,255,255,.22)"/>'+
  '<circle cx="'+(doorX+33)+'" cy="186" r="3" fill="#f2d38a"/>'+
  /* kanopi carport */
  '<rect x="'+carportX+'" y="132" width="86" height="7" rx="3" fill="'+p.roof+'"/>'+
  '<rect x="'+(carportX+6)+'" y="139" width="5" height="79" fill="#4c554e"/>'+
  '<rect x="'+(carportX+74)+'" y="139" width="5" height="79" fill="#4c554e"/>'+
  '<rect x="'+(carportX-4)+'" y="218" width="94" height="26" fill="#c9c4b8"/>'+
  '<line x1="'+(carportX+27)+'" y1="218" x2="'+(carportX+27)+'" y2="244" stroke="#a9a294" stroke-width="2"/>'+
  '<line x1="'+(carportX+58)+'" y1="218" x2="'+(carportX+58)+'" y2="244" stroke="#a9a294" stroke-width="2"/>'+
  /* semak */
  '<circle cx="104" cy="214" r="13" fill="#6f9d5c"/><circle cx="296" cy="214" r="13" fill="#5d8a4e"/>'+
  '<rect y="244" width="400" height="16" fill="#8b8f8a"/></svg>';
}
