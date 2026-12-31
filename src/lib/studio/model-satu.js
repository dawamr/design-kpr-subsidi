/* Rangka model 3D desain eksklusif satu lantai; hias() menambah yang khusus per desain. */
import * as THREE from "three";
import { esc, fmt } from "../format.js";
import { designUrl } from "../url.js";
import { ROOM_STYLE } from "../data/ruang.js";
import { setAssetOpen, styleAssets } from "../aset-3d/index.js";
import { pasangAset, idBukaan, TINGGI_BUKAAN, SUDUT } from "./aset.js";
import { buatPanggung } from "./panggung.js";
import { bahan, kotak, dinding, lingkungan } from "./bangun.js";
import { garisDinding, pecahDinding } from "./geometri.js";
import { luasBangunan } from "../rumah.js";

const BASE = import.meta.env.BASE_URL;
const TINGGI = 2.9, SEKAT = 1.15, POTONG = 0.85, LANTAI = 0.22;
export function mountModel(root, d, { views, pintuUtama, hias }) {
  const rooms = d.lantai[0].rooms;
  const tombol = (attr, teks, on) => `<button class="btn small" ${attr} aria-pressed="${on}">${teks}</button>`;
  root.innerHTML = '<div class="toolbar">' + tombol('data-view="fasad"', "Tampak Fasad", true) +
    tombol('data-view="interior"', "Interior (Dollhouse)", false) + tombol('data-view="atas"', "Dari Atas", false) +
    tombol('id="t-roof"', "Atap", true) + tombol('id="t-front"', "Dinding Depan Penuh", true) + tombol('id="t-furn3d"', "Furnitur", true) +
    '</div><div class="open-row" style="margin:0 0 14px"><label for="door-range">Buka–Tutup Pintu</label>' +
    '<input type="range" id="door-range" min="0" max="100" value="0" aria-label="Buka tutup semua pintu">' +
    `<span class="mono" id="door-val">0%</span><a class="btn small" href="${BASE}aset/">Katalog Aset 3D</a></div>` +
    '<div class="stage" id="stage"><div class="stage-hint">Seret untuk memutar · cubit / scroll untuk zoom</div>' +
    '<div class="stage-err" id="stage-err"><div><b>Model 3D tidak dapat dimuat</b><br>Browser/perangkat ini mungkin tidak mendukung WebGL. Denah 2D tetap bisa dipakai.<br><br>' +
    `<a class="btn" data-tab-link href="${designUrl(BASE, d.id, { tab: "2d" })}">Buka Denah 2D</a></div></div></div>` +
    `<div class="legend"><span>Lahan ${d.lot[0]}×${d.lot[1]} m</span><span>Bangunan ${luasBangunan(d)} m²</span><span>Model dari data denah yang sama dengan tab 2D</span></div>` +
    '<div class="panel" style="margin-top:16px"><h3 class="block-title">Ruangan di Model Ini</h3><div class="chips" style="margin-top:0">' +
    rooms.map((r, i) => `<a class="chip" data-tab-link style="text-decoration:none" href="${designUrl(BASE, d.id, { tab: "2d", ruang: i })}">${esc(r.name)} · ${fmt(r.w)}×${fmt(r.d)} m</a>`).join("") +
    "</div></div>";
  const bongkar = isi(d, root, { views, pintuUtama, hias });
  return () => { bongkar(); root.innerHTML = ""; };
}

