# Desain eksklusif #1 (Teduh Lebar) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Satu desain 2 rumah jadi satu, bersebelahan, 1 lantai, dengan denah, 3D, dan fasad yang digambar khusus.

**Architecture:** Desain eksklusif tinggal di `src/designs/<id>/`; data ikut daftar `DESIGNS`, sedangkan `mount2D`, `mount3D`, dan fasadnya menggantikan mesin lama untuk id itu saja. Alat dasar bersama di `src/lib/studio/`.

**Tech Stack:** Astro 7, three 0.186.x, JavaScript (ESM), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-31-desain-eksklusif-design.md`

## Global Constraints

- Tampilan dan perilaku 6 desain lama tidak berubah.
- Tanpa perkiraan biaya. Teks bahasa Indonesia.
- Denah dan 3D membaca koordinat ruangan dari `data.js` yang sama.
- Koordinat meter; `x` dari kiri lahan, `y` dari muka bangunan ke belakang; muka bangunan 3 m dari jalan.
- Tombol lantai dan tangga tidak dikerjakan di rencana ini (desain #2).
- Berhenti setelah desain #1.

## Review Focus

- Filter yang tidak cocok dengan desain mana pun (mis. lahan 36/60 + 2 rumah): muncul keadaan kosong dan reset memulihkan (Task 1).
- Filter lama tersimpan di `sessionStorage` tanpa kunci baru: bawaan "semua" (Task 1).
- Bolak-balik tab 3D desain lama dan baru: hanya satu canvas (Task 3).
- `?ruang=99` pada desain baru: ruangan pertama (Task 3).
- WebGL tidak tersedia: pesan pengganti, bukan halaman rusak (Task 2).

---

### Task 1: Bentuk data dan galeri

**Files:**
- Modify: `src/lib/rumah.js`, `src/components/{KartuDesain,Ringkasan}.astro`, `src/lib/client/{desain,galeri}.js`, `src/pages/index.astro`, `src/layouts/Desain.astro`
- Test: `tests/rumah.test.js`

**Interfaces (Produces):** di `rumah.js`
- `ruangan(d) -> Room[]` (`d.lantai?.flatMap(l => l.rooms) ?? d.rooms`)
- `jumlahRumah(d)` (`d.rumah ?? 1`), `jumlahLantai(d)` (`d.lantai?.length ?? 1`)
- `luasBangunan(d)` (jumlah `w*d` semua ruangan, dibulatkan), `tipe(d)` (`"<luasBangunan>/<lahan>"`)
- `roomCount`, `bedCount` memakai `ruangan(d)`

- [ ] **Step 1:** Tes (objek contoh di dalam tes, bukan desain asli).

```js
const d = { lot: [12, 10], rumah: 2, lantai: [{ rooms: [R("A","bed1",0,0,12,3), R("B","bath",0,3,12,3)] }] };
assert.equal(jumlahRumah(d), 2);
assert.equal(jumlahLantai(d), 1);
assert.equal(luasBangunan(d), 72);
assert.equal(tipe(d), "72/120");
assert.equal(bedCount(d), 1);
for (const lama of DESIGNS.slice(0, 6)) assert.equal(tipe(lama), lotLabel(lama), lama.id);
```

- [ ] **Step 2:** `npm test` gagal, implementasikan, lulus.
- [ ] **Step 3:** Kartu, ringkasan, pager, dan salin ringkasan memakai helper di atas (bukan `36` dan `lotLabel` tetap). Baris total: `"<w>×<d> m"` bangunan, dari `d.bangunan ?? [6,6]`.
- [ ] **Step 4:** Filter baru `#f-rumah` ("Semua", "1 rumah", "2 rumah jadi satu") dan `#f-lantai` ("Semua", "1 lantai", "2 lantai"); kartu membawa `data-rumah`, `data-lantai`. Opsi tipe lahan dibangun dari `tipe(d)` semua desain.
- [ ] **Step 5:** `npm run build`; di browser cek filter dan reset. Commit `feat: data jumlah rumah dan lantai, filter galeri`.

### Task 2: Alat studio

**Files:**
- Create: `src/lib/studio/{geometri,panggung,bangun,svg}.js`
- Test: `tests/studio.test.js`

**Interfaces (Produces):**
- `geometri.js`: `tumpang(rooms) -> [namaA, namaB][]`; `diLuar(rooms, [lebar, dalam]) -> nama[]`; `potongDinding(panjang, tinggi, bukaan:{pos,lebar,bawah,tinggi}[]) -> {u0,u1,v0,v1}[]` (`pos` = titik tengah bukaan)
- `panggung.js`: `buatPanggung(stage, {target, posisi, jarak:[min,max]}) -> {scene, keView(posisi,target), bongkar()} | null` (null bila WebGL gagal)
- `bangun.js`: `kotak(parent,w,h,d,warna,x,y,z)`, `dinding(parent,{dari:[x,z],ke:[x,z],tinggi,tebal,warna,bukaan})`
- `svg.js`: `ruang({x,y,w,d,isi,pilih,kunci,label,sub}) -> string`, `dimensi(x1,y1,x2,y2,teks) -> string`

