import * as THREE from "three";
import { esc, fmt } from "../../lib/format.js";
import { designUrl } from "../../lib/url.js";
import { ROOM_STYLE } from "../../lib/data/ruang.js";
import { createAsset, setAssetOpen, styleAssets } from "../../lib/aset-3d/index.js";
import { buatPanggung } from "../../lib/studio/panggung.js";
import { bahan, kotak, dinding } from "../../lib/studio/bangun.js";
import { garisDinding } from "../../lib/studio/geometri.js";
import { luasBangunan } from "../../lib/rumah.js";

const BASE = import.meta.env.BASE_URL;
const TINGGI = 2.9, SEKAT = 1.15, POTONG = 0.85, LANTAI = 0.22;
const BUKAAN = {
  "pintu-utama": [0, 2.15], pintu: [0, 2.05], "pintu-km": [0, 2], jendela: [0.9, 1.2], ventilasi: [1.7, 0.5], lubang: [0, TINGGI],
};
const SUDUT = { depan: 0, belakang: Math.PI, kiri: Math.PI / 2, kanan: -Math.PI / 2 };
const VIEWS = {
  fasad: { pos: [6, 4.6, 16.5], target: [0, 1.6, 0], atap: true, depan: true },
  interior: { pos: [4, 11, 11], target: [0, 0.4, -0.5], atap: false, depan: false },
  atas: { pos: [0, 19, -0.9], target: [0, 0, -1], atap: false, depan: true },
};

export function mount3D(root, d) {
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
  const bongkar = isi(d, root);
  return () => { bongkar(); root.innerHTML = ""; };
}

