import * as THREE from "three";

export var _geoCache={},_matCache={};
export function aGeo(key,make){if(!_geoCache[key])_geoCache[key]=make();return _geoCache[key];}
export function aMat(color,rough,extra){
  var key=color+"|"+(rough==null?0.85:rough)+"|"+(extra?JSON.stringify(extra):"");
  if(!_matCache[key]){
    var p={color:color,roughness:rough==null?0.85:rough,metalness:0};
    if(extra)for(var k in extra)p[k]=extra[k];
    _matCache[key]=new THREE.MeshStandardMaterial(p);
  }
  return _matCache[key];
}
export function aBox(parent,w,h,d,color,x,y,z,rough){
  var m=new THREE.Mesh(
    aGeo("b"+w.toFixed(3)+","+h.toFixed(3)+","+d.toFixed(3),
      function(){return new THREE.BoxGeometry(w,h,d);}),
    typeof color==="object"?color:aMat(color,rough));
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;
  parent.add(m);return m;
}
export function aCyl(parent,rTop,rBot,h,color,x,y,z,rough,seg){
  var m=new THREE.Mesh(
    aGeo("c"+rTop+","+rBot+","+h+","+(seg||14),
      function(){return new THREE.CylinderGeometry(rTop,rBot,h,seg||14);}),
    typeof color==="object"?color:aMat(color,rough));
  m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;
  parent.add(m);return m;
}
export function aSph(parent,r,color,x,y,z,sx,sy,sz){
  var m=new THREE.Mesh(
    aGeo("s"+r,function(){return new THREE.SphereGeometry(r,16,12);}),
    typeof color==="object"?color:aMat(color,0.9));
  m.position.set(x||0,y||0,z||0);m.scale.set(sx||1,sy||1,sz||1);
  m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
export var GLASS_MAT=null;
export function glassMat(){
  if(!GLASS_MAT)GLASS_MAT=new THREE.MeshStandardMaterial(
    {color:0x9fc6d4,roughness:0.12,metalness:0.25,transparent:true,opacity:0.45});
  return GLASS_MAT;
}