- [ ] **Step 1:** Tes.

```js
assert.deepEqual(tumpang([R("A","living",0,0,2,2), R("B","bath",2,0,2,2)]), []);
assert.deepEqual(tumpang([R("A","living",0,0,2,2), R("B","bath",1,1,2,2)]), [["A","B"]]);
assert.deepEqual(diLuar([R("A","living",11,0,2,2)], [12,6]), ["A"]);
assert.deepEqual(potongDinding(4, 3, []), [{u0:0,u1:4,v0:0,v1:3}]);
assert.deepEqual(potongDinding(4, 3, [{pos:2,lebar:1,bawah:0,tinggi:2}]),
  [{u0:0,u1:1.5,v0:0,v1:3},{u0:1.5,u1:2.5,v0:2,v1:3},{u0:2.5,u1:4,v0:0,v1:3}]);
```

- [ ] **Step 2:** Gagal, implementasikan, lulus. `panggung.js` mengikuti pengaturan renderer, lampu, dan bongkar (termasuk `forceContextLoss`) di `src/lib/client/model-3d.js`.
- [ ] **Step 3:** Commit `feat: alat studio untuk desain eksklusif`.

### Task 3: Teduh Lebar

**Files:**
- Create: `src/designs/teduh-lebar/{data,denah,model,fasad}.js`, `src/designs/{fasad,client}.js`, `src/pages/desain/teduh-lebar.astro`
- Modify: `src/lib/data/index.js`, `src/layouts/Desain.astro`, `src/lib/client/desain.js`, `src/components/{KartuDesain,Ringkasan,Fasad}.astro`
- Test: `tests/teduh-lebar.test.js`, `tests/rumah.test.js` (daftar menjadi 7 id)

**Interfaces:**
- Consumes: Task 1-2.
- Produces: `designs/client.js`: `KHUSUS[id] = { mount2D(panel,d,{ruang}) -> cleanup, mount3D(panel,d) -> cleanup }`; `designs/fasad.js`: `FASAD[id](d,{label}) -> svg string` (`Fasad.astro` jatuh ke `facadeSVG`).

**Data** (`id:"teduh-lebar"`, `name:"Teduh Lebar"`, `style:"Tropis Kontemporer"`, `gayaAset:"Tropis Modern"`, `lot:[12,10]`, `bangunan:[12,6]`, `rumah:2`, satu lantai):

| Ruangan | type | x | y | w | d |
|---|---|---|---|---|---|
| Kamar Tidur Utama | bed1 | 0 | 0 | 4 | 3.8 |
| Kamar Mandi Utama | bath | 0 | 3.8 | 2 | 2.2 |
| Ruang Kerja | work | 2 | 3.8 | 2 | 2.2 |
| Ruang Tamu & Keluarga | living | 4 | 0 | 4.4 | 3.6 |
| Dapur & Makan | kitchen | 4 | 3.6 | 4.4 | 2.4 |
| Kamar Tidur 2 | bed2 | 8.4 | 0 | 3.6 | 2.4 |
| Kamar Tidur 3 | bed2 | 8.4 | 2.4 | 3.6 | 2.2 |
| Kamar Mandi | bath | 8.4 | 4.6 | 2 | 1.4 |
| Area Cuci | laundry | 10.4 | 4.6 | 1.6 | 1.4 |

**Ciri visual** (dipakai fasad dan 3D): satu atap pelana rendah membentang 12 m, teras tengah menjorok dengan pintu kupu tarung, bidang roster di depan kamar utama, carport di kanan, taman di kiri, warna dinding `#f4efe4`, atap `#4b3a32`, aksen `#a5633a`.

- [ ] **Step 1:** Tes.

```js
const d = byId("teduh-lebar");
assert.deepEqual(tumpang(ruangan(d)), []);
assert.deepEqual(diLuar(ruangan(d), d.bangunan), []);
assert.equal(tipe(d), "72/120");
assert.equal(bedCount(d), 3);
assert.equal(roomCount(d, "bath"), 2);
assert.equal(jumlahRumah(d), 2);
```

- [ ] **Step 2:** Gagal, tulis `data.js` dan daftarkan, lulus.
- [ ] **Step 3:** `fasad.js` dan `denah.js` (toolbar Dimensi, Furnitur, Unduh SVG; klik ruangan; panel info), sambungkan lewat `KHUSUS` dan `FASAD`.
- [ ] **Step 4:** `model.js` (preset Fasad, Interior, Dari Atas; toggle Atap dan Furnitur; slider pintu), memakai `createAsset`.
- [ ] **Step 5:** `npm test && npm run build`. Di browser: tiga tab, klik ruangan, `?tab=2d&ruang=99`, 10 kali bolak-balik tab 3D (1 canvas), bandingkan posisi ruangan denah dengan 3D tampak atas, console bersih.
- [ ] **Step 6:** Commit `feat: desain Teduh Lebar`.