function isi(d, root) {
  const $ = (id) => root.querySelector("#" + id);
  const panggung = buatPanggung($("stage"), { lot: d.lot, posisi: VIEWS.fasad.pos, target: VIEWS.fasad.target, jarak: [6, 34] });
  if (!panggung) { $("stage-err").style.display = "grid"; return () => {}; }
  const { scene, world } = panggung;
  const P = d.palette, F = d.muka, [lw, ld] = d.lot;
  const tembok = bahan(P.wall, 0.9), sekat = bahan(0xf3efe6, 0.95), atapM = bahan(P.roof, 0.75), aksen = bahan(P.accent, 0.9), tiang = bahan(0x4c554e, 0.5);
  const grup = () => { const g = new THREE.Group(); world.add(g); return g; };
  const depanPenuh = grup(), depanPotong = grup(), atap = grup(), furn = grup(), isiRumah = grup();
  const pintu = [];

  /* tanah, jalan, pagar */
  const tanah = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), bahan(0xa9c493, 1));
  tanah.rotation.x = -Math.PI / 2;
  tanah.position.y = -0.03;
  tanah.receiveShadow = true;
  scene.add(tanah);
  kotak(world, lw, 0.06, ld, 0x93b57c, lw / 2, 0, ld / 2);
  kotak(world, lw + 10, 0.05, 3.2, 0x7d8280, lw / 2, 0, -1.7);
  kotak(world, lw + 10, 0.07, 0.16, 0xf3e9b8, lw / 2, 0.01, -1.7);
  for (const x of [0.05, lw - 0.05]) kotak(world, 0.1, 0.75, ld, 0xffffff, x, 0.42, ld / 2);
  kotak(world, lw, 0.75, 0.1, 0xffffff, lw / 2, 0.42, ld - 0.05);

  /* lantai, dinding, bukaan */
  const rooms = d.lantai[0].rooms;
  for (const r of rooms) kotak(isiRumah, r.w, 0.08, r.d, ROOM_STYLE[r.type].floor, r.x + r.w / 2, 0.19, F + r.y + r.d / 2);
  kotak(isiRumah, d.bangunan[0] + 0.14, 0.16, d.bangunan[1] + 0.14, 0xbdb6a6, d.bangunan[0] / 2, 0.08, F + d.bangunan[1] / 2);
  for (const g of garisDinding(rooms)) {
    const luar = g.datar ? g.di === 0 || g.di === d.bangunan[1] : g.di === 0 || g.di === d.bangunan[0];
    const muka = g.datar && g.di === 0;
    const titik = (u) => (g.datar ? [u, F + g.di] : [g.di, F + u]);
    const bukaan = d.bukaan.filter((b) => b.datar === g.datar && b.di === g.di && b.pos > g.dari && b.pos < g.ke)
      .map((b) => ({ pos: b.pos - g.dari, lebar: b.lebar, bawah: BUKAAN[b.jenis][0], tinggi: BUKAAN[b.jenis][1] }));
    const dasar = { dari: titik(g.dari), ke: titik(g.ke), warna: luar ? tembok : sekat, bukaan };
    dinding(muka ? depanPenuh : isiRumah, { ...dasar, tinggi: luar ? TINGGI : SEKAT });
    if (muka) dinding(depanPotong, { ...dasar, tinggi: POTONG });
  }

  /* aset: pintu, jendela, perabot */
  const SA = styleAssets({ style: d.gayaAset });
  function pasang(parent, id, x, y, z, putar, opsi) {
    const a = createAsset(id, opsi);
    a.position.set(x, y, z);
    a.rotation.y = putar;
    parent.add(a);
    return a;
  }
  for (const b of d.bukaan) {
    if (b.jenis === "lubang") continue;
    const [bawah, tinggi] = BUKAAN[b.jenis];
    const muka = b.datar && b.di === 0;
    const x = b.datar ? b.pos : b.di, z = F + (b.datar ? b.di : b.pos);
    const putar = b.datar ? (muka ? Math.PI : 0) : (b.di === 0 ? -Math.PI / 2 : b.di === d.bangunan[0] ? Math.PI / 2 : -Math.PI / 2);
    const id = b.jenis === "pintu-utama" ? "pintu-kupu-tarung" : b.jenis === "pintu" ? SA.innerDoor :
      b.jenis === "pintu-km" ? SA.bathDoor : b.jenis === "ventilasi" ? "roster" : SA.window;
    const a = pasang(muka ? depanPenuh : isiRumah, id, x, LANTAI + bawah + tinggi / 2, z, putar,
      { w: b.lebar, h: tinggi, variant: id === SA.window ? SA.frameVariant : SA.variant });
    if (b.jenis.startsWith("pintu")) pintu.push(a);
  }
  for (const p of d.perabot) {
    const a = pasang(furn, p.aset, p.x, 0.27, F + p.y, SUDUT[p.sandar], { w: p.w, d: p.d, variant: SA.variant });
    a.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  }

  /* bidang roster di depan kamar utama */
  for (let kolom = 0; kolom < 2; kolom++)
    for (let baris = 0; baris < 3; baris++)
      pasang(depanPenuh, "roster", 2.7 + kolom * 0.7, 0.75 + baris * 0.7, F - 0.1, Math.PI, { w: 0.68, h: 0.68 });

  /* area luar */
  for (const z of d.luar) {
    const cz = F + z.y + z.d / 2;
    if (z.type === "carport") {
      kotak(world, z.w - 0.15, 0.09, z.d, 0xcac3b2, z.x + z.w / 2, 0.045, cz);
      kotak(world, z.w - 0.2, 0.09, 2.8, atapM, z.x + z.w / 2, 2.45, F - 1.45);
      for (const x of [z.x + 0.2, z.x + z.w - 0.2]) kotak(world, 0.1, 2.4, 0.1, tiang, x, 1.2, F - 2.7);
    } else if (z.type === "teras") {
      kotak(world, z.w, 0.18, z.d, 0xd9c9a8, z.x + z.w / 2, 0.09, cz);
      kotak(atap, z.w + 0.3, 0.14, z.d + 0.2, atapM, z.x + z.w / 2, 2.72, cz - 0.1);
      for (const x of [z.x + 0.15, z.x + z.w - 0.15]) kotak(world, 0.14, 2.55, 0.14, aksen, x, 1.4, F + z.y + 0.15);
    } else {
      kotak(world, z.w - 0.12, 0.08, z.d - 0.06, 0x86ad6b, z.x + z.w / 2, 0.04, cz);
    }
  }
  const pohon = (x, z) => {
    kotak(world, 0.14, 1.2, 0.14, 0x7a5230, x, 0.6, z);
    const daun = new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 14), bahan(0x5d8a4e, 1));
    daun.position.set(x, 1.75, z);
    daun.castShadow = true;
    world.add(daun);
  };
  pohon(1.1, 1.2);
  pohon(3, 0.8);

  /* atap pelana rendah, bubungan sejajar jalan */
  const PANJANG = lw + 0.3, SETENGAH = d.bangunan[1] / 2 + 0.55, NAIK = 1.35;
  const puncak = F + d.bangunan[1] / 2, kaki = LANTAI + TINGGI;
  for (const sisi of [-1, 1]) {
    const m = kotak(atap, PANJANG, 0.12, Math.hypot(SETENGAH, NAIK), atapM, lw / 2, kaki + NAIK / 2, puncak + (sisi * SETENGAH) / 2);
    m.rotation.x = sisi * Math.atan(NAIK / SETENGAH);
  }
  const gunung = new THREE.BufferGeometry();
  const tinggiGunung = NAIK * (d.bangunan[1] / 2) / SETENGAH + 0.12;
  gunung.setAttribute("position", new THREE.Float32BufferAttribute(
    [0, 0, F, 0, 0, F + d.bangunan[1], 0, tinggiGunung, puncak], 3));
  gunung.computeVertexNormals();
  const gunungM = bahan(P.accent, 0.9);
  gunungM.side = THREE.DoubleSide;
  for (const x of [0.02, lw - 0.02]) {
    const m = new THREE.Mesh(gunung, gunungM);
    m.position.set(x, kaki, 0);
    atap.add(m);
  }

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
      const v = VIEWS[b.dataset.view];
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
