import { esc, fmt } from "../../lib/format.js";
import { designUrl } from "../../lib/url.js";
import { ROOM_STYLE } from "../../lib/data/ruang.js";
import { toast } from "../../lib/client/toast.js";
import { ruang, label, dimensi } from "../../lib/studio/svg.js";
import { dindingSVG } from "../../lib/studio/dinding-svg.js";

const BASE = import.meta.env.BASE_URL;
const ISI = { taman: "#b9d6a4", teras: "#e9dcc3", carport: "#d8d2c4", belakang: "#c4dcb0" };

function denahSVG(d, state) {
  const [lw, ld] = d.lot, L = d.lantai[0], rooms = L.rooms, pad = 1.15;
  const Y = (y) => ld - d.muka - y; /* y bangunan -> y SVG; jalan di bawah */
  const kotak = (r) => ({ x: r.x, y: Y(r.y + r.d), w: r.w, d: r.d });
  let out = `<svg id="plan-svg" viewBox="${-pad} ${-pad} ${lw + pad * 2} ${ld + pad * 1.9}" role="img" aria-label="Denah 2D ${esc(d.name)}">` +
    `<rect x="0" y="0" width="${lw}" height="${ld}" fill="#eef3e6" stroke="#8aa37c" stroke-width="0.05"/>`;

  L.luar.forEach((z, i) => {
    out += ruang({ ...kotak(z), isi: ISI[z.type], pilih: state.sel === "z" + i, kunci: "z" + i });
    out += label({ ...kotak(z), teks: z.name, sub: state.dims ? `${fmt(z.w)}×${fmt(z.d)} m` : "" });
  });
  rooms.forEach((r, i) => {
    out += ruang({ ...kotak(r), isi: ROOM_STYLE[r.type].fill, pilih: state.sel === "r" + i, kunci: "r" + i });
  });

  if (state.furniture) {
    out += '<g pointer-events="none" fill="rgba(255,255,255,.6)" stroke="#7a6a55" stroke-width="0.035">';
    for (const p of L.perabot) {
      const putar = p.sandar === "kiri" || p.sandar === "kanan";
      const w = putar ? p.d : p.w, dl = putar ? p.w : p.d;
      out += `<rect x="${p.x - w / 2}" y="${Y(p.y + dl / 2)}" width="${w}" height="${dl}" rx="0.08"/>`;
    }
    out += "</g>";
  }

  out += dindingSVG(rooms, L.bukaan, Y);

  rooms.forEach((r, i) => {
    out += label({ ...kotak(r), teks: r.name, sub: state.dims ? `${fmt(r.w)}×${fmt(r.d)} m` : "" });
  });

  out += `<rect x="${-pad}" y="${ld + 0.12}" width="${lw + pad * 2}" height="0.62" fill="#9aa09a"/>` +
    `<text x="${lw / 2}" y="${ld + 0.55}" text-anchor="middle" font-size="0.32" font-weight="700" fill="#fff" letter-spacing="0.14">J A L A N</text>`;
  if (state.dims) out += dimensi(0, -0.55, lw, -0.55, fmt(lw) + " m") + dimensi(-0.55, 0, -0.55, ld, fmt(ld) + " m");
  return out + "</svg>";
}

export function mount2D(root, d, { ruang: awal }) {
  const $ = (id) => root.querySelector("#" + id);
  const rooms = d.lantai[0].rooms;
  const state = { dims: true, furniture: true, sel: awal != null && rooms[awal] ? "r" + awal : "r0" };
  function draw() {
    $("plan-box").innerHTML = denahSVG(d, state);
    const o = state.sel[0] === "z" ? d.lantai[0].luar[+state.sel.slice(1)] : rooms[+state.sel.slice(1)];
    const chip = (key, nama) => `<button class="chip" data-sel="${key}" aria-pressed="${state.sel === key}">${esc(nama)}</button>`;
    $("room-info").innerHTML =
      `<span class="tag">${state.sel[0] === "z" ? "Area luar" : "Ruangan"}</span><div class="big">${esc(o.name)}</div>` +
      `<div class="spec-grid" style="margin-top:6px"><div class="spec"><span>UKURAN</span><b class="mono">${fmt(o.w)} × ${fmt(o.d)} m</b></div>` +
      `<div class="spec"><span>LUAS</span><b class="mono">${fmt(o.w * o.d)} m²</b></div></div><p>${esc(o.note || "")}</p>` +
      '<h3 class="block-title" style="margin-top:18px;font-size:15px">Pilih ruangan / area</h3>' +
      `<div class="chips">${rooms.map((r, i) => chip("r" + i, r.name)).join("")}${d.lantai[0].luar.map((z, i) => chip("z" + i, z.name)).join("")}</div>` +
      `<div style="margin-top:18px"><a class="btn primary small" data-tab-link href="${designUrl(BASE, d.id, { tab: "3d" })}">Lihat di Model 3D</a></div>`;
    root.querySelectorAll("[data-sel]").forEach((el) =>
      el.addEventListener("click", () => { state.sel = el.getAttribute("data-sel"); draw(); }));
  }
  for (const [id, key] of [["t-dims", "dims"], ["t-furn", "furniture"]]) {
    $(id).setAttribute("aria-pressed", "true");
    $(id).onclick = function () { state[key] = !state[key]; this.setAttribute("aria-pressed", state[key]); draw(); };
  }
  $("dl-svg").onclick = () => {
    const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString($("plan-svg"))], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `denah-${d.id}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Denah SVG diunduh.");
  };
  draw();
  return () => { $("plan-box").innerHTML = ""; $("room-info").innerHTML = ""; };
}
