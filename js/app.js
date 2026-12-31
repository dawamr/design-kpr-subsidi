/* js/app.js — Router hash dan penanganan klik tautan internal. Dimuat terakhir.
   Bagian dari Galeri Desain Rumah KPR Subsidi. Script klasik, dimuat berurutan dari index.html;
   urutan muat penting karena file-file ini berbagi scope global. */
"use strict";
/* ============================================================ ROUTER */
function route(targetHash){
  if(threeCleanup){threeCleanup();threeCleanup=null;}
  var app=document.getElementById("app");
  var raw=(typeof targetHash==="string"&&targetHash)?targetHash:
    (currentRouteHash||location.hash||"");
  currentRouteHash=raw.charAt(0)==="#"?raw:"#"+raw;
  var hash=raw.replace(/^#/,"")||"/";
  var parts=hash.split("?");
  var path=parts[0], query=parts[1]||"";
  var seg=path.split("/").filter(Boolean);
  var mm=query.match(/(?:^|&)mode=(1|samping|depanbelakang)(?:&|$)/);
  if(mm)unitMode=mm[1];
  if(seg.length===0){renderHome(app);}
  else if(seg[0]==="panduan"){renderGuide(app);}
  else if(seg[0]==="aset"){renderAssets(app,seg[1]||null);}
  else if(seg[0]==="desain"&&seg[1]){
    var d=byId(seg[1]);
    if(!d){
      app.innerHTML='<div class="empty" style="margin-top:30px"><b>Desain tidak ditemukan.</b><br><br><a class="btn primary" href="#/?'+modeQuery()+'">Kembali ke Galeri</a></div>';
    }else if(seg[2]==="2d"){
      var m=query.match(/ruang=(\d+)/);
      render2D(app,d,m?+m[1]:null);
    }else if(seg[2]==="3d"){render3D(app,d);}
    else renderOverview(app,d);
  }
  else renderHome(app);
  /* Lompat seketika, jangan ikut scroll-behavior:smooth — dari galeri yang
     dalam, animasi scroll panjang ke atas terasa seperti klik tidak respon. */
  var targetY=preserveScrollY!=null?preserveScrollY:0;
  preserveScrollY=null;
  try{window.scrollTo({top:targetY,left:0,behavior:"instant"});}
  catch(e){window.scrollTo(0,targetY);}
}
window.addEventListener("hashchange",function(){
  /* Abaikan hashchange yang merupakan gema dari navigate() sendiri;
     hash yang berbeda berarti Back/Forward atau edit hash manual. */
  if(location.hash&&location.hash!==currentRouteHash)route(location.hash);
});
/* Cegat SEMUA klik tautan internal (kartu galeri, tab Overview/2D/3D,
   breadcrumb, pager, topnav) dan navigasikan langsung. Ini yang membuat
   tombol tetap bekerja walau panel Space menelan navigasi anchor/hash. */
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest?e.target.closest('a[href^="#/"]'):null;
  if(!a)return;
  e.preventDefault();
  navigate(a.getAttribute("href"));
});
route(location.hash||"#/");
