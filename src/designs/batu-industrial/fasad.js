import { esc } from "../../lib/format.js";

let uid = 0;
/* Muka bangunan 6 m digambar pada x 86..314; posisi pintu dan jendela dari data. */
export function fasad(d, { label } = {}) {
  const u = "bt" + ++uid, p = d.palette, X = (m) => +(86 + m * 38).toFixed(1);
  const kotak = (x, y, w, h, isi, ekstra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${isi}" ${ekstra}/>`;
  const muka = d.lantai[0].bukaan.filter((b) => b.datar && b.di === 0);
  const bukaan = muka.map((b) => {
    const x = X(b.pos - b.lebar / 2), w = +(b.lebar * 38).toFixed(1);
    if (b.jenis === "pintu-utama")
      return `<g data-pintu="${b.pos}">` + kotak(x, 146, w, 70, p.door) + kotak(x + 6, 154, w - 12, 24, "rgba(255,255,255,.22)") +
        `<circle cx="${x + w - 7}" cy="184" r="2.5" fill="#f2d38a"/></g>` +
        kotak(x - 10, 134, w + 20, 7, p.roof) + kotak(x - 6, 216, w + 12, 6, "#d9c9a8");
    return kotak(x, 150, w, 42, "#33505e", `stroke="${p.trim}" stroke-width="4"`) +
      `<line x1="${x + w / 2}" y1="150" x2="${x + w / 2}" y2="192" stroke="${p.trim}" stroke-width="3"/>`;
  }).join("");
  /* bidang bata ekspos di antara bukaan, dan deretan jendela atas */
  let bata = "", atas = "";
  for (const [x0, lebar] of [[2.15, 0.65], [3.95, 0.3]])
    for (let i = 0; i < 12; i++)
      bata += kotak(X(x0), 122 + i * 8, +(lebar * 38).toFixed(1), 7, p.accent);
  for (let i = 0; i < 4; i++) atas += kotak(X(0.35 + i * 1.4), 94, 42, 18, "#33505e", `stroke="${p.roof}" stroke-width="3"`);
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${esc(label || "Ilustrasi fasad " + d.name)}">` +
    `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#eef5e6"/></linearGradient></defs>` +
    kotak(0, 0, 400, 260, `url(#${u})`) + '<circle cx="356" cy="40" r="18" fill="#f6c453" opacity=".9"/>' +
    kotak(0, 216, 400, 44, "#9db98a") +
    /* badan tinggi di depan dan tepi atap miring */
    kotak(X(0), 86, 228, 132, p.wall) + atas + kotak(X(0), 80, 228, 10, p.roof) + kotak(X(0), 118, 228, 4, p.roof) +
    bata + bukaan +
    /* parkir motor kanan, taman kiri */
    kotak(X(3), 222, 114, 24, "#c9c4b8") +
    `<g data-pohon="${d.pohon}">` + kotak(X(d.pohon) - 3, 196, 6, 26, "#7a5230") + `<circle cx="${X(d.pohon)}" cy="196" r="14" fill="#5d8a4e"/></g>` +
    kotak(0, 246, 400, 14, "#8b8f8a") + "</svg>";
}
