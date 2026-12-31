import { esc } from "../../lib/format.js";

let uid = 0;
export function fasad(d, { label } = {}) {
  const u = "tl" + ++uid, p = d.palette;
  const kotak = (x, y, w, h, isi, ekstra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${isi}" ${ekstra}/>`;
  const jendela = (x, w) => kotak(x, 146, w, 40, "#33505e", `stroke="${p.trim}" stroke-width="3"`) +
    [1, 2, 3, 4].map((i) => kotak(x, 146 + i * 8, w, 1.5, "rgba(255,255,255,.4)")).join("");
  let roster = "";
  for (let k = 0; k < 2; k++)
    for (let b = 0; b < 3; b++)
      roster += kotak(92 + k * 17, 144 + b * 19, 15, 17, p.accent) + `<circle cx="${99.5 + k * 17}" cy="${152.5 + b * 19}" r="4.5" fill="${p.wall}"/>`;
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${esc(label || "Ilustrasi fasad " + d.name)}">` +
    `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#eef5e6"/></linearGradient></defs>` +
    kotak(0, 0, 400, 260, `url(#${u})`) + '<circle cx="356" cy="40" r="18" fill="#f6c453" opacity=".9"/>' +
    kotak(0, 208, 400, 52, "#9db98a") +
    /* badan dan atap panjang */
    kotak(16, 132, 368, 78, p.wall) +
    `<polygon points="6,134 40,92 360,92 394,134" fill="${p.roof}"/>` + kotak(40, 90, 320, 4, "#2f241f") +
    jendela(30, 48) + roster + jendela(234, 36) + jendela(300, 56) +
    /* teras tengah */
    kotak(138, 126, 124, 9, p.roof) + kotak(142, 135, 6, 73, p.accent) + kotak(252, 135, 6, 73, p.accent) +
    kotak(172, 148, 22, 60, p.door) + kotak(196, 148, 22, 60, p.door) +
    '<circle cx="190" cy="180" r="2.5" fill="#f2d38a"/><circle cx="200" cy="180" r="2.5" fill="#f2d38a"/>' +
    kotak(136, 208, 128, 8, "#d9c9a8") +
    /* carport kanan, taman kiri */
    kotak(286, 134, 108, 6, p.roof) + kotak(290, 140, 5, 84, "#4c554e") + kotak(386, 140, 5, 84, "#4c554e") +
    kotak(286, 216, 108, 30, "#c9c4b8") +
    kotak(52, 186, 6, 34, "#7a5230") + '<circle cx="55" cy="176" r="21" fill="#5d8a4e"/><circle cx="34" cy="212" r="11" fill="#6f9d5c"/><circle cx="96" cy="214" r="9" fill="#5d8a4e"/>' +
    kotak(0, 246, 400, 14, "#8b8f8a") + "</svg>";
}
