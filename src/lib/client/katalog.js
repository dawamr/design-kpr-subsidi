import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { esc } from "../format.js";
import { ASSET_REGISTRY, ASSET_ORDER, ASSET_CATEGORIES, createAsset, setAssetOpen } from "../aset-3d/index.js";
import { designUrl } from "../url.js";
import { syncModeLinks } from "./mode.js";
import { muat, simpan } from "./simpan.js";

const BASE = import.meta.env.BASE_URL;
let cleanup = null;

var assetState={cat:"Semua",q:"",selected:"kasur-queen",variant:0,open:0,grille:false};
function assetColorHex(n){return "#"+("000000"+n.toString(16)).slice(-6);}
function renderAssets(app,initialId){
  if(initialId&&ASSET_REGISTRY[initialId]){
    assetState.selected=initialId;assetState.variant=0;assetState.open=0;
  }
  app.innerHTML=
  '<section class="hero" style="padding-top:26px">'+
    '<span class="eyebrow">Library aset reusable · '+ASSET_ORDER.length+' aset prosedural</span>'+
    '<h1 style="font-size:clamp(28px,4.4vw,44px)">Katalog Aset 3D</h1>'+
    '<p class="lede">Kasur, jendela, pintu, furnitur, sampai kitchen set dan perlengkapan kamar mandi — semua dibangun prosedural dengan ukuran meter realistis. Aset yang Anda putar di sini adalah aset yang sama persis dengan yang terpasang di interior <b>Model 3D</b> tiap desain rumah, dipilih otomatis mengikuti gaya desainnya (Japandi: kasur platform + jendela geser; Industrial: pintu kaca rangka hitam; Tropis: jendela jalusi + roster).</p>'+
    '<div class="hero-cta"><a class="btn primary" href="'+designUrl(BASE,"kala-japandi",{tab:"3d"})+'">Lihat Aset di Model Rumah</a>'+
    '<a class="btn" href="'+BASE+'">Kembali ke Galeri</a></div>'+
  '</section>'+
  '<section class="section" style="padding-top:10px">'+
    '<div class="filters" style="grid-template-columns:1fr" role="search">'+
      '<div class="field"><label for="a-q">Cari aset</label>'+
      '<input id="a-q" type="search" placeholder="mis. kasur tingkat, jalusi, pintu geser, kitchen…" value="'+esc(assetState.q)+'"></div>'+
    '</div>'+
    '<div class="cat-chips" id="a-cats" role="group" aria-label="Kategori aset"></div>'+
    '<p class="result-note" id="a-note"></p>'+
    '<div class="asset-layout"><div class="asset-list" id="a-list"></div>'+
    '<div class="asset-preview"><div class="panel" id="a-panel"></div></div></div>'+
  '</section>'+
  '<div class="note"><b>Cara aset dipakai ulang:</b> setiap aset punya origin konsisten (tengah alas di lantai untuk furnitur, tengah bukaan untuk pintu/jendela), parameter ukuran dalam meter, dan varian warna/material. Penempatan di rumah digerakkan data ruangan + gaya desain, jadi menambah desain atau gaya baru tidak perlu menggambar ulang furniturnya.</div>'+
  '<footer><a href="'+BASE+'">← Lihat semua desain rumah</a></footer>';

  var cats=["Semua"].concat(ASSET_CATEGORIES);
  function drawCats(){
    document.getElementById("a-cats").innerHTML=cats.map(function(c){
      var n=c==="Semua"?ASSET_ORDER.length:
        ASSET_ORDER.filter(function(id){return ASSET_REGISTRY[id].cat===c;}).length;
      return '<button type="button" class="chip" data-cat="'+esc(c)+'" aria-pressed="'+
        (assetState.cat===c)+'">'+esc(c)+' · '+n+'</button>';
    }).join("");
    app.querySelectorAll("[data-cat]").forEach(function(b){
      b.onclick=function(){assetState.cat=b.getAttribute("data-cat");drawCats();drawList();};
    });
  }
  function drawList(){
    var q=assetState.q.toLowerCase();
    var ids=ASSET_ORDER.filter(function(id){
      var a=ASSET_REGISTRY[id];
      if(assetState.cat!=="Semua"&&a.cat!==assetState.cat)return false;
      if(q&&(a.name+" "+a.cat+" "+a.desc).toLowerCase().indexOf(q)<0)return false;
      return true;
    });
    document.getElementById("a-note").textContent=
      "Menampilkan "+ids.length+" dari "+ASSET_ORDER.length+" aset"+
      (assetState.cat!=="Semua"?" · kategori "+assetState.cat:"")+". Klik aset untuk preview 3D-nya.";
    document.getElementById("a-list").innerHTML=ids.length?ids.map(function(id){
      var a=ASSET_REGISTRY[id];
      var dots=a.variants.map(function(v){
        return '<i style="background:'+assetColorHex(v.colors.main)+'" title="'+esc(v.label)+'"></i>';
      }).join("");
      return '<button type="button" class="asset-card" data-asset="'+id+'" aria-pressed="'+
        (assetState.selected===id)+'"><b>'+esc(a.name)+'</b><span>'+esc(a.cat)+' · '+esc(a.dims)+'</span>'+
        '<span class="dots">'+dots+'</span></button>';
    }).join(""):'<div class="empty" style="grid-column:1/-1"><b>Tidak ada aset yang cocok.</b><br>Coba kata kunci atau kategori lain.</div>';
    app.querySelectorAll("[data-asset]").forEach(function(b){
      b.onclick=function(){
        if(assetState.selected===b.getAttribute("data-asset"))return;
        assetState.selected=b.getAttribute("data-asset");
        assetState.variant=0;assetState.open=0;
        drawList();drawPanel();
      };
    });
  }
  function drawPanel(){
    var a=ASSET_REGISTRY[assetState.selected];
    document.getElementById("a-panel").innerHTML=
      '<div class="tags"><span class="tag">'+esc(a.cat)+'</span><span class="tag mono">'+esc(a.dims)+'</span></div>'+
      '<h3 class="block-title" style="font-size:22px;margin:12px 0 12px">'+esc(a.name)+'</h3>'+
      '<div class="stage asset-stage" id="a-stage"><div class="stage-hint">Seret untuk memutar · cubit / scroll untuk zoom</div>'+
      '<div class="stage-err" id="a-err"><div><b>Preview 3D tidak dapat dimuat</b><br>Browser/perangkat ini mungkin tidak mendukung WebGL.</div></div></div>'+
      '<div class="variant-row" role="group" aria-label="Varian warna / material">'+
      a.variants.map(function(v,i){
        return '<button type="button" class="variant-btn" data-variant="'+i+'" aria-pressed="'+
          (assetState.variant===i)+'"><i style="background:'+assetColorHex(v.colors.main)+'"></i>'+esc(v.label)+'</button>';
      }).join("")+'</div>'+
      (a.openable?
        '<div class="open-row"><label for="a-open">Buka–Tutup</label>'+
        '<input type="range" id="a-open" min="0" max="100" value="'+Math.round(assetState.open*100)+'" aria-label="Buka tutup aset">'+
        '<span class="mono" id="a-open-val">'+Math.round(assetState.open*100)+'%</span></div>':"")+
      (a.grilleOption?
        '<div class="open-row"><button type="button" class="btn small" id="a-grille" aria-pressed="'+assetState.grille+'">Teralis</button>'+
        '<span style="color:var(--muted);font-size:13.5px">Opsional untuk keamanan jendela lantai dasar.</span></div>':"")+
      '<p style="color:var(--muted);line-height:1.65;font-size:14.5px;margin:16px 0 0">'+esc(a.desc)+'</p>'+
      '<p style="line-height:1.65;font-size:14.5px;margin:10px 0 0"><b>Pemakaian:</b> <span style="color:var(--muted)">'+esc(a.usage)+'</span></p>';
    app.querySelectorAll("[data-variant]").forEach(function(b){
      b.onclick=function(){
        assetState.variant=+b.getAttribute("data-variant");
        drawPanel();
      };
    });
    var slider=document.getElementById("a-open");
    if(slider)slider.addEventListener("input",function(){
      assetState.open=+slider.value/100;
      document.getElementById("a-open-val").textContent=slider.value+"%";
      if(assetPreviewGroup)setAssetOpen(assetPreviewGroup,assetState.open);
    });
    var grilleBtn=document.getElementById("a-grille");
    if(grilleBtn)grilleBtn.onclick=function(){
      assetState.grille=!assetState.grille;drawPanel();};
    initAssetPreview(a);
  }
  document.getElementById("a-q").addEventListener("input",function(e){
    assetState.q=e.target.value;drawList();});
  drawCats();drawList();drawPanel();
}
var assetPreviewGroup=null;
function initAssetPreview(def){
  if(cleanup){cleanup();cleanup=null;}
  assetPreviewGroup=null;
  var stage=document.getElementById("a-stage");
  if(!stage)return;
  var renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true});}
  catch(e){document.getElementById("a-err").style.display="grid";return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  if(THREE.SRGBColorSpace!==undefined)renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  stage.insertBefore(renderer.domElement,stage.firstChild);

  var scene=new THREE.Scene();
  scene.background=new THREE.Color(0xdcecf0);
  var camera=new THREE.PerspectiveCamera(40,1,0.05,60);
  scene.add(new THREE.HemisphereLight(0xffffff,0x8aa37c,1.0));
  var sun=new THREE.DirectionalLight(0xfff2dd,2.2);
  sun.position.set(4,6,5);sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-3;sun.shadow.camera.right=3;
  sun.shadow.camera.top=3;sun.shadow.camera.bottom=-3;
  sun.shadow.bias=-0.0004;
  scene.add(sun);
  var fill=new THREE.DirectionalLight(0xdceeff,0.55);fill.position.set(-5,3,-4);scene.add(fill);

  var ground=new THREE.Mesh(new THREE.CircleGeometry(3.4,40),
    new THREE.MeshStandardMaterial({color:0xcfe0c2,roughness:1}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-0.001;ground.receiveShadow=true;scene.add(ground);
  var plinth=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.65,0.07,40),
    new THREE.MeshStandardMaterial({color:0xf2ede2,roughness:0.9}));
  plinth.position.y=0.035;plinth.receiveShadow=true;plinth.castShadow=true;scene.add(plinth);

  var asset=createAsset(def.id,{variant:assetState.variant,grille:assetState.grille});
  var bbox=new THREE.Box3().setFromObject(asset);
  var size=bbox.getSize(new THREE.Vector3());
  var center=bbox.getCenter(new THREE.Vector3());
  asset.position.set(-center.x,0.07-bbox.min.y,-center.z);
  scene.add(asset);
  assetPreviewGroup=asset;
  setAssetOpen(asset,assetState.open);

  var maxDim=Math.max(size.x,size.y,size.z,0.6);
  var dist=maxDim*2.35+0.8;
  var targetY=0.07+size.y/2;
  camera.position.set(dist*0.62,targetY+dist*0.42,dist*0.82);
  var controls=null;
  {
    controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;controls.dampingFactor=0.08;
    controls.target.set(0,targetY,0);
    controls.minDistance=maxDim*0.9;controls.maxDistance=dist*2.4;
    controls.maxPolarAngle=Math.PI*0.52;
  }
  function resize(){
    var w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  resize();
  var ro=null;
  if(window.ResizeObserver){ro=new ResizeObserver(resize);ro.observe(stage);}
  window.addEventListener("resize",resize);
  var raf=0,alive=true;
  function loop(){
    if(!alive)return;
    raf=requestAnimationFrame(loop);
    if(controls)controls.update();else camera.lookAt(0,targetY,0);
    renderer.render(scene,camera);
  }
  raf=requestAnimationFrame(loop);
  cleanup=function(){
    alive=false;cancelAnimationFrame(raf);
    window.removeEventListener("resize",resize);
    if(ro)ro.disconnect();
    if(controls)controls.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);
    assetPreviewGroup=null;
  };
}

assetState = muat("katalog-aset", assetState);
if (!ASSET_REGISTRY[assetState.selected]) assetState.selected = "kasur-queen";
window.addEventListener("pagehide", () => simpan("katalog-aset", assetState));
renderAssets(document.getElementById("katalog"), new URLSearchParams(location.search).get("id"));
syncModeLinks();
