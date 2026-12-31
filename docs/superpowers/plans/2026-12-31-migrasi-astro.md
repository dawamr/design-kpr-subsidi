# Migrasi ke Astro Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memindahkan galeri ke Astro, satu halaman per desain dengan komponen dan aset 3D bersama.

**Architecture:** Situs statis. Teks dan fasad dirender saat build untuk ketiga mode unit, CSS menampilkan yang aktif lewat `<html data-mode>`. Denah 2D, model 3D, filter, dan katalog adalah JavaScript biasa yang dipasang di browser.

**Tech Stack:** Astro 7, three 0.186.x, JavaScript (ESM), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-31-migrasi-astro-design.md`

## Global Constraints

- Tanpa React, TypeScript, atau backend. Tanpa fitur dan perubahan tampilan baru.
- Teks bahasa Indonesia disalin persis dari kode lama.
- `base: "/design-kpr-subsidi/"`, `trailingSlash: "always"`. Semua tautan internal lewat `designUrl` atau `import.meta.env.BASE_URL`.
- Mode: `"1" | "samping" | "depanbelakang"`. Tab: `"overview" | "2d" | "3d"`.
- Id desain tetap: `aruna-minimalis`, `kala-japandi`, `senja-tropis`, `batu-industrial`, `lumi-skandinavia`, `laras-klasik` (urutan ini).
- Tidak ada variabel global `unitMode`; mode selalu parameter.
- Di dalam blok yang dirender tiga kali (per mode) tidak boleh ada `id` tetap; pakai `data-*`.
- Berkas lama (`index.html`, `js/`, `css/`, `vendor/`) tetap ada sampai Task 6 sebagai pembanding.
- Branch `migrasi-astro`.

## Review Focus

- `?mode=abc` atau `?tab=xyz`: jatuh ke `"1"` / `"overview"` (Task 1).
- `?ruang=99`: denah memilih ruangan pertama, tidak error (Task 3).
- Tautan lama `#/desain/tidak-ada`: diarahkan ke galeri (Task 5).
- Bolak-balik tab 3D dan ganti mode berkali-kali: hanya ada satu canvas WebGL (Task 4).
- Tombol Back setelah pindah tab: tab sebelumnya tampil (Task 3).

## Peta berkas

```text
src/layouts/{Base,Desain}.astro
src/components/{PemilihMode,PerMode,Fasad,KartuDesain,Ringkasan,Denah2D,Model3D}.astro
src/lib/{format,mode,url,fasad}.js
src/lib/data/{index.js,<id>.js,ruang.js}
src/lib/client/{mode,desain,galeri,denah-2d,model-3d,katalog,toast}.js
src/lib/aset-3d/{index,registry,bahan,bagian,kasur,jendela,pintu,furnitur,dapur-km,gaya}.js
src/pages/{index,aset,panduan}.astro
src/pages/desain/<id>.astro
```

---

### Task 1: Kerangka proyek, data, dan fungsi murni

**Files:**
- Create: `package.json`, `astro.config.mjs`, `.gitignore` (`node_modules/`, `dist/`, `.astro/`), `src/lib/{format,mode,url}.js`, `src/lib/data/*`
- Test: `tests/mode.test.js`, `tests/url.test.js`
- Sumber: `js/data-desain.js` (data baris 12-140, helper 142-190), `js/halaman.js` (`budgetBucket`)

**Interfaces (Produces):**
- `format.js`: `fmt(n)`, `rp(n)`, `esc(s)`, `lotLabel(d)`, `frontOffset(d)`
- `mode.js`: `MODES`, `isMode(s)`, `unitCount(mode)`, `totalLot(d,mode)`, `typeLabel(d,mode)`, `totalBudget(d,mode)`, `roomCount(d,type,mode)`, `bedCount(d,mode)`, `unitPlacements(d,mode)`, `budgetBucket(d,mode)`
- `url.js`: `parseState(search) -> {mode,tab,ruang:number|null}`, `designUrl(base,id,{tab,mode,ruang}={}) -> string`
- `data/index.js`: `DESIGNS`, `byId(id) -> design|null`; `data/ruang.js`: `R`, `ROOM_STYLE`

- [ ] **Step 1:** `git switch -c migrasi-astro`, buat konfigurasi (script `dev`, `build`, `preview`, `test: node --test tests/`; `"type":"module"`), `npm install astro@^7 three@~0.186.0`.
- [ ] **Step 2:** Tulis tes.

