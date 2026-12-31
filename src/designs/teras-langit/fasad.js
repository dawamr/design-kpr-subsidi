import { esc } from "../../lib/format.js";

let uid = 0;
export function fasad(d, { label } = {}) {
  const u = "tr" + ++uid, p = d.palette;
  const kotak = (x, y, w, h, isi, ekstra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${isi}" ${ekstra}/>`;
  const jendela = (x, y, w, h) => kotak(x, y, w, h, "#33505e", `stroke="${p.trim}" stroke-width="3"`) +
    kotak(x + w / 2 - 1, y, 2, h, p.trim);
  const massa = (x, w) => kotak(x, 92, w, 60, p.wall) + kotak(x, 152, w, 66, p.accent) +
    `<polygon points="${x},92 ${x + w / 2},56 ${x + w},92" fill="${p.wall}"/>` +
    `<polyline points="${x - 9},97 ${x + w / 2},50 ${x + w + 9},97" fill="none" stroke="${p.roof}" stroke-width="9"/>`;
  let pagar = kotak(150, 128, 100, 4, p.door);
  for (let x = 152; x < 250; x += 9) pagar += kotak(x, 130, 3, 22, p.door);
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${esc(label || "Ilustrasi fasad " + d.name)}">` +
    `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#eef5e6"/></linearGradient></defs>` +
    kotak(0, 0, 400, 260, `url(#${u})`) + '<circle cx="200" cy="34" r="17" fill="#f6c453" opacity=".9"/>' + kotak(0, 216, 400, 44, "#9db98a") +
    massa(30, 120) + massa(250, 120) +
    /* tengah: balkon mundur di atas teras */
    kotak(150, 92, 100, 126, "#d9d2c4") + kotak(146, 86, 108, 8, p.roof) +
    jendela(162, 102, 34, 50) + jendela(212, 108, 28, 30) + pagar + kotak(142, 152, 116, 8, p.roof) +
    jendela(56, 104, 68, 36) + jendela(284, 104, 52, 36) +
    jendela(44, 170, 44, 30) + kotak(108, 166, 34, 52, p.door) + jendela(166, 170, 70, 34) + jendela(284, 170, 52, 30) +
    /* carport kanan, pohon kiri */
    kotak(286, 158, 108, 6, p.roof) + kotak(290, 164, 5, 62, "#4c554e") + kotak(386, 164, 5, 62, "#4c554e") + kotak(286, 218, 108, 28, "#c9c4b8") +
    kotak(16, 190, 6, 32, "#7a5230") + '<circle cx="19" cy="180" r="19" fill="#5d8a4e"/>' +
    kotak(0, 246, 400, 14, "#8b8f8a") + "</svg>";
}
