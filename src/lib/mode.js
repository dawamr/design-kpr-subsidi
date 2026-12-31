import { lotLabel } from "./format.js";

/* Mode konfigurasi unit: "1" | "samping" | "depanbelakang".
   Satu data desain per unit; mode 2 rumah menduplikasi unit yang sama
   (sampingan dicerminkan, depan-belakang digeser ke belakang). */
export const MODES={
  "1":{label:"1 Rumah",short:"1 rumah",count:1,
    desc:"Satu unit tipe 36 seperti standar perumahan subsidi."},
  "samping":{label:"2 Rumah Sampingan",short:"2 rumah sampingan",count:2,
    desc:"Dua unit berdampingan, masing-masing punya akses jalan sendiri."},
  "depanbelakang":{label:"2 Rumah Depan–Belakang",short:"2 rumah depan–belakang",count:2,
    desc:"Satu unit di depan menghadap jalan, satu unit di belakangnya."}
};
export const isMode = (s) => Object.hasOwn(MODES, s);
export const unitCount = (mode) => MODES[mode].count;
export function totalLot(d, mode) {
  if (mode === "samping") return [d.lot[0] * 2, d.lot[1]];
  if (mode === "depanbelakang") return [d.lot[0], d.lot[1] * 2];
  return [d.lot[0], d.lot[1]];
}
export function typeLabel(d, mode) { const t = totalLot(d, mode); return 36 * unitCount(mode) + "/" + t[0] * t[1]; }
export function totalBudget(d, mode) { const c = unitCount(mode); return [d.budget[0] * c, d.budget[1] * c]; }
export function roomCount(d, type, mode) { return d.rooms.filter((r) => r.type === type).length * unitCount(mode); }
export function bedCount(d, mode) { return roomCount(d, "bed1", mode) + roomCount(d, "bed2", mode); }
export function budgetBucket(d, mode) {
  const b = totalBudget(d, mode), mid = (b[0] + b[1]) / 2, c = unitCount(mode);
  if (mid < 35 * c) return "hemat";
  return mid <= 60 * c ? "menengah" : "premium";
}
/* posisi tiap unit di lahan gabungan (meter, y=0 sisi jalan).
   Unit B sampingan dicerminkan agar fasad simetris dan dinding bersama di tengah. */
export function unitPlacements(d, mode) {
  if(mode==="samping")return[
    {id:"A",label:"Unit A",ox:0,oy:0,mirror:false},
    {id:"B",label:"Unit B",ox:6,oy:0,mirror:true}];
  if(mode==="depanbelakang")return[
    {id:"A",label:"Unit A (Depan)",ox:0,oy:0,mirror:false},
    {id:"B",label:"Unit B (Belakang)",ox:0,oy:d.lot[1],mirror:false}];
  return[{id:"A",label:"Unit A",ox:0,oy:0,mirror:false}];
}

export { lotLabel };
