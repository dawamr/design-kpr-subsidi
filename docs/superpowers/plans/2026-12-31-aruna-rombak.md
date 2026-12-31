# Rombak Aruna Minimalis Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aruna Minimalis (36/60) menjadi desain eksklusif dengan denah yang bisa dipakai.

**Architecture:** Bagian generik Teduh Lebar (denah 2D dan rangka 3D satu lantai) dipindah ke `src/lib/studio/`. Aruna memakai keduanya, dengan data, hiasan luar, atap, dan fasad sendiri.

**Tech Stack:** Astro 7, three 0.186, JS ESM, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-31-aruna-rombak-design.md`

## Global Constraints

- Lahan `[6,10]`, bangunan `[6,6]`, `muka: 3`, tipe "36/60", `roof: "limas"`; id, nama, style, dan palette tidak berubah.
- Teks antarmuka dalam bahasa Indonesia; tidak ada dependensi baru.
- Desain lain tidak berubah tampilannya.
- Commit per tugas, tanpa push.

## Review Focus

- Tautan lama `?tab=2d&ruang=3` (dan indeks di luar jangkauan): tetap membuka ruangan yang valid, tidak kosong.
- Saklar "Dinding Depan Penuh" dimatikan: hiasan depan ikut hilang atau memendek, tidak melayang.
- Slider pintu 100%: daun pintu tidak menembus dinding atau perabot.
- Layar ponsel (375 px): label ruangan 1,5 m tidak meluber.
- Berpindah tab bolak-balik: hanya satu canvas, tanpa error baru di console.

---

### Task 1: Alat bersama satu lantai

**Files:**
- Create: `src/lib/studio/denah-satu.js`, `src/lib/studio/model-satu.js`
- Modify: `src/designs/teduh-lebar/model.js`, `src/designs/client.js`
- Delete: `src/designs/teduh-lebar/denah.js`

**Interfaces:**
- Produces: `mount2D(root, d, {ruang})` dari `denah-satu.js` (isi `teduh-lebar/denah.js` apa adanya).
- Produces: `mountModel(root, d, {views, pintuUtama, hias})` dari `model-satu.js`, mengembalikan fungsi bongkar. `pintuUtama`: id aset, default `SA.door`. `hias({world, atap, depanPenuh, F})` dipanggil sekali untuk semua yang khusus desain: hiasan muka, area luar, pohon, atap. Kerangka HTML, lantai, dinding, bukaan, perabot, tombol, dan slider ada di `model-satu.js`.

- [ ] **Step 1:** Pindahkan `denah.js` ke `denah-satu.js`; perbaiki path import.
- [ ] **Step 2:** Pecah `teduh-lebar/model.js`: rangka ke `model-satu.js`; `VIEWS`, roster, area luar, pohon, dan atap tetap di Teduh Lebar (`pintuUtama: "pintu-kupu-tarung"`).
- [ ] **Step 3:** Run `npm test && npm run build`. Expected: 40 pass, build tanpa error.
- [ ] **Step 4:** Lihat Teduh Lebar di browser (2D, 3D fasad, interior, dari atas): sama seperti sebelumnya.
- [ ] **Step 5:** Commit `refactor: alat denah dan model satu lantai`.

### Task 2: Aruna baru

**Files:**
- Create: `src/designs/aruna-minimalis/{data,model,fasad}.js`, `tests/aruna.test.js`
- Modify: `src/designs/client.js`, `src/designs/fasad.js`, `src/lib/data/index.js`, `src/pages/desain/aruna-minimalis.astro`
- Delete: `src/lib/data/aruna-minimalis.js`

**Interfaces:**
- Consumes: `mount2D`, `mountModel` (Task 1).
- Produces: data berbentuk sama dengan `teduh-lebar/data.js` (tanpa `rumah`, `gayaAset: "Minimalis Modern"`, `roofLabel: "limas"`); `fasad(d, {label})`.

- [ ] **Step 1: Tulis tes yang gagal** (`tests/aruna.test.js`)

```js
import test from "node:test";
import assert from "node:assert/strict";
import { byId } from "../src/lib/data/index.js";
import { tipe, bedCount, roomCount } from "../src/lib/rumah.js";
import { fasad } from "../src/designs/aruna-minimalis/fasad.js";

const d = byId("aruna-minimalis");
const L = () => d.lantai[0];
/* ruangan di kedua sisi sebuah bukaan */
const sisi = (b) => L().rooms.filter((r) => b.datar
  ? (r.y === b.di || Math.abs(r.y + r.d - b.di) < 1e-6) && b.pos > r.x && b.pos < r.x + r.w
  : (r.x === b.di || Math.abs(r.x + r.w - b.di) < 1e-6) && b.pos > r.y && b.pos < r.y + r.d);
const jalan = () => L().bukaan.filter((b) => b.jenis.startsWith("pintu") || b.jenis === "lubang");

