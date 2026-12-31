import { garisDinding, potongDinding } from "./geometri.js";

/* Dinding, pintu, dan jendela pada denah. Y mengubah y bangunan menjadi y SVG. */
export function dindingSVG(rooms, bukaan, Y) {
  let out = '<g pointer-events="none" stroke-linecap="square">';
  for (const g of garisDinding(rooms)) {
    const lubang = bukaan.filter((b) => b.datar === g.datar && b.di === g.di && b.pos > g.dari && b.pos < g.ke);
    const potong = potongDinding(g.ke - g.dari, 3, lubang.map((b) => ({ pos: b.pos - g.dari, lebar: b.lebar, bawah: 0, tinggi: 3 })));
    for (const p of potong) {
      const a = g.dari + p.u0, b = g.dari + p.u1;
      out += g.datar
        ? `<line x1="${a}" y1="${Y(g.di)}" x2="${b}" y2="${Y(g.di)}" stroke="#3d382c" stroke-width="0.12"/>`
        : `<line x1="${g.di}" y1="${Y(a)}" x2="${g.di}" y2="${Y(b)}" stroke="#3d382c" stroke-width="0.12"/>`;
    }
  }
  for (const b of bukaan) {
    if (b.jenis === "lubang") continue;
    const a = b.pos - b.lebar / 2, z = b.pos + b.lebar / 2;
    const garis = (dx, warna, tebal) => b.datar
      ? `<line x1="${a}" y1="${Y(b.di) + dx}" x2="${z}" y2="${Y(b.di) + dx}" stroke="${warna}" stroke-width="${tebal}"/>`
      : `<line x1="${b.di + dx}" y1="${Y(a)}" x2="${b.di + dx}" y2="${Y(z)}" stroke="${warna}" stroke-width="${tebal}"/>`;
    if (b.jenis.startsWith("pintu")) out += garis(0, "#b08954", 0.07);
    else out += garis(-0.05, "#3f7a94", 0.035) + garis(0.05, "#3f7a94", 0.035);
  }
  return out + "</g>";
}