```js
// tests/mode.test.js
const aruna = byId("aruna-minimalis"), japandi = byId("kala-japandi");
assert.deepEqual(totalLot(aruna,"samping"), [12,10]);
assert.equal(typeLabel(aruna,"samping"), "72/120");
assert.deepEqual(totalBudget(aruna,"samping"), [36,70]);
assert.deepEqual(totalLot(japandi,"depanbelakang"), [6,24]);
assert.equal(typeLabel(japandi,"depanbelakang"), "72/144");
assert.equal(bedCount(aruna,"samping"), 4);
assert.equal(budgetBucket(aruna,"1"), "hemat");
assert.equal(budgetBucket(japandi,"1"), "menengah");
assert.equal(budgetBucket(byId("senja-tropis"),"1"), "premium");
assert.equal(unitPlacements(aruna,"samping")[1].mirror, true);
assert.equal(DESIGNS.length, 6);

// tests/url.test.js
assert.deepEqual(parseState("?mode=abc&tab=xyz&ruang=x"), {mode:"1",tab:"overview",ruang:null});
assert.deepEqual(parseState("?tab=2d&mode=samping&ruang=2"), {mode:"samping",tab:"2d",ruang:2});
assert.equal(designUrl("/b/","kala-japandi"), "/b/desain/kala-japandi/");
assert.equal(designUrl("/b/","kala-japandi",{tab:"2d",mode:"samping",ruang:2}),
  "/b/desain/kala-japandi/?tab=2d&mode=samping&ruang=2");
```

`designUrl` menghilangkan nilai bawaan (`overview`, `"1"`).

- [ ] **Step 3:** `npm test` gagal (modul belum ada).
- [ ] **Step 4:** Implementasikan modul di atas.
- [ ] **Step 5:** `npm test` lulus. Commit `feat: kerangka astro, data desain, dan fungsi mode`.

### Task 2: Layout dan galeri

**Files:**
- Create: `src/styles/style.css` (salinan `css/style.css` + aturan mode), `src/layouts/Base.astro`, `src/components/{PerMode,PemilihMode,Fasad,KartuDesain}.astro`, `src/lib/fasad.js`, `src/lib/client/{mode,galeri,toast}.js`, `src/pages/index.astro`
- Sumber: `index.html`, `js/halaman.js` (`cardHTML`, `renderHome`), `js/data-desain.js` (`modeIcon`, `modePickerHTML`, `facadeSVG`, `nestedFacade`, `unitTag`)

**Interfaces:**
- Consumes: Task 1.
- Produces: `facadeSVG(d, mode, {label, single}={}) -> string` (id gradien unik per panggilan); `<PerMode let={mode}>` merender slot untuk tiap mode dalam `<div data-m={mode}>`; `client/mode.js`: `getMode()`, `setMode(mode)` (set `data-mode`, `history.replaceState`, tulis `?mode=` ke semua tautan internal, kirim event `document` `"modechange"` dengan `detail.mode`); `toast(msg)`; `Base.astro` prop `title`.

- [ ] **Step 1:** CSS mode: `[data-m]{display:none}` dan `html[data-mode="1"] [data-m="1"]` (serta dua mode lain) `{display:contents}`. `Base.astro` memasang `data-mode` dari query lewat skrip `is:inline` di `<head>` agar tidak berkedip.
- [ ] **Step 2:** Buat komponen dan galeri. Kartu membawa `data-lot`, `data-style`, `data-search`, `data-bucket-1`, `data-bucket-samping`, `data-bucket-depanbelakang`; `galeri.js` hanya menyembunyikan kartu dan memperbarui catatan hasil, label budget, dan keadaan kosong/reset.
- [ ] **Step 3:** `npm run build` sukses; `dist/index.html` memuat 6 kartu.
- [ ] **Step 4:** `npm run dev`, bandingkan dengan `index.html` lama: ketiga mode, keempat filter, reset.
- [ ] **Step 5:** Commit `feat: galeri di astro`.

### Task 3: Halaman Kala Japandi: overview dan denah 2D

**Files:**
- Create: `src/layouts/Desain.astro`, `src/components/{Ringkasan,Denah2D}.astro`, `src/lib/client/{desain,denah-2d}.js`, `src/pages/desain/kala-japandi.astro`
- Sumber: `js/halaman.js` (`detailShell`, `wireCopy`, `configInfoHTML`, `renderOverview`), `js/data-desain.js` (`modeNoteText`), `js/denah-2d.js`

**Interfaces:**
- Consumes: Task 1-2.
- Produces: `<Desain design={d}>` dengan slot `tambahan` (seksi custom di bawah overview); tiga panel `data-panel="overview|2d|3d"`; `client/desain.js` mengatur tab (`pushState`, `popstate`) dan mengirim `"tabchange"`; `mount2D(container, design, {mode, ruang}) -> () => void`.

Halaman desain hanya merangkai, sehingga bisa diubah sendiri-sendiri:

```astro
---
import Desain from "../../layouts/Desain.astro";
import d from "../../lib/data/kala-japandi.js";
---
<Desain design={d} />
```

