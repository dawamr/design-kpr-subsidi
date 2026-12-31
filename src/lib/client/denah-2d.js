import { esc, fmt, frontOffset, lotLabel } from "../format.js";
import { designUrl } from "../url.js";
import { ROOM_STYLE } from "../data/ruang.js";
import { toast } from "./toast.js";

const BASE = import.meta.env.BASE_URL;

export function exteriorZones(d){
  var F=frontOffset(d), back=d.lot[1]-F-6;
  var carportW=3, gardenX=d.carport==="kiri"?3:0, carportX=d.carport==="kiri"?0:3;
  return [
    {name:"Carport",type:"carport",x:carportX,y:0,w:carportW,d:F,fill:"#d8d2c4",
     note:"Parkir 1 mobil kecil / 2 motor. Kanopi baja ringan + spandek atau polikarbonat."},
    {name:"Taman Depan",type:"garden",x:gardenX,y:0,w:3,d:F,fill:"#b9d6a4",
     note:"Sisakan area resapan — jangan dibeton semua agar halaman tidak banjir dan rumah lebih adem."},
    {name:"Halaman Belakang",type:"back",x:0,y:F+6,w:6,d:back,fill:"#c4dcb0",
     note:back>=2?"Cukup untuk jemuran + taman kecil, atau pengembangan dapur basah (cek aturan perumahan).":
              "Sempit: cocok untuk jemuran dinding / area cuci outdoor ringan."}
  ];
}
function furnitureSVG(r,sx,sy,sw,sd){
  /* sx,sy = pojok kiri-atas ruangan di koordinat SVG (meter), sw,sd ukuran meter */
  var s='stroke="#7a6a55" stroke-width="0.035" fill="rgba(255,255,255,.55)"';
  var out="";
  function rect(x,y,w,h,extra){return '<rect x="'+(sx+x)+'" y="'+(sy+y)+'" width="'+w+'" height="'+h+'" rx="0.05" '+s+' '+(extra||"")+'/>';}
  if(r.type==="bed1"||r.type==="bed2"){
    var bw=Math.min(1.6,r.w-0.9), bh=Math.min(2,r.d-0.5);
    out+=rect(0.15,0.15,bw,bh)+rect(0.22,0.22,bw/2-0.12,0.4)+rect(0.22+bw/2,0.22,bw/2-0.12,0.4);
    out+=rect(r.w-0.55,0.15,0.42,Math.min(1.4,r.d-0.4)); /* lemari */
  }else if(r.type==="living"||r.type==="family"){
    var swd=Math.min(2.1,r.w-0.5);
    out+=rect(0.2,r.d-0.95,swd,0.8)+rect(0.2,r.d-0.95,swd,0.22);
    out+=rect(r.w-0.32,0.25,0.18,Math.min(1.5,r.d-0.6)); /* rak TV */
    out+=rect(0.45,r.d-1.75,Math.min(1.1,swd-0.5),0.55); /* meja */
  }else if(r.type==="kitchen"){
    if(r.w>=r.d){out+=rect(0.1,0.1,r.w-0.2,0.6);
      out+='<circle cx="'+(sx+0.55)+'" cy="'+(sy+0.4)+'" r="0.17" '+s+'/><circle cx="'+(sx+1.05)+'" cy="'+(sy+0.4)+'" r="0.13" '+s+'/>';
      out+=rect(r.w-1.0,0.18,0.7,0.44);
    }else{out+=rect(0.1,0.1,0.6,r.d-0.2);
      out+='<circle cx="'+(sx+0.4)+'" cy="'+(sy+0.55)+'" r="0.17" '+s+'/>';
      out+=rect(0.18,r.d-1.0,0.44,0.7);}
  }else if(r.type==="bath"){
    out+=rect(0.12,0.12,0.55,0.7); /* kloset */
    out+='<circle cx="'+(sx+r.w-0.42)+'" cy="'+(sy+0.42)+'" r="0.2" '+s+'/>';
    out+=rect(0.12,r.d-0.62,0.6,0.5); /* wastafel */
  }else if(r.type==="dining"){
    var tw=Math.min(1.5,r.w-0.9);
    out+=rect((r.w-tw)/2,(r.d-0.85)/2,tw,0.85);
    out+=rect((r.w-tw)/2+0.15,(r.d-0.85)/2-0.42,0.42,0.36)+rect((r.w-tw)/2+tw-0.57,(r.d-0.85)/2-0.42,0.42,0.36);
    out+=rect((r.w-tw)/2+0.15,(r.d-0.85)/2+0.91,0.42,0.36)+rect((r.w-tw)/2+tw-0.57,(r.d-0.85)/2+0.91,0.42,0.36);
  }else if(r.type==="laundry"){
    out+='<circle cx="'+(sx+0.45)+'" cy="'+(sy+r.d/2)+'" r="0.32" '+s+'/>';
    out+=rect(r.w-0.55,0.15,0.42,r.d-0.3);
  }
  return '<g pointer-events="none" opacity="0.9">'+out+'</g>';
}
function planSVG(d,state){
  var F=frontOffset(d), lotW=d.lot[0], lotD=d.lot[1];
  var units=[{ox:0,oy:0}];
  var pad=1.15;
  var vb=[-pad,-pad,lotW+pad*2,lotD+pad*1.7].join(" ");
  function Y(yFromFront,h){return lotD-(yFromFront+h);}
  function tx(u,x,w){return u.ox+x;}
  var out='<svg id="plan-svg" viewBox="'+vb+'" role="img" aria-label="Denah 2D '+esc(d.name)+' tipe '+lotLabel(d)+'"'+
    '>';
  out+='<rect x="0" y="0" width="'+lotW+'" height="'+lotD+'" fill="#eef3e6" stroke="#8aa37c" stroke-width="0.05"/>';

  units.forEach(function(u,ui){
    /* zona luar */
    exteriorZones(d).forEach(function(z,zi){
      var zx=tx(u,z.x,z.w), zy=Y(u.oy+z.y,z.d);
      var sel=state.selected==="u"+ui+"-z"+zi;
      out+='<rect class="room-shape'+(sel?" selected":"")+'" data-sel="u'+ui+'-z'+zi+'" x="'+zx+'" y="'+zy+
        '" width="'+z.w+'" height="'+z.d+'" fill="'+z.fill+'" stroke="#9db38e" stroke-width="0.035"/>';
      if(z.type==="carport"){
        for(var k=1;k<4;k++)out+='<line x1="'+(zx+z.w*k/4)+'" y1="'+zy+'" x2="'+(zx+z.w*k/4)+'" y2="'+(zy+z.d)+'" stroke="rgba(0,0,0,.12)" stroke-width="0.03" pointer-events="none"/>';
      }
      if(z.type==="garden"||z.type==="back"){
        out+='<circle cx="'+(zx+z.w*0.72)+'" cy="'+(zy+z.d*0.35)+'" r="0.42" fill="#7fae67" opacity=".8" pointer-events="none"/>';
        out+='<circle cx="'+(zx+z.w*0.3)+'" cy="'+(zy+z.d*0.68)+'" r="0.3" fill="#93bf7c" opacity=".8" pointer-events="none"/>';
      }
      out+='<text x="'+(zx+z.w/2)+'" y="'+(zy+z.d/2)+'" text-anchor="middle" dominant-baseline="middle" '+
        'font-size="0.34" font-weight="700" fill="#44573c" pointer-events="none">'+esc(z.name)+'</text>';
      if(state.dims)out+='<text x="'+(zx+z.w/2)+'" y="'+(zy+z.d/2+0.42)+'" text-anchor="middle" font-size="0.27" fill="#6b7f60" pointer-events="none" font-family="IBM Plex Mono,monospace">'+fmt(z.w)+'×'+fmt(z.d)+' m</text>';
    });
    /* ruangan */
    d.rooms.forEach(function(r,ri){
      var x=tx(u,r.x,r.w), y=Y(u.oy+F+r.y,r.d);
      var sel=state.selected==="u"+ui+"-r"+ri;
      out+='<rect class="room-shape'+(sel?" selected":"")+'" data-sel="u'+ui+'-r'+ri+'" x="'+x+'" y="'+y+
        '" width="'+r.w+'" height="'+r.d+'" fill="'+ROOM_STYLE[r.type].fill+'" stroke="#5c5546" stroke-width="0.055"/>';
      if(state.furniture)out+=furnitureSVG(r,x,y,r.w,r.d);
      var small=r.w<1.85;
      var fs=small?0.24:0.33;
      var lines;
      if(r.name.indexOf(" & ")>0){var pp=r.name.split(" & ");lines=[pp[0]+" &",pp[1]];}
      else if(small&&r.name.indexOf(" ")>0){var sp=r.name.lastIndexOf(" ");lines=[r.name.slice(0,sp),r.name.slice(sp+1)];}
      else lines=[r.name];
      var lineH=small?0.32:0.4, dimH=state.dims?0.36:0;
      var totalH=lines.length*lineH+dimH;
      var startY=y+r.d/2-totalH/2+lineH/2;
      lines.forEach(function(ln,li){
        out+='<text x="'+(x+r.w/2)+'" y="'+(startY+li*lineH)+
          '" text-anchor="middle" dominant-baseline="middle" font-size="'+fs+'" font-weight="700" fill="#3d382c" pointer-events="none">'+esc(ln)+'</text>';
      });
      if(state.dims){
        var dimText=(r.w<2.6)?(fmt(r.w)+'×'+fmt(r.d)+' m'):(fmt(r.w)+'×'+fmt(r.d)+' m · '+fmt(r.w*r.d)+' m²');
        out+='<text x="'+(x+r.w/2)+'" y="'+(startY+lines.length*lineH+0.06)+'" text-anchor="middle" dominant-baseline="middle" font-size="'+(small?0.22:0.27)+'" fill="#6e6350" pointer-events="none" font-family="IBM Plex Mono,monospace">'+dimText+'</text>';
      }
    });
    /* pintu masuk */
    var living=d.rooms.filter(function(r){return r.type==="living";})[0];
    var doorCx=tx(u,living.x,living.w)+living.w/2;
    var doorX=doorCx-0.45, doorY=Y(u.oy+F,0);
    out+='<rect x="'+doorX+'" y="'+(doorY-0.07)+'" width="0.9" height="0.14" fill="#eef3e6" pointer-events="none"/>';
    out+='<path d="M '+doorX+' '+doorY+' A 0.9 0.9 0 0 1 '+(doorX+0.9)+' '+(doorY-0.9)+'" fill="none" stroke="#8a7a5c" stroke-width="0.03" pointer-events="none"/>';
    out+='<line x1="'+doorX+'" y1="'+doorY+'" x2="'+doorX+'" y2="'+(doorY-0.9)+'" stroke="#8a7a5c" stroke-width="0.045" pointer-events="none"/>';
  });

  /* jalan */
  out+='<rect x="'+(-pad)+'" y="'+(lotD+0.12)+'" width="'+(lotW+pad*2)+'" height="0.62" fill="#9aa09a"/>';
  out+='<text x="'+(lotW/2)+'" y="'+(lotD+0.45)+'" text-anchor="middle" font-size="0.32" font-weight="700" fill="#ffffff" letter-spacing="0.14">J A L A N</text>';
  /* kompas */
  out+='<g pointer-events="none"><circle cx="'+(lotW+0.62)+'" cy="0.1" r="0.42" fill="none" stroke="#8aa37c" stroke-width="0.04"/>'+
       '<polygon points="'+(lotW+0.62)+',-0.24 '+(lotW+0.48)+',0.22 '+(lotW+0.76)+',0.22" fill="#c65d2e"/>'+
       '<text x="'+(lotW+0.62)+'" y="0.92" text-anchor="middle" font-size="0.3" font-weight="700" fill="#5b6b60">U*</text></g>';
  /* dimensi keseluruhan */
  if(state.dims){
    var dimC="#1d4e5f";
    out+='<g stroke="'+dimC+'" stroke-width="0.035" font-family="IBM Plex Mono,monospace">';
    out+='<line x1="0" y1="-0.62" x2="'+lotW+'" y2="-0.62"/><line x1="0" y1="-0.78" x2="0" y2="-0.46"/><line x1="'+lotW+'" y1="-0.78" x2="'+lotW+'" y2="-0.46"/>';
    out+='<text x="'+(lotW/2)+'" y="-0.82" text-anchor="middle" font-size="0.34" fill="'+dimC+'" stroke="none" font-weight="600">'+fmt(lotW)+' m</text>';
    out+='<line x1="-0.62" y1="0" x2="-0.62" y2="'+lotD+'"/><line x1="-0.78" y1="0" x2="-0.46" y2="0"/><line x1="-0.78" y1="'+lotD+'" x2="-0.46" y2="'+lotD+'"/>';
    out+='<text x="-0.88" y="'+(lotD/2)+'" text-anchor="middle" font-size="0.34" fill="'+dimC+'" stroke="none" font-weight="600" transform="rotate(-90 -0.88 '+(lotD/2)+')">'+fmt(lotD)+' m</text>';
    out+='</g>';
  }
  out+='</svg>';
  return out;
}
export function mount2D(root, d, { ruang }) {
  const $ = (id) => root.querySelector("#" + id);
  var zones=exteriorZones(d);
  var state={dims:true,furniture:true,
    selected:(ruang!=null&&d.rooms[ruang])?"u0-r"+ruang:"u0-r0"};
  $("t-dims").setAttribute("aria-pressed", "true");
  $("t-furn").setAttribute("aria-pressed", "true");
  function selectedInfo(){
    var m=state.selected.match(/^u0-([rz])(\d+)$/);
    if(m[1]==="z")return{obj:zones[+m[2]],tag:"Area luar"};
    return{obj:d.rooms[+m[2]],tag:"Ruangan"};
  }
  function draw(){
    $("plan-box").innerHTML=planSVG(d,state);
    var info=selectedInfo(),o=info.obj;
    var chip=function(key,nama){
      return '<button class="chip" data-sel="'+key+'" aria-pressed="'+(state.selected===key)+'">'+esc(nama)+'</button>';
    };
    var chips='<div class="chips">'+
      d.rooms.map(function(r,i){return chip("u0-r"+i,r.name);}).join("")+
      zones.map(function(z,i){return chip("u0-z"+i,z.name);}).join("")+'</div>';
    $("room-info").innerHTML=
      '<span class="tag">'+esc(info.tag)+'</span>'+
      '<div class="big">'+esc(o.name)+'</div>'+
      '<div class="spec-grid" style="margin-top:6px">'+
      '<div class="spec"><span>UKURAN</span><b class="mono">'+fmt(o.w)+' × '+fmt(o.d)+' m</b></div>'+
      '<div class="spec"><span>LUAS</span><b class="mono">'+fmt(o.w*o.d)+' m²</b></div></div>'+
      '<p>'+esc(o.note||"")+'</p>'+
      '<h3 class="block-title" style="margin-top:18px;font-size:15px">Pilih ruangan / area</h3>'+
      chips+
      '<div style="margin-top:18px;display:flex;gap:8px;flex-wrap:wrap">'+
      '<a class="btn primary small" data-tab-link href="'+designUrl(BASE,d.id,{tab:"3d"})+'">Lihat di Model 3D</a></div>';
    root.querySelectorAll("[data-sel]").forEach(function(el){
      el.addEventListener("click",function(){state.selected=el.getAttribute("data-sel");draw();});
    });
  }
  $("t-dims").onclick=function(){
    state.dims=!state.dims;this.setAttribute("aria-pressed",state.dims);draw();};
  $("t-furn").onclick=function(){
    state.furniture=!state.furniture;this.setAttribute("aria-pressed",state.furniture);draw();};
  $("dl-svg").onclick=function(){
    var svg=$("plan-svg");
    var blob=new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n'+new XMLSerializer().serializeToString(svg)],
      {type:"image/svg+xml"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="denah-"+d.id+".svg";document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
    toast("Denah SVG diunduh.");
  };
  draw();
  return () => { $("plan-box").innerHTML = ""; $("room-info").innerHTML = ""; };
}
