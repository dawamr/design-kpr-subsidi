import { esc } from "../../lib/format.js";

let uid = 0;
/* Muka bangunan 6 m digambar pada x 86..314; posisi pintu dan jendela dari data. */
export function fasad(d, { label } = {}) {
  const u = "lr" + ++uid, p = d.palette, X = (m) => +(86 + m * 38).toFixed(1);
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
  /* empat pilar simetris dan pedimen di atas teras */
  let pilar = "";
  for (const x of [0.25, 2.2, 3.8, 5.75])
    pilar += `<g data-pilar="${x}">` + kotak(X(x) - 5, 126, 10, 92, p.trim, `stroke="${p.accent}" stroke-width="1.5"`) +
      kotak(X(x) - 8, 124, 16, 6, p.trim) + kotak(X(x) - 8, 214, 16, 6, p.accent) + "</g>";
  return `<svg viewBox="0 0 400 260" role="img" aria-label="${esc(label || "Ilustrasi fasad " + d.name)}">` +
    `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0ea"/><stop offset="1" stop-color="#eef5e6"/></linearGradient></defs>` +
    kotak(0, 0, 400, 260, `url(#${u})`) + '<circle cx="356" cy="40" r="18" fill="#f6c453" opacity=".9"/>' +
    kotak(0, 216, 400, 44, "#9db98a") +
    kotak(X(0), 122, 228, 96, p.wall) + `<polygon points="80,122 160,60 240,60 320,122" fill="${p.roof}"/>` +
    bukaan +
    `<polygon points="86,122 200,84 314,122" fill="${p.wall}" stroke="${p.trim}" stroke-width="5"/>` +
    `<circle cx="200" cy="107" r="7" fill="${p.accent}"/>` + kotak(X(0) - 4, 119, 236, 7, p.trim) + pilar +
    kotak(X(3), 222, 114, 24, "#c9c4b8") +
    '<circle cx="70" cy="214" r="11" fill="#5d8a4e"/><circle cx="330" cy="214" r="11" fill="#5d8a4e"/>' +
    kotak(0, 246, 400, 14, "#8b8f8a") + "</svg>";
}