function isi(d, root, { views, pintuUtama, hias }) {
  const $ = (id) => root.querySelector("#" + id);
  const panggung = buatPanggung($("stage"), { lot: d.lot, posisi: views.fasad.pos, target: views.fasad.target, jarak: [6, 34] });
  if (!panggung) { $("stage-err").style.display = "grid"; return () => {}; }
  const { scene, world } = panggung;
  const P = d.palette, F = d.muka;
  const tembok = bahan(P.wall, 0.9), sekat = bahan(0xf3efe6, 0.95);
  const grup = () => { const g = new THREE.Group(); world.add(g); return g; };
  const depanPenuh = grup(), depanPotong = grup(), atap = grup(), furn = grup(), isiRumah = grup();
  const pintu = [];

  lingkungan(scene, world, d.lot);

  /* lantai, dinding, bukaan */
  const { rooms, bukaan: semuaBukaan, perabot } = d.lantai[0];
  for (const r of rooms) kotak(isiRumah, r.w, 0.08, r.d, d.lantaiWarna ?? ROOM_STYLE[r.type].floor, r.x + r.w / 2, 0.19, F + r.y + r.d / 2);
  kotak(isiRumah, d.bangunan[0] + 0.14, 0.16, d.bangunan[1] + 0.14, 0xbdb6a6, d.bangunan[0] / 2, 0.08, F + d.bangunan[1] / 2);
  const taman = d.lantai[0].luar.filter((z) => z.y >= 0 && z.y < d.bangunan[1]); /* area terbuka di dalam tapak */
  for (const g of garisDinding(rooms).flatMap((x) => pecahDinding(x, taman, d.bangunan))) {
    const luar = g.luar;
    const muka = g.datar && g.di === 0;
    const titik = (u) => (g.datar ? [u, F + g.di] : [g.di, F + u]);
    const bukaan = semuaBukaan.filter((b) => b.datar === g.datar && b.di === g.di && b.pos > g.dari && b.pos < g.ke)
      .map((b) => ({ pos: b.pos - g.dari, lebar: b.lebar, bawah: TINGGI_BUKAAN[b.jenis][0], tinggi: TINGGI_BUKAAN[b.jenis][1] }));
    const dasar = { dari: titik(g.dari), ke: titik(g.ke), warna: luar ? tembok : sekat, bukaan };
    dinding(muka ? depanPenuh : isiRumah, { ...dasar, tinggi: luar ? TINGGI : SEKAT });
    if (muka) dinding(depanPotong, { ...dasar, tinggi: POTONG });
  }

  /* aset: pintu, jendela, perabot */
  const SA = styleAssets({ style: d.gayaAset });
  for (const b of semuaBukaan) {
    if (b.jenis === "lubang") continue;
    const [bawah, tinggi] = TINGGI_BUKAAN[b.jenis];
    const muka = b.datar && b.di === 0;
    const x = b.datar ? b.pos : b.di, z = F + (b.datar ? b.di : b.pos);
    const putar = b.datar ? (muka ? Math.PI : 0) : (b.di === 0 ? -Math.PI / 2 : b.di === d.bangunan[0] ? Math.PI / 2 : -Math.PI / 2);
    const id = b.aset ?? idBukaan(b.jenis, SA, pintuUtama); /* b.aset/b.balik: pintu khusus di desain */
    const a = pasangAset(muka ? depanPenuh : isiRumah, id, x, LANTAI + bawah + tinggi / 2, z, putar + (b.balik ? Math.PI : 0),
      { w: b.lebar, h: tinggi, variant: b.varian ?? (id === SA.window ? SA.frameVariant : SA.variant) });
    if (b.jenis.startsWith("pintu")) pintu.push(a);
  }
  for (const p of perabot) {
    const a = pasangAset(furn, p.aset, p.x, 0.27, F + p.y, SUDUT[p.sandar], { w: p.w, d: p.d, kursi: p.kursi, variant: SA.variant });
    a.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  }

  hias({ world, atap, depanPenuh, F });

  const state = { atap: true, depan: true, furn: true };
  function terapkan() {
    atap.visible = state.atap;
    depanPenuh.visible = state.depan;
    depanPotong.visible = !state.depan;
    furn.visible = state.furn;
    $("t-roof").setAttribute("aria-pressed", state.atap);
    $("t-front").setAttribute("aria-pressed", state.depan);
    $("t-furn3d").setAttribute("aria-pressed", state.furn);
  }
  terapkan();
  root.querySelectorAll("[data-view]").forEach((b) => {
    b.onclick = () => {
      const v = views[b.dataset.view];
      state.atap = v.atap;
      state.depan = v.depan;
      terapkan();
      root.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      panggung.keView(v.pos, v.target);
    };
  });
  for (const [id, key] of [["t-roof", "atap"], ["t-front", "depan"], ["t-furn3d", "furn"]])
    $(id).onclick = () => { state[key] = !state[key]; terapkan(); };
  $("door-range").addEventListener("input", (e) => {
    $("door-val").textContent = e.target.value + "%";
    for (const a of pintu) setAssetOpen(a, e.target.value / 100);
  });
  return panggung.bongkar;
}
