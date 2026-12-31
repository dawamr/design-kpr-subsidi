import * as THREE from "three";
import { esc, fmt } from "../../lib/format.js";
import { designUrl } from "../../lib/url.js";
import { ROOM_STYLE } from "../../lib/data/ruang.js";
import { setAssetOpen, styleAssets } from "../../lib/aset-3d/index.js";
import { pasangAset, TINGGI_BUKAAN, SUDUT } from "../../lib/studio/aset.js";
import { buatPanggung } from "../../lib/studio/panggung.js";
import { bahan, kotak, dinding, lingkungan, pohon } from "../../lib/studio/bangun.js";
import { garisDinding } from "../../lib/studio/geometri.js";
import { anakTangga } from "../../lib/studio/tangga.js";
import { luasBangunan, ruangan } from "../../lib/rumah.js";

const BASE = import.meta.env.BASE_URL;
const TINGGI = 2.9, SEKAT = 1.15, POTONG = 0.85, LANTAI = 0.22, TINGKAT = 3.04;
const VIEWS = {
  fasad: { pos: [7, 6, 19], target: [0, 2.6, 0], atap: true, depan: true },
  interior: { pos: [4, 14, 12], target: [0, 1.2, -0.5], atap: false, depan: false },
  atas: { pos: [0, 22, -0.9], target: [0, 0, -1], atap: false, depan: true },
};

export function mount3D(root, d) {
  const tombol = (attr, teks, on) => `<button class="btn small" ${attr} aria-pressed="${on}">${teks}</button>`;
  root.innerHTML = '<div class="toolbar">' + tombol('data-view="fasad"', "Tampak Fasad", true) +
    tombol('data-view="interior"', "Interior (Dollhouse)", false) + tombol('data-view="atas"', "Dari Atas", false) +
    tombol('id="t-roof"', "Atap", true) + tombol('id="t-front"', "Dinding Depan Penuh", true) + tombol('id="t-furn3d"', "Furnitur", true) +
    '</div><div class="toolbar">' + tombol('data-tingkat="semua"', "Semua Lantai", true) +
    d.lantai.map((L, i) => tombol(`data-tingkat="${i}"`, L.nama, false)).join("") +
    '</div><div class="open-row" style="margin:0 0 14px"><label for="door-range">Buka–Tutup Pintu</label>' +
    '<input type="range" id="door-range" min="0" max="100" value="0" aria-label="Buka tutup semua pintu">' +
    `<span class="mono" id="door-val">0%</span><a class="btn small" href="${BASE}aset/">Katalog Aset 3D</a></div>` +
    '<div class="stage" id="stage"><div class="stage-hint">Seret untuk memutar · cubit / scroll untuk zoom</div>' +
    '<div class="stage-err" id="stage-err"><div><b>Model 3D tidak dapat dimuat</b><br>Browser/perangkat ini mungkin tidak mendukung WebGL. Denah 2D tetap bisa dipakai.<br><br>' +
    `<a class="btn" data-tab-link href="${designUrl(BASE, d.id, { tab: "2d" })}">Buka Denah 2D</a></div></div></div>` +
    `<div class="legend"><span>Lahan ${d.lot[0]}×${d.lot[1]} m</span><span>Bangunan ${luasBangunan(d)} m², ${d.lantai.length} lantai</span><span>Model dari data denah yang sama dengan tab 2D</span></div>` +
    '<div class="panel" style="margin-top:16px"><h3 class="block-title">Ruangan di Model Ini</h3><div class="chips" style="margin-top:0">' +
    ruangan(d).map((r, i) => `<a class="chip" data-tab-link style="text-decoration:none" href="${designUrl(BASE, d.id, { tab: "2d", ruang: i })}">${esc(r.name)} · ${fmt(r.w)}×${fmt(r.d)} m</a>`).join("") +
    "</div></div>";
  const bongkar = isi(d, root);
  return () => { bongkar(); root.innerHTML = ""; };
}

