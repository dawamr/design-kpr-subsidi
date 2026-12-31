import { esc } from "../format.js";

/* Kotak ruangan yang bisa diklik, dengan label. y = tepi atas di koordinat SVG (meter). */
export function ruang({ x, y, w, d, isi, pilih, kunci, label, sub }) {
  const teks = (t, dy, ukuran, tebal) =>
    `<text x="${x + w / 2}" y="${y + d / 2 + dy}" text-anchor="middle" dominant-baseline="middle" font-size="${ukuran}" font-weight="${tebal}" fill="#2c2a22" pointer-events="none">${esc(t)}</text>`;
  const kecil = w < 2.4;
  return `<rect class="room-shape${pilih ? " selected" : ""}" data-sel="${kunci}" x="${x}" y="${y}" width="${w}" height="${d}" fill="${isi}" stroke="#3d382c" stroke-width="0.07"/>` +
    teks(label, sub ? -0.14 : 0, kecil ? 0.19 : 0.26, 700) + (sub ? teks(sub, 0.2, kecil ? 0.17 : 0.2, 500) : "");
}

export function dimensi(x1, y1, x2, y2, teks) {
  const tegak = x1 === x2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const kait = (x, y) => tegak
    ? `<line x1="${x - 0.16}" y1="${y}" x2="${x + 0.16}" y2="${y}"/>`
    : `<line x1="${x}" y1="${y - 0.16}" x2="${x}" y2="${y + 0.16}"/>`;
  const label = tegak
    ? `<text x="${mx - 0.26}" y="${my}" transform="rotate(-90 ${mx - 0.26} ${my})"`
    : `<text x="${mx}" y="${my - 0.2}"`;
  return `<g stroke="#1d4e5f" stroke-width="0.035"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${kait(x1, y1)}${kait(x2, y2)}` +
    `${label} text-anchor="middle" font-size="0.32" font-weight="600" fill="#1d4e5f" stroke="none" font-family="IBM Plex Mono,monospace">${esc(teks)}</text></g>`;
}
