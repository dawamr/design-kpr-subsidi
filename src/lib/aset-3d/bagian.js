import * as THREE from "three";
import { ASSET_REGISTRY } from "./registry.js";
import { aBox, aCyl, aSph } from "./bahan.js";

export function addOpenable(group,item){
  if(!group.userData.openables)group.userData.openables=[];
  group.userData.openables.push(item);
}
/* t: 0 tertutup penuh, 1 terbuka penuh */
export function setAssetOpen(group,t){
  var list=(group&&group.userData.openables)||[];
  list.forEach(function(o){
    if(o.type==="hinge")o.pivot.rotation.y=o.closed+o.angle*t;
    else if(o.type==="slide")o.obj.position.x=o.from+o.delta*t;
    else if(o.type==="slat")o.obj.rotation.x=o.closed+o.angle*t;
    else if(o.type==="fold")o.pivot.rotation.y=o.closed+o.angle*t;
  });
}
export function createAsset(id,opts){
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
    c:colors,grille:!!opts.grille,kursi:opts.kursi,open:opts.open||0
  });
  if(opts.open)setAssetOpen(g,opts.open);
  return g;
}
/* varian warna bersama agar konsisten antar aset sejenis */
export function fabricVariants(a,b,c){return[
  {label:a[0],colors:{main:a[1],accent:a[2],wood:a[3]}},
  {label:b[0],colors:{main:b[1],accent:b[2],wood:b[3]}},
  {label:c[0],colors:{main:c[1],accent:c[2],wood:c[3]}}];}
export var BED_VARIANTS=fabricVariants(
  ["Sprei putih · selimut sage",0xf4f1e8,0x8fae94,0xb08954],
  ["Sprei krem · selimut terakota",0xf1e6d2,0xc65d2e,0x8a5a36],
  ["Sprei abu · selimut biru",0xe8eaec,0x5b7d99,0x6e5540]);
export var WOOD_VARIANTS=fabricVariants(
  ["Kayu terang",0xc8a87e,0xa97c50,0xe3cda8],
  ["Kayu walnut",0x7a5230,0x5d3d22,0xa97c50],
  ["Putih + kayu muda",0xf2ede2,0xd9b98c,0xc8a87e]);
export var FRAME_VARIANTS=fabricVariants(
  ["Rangka putih",0xf5f5f2,0xd8d8d2,0x8a8f8a],
  ["Rangka hitam doff",0x2e3236,0x1e2124,0x9aa0a4],
  ["Rangka cokelat kayu",0x8a5a36,0x6d4525,0xd9b98c]);
export var SOFA_VARIANTS=fabricVariants(
  ["Kain sage",0x8fae94,0xe8dcc4,0xb08954],
  ["Kain krem",0xe3d5bc,0xc65d2e,0x8a5a36],
  ["Kain abu kebiruan",0x7d8fa3,0xf0e6d2,0x5d4a38]);

/* ---------- pembangun bersama ---------- */
export function pillow(parent,w,x,y,z,color){
  var p=aBox(parent,w,0.13,0.4,color,x,y,z,0.95);
  p.rotation.x=-0.18;return p;
}
export function blanket(parent,w,len,y,z,color){
  aBox(parent,w,0.07,len,color,0,y,z,0.95);
  aBox(parent,w,0.09,0.22,color,0,y+0.015,z-len/2+0.11,0.95); /* lipatan */
}
export function bedBase(parent,o,frameH,headH,headColor){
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
export function chair(parent,x,z,rotY,color,wood){
  var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotY;parent.add(g);
  aBox(g,0.44,0.05,0.42,color,0,0.45,0,0.9);
  aBox(g,0.44,0.5,0.05,color,0,0.72,-0.2,0.9);
  [[-0.19,-0.18],[0.19,-0.18],[-0.19,0.18],[0.19,0.18]].forEach(function(p){
    aCyl(g,0.02,0.02,0.45,wood,p[0],0.225,p[1],0.7,8);});
  return g;
}
export function doorHandle(parent,x,y,z,color,lever){
  var g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
  aCyl(g,0.028,0.028,0.03,color,0,0,0,0.35,10).rotation.x=Math.PI/2;
  if(lever)aBox(g,0.13,0.025,0.025,color,-0.055,0,0.035,0.35);
  else aSph(g,0.035,color,0,0,0.045);
  return g;
}
export function windowFrame(parent,o,frameColor,depth){
  var w=o.w,h=o.h,t=0.07,dep=depth||0.09;
  aBox(parent,w,t,dep,frameColor,0,h/2-t/2,0,0.6);
  aBox(parent,w,t,dep,frameColor,0,-h/2+t/2,0,0.6);
  aBox(parent,t,h-2*t,dep,frameColor,-w/2+t/2,0,0,0.6);
  aBox(parent,t,h-2*t,dep,frameColor,w/2-t/2,0,0,0.6);
  aBox(parent,w+0.1,0.05,dep+0.08,frameColor,0,-h/2-0.01,0.01,0.6); /* ambang */
}
export function grilleBars(parent,o){
  if(!o.grille)return;
  var n=Math.max(3,Math.round(o.w/0.16));
  for(var i=0;i<n;i++){
    var x=-o.w/2+0.1+(o.w-0.2)*(n===1?0.5:i/(n-1));
    aCyl(parent,0.012,0.012,o.h-0.1,0x3a3f42,x,0,0.075,0.4,6);
  }
  aBox(parent,o.w-0.08,0.03,0.03,0x3a3f42,0,0,0.075,0.4);
}