- [ ] **Step 1:** Overview, tab, pager, salin ringkasan.
- [ ] **Step 2:** `mount2D` dari `render2D`/`planSVG` lama. `ruang` di luar rentang memilih ruangan pertama. Nama berkas unduhan tetap `denah-<id>-<mode>.svg`.
- [ ] **Step 3:** `npm run build` sukses.
- [ ] **Step 4:** Di browser, bandingkan dengan `#/desain/kala-japandi` lama di ketiga mode. Cek `?tab=2d&ruang=2`, `?tab=2d&ruang=99`, tombol Back setelah pindah tab, dan klik ruangan di tabel membuka 2D.
- [ ] **Step 5:** Commit `feat: halaman desain dan denah 2d`.

### Task 4: Aset 3D dan model 3D

**Files:**
- Create: `src/lib/aset-3d/*`, `src/lib/client/model-3d.js`, `src/components/Model3D.astro`
- Test: `tests/aset.test.js`
- Sumber: `js/aset-3d.js`, `js/model-3d.js`

**Interfaces:**
- Produces: `aset-3d/index.js` mengekspor `ASSET_REGISTRY`, `ASSET_ORDER`, `ASSET_CATEGORIES`, `createAsset(id,opts)`, `setAssetOpen(group,t)`, `styleAssets(design)`; `mount3D(container, design, mode) -> () => void`.

- [ ] **Step 1:** Tulis tes.

```js
assert.equal(ASSET_ORDER.length, 31);
for (const id of ASSET_ORDER) assert.ok(createAsset(id, {}).children.length > 0, id);
for (const d of DESIGNS) assert.ok(ASSET_REGISTRY[styleAssets(d).bedMain]);
```

- [ ] **Step 2:** `npm test` gagal. Pecah aset per kategori dengan `import * as THREE from "three"`; urutan registrasi tetap sama. `npm test` lulus.
- [ ] **Step 3:** `mount3D` dari `initThree`; `OrbitControls` dari `three/addons/controls/OrbitControls.js`; fungsi yang dikembalikan menggantikan `threeCleanup`. Dipasang hanya saat tab 3D aktif, dibongkar saat pindah tab atau ganti mode. Pesan "Model 3D tidak dapat dimuat" tetap ada.
- [ ] **Step 4:** Di browser: tiga preset kamera, atap, dinding, furnitur, slider pintu, ketiga mode. Setelah 10 kali pindah tab, `document.querySelectorAll("canvas").length` bernilai 1 dan console bersih.
- [ ] **Step 5:** Commit `feat: aset dan model 3d sebagai modul`.

### Task 5: Lima desain lain, katalog, panduan, tautan lama

**Files:**
- Create: lima `src/pages/desain/<id>.astro`, `src/pages/{aset,panduan}.astro`, `src/lib/client/katalog.js`
- Modify: `src/lib/url.js`, `src/pages/index.astro`
- Test: `tests/url.test.js`
- Sumber: `js/katalog-aset.js`, `js/halaman.js` (`renderGuide`)

**Interfaces:**
- Produces: `legacyUrl(base, hash) -> string|null`. Katalog memakai `/aset/?id=<asetId>` (dulu `#/aset/<id>`).

- [ ] **Step 1:** Tambah tes.

```js
assert.equal(legacyUrl("/b/","#/desain/kala-japandi/3d?mode=samping"),
  "/b/desain/kala-japandi/?tab=3d&mode=samping");
assert.equal(legacyUrl("/b/","#/desain/tidak-ada"), "/b/");
assert.equal(legacyUrl("/b/","#/aset/sofa"), "/b/aset/?id=sofa");
assert.equal(legacyUrl("/b/","#/panduan"), "/b/panduan/");
assert.equal(legacyUrl("/b/","#galeri"), null);
```

- [ ] **Step 2:** `npm test` gagal, implementasikan, lulus. Galeri memanggil `location.replace` bila hasilnya bukan `null`.
- [ ] **Step 3:** Halaman desain, katalog (preview memakai fungsi bongkar yang sama dengan Task 4), panduan.
- [ ] **Step 4:** `npm run build` menghasilkan 9 halaman; cek tiap halaman di browser, termasuk cari, kategori, varian, buka-tutup, teralis.
- [ ] **Step 5:** Commit `feat: semua halaman di astro`.

### Task 6: Deploy dan bersih-bersih

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md`
- Delete: `index.html`, `js/`, `css/`, `vendor/`

- [ ] **Step 1:** Workflow: push ke `main` → `npm ci`, `npm test`, `withastro/action`, `actions/deploy-pages`.
- [ ] **Step 2:** Hapus berkas lama; README berisi struktur baru, cara menjalankan, cara menambah desain (data + halaman + daftar di `data/index.js`).
- [ ] **Step 3:** `npm test && npm run build` sukses; `npm run preview` dibuka di `/design-kpr-subsidi/`, tidak ada permintaan 404.
- [ ] **Step 4:** Commit `chore: deploy pages dan hapus versi lama`. Push, merge, dan mengganti sumber Pages ke "GitHub Actions" menunggu pemilik repo.