test("Aruna: tipe 36/60, 2 kamar tidur, 1 kamar mandi", () => {
  assert.equal(tipe(d), "36/60");
  assert.equal(bedCount(d), 2);
  assert.equal(roomCount(d, "bath"), 1);
});
test("Aruna: semua ruangan bisa dicapai dari pintu depan", () => {
  const depan = L().bukaan.find((b) => b.jenis === "pintu-utama");
  const sampai = new Set(sisi(depan));
  for (let i = 0; i < L().rooms.length; i++)
    for (const b of jalan()) { const s = sisi(b); if (s.some((r) => sampai.has(r))) s.forEach((r) => sampai.add(r)); }
  assert.equal(sampai.size, L().rooms.length);
});
test("Aruna: kamar tidur dan kamar mandi membuka ke ruang bersama", () => {
  const privat = (r) => ["bed1", "bed2", "bath"].includes(r.type);
  for (const r of L().rooms.filter(privat)) {
    const pintu = jalan().filter((b) => sisi(b).includes(r));
    assert.equal(pintu.length, 1, r.name);
    assert.ok(sisi(pintu[0]).some((x) => !privat(x)), r.name);
  }
});
test("Aruna: jendela hanya di dinding depan dan belakang", () => {
  for (const b of L().bukaan.filter((b) => b.jenis === "jendela" || b.jenis === "ventilasi"))
    assert.ok(b.datar && (b.di === 0 || b.di === 6), JSON.stringify(b));
});
test("Aruna: pintu di fasad mengikuti data", () => {
  const b = L().bukaan.find((x) => x.jenis === "pintu-utama");
  assert.match(fasad(d), new RegExp(`data-pintu="${b.pos}"`));
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL, modul `aruna-minimalis/fasad.js` belum ada.
- [ ] **Step 3: Tulis `data.js`.** Ruangan sesuai tabel spec. `B(datar, di, pos, lebar, jenis)`:

```js
B(true,0,0.95,1.1,"jendela"), B(true,0,2.3,0.9,"pintu-utama"), B(true,0,4.5,1.4,"jendela"),
B(true,6,0.75,0.6,"ventilasi"), B(true,6,1.95,0.75,"pintu"), B(true,6,4.5,1.4,"jendela"),
B(true,3,1.5,2.8,"lubang"), B(true,4.2,2.25,1.4,"lubang"), B(true,4.2,0.75,0.7,"pintu-km"),
B(false,3,2.4,0.8,"pintu"), B(false,3,3.55,0.8,"pintu"),
```

`P(aset, x, y, w, d, sandar)`:

```js
P("sofa",0.48,1.5,1.8,0.85,"kiri"), P("meja-tv",2.78,1.45,1,0.4,"kanan"), P("karpet",1.6,1.5,1.4,1,"kiri"),
P("meja-makan",1.65,3.5,0.8,0.7),
P("shower",1.1,5.55,0.75,0.8,"belakang"), P("closet-duduk",0.35,5.55,0.42,0.66,"belakang"), P("wastafel-km",1.3,4.75,0.45,0.36,"kanan"),
P("kitchen-set",2.68,5.05,1.5,0.6,"kanan"),
P("dipan-kayu",4.95,1.4,1.6,2,"kanan"), P("lemari-pakaian",5.2,2.7,1.2,0.55,"belakang"),
P("kasur-single",4.95,4.5,0.9,2,"kanan"), P("lemari-pakaian",3.3,5.4,1,0.55,"kiri"), P("meja-kerja",5.5,5.65,0.9,0.55,"belakang"),
```

Area luar: "Parkir Motor" (`carport`, 0,-3,3,3), "Taman Depan" (`taman`, 3,-3,3,3), "Halaman Belakang" (`belakang`, 0,6,6,1). `tagline`, `desc`, `features`, `cocok` ditulis ulang sesuai denah baru; tidak menyebut mobil, renovasi, atau biaya.

- [ ] **Step 4: Tulis `fasad.js`** (viewBox 400×260; bangunan x=86..314, jadi `xSVG = 86 + x*38`; posisi pintu dan jendela dihitung dari bukaan `di === 0`; elemen pintu diberi `data-pintu="${b.pos}"`; atap limas, kanopi motor kiri, taman dan pohon kanan) dan **`model.js`** (`mountModel` dengan `hias`: atap limas, teras kecil dan kanopi di atas pintu, area parkir dan taman).
- [ ] **Step 5:** Daftarkan di `client.js` (`mount2D` dari `denah-satu.js`), `fasad.js`, `data/index.js`, dan halaman Astro; hapus data lama.
- [ ] **Step 6:** Run `npm test && npm run build`. Expected: semua lulus (termasuk `eksklusif.test.js` untuk Aruna), build tanpa error.
- [ ] **Step 7:** Commit `feat: rombak denah Aruna Minimalis`.

### Task 3: Verifikasi dan dokumentasi

**Files:**
- Modify: `README.md` (daftar desain eksklusif dan struktur `lib/studio`)

- [ ] **Step 1:** Di browser, periksa kelima butir Review Focus, ketiga tab Aruna, dan kartu galeri. Perbaiki temuan dengan tes dulu.
- [ ] **Step 2:** Perbarui README.
- [ ] **Step 3:** Commit `docs: Aruna sebagai desain eksklusif`.