function isi(d, root) {
  const $ = (id) => root.querySelector("#" + id);
  const panggung = buatPanggung($("stage"), { lot: d.lot, posisi: VIEWS.fasad.pos, target: VIEWS.fasad.target, jarak: [6, 40] });
  if (!panggung) { $("stage-err").style.display = "grid"; return () => {}; }
  const { scene, world } = panggung;
  const P = d.palette, F = d.muka, [lw] = d.lot, [bw, bd] = d.bangunan;
  const putih = bahan(P.wall, 0.9), bata = bahan(P.accent, 0.9), sekat = bahan(0xf3efe6, 0.95),
    atapM = bahan(P.roof, 0.75), kayu = bahan(P.door, 0.7), tiang = bahan(0x4c554e, 0.5);
  const grup = (parent) => { const g = new THREE.Group(); parent.add(g); return g; };
  const atap = grup(world);
  const pintu = [], depanPenuh = [], depanPotong = [], furn = [], tingkat = [];
  const SA = styleAssets({ style: d.gayaAset });

  lingkungan(scene, world, d.lot);
  kotak(world, bw + 0.14, 0.16, bd + 0.14, 0xbdb6a6, bw / 2, 0.08, F + bd / 2);

  d.lantai.forEach((L, i) => {
    const G = grup(world);
    G.position.y = i * TINGKAT;
    tingkat.push(G);
    const isiLantai = grup(G), penuh = grup(G), potong = grup(G), perabot = grup(G);
    depanPenuh.push(penuh);
    depanPotong.push(potong);
    furn.push(perabot);
    const balkon = L.luar.find((z) => z.type === "balkon");
    const warnaLuar = i === 0 ? bata : putih;

    for (const r of L.rooms) {
      if (i > 0 && r.type === "stair") continue; /* lubang tangga */
      const tebal = i > 0 ? 0.18 : 0.08;
      kotak(isiLantai, r.w, tebal, r.d, ROOM_STYLE[r.type].floor, r.x + r.w / 2, 0.23 - tebal / 2, F + r.y + r.d / 2);
    }
    for (const g of garisDinding(L.rooms)) {
      const muka = g.datar && (g.di === 0 || g.di === balkon?.d);
      const luar = muka || (g.datar ? g.di === bd : g.di === 0 || g.di === bw);
      const titik = (u) => (g.datar ? [u, F + g.di] : [g.di, F + u]);
      const bukaan = L.bukaan.filter((b) => b.datar === g.datar && b.di === g.di && b.pos > g.dari && b.pos < g.ke)
        .map((b) => ({ pos: b.pos - g.dari, lebar: b.lebar, bawah: TINGGI_BUKAAN[b.jenis][0], tinggi: TINGGI_BUKAAN[b.jenis][1] }));
      const dasar = { dari: titik(g.dari), ke: titik(g.ke), warna: luar ? warnaLuar : sekat, bukaan };
      dinding(muka ? penuh : isiLantai, { ...dasar, tinggi: luar ? TINGGI : SEKAT });
      if (muka) dinding(potong, { ...dasar, tinggi: POTONG });
    }

    for (const b of L.bukaan) {
      if (b.jenis === "lubang") continue;
      const [bawah, tinggi] = TINGGI_BUKAAN[b.jenis];
      const muka = b.datar && (b.di === 0 || b.di === balkon?.d);
      const putar = b.datar ? (muka ? Math.PI : 0) : (b.di === bw ? Math.PI / 2 : -Math.PI / 2);
      const id = b.jenis === "pintu-utama" ? "pintu-kupu-tarung" : b.jenis === "pintu-balkon" ? "pintu-kaca-aluminium" :
        b.jenis === "pintu" ? "pintu-panel-kayu" /* berengsel: pintu geser menembus dinding di sini */ : b.jenis === "pintu-km" ? SA.bathDoor : b.jenis === "ventilasi" ? "roster" : SA.window;
      const a = pasangAset(muka ? penuh : isiLantai, id, b.datar ? b.pos : b.di, LANTAI + bawah + tinggi / 2,
        F + (b.datar ? b.di : b.pos), putar, { w: b.lebar, h: tinggi, variant: id === SA.window ? SA.frameVariant : SA.variant });
      if (b.jenis.startsWith("pintu")) pintu.push(a);
    }
    for (const p of L.perabot) {
      const a = pasangAset(perabot, p.aset, p.x, 0.27, F + p.y, SUDUT[p.sandar], { w: p.w, d: p.d, variant: SA.variant });
      a.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    }

    if (balkon) {
      const cz = F + balkon.y + balkon.d / 2;
      kotak(isiLantai, balkon.w, 0.18, balkon.d, 0xd9c9a8, balkon.x + balkon.w / 2, 0.14, cz);
      for (const x of [balkon.x, balkon.x + balkon.w])
        kotak(penuh, 0.13, TINGGI, balkon.d, warnaLuar, x, LANTAI + TINGGI / 2, cz);
      kotak(isiLantai, balkon.w, 0.07, 0.08, kayu, balkon.x + balkon.w / 2, 1.22, F + 0.06);
      for (let x = balkon.x + 0.1; x < balkon.x + balkon.w; x += 0.25)
        kotak(isiLantai, 0.05, 0.95, 0.05, kayu, x, 0.72, F + 0.06);
    }
  });

  /* balok tepi menutup celah dinding belakang di ruang tangga, dan kanopi pintu utama */
  for (const r of d.lantai[0].rooms.filter((r) => r.type === "stair"))
    kotak(tingkat[0], r.w, 0.16, 0.13, bata, r.x + r.w / 2, 3.19, F + bd);
  kotak(tingkat[0], 2, 0.1, 1, atapM, 3.4, 2.55, F - 0.5);

  /* tangga di lantai bawah */
  for (const r of d.lantai[0].rooms.filter((r) => r.type === "stair"))
    for (const p of anakTangga({ x: r.x, y: r.y, w: r.w, d: r.d, tinggi: TINGKAT, jumlah: 16 }))
      kotak(tingkat[0], p.w - 0.04, 0.19, p.d, kayu, p.x + p.w / 2, 0.23 + p.z - 0.095, F + p.y + p.d / 2);

  /* area luar */
  for (const z of d.lantai[0].luar) {
    const cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.09, z.d, 0xcac3b2, z.x + z.w / 2, 0.045, cz);
      kotak(world, z.w - 0.2, 0.09, 2.8, atapM, z.x + z.w / 2, 2.5, F - 1.45);
      for (const x of [z.x + 0.2, z.x + z.w - 0.2]) kotak(world, 0.1, 2.45, 0.1, tiang, x, 1.22, F - 2.7);
    } else if (z.type === "teras") {
      kotak(world, z.w, 0.12, z.d, 0xd9c9a8, z.x + z.w / 2, 0.06, cz);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, z.x + z.w / 2, 0.04, cz);
    }
  }
  pohon(world, 1.1, 1.1);

  /* atap: dua pelana menghadap jalan mengapit atap datar di atas ruang santai */
  const kaki = TINGKAT + LANTAI + TINGGI, NAIK = 1.25;
  const balkon = d.lantai[1].luar.find((z) => z.type === "balkon");
  for (const [x0, x1] of [[0, balkon.x], [balkon.x + balkon.w, bw]]) {
    const tengah = (x0 + x1) / 2, setengah = (x1 - x0) / 2 + 0.3;
    for (const sisi of [-1, 1]) {
      const m = kotak(atap, Math.hypot(setengah, NAIK), 0.12, bd + 0.7, atapM, tengah + (sisi * setengah) / 2, kaki + NAIK / 2, F + bd / 2);
      m.rotation.z = -sisi * Math.atan(NAIK / setengah);
    }
    const bentuk = new THREE.Shape();
    const tinggiGunung = NAIK * ((x1 - x0) / 2) / setengah + 0.1;
    bentuk.moveTo(x0, 0);
    bentuk.lineTo(x1, 0);
    bentuk.lineTo(tengah, tinggiGunung);
    bentuk.closePath();
    const gunungM = bahan(P.wall, 0.9);
    gunungM.side = THREE.DoubleSide;
    for (const z of [F + 0.01, F + bd - 0.01]) {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(bentuk), gunungM);
      m.position.set(0, kaki, z);
      atap.add(m);
    }
  }
  kotak(atap, balkon.w, 0.14, bd - balkon.d + 0.5, atapM, balkon.x + balkon.w / 2, kaki + 0.07, F + (balkon.d + bd) / 2 - 0.1);

  const state = { atap: true, depan: true, furn: true, tingkat: "semua" };
  function terapkan() {
    atap.visible = state.atap && state.tingkat === "semua";
    tingkat.forEach((g, i) => { g.visible = state.tingkat === "semua" || i <= +state.tingkat; });
    /* lantai di bawah lantai yang dilihat tetap berdinding penuh agar isinya tidak mengintip */
    const penuh = (i) => state.depan || (state.tingkat !== "semua" && i < +state.tingkat);
    depanPenuh.forEach((g, i) => { g.visible = penuh(i); });
    depanPotong.forEach((g, i) => { g.visible = !penuh(i); });
    for (const g of furn) g.visible = state.furn;
    $("t-roof").setAttribute("aria-pressed", atap.visible);
    $("t-front").setAttribute("aria-pressed", state.depan);
    $("t-furn3d").setAttribute("aria-pressed", state.furn);
    root.querySelectorAll("[data-tingkat]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tingkat === state.tingkat));
  }
  terapkan();
  root.querySelectorAll("[data-view]").forEach((b) => {
    b.onclick = () => {
      const v = VIEWS[b.dataset.view];
      state.atap = v.atap;
      state.depan = v.depan;
      if (b.dataset.view === "fasad") state.tingkat = "semua";
      terapkan();
      root.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      panggung.keView(v.pos, v.target);
    };
  });
  root.querySelectorAll("[data-tingkat]").forEach((b) => {
    b.onclick = () => { state.tingkat = b.dataset.tingkat; terapkan(); };
  });
  $("t-roof").onclick = () => {
    state.atap = !atap.visible;
    if (state.atap) state.tingkat = "semua"; /* atap hanya masuk akal di atas semua lantai */
    terapkan();
  };
  for (const [id, key] of [["t-front", "depan"], ["t-furn3d", "furn"]])
    $(id).onclick = () => { state[key] = !state[key]; terapkan(); };
  $("door-range").addEventListener("input", (e) => {
    $("door-val").textContent = e.target.value + "%";
    for (const a of pintu) setAssetOpen(a, e.target.value / 100);
  });
  return panggung.bongkar;
}
