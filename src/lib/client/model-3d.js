import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { esc, fmt, lotLabel, frontOffset } from "../format.js";
import { MODES, unitCount, totalLot, unitPlacements } from "../mode.js";
import { ROOM_STYLE } from "../data/ruang.js";
import { createAsset, setAssetOpen, styleAssets } from "../aset-3d/index.js";
import { designUrl } from "../url.js";
import { exteriorZones, corridorZone } from "./denah-2d.js";

const BASE = import.meta.env.BASE_URL;

export function mount3D(root, d, { mode }) {
  var t=totalLot(d,mode),c=unitCount(mode);
  var inner='<div class="toolbar">'+
    '<button class="btn small" data-view="fasad" aria-pressed="true">Tampak Fasad</button>'+
    '<button class="btn small" data-view="interior" aria-pressed="false">Interior (Dollhouse)</button>'+
    '<button class="btn small" data-view="atas" aria-pressed="false">Dari Atas</button>'+
    '<button class="btn small" id="t-roof" aria-pressed="true">Atap</button>'+
    '<button class="btn small" id="t-front" aria-pressed="true">Dinding Depan Penuh</button>'+
    '<button class="btn small" id="t-furn3d" aria-pressed="true">Furnitur</button>'+
  '</div>'+
  '<div class="open-row" style="margin:0 0 14px"><label for="door-range">Buka–Tutup Pintu</label>'+
    '<input type="range" id="door-range" min="0" max="100" value="0" aria-label="Buka tutup semua pintu">'+
    '<span class="mono" id="door-val">0%</span>'+
    '<a class="btn small" href="'+BASE+'aset/">Katalog Aset 3D</a></div>'+
  '<div class="stage" id="stage"><div class="stage-hint">Seret untuk memutar · cubit / scroll untuk zoom</div>'+
  '<div class="stage-err" id="stage-err"><div><b>Model 3D tidak dapat dimuat</b><br>Browser/perangkat ini mungkin tidak mendukung WebGL. Denah 2D tetap bisa dipakai untuk melihat tata ruangnya.<br><br><a class="btn" data-tab-link href="'+designUrl(BASE,d.id,{mode,tab:"2d"})+'">Buka Denah 2D</a></div></div></div>'+
  '<div class="legend"><span>'+MODES[mode].label+'</span><span>Lahan '+(c===2?"gabungan ":"")+t[0]+'×'+t[1]+' m</span><span>Bangunan '+(c===2?"total ":"")+(36*c)+' m²</span>'+
  (c===2?'<span>Per unit '+lotLabel(d)+' · '+d.lot[0]+'×'+d.lot[1]+' m</span>':"")+
  '<span>Model prosedural dari data denah yang sama dengan tab 2D</span></div>'+
  '<div class="panel" style="margin-top:16px"><h3 class="block-title">Ruangan di Model Ini'+(c===2?" (per Unit)":"")+'</h3>'+
  '<div class="chips" style="margin-top:0">'+d.rooms.map(function(r,i){
    return '<a class="chip" data-tab-link style="text-decoration:none" href="'+designUrl(BASE,d.id,{mode,tab:"2d",ruang:i})+'">'+esc(r.name)+' · '+fmt(r.w)+'×'+fmt(r.d)+' m</a>';
  }).join("")+'</div>'+
  '<p style="color:var(--muted);line-height:1.65;font-size:14.5px;margin:14px 0 0">Interior terisi aset reusable dari <a href="'+BASE+'aset/" style="color:var(--primary);font-weight:700">Katalog Aset 3D</a> sesuai fungsi ruangan dan gaya <b>'+esc(d.style)+'</b> — kasur + lemari di kamar, sofa + meja TV di ruang tamu, kitchen set di dapur, kloset + shower + wastafel di kamar mandi. Gunakan toggle <b>Furnitur</b> untuk menyembunyikannya dan slider <b>Buka–Tutup Pintu</b> untuk mengayun semua pintu. Warna lantai tiap ruangan mengikuti denah 2D. Mode <b>Interior</b> menyembunyikan atap dan memotong dinding depan agar tata ruang terbaca seperti rumah boneka. '+
  (mode==="samping"?"Unit B dicerminkan dari Unit A dan berbagi dinding tengah; sekat antarunit berpotensi dibuka untuk menggabungkan keduanya (cek struktur dan aturan perumahan dulu). ":
   mode==="depanbelakang"?"Unit B di belakang tidak menghadap jalan; jalur berwarna terakota di sisi lahan adalah koridor akses ±1 m dari jalan ke Unit B. ":
   "Ganti konfigurasi di atas untuk melihat model dua rumah sampingan atau depan–belakang. ")+
  'Tinggi dinding, jendela, dan atap bersifat ilustratif.</p></div>';
  root.innerHTML = inner;
  const stop = initThree(d, mode, root);
  return () => { stop(); root.innerHTML = ""; };
}

