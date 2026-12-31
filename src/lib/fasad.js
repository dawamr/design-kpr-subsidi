import { esc } from "./format.js";

let svgUid = 0;
export function facadeSVG(d, { label } = {}) {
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
