import { lotLabel } from "./format.js";
import { totalLot, typeLabel } from "./mode.js";

export function modeNoteText(d,mode){
  if(mode==="1")return "Mode <b>1 Rumah</b>: satu unit tipe "+lotLabel(d)+" (bangunan 36 m², lahan "+d.lot[0]+"×"+d.lot[1]+" m).";
  var t=totalLot(d,mode);
  if(mode==="samping")return "Mode <b>2 Rumah Sampingan</b>: dua unit tipe "+lotLabel(d)+" berdampingan menjadi tipe "+typeLabel(d,mode)+
    " — bangunan total "+(36*2)+" m² di lahan gabungan "+t[0]+"×"+t[1]+" m ("+(t[0]*t[1])+" m²), berbagi satu dinding tengah, keduanya menghadap jalan.";
  return "Mode <b>2 Rumah Depan–Belakang</b>: dua unit tipe "+lotLabel(d)+" berurutan menjadi tipe "+typeLabel(d,mode)+
    " — bangunan total "+(36*2)+" m² di lahan gabungan "+t[0]+"×"+t[1]+" m ("+(t[0]*t[1])+" m²). Unit belakang tidak menghadap jalan; aksesnya lewat koridor samping (ditandai di denah).";
}