function initThree(d,mode,root){
  const $ = (id) => root.querySelector("#" + id);
  var stage=$("stage");
  var renderer;
  try{
    renderer=new THREE.WebGLRenderer({antialias:true});
  }catch(e){$("stage-err").style.display="grid";return ()=>{};}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  if(THREE.SRGBColorSpace!==undefined)renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  stage.insertBefore(renderer.domElement,stage.firstChild);

  var t=totalLot(d,mode), TLW=t[0], TLD=t[1], units=unitPlacements(d,mode);
  var scene=new THREE.Scene();
  scene.background=new THREE.Color(0xcfe6ee);
  scene.fog=new THREE.Fog(0xcfe6ee,34,72);
  var camera=new THREE.PerspectiveCamera(42,1,0.1,140);

  var hemi=new THREE.HemisphereLight(0xffffff,0x8aa37c,0.95);scene.add(hemi);
  var sun=new THREE.DirectionalLight(0xfff2dd,2.1);
  sun.position.set(14,18,10);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  var sb=Math.max(TLW,TLD)*0.85+6;
  sun.shadow.camera.left=-sb;sun.shadow.camera.right=sb;
  sun.shadow.camera.top=sb;sun.shadow.camera.bottom=-sb;
  sun.shadow.camera.far=60;sun.shadow.bias=-0.0004;
  scene.add(sun);
  var fill=new THREE.DirectionalLight(0xdceeff,0.5);fill.position.set(-12,9,-8);scene.add(fill);

  var F=frontOffset(d), lotD=d.lot[1];
  var world=new THREE.Group();
  world.scale.z=-1;
  world.position.set(-TLW/2,0,TLD/2);
  scene.add(world);
  function mat(color,rough){return new THREE.MeshStandardMaterial({color:color,roughness:rough==null?0.85:rough,metalness:0});}
  function box(w,h,dep,color,x,y,z,parent){
    var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dep),typeof color==="object"?color:mat(color));
    m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;
    (parent||world).add(m);return m;
  }
  var P=d.palette;
  var wallMat=mat(new THREE.Color(P.wall).getHex(),0.9);
  var accentMat=mat(new THREE.Color(P.accent).getHex(),0.9);
  var roofMat=mat(new THREE.Color(P.roof).getHex(),0.75);
  var doorMat=mat(new THREE.Color(P.door).getHex(),0.7);
  var glassMat=new THREE.MeshStandardMaterial({color:0x2e4a57,roughness:0.15,metalness:0.35});
  var trimMat=mat(0xffffff,0.6);
  var partMat=mat(0xf3efe6,0.95);

  /* tanah, lahan gabungan, jalan, pagar keliling */
  var ground=new THREE.Mesh(new THREE.PlaneGeometry(90,90),mat(0xa9c493,1));
  ground.rotation.x=-Math.PI/2;ground.position.y=-0.03;ground.receiveShadow=true;scene.add(ground);
  box(TLW,0.06,TLD,0x93b57c,TLW/2,0,TLD/2);
  box(TLW+10,0.05,3.2,0x7d8280,TLW/2,0,-1.7);
  box(TLW+10,0.07,0.16,0xf3e9b8,TLW/2,0.01,-1.7);
  box(0.1,0.75,TLD,trimMat,0.05,0.42,TLD/2);
  box(0.1,0.75,TLD,trimMat,TLW-0.05,0.42,TLD/2);
  box(TLW,0.75,0.1,trimMat,TLW/2,0.42,TLD-0.05);

  /* koridor akses unit belakang */
  var corr=corridorZone(d,mode);
  if(corr){
    box(corr.w,0.1,corr.d,0xd9a37e,corr.x+corr.w/2,0.06,corr.y+corr.d/2);
    box(0.07,0.12,corr.d,0xb5651d,corr.x+0.04,0.07,corr.y+corr.d/2);
    box(0.07,0.12,corr.d,0xb5651d,corr.x+corr.w-0.04,0.07,corr.y+corr.d/2);
  }

  var frontGroups=[],roofGroups=[],furnitureGroups=[],doorAssets=[];
  var WALL_H=2.9, PART_H=1.15, T=0.13;

  function buildUnit(u){
    var g=new THREE.Group();
    if(u.mirror){g.scale.x=-1;g.position.x=u.ox+6;}
    else g.position.x=u.ox;
    g.position.z=u.oy;
    world.add(g);
    function ubox(w,h,dep,color,x,y,z,parent){return box(w,h,dep,color,x,y,z,parent||g);}

    var zones=exteriorZones(d);
    zones.forEach(function(z){
      if(z.type==="carport"){
        ubox(z.w-0.15,0.09,z.d,0xcac3b2,z.x+z.w/2,0.045,z.y+z.d/2);
        for(var k=1;k<4;k++)ubox(0.05,0.1,z.d,0xb0a890,z.x+z.w*k/4,0.05,z.y+z.d/2);
      }else{
        ubox(z.w-0.12,0.08,z.d-0.06,0x86ad6b,z.x+z.w/2,0.04,z.y+z.d/2);
      }
    });
    var garden=zones.filter(function(z){return z.type==="garden";})[0];
    if(u.oy===0)ubox(garden.w,0.75,0.1,accentMat,garden.x+garden.w/2,0.42,0.12);

    ubox(6.3,0.22,6.3,0xb9b0a0,3,0.11,F+3);
    d.rooms.forEach(function(r){
      var f=ubox(r.w-0.04,0.05,r.d-0.04,ROOM_STYLE[r.type].floor,r.x+r.w/2,0.245,F+r.y+r.d/2);
      f.castShadow=false;
    });

    var frontWalls=new THREE.Group();g.add(frontWalls);frontGroups.push(frontWalls);
    var seen={};
    function addWall(x1,z1,x2,z2){
      var key=[x1.toFixed(2),z1.toFixed(2),x2.toFixed(2),z2.toFixed(2)].sort().join("|");
      if(seen[key])return;seen[key]=true;
      var horiz=Math.abs(z2-z1)<0.01;
      var len=horiz?Math.abs(x2-x1):Math.abs(z2-z1);
      var cx=(x1+x2)/2, cz=(z1+z2)/2;
      var isFront=horiz&&Math.abs(z1-F)<0.01;
      var isOuter=isFront||Math.abs(x1)<0.01&&Math.abs(x2)<0.01||Math.abs(x1-6)<0.01&&Math.abs(x2-6)<0.01||
                  (horiz&&Math.abs(z1-(F+6))<0.01);
      var h=isOuter?WALL_H:PART_H;
      var mesh=ubox(horiz?len+T:T,h,horiz?T:len+T,isOuter?wallMat:partMat,cx,0.22+h/2,cz,isFront?frontWalls:g);
      if(isFront)mesh.userData.fullH=h;
    }
    d.rooms.forEach(function(r){
      var x1=r.x,x2=r.x+r.w,z1=F+r.y,z2=F+r.y+r.d;
      addWall(x1,z1,x2,z1);addWall(x1,z2,x2,z2);addWall(x1,z1,x1,z2);addWall(x2,z1,x2,z2);
    });
    var accentX=garden.x===0?1.3:4.7;
    var accentPanel=ubox(2.4,WALL_H,0.06,accentMat,accentX,0.22+WALL_H/2,F-0.1,frontWalls);
    accentPanel.userData.fullH=WALL_H;

    /* ---- aset reusable: pintu, jendela, furnitur per ruangan ---- */
    var SA=styleAssets(d);
    var furn=new THREE.Group();g.add(furn);furnitureGroups.push(furn);
    var FLOOR_Y=0.27;
    function place(id,x,z,rotY,opts,parent,y){
      var a=createAsset(id,opts||{});
      a.position.set(x,y==null?FLOOR_Y:y,z);
      a.rotation.y=rotY||0;
      /* furnitur interior tidak perlu cast shadow: lebih ringan di mobile */
      a.traverse(function(m){if(m.isMesh)m.castShadow=false;});
      (parent||furn).add(a);
      return a;
    }
    function placeOpening(id,x,y,z,rotY,opts,parent){
      var a=place(id,x,z,rotY,opts,parent||g,y);
      a.traverse(function(m){if(m.isMesh)m.castShadow=true;});
      return a;
    }
    var living=d.rooms.filter(function(r){return r.type==="living";})[0];
    var bedFront=d.rooms.filter(function(r){return (r.type==="bed1")&&r.y===0;})[0];
    var doorX=living.x+living.w/2;
    var mainDoorW=SA.door==="pintu-kupu-tarung"?1.25:0.92;
    doorAssets.push(placeOpening(SA.door,doorX,0.22+1.05,F-0.04,Math.PI,
      {w:mainDoorW,h:2.1,variant:SA.variant},frontWalls));
    function windowFront(cx,w){
      var isArch=SA.window==="jendela-lengkung";
      placeOpening(SA.window,cx,isArch?1.82:1.72,F-0.05,Math.PI,
        {w:w,h:isArch?1.45:1.2,variant:SA.frameVariant,grille:SA.grille},frontWalls);
    }
    windowFront(living.x+living.w/2+(living.w>2.6?1.05:0.85),living.w>2.6?1.1:1.05);
    if(bedFront)windowFront(bedFront.x+bedFront.w/2,1.2);
    if(SA.roster)placeOpening("roster",doorX,2.62,F-0.05,Math.PI,
      {w:0.85,h:0.55,variant:0},frontWalls);
    /* jendela samping & belakang (sisi dinding bersama dilewati) */
    placeOpening(SA.windowSide,-0.05,1.78,F+1.6,-Math.PI/2,
      {w:1.05,h:1.05,variant:SA.frameVariant});
    if(mode!=="samping")placeOpening(SA.windowSide,6.05,1.78,F+4.4,Math.PI/2,
      {w:1.05,h:1.05,variant:SA.frameVariant});
    [1.6,4.4].forEach(function(x){
      placeOpening(SA.windowSide,x,1.78,F+6.05,0,
        {w:1.05,h:1.05,variant:SA.frameVariant});
    });
    if(SA.roster)placeOpening("roster",3,2.55,F+6.05,0,{w:0.9,h:0.6,variant:0});

    /* interior per ruangan: pemetaan jenis ruangan -> aset */
    d.rooms.forEach(function(r){
      var cx=r.x+r.w/2,cz=F+r.y+r.d/2;
      if(r.type==="bed1"||r.type==="bed2"){
        var isMain=r.type==="bed1";
        var bedId=isMain?SA.bedMain:SA.bedChild;
        var bedW=isMain?1.6:(bedId==="kasur-queen"?1.4:bedId==="kasur-platform"?1.2:
                 bedId==="kasur-tingkat"?0.95:0.9);
        if(r.d>=2.35)place(bedId,r.x+bedW/2+0.14,F+r.y+r.d-1.1,Math.PI,
          {w:bedW,d:2.0,variant:SA.variant});
        else place(bedId,r.x+1.1,cz,Math.PI/2,{w:bedW,d:2.0,variant:SA.variant});
        place("lemari-pakaian",r.x+r.w-0.68,F+r.y+0.36,0,{w:1.2,variant:SA.variant});
        place("karpet",r.x+r.w/2+0.25,cz,Math.PI/2,{w:1.6,d:1.1,variant:SA.variant});
        if(r.w>=2.7)place("lampu-lantai",r.x+r.w-0.34,F+r.y+r.d-0.34,0,{variant:SA.variant});
      }else if(r.type==="living"){
        place("sofa",r.x+0.58,cz,Math.PI/2,
          {w:Math.min(1.9,r.d-0.7),variant:SA.sofaVariant});
        place("meja-tv",r.x+r.w-0.26,cz,-Math.PI/2,
          {w:Math.min(1.6,r.d-0.6),variant:SA.variant});
        place("karpet",cx,cz,Math.PI/2,{w:1.75,d:1.2,variant:SA.variant});
        place("lampu-lantai",r.x+r.w-0.35,F+r.y+r.d-0.35,0,{variant:SA.variant});
      }else if(r.type==="family"){
        if(r.w>=2.6){
          place("sofa-bed",r.x+1.0,F+r.y+r.d-0.52,Math.PI,{w:1.7,variant:SA.sofaVariant});
          place("meja-kerja",r.x+r.w-0.72,F+r.y+0.36,0,{w:1.15,variant:SA.variant});
          place("karpet",r.x+1.0,F+r.y+0.55,0,{w:1.5,d:0.85,variant:SA.variant});
        }else{
          place("sofa-bed",cx,F+r.y+r.d-0.5,Math.PI,{w:1.5,variant:SA.sofaVariant});
          place("karpet",cx,F+r.y+0.5,0,{w:1.3,d:0.8,variant:SA.variant});
          place("tanaman-pot",r.x+r.w-0.3,F+r.y+0.32,0,{variant:SA.variant});
        }
      }else if(r.type==="dining"){
        if(r.w>r.d)place("meja-makan",cx,cz,Math.PI/2,{w:1.1,d:0.85,variant:SA.variant});
        else place("meja-makan",cx,cz,0,{w:Math.min(1.4,r.w-0.6),d:0.85,variant:SA.variant});
        place("lampu-lantai",r.x+0.32,F+r.y+r.d-0.32,0,{variant:SA.variant});
      }else if(r.type==="kitchen"){
        place("kitchen-set",cx,F+r.y+r.d-0.34,Math.PI,
          {w:Math.min(r.w-0.25,2.9),variant:SA.variant});
      }else if(r.type==="bath"){
        place("shower",r.x+r.w-0.42,F+r.y+r.d-0.42,Math.PI,{w:0.78,d:0.78,variant:SA.frameVariant});
        place("closet-duduk",r.x+0.25,F+r.y+r.d-0.36,Math.PI,{variant:0});
        place("wastafel-km",r.x+0.27,F+r.y+0.38,Math.PI/2,{w:0.58,variant:SA.variant});
      }else if(r.type==="laundry"){
        place("mesin-cuci",r.x+0.42,F+r.y+r.d-0.36,Math.PI,{variant:0});
        place("tanaman-pot",r.x+r.w-0.34,F+r.y+0.38,0,{variant:SA.variant});
        place("karpet",cx,F+r.y+0.45,0,{w:0.95,d:0.6,variant:SA.variant});
      }else if(r.type==="work"){
        place("meja-kerja",cx,F+r.y+r.d-0.36,Math.PI,{w:1.2,variant:SA.variant});
      }
      /* pintu interior kamar & kamar mandi */
      if(r.type==="bed1"||r.type==="bed2"||r.type==="bath"){
        var isBath=r.type==="bath";
        var pOpts={w:isBath?0.72:0.82,h:isBath?2.0:2.05,variant:SA.variant};
        var pId=isBath?SA.bathDoor:SA.innerDoor;
        if(r.y>0.1){
          doorAssets.push(placeOpening(pId,isBath?r.x+r.w-0.48:r.x+0.52,
            FLOOR_Y+pOpts.h/2,F+r.y,0,pOpts));
        }else{
          doorAssets.push(placeOpening(pId,r.x+r.w,FLOOR_Y+pOpts.h/2,
            F+1.15,-Math.PI/2,pOpts));
        }
      }
    });

    var carport=zones.filter(function(z){return z.type==="carport";})[0];
    var canopy=ubox(carport.w-0.1,0.09,Math.min(carport.d,3.4),roofMat,
      carport.x+carport.w/2,2.45,carport.d-Math.min(carport.d,3.4)/2-0.05);
    canopy.rotation.x=0.06;
    [[carport.x+0.18,0.35],[carport.x+carport.w-0.18,0.35]].forEach(function(p){
      var post=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,2.4,10),mat(0x4c554e,0.5));
      post.position.set(p[0],1.25,p[1]);post.castShadow=true;g.add(post);
    });

    function tree(x,z,sc){
      var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.07*sc,0.1*sc,1.1*sc,8),mat(0x7a5230,1));
      trunk.position.set(x,0.55*sc,z);trunk.castShadow=true;g.add(trunk);
      [[0,1.65,0,0.75],[0.45,1.3,0.15,0.5],[-0.42,1.35,-0.1,0.52]].forEach(function(b){
        var cc=new THREE.Mesh(new THREE.SphereGeometry(b[3]*sc,18,14),mat(0x5d8a4e,1));
        cc.position.set(x+b[0]*sc,b[1]*sc,z+b[2]*sc);cc.castShadow=true;g.add(cc);
      });
    }
    tree(garden.x+garden.w*0.72,F*0.55,1.15);
    tree(5.3,lotD-0.7,0.95);
    [[0.5,F-0.5],[5.5,F-0.5]].forEach(function(p){
      place("tanaman-pot",p[0],p[1],0,{variant:SA.variant},g,0.08);
    });

    var roofGroup=new THREE.Group();g.add(roofGroup);roofGroups.push(roofGroup);
    var roofY=0.22+WALL_H;
    if(d.roof==="limas"){
      var cone=new THREE.Mesh(new THREE.ConeGeometry(1,1.85,4,1),roofMat);
      cone.rotation.y=Math.PI/4;
      cone.scale.set(4.55,1,4.55);
      cone.position.set(3,roofY+0.92,F+3);
      cone.castShadow=true;cone.receiveShadow=true;roofGroup.add(cone);
      ubox(6.7,0.14,6.7,roofMat,3,roofY+0.02,F+3,roofGroup);
    }else if(d.roof==="pelana"){
      var shape=new THREE.Shape();
      shape.moveTo(-3.45,0);shape.lineTo(3.45,0);shape.lineTo(0,2.05);shape.closePath();
      var geo=new THREE.ExtrudeGeometry(shape,{depth:6.7,bevelEnabled:false});
      var prism=new THREE.Mesh(geo,roofMat);
      prism.position.set(3,roofY,F-0.35);
      prism.castShadow=true;prism.receiveShadow=true;roofGroup.add(prism);
      var gableShape=new THREE.Shape();
      gableShape.moveTo(-3,0);gableShape.lineTo(3,0);gableShape.lineTo(0,1.78);gableShape.closePath();
      var gable=new THREE.Mesh(new THREE.ShapeGeometry(gableShape),wallMat);
      gable.position.set(3,roofY,F-0.02);roofGroup.add(gable);
      var gable2=gable.clone();gable2.position.z=F+6.02;gable2.rotation.y=Math.PI;roofGroup.add(gable2);
    }else{
      var slab=ubox(6.7,0.16,6.9,roofMat,3,roofY+0.55,F+3,roofGroup);
      slab.rotation.x=-0.14;
      ubox(6.7,0.5,0.14,roofMat,3,roofY+0.95,F+6.25,roofGroup);
    }
  }
  units.forEach(buildUnit);

  var controls=null;
  {
    controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;controls.dampingFactor=0.08;
    controls.maxPolarAngle=Math.PI*0.495;
    controls.minDistance=6;controls.maxDistance=52;
    controls.target.set(0,1.1,0);
  }
  var camX=d.carport==="kiri"?-7.5:7.5;
  var views;
  if(mode==="samping"){
    views={
      fasad:{pos:[-11,8.5,22],target:[0,1.2,-0.6],roof:true,front:true},
      interior:{pos:[-12,17,16],target:[0,0.4,-1],roof:false,front:false},
      atas:{pos:[0.01,29,6],target:[0,0,-0.8],roof:false,front:false}
    };
  }else if(mode==="depanbelakang"){
    views={
      fasad:{pos:[-11,10,23],target:[0,1.2,-2],roof:true,front:true},
      interior:{pos:[-12,19,15],target:[0,0.4,-2.5],roof:false,front:false},
      atas:{pos:[0.01,34,7],target:[0,0,-1],roof:false,front:false}
    };
  }else{
    views={
      fasad:{pos:[camX,5.8,14.5],target:[0,1.2,-0.6],roof:true,front:true},
      interior:{pos:[camX*0.85,12,11],target:[0,0.4,-1.2],roof:false,front:false},
      atas:{pos:[0.01,21,4.5],target:[0,0,-0.8],roof:false,front:false}
    };
  }
  var state={roof:true,front:true,furniture:true,doorOpen:0};
  function applyState(){
    roofGroups.forEach(function(rg){rg.visible=state.roof;});
    furnitureGroups.forEach(function(fg){fg.visible=state.furniture;});
    doorAssets.forEach(function(da){setAssetOpen(da,state.doorOpen);});
    frontGroups.forEach(function(fg){
      fg.children.forEach(function(ch){
        if(ch.isGroup){ch.visible=state.front;return;}
        if(ch.userData.fullH){
          var h=state.front?ch.userData.fullH:Math.min(ch.userData.fullH,0.85);
          ch.scale.y=h/ch.userData.fullH;
          ch.position.y=0.22+h/2;
        }
      });
    });
    var rb=$("t-roof"),fb=$("t-front"),
        ub=$("t-furn3d");
    if(rb)rb.setAttribute("aria-pressed",state.roof);
    if(fb)fb.setAttribute("aria-pressed",state.front);
    if(ub)ub.setAttribute("aria-pressed",state.furniture);
  }
  var camAnim=null;
  function goView(name){
    var v=views[name];if(!v)return;
    state.roof=v.roof;state.front=v.front;applyState();
    root.querySelectorAll("[data-view]").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute("data-view")===name);});
    var fromP=camera.position.clone(),fromT=controls?controls.target.clone():new THREE.Vector3();
    var toP=new THREE.Vector3(v.pos[0],v.pos[1],v.pos[2]);
    var toT=new THREE.Vector3(v.target[0],v.target[1],v.target[2]);
    var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){camera.position.copy(toP);if(controls)controls.target.copy(toT);return;}
    camAnim={t:0,fromP:fromP,toP:toP,fromT:fromT,toT:toT};
  }
  camera.position.set(views.fasad.pos[0],views.fasad.pos[1],views.fasad.pos[2]);
  if(controls)controls.target.set(views.fasad.target[0],views.fasad.target[1],views.fasad.target[2]);
  applyState();
  root.querySelectorAll("[data-view]").forEach(function(b){
    b.onclick=function(){goView(b.getAttribute("data-view"));};
  });
  $("t-roof").onclick=function(){state.roof=!state.roof;applyState();};
  $("t-front").onclick=function(){state.front=!state.front;applyState();};
  $("t-furn3d").onclick=function(){state.furniture=!state.furniture;applyState();};
  var doorRange=$("door-range");
  if(doorRange)doorRange.addEventListener("input",function(){
    state.doorOpen=+doorRange.value/100;
    $("door-val").textContent=doorRange.value+"%";
    doorAssets.forEach(function(da){setAssetOpen(da,state.doorOpen);});
  });

  function resize(){
    var w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h);
    camera.aspect=w/h;
    camera.fov=camera.aspect<0.75?58:camera.aspect<1.1?50:42;
    camera.updateProjectionMatrix();
  }
  resize();
  var ro=null;
  if(window.ResizeObserver){ro=new ResizeObserver(resize);ro.observe(stage);}
  window.addEventListener("resize",resize);

  var raf=0,alive=true,last=performance.now();
  function loop(now){
    if(!alive)return;
    raf=requestAnimationFrame(loop);
    var dt=Math.min(0.05,(now-last)/1000);last=now;
    if(camAnim){
      camAnim.t+=dt/0.85;
      var k=camAnim.t>=1?1:1-Math.pow(1-camAnim.t,3);
      camera.position.lerpVectors(camAnim.fromP,camAnim.toP,k);
      if(controls)controls.target.lerpVectors(camAnim.fromT,camAnim.toT,k);
      if(camAnim.t>=1)camAnim=null;
    }
    if(controls)controls.update();else camera.lookAt(0,1,0);
    renderer.render(scene,camera);
  }
  raf=requestAnimationFrame(loop);
  return function(){
    alive=false;cancelAnimationFrame(raf);
    window.removeEventListener("resize",resize);
    if(ro)ro.disconnect();
    if(controls)controls.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);
  };
}
