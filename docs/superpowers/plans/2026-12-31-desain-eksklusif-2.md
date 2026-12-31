# Desain eksklusif #2 (Teras Langit) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Satu desain 2 rumah jadi satu, bersebelahan, 2 lantai, dengan tombol pindah lantai dan tangga.

**Architecture:** Sama seperti Teduh Lebar: `src/designs/teras-langit/{data,denah,model,fasad}.js`, didaftarkan di `designs/{client,fasad}.js`. Bagian gambar yang dipakai kedua desain dipindah ke `src/lib/studio/`.

**Tech Stack:** Astro 7, three 0.186.x, JavaScript (ESM), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-31-desain-eksklusif-design.md`

## Global Constraints

- 6 desain lama dan Teduh Lebar tidak berubah tampilannya.
- Lahan 12×10 m, muka bangunan 3 m dari jalan, koordinat seperti Teduh Lebar.
- Denah dan 3D membaca `data.js` yang sama. Teks bahasa Indonesia, tanpa perkiraan biaya.
- Berhenti setelah desain ini.

## Review Focus

- `?ruang=<indeks ruangan lantai 2>`: denah langsung membuka lantai 2 (Task 2).
- Ganti lantai lalu klik ruangan/area: pilihan tetap di lantai yang tampil (Task 3).
- Tombol lantai di 3D bersama tombol Atap dan tampilan kamera: tidak ada lantai 2 melayang atau atap tertinggal (Task 3).
- Pintu dan tangga tidak terhalang perabot di kedua lantai (Task 2).
- Unduh SVG: berkas berisi lantai yang tampil, namanya menyebut lantai (Task 3).

---

### Task 1: Alat studio untuk dua desain

**Files:**
- Create: `src/lib/studio/{tangga,dinding-svg,aset}.js`
- Modify: `src/lib/studio/geometri.js`, `src/designs/teduh-lebar/{denah,model}.js`
- Test: `tests/studio.test.js`

**Interfaces (Produces):**
- `tangga.js`: `anakTangga({x,y,w,d,tinggi,jumlah}) -> {x,y,w,d,z}[]` tangga U: naik ke belakang di lajur kiri, bordes di belakang, turun ke depan di lajur kanan; `z` = tinggi permukaan pijakan
- `dinding-svg.js`: `dindingSVG(rooms, bukaan, Y) -> string` (dipindah dari `teduh-lebar/denah.js`)
- `aset.js`: `pasangAset(parent,id,x,y,z,putar,opsi)`, `TINGGI_BUKAAN`, `SUDUT` (dipindah dari `teduh-lebar/model.js`)

- [ ] **Step 1:** Tes: `anakTangga({x:0,y:0,w:2.2,d:2.6,tinggi:3,jumlah:16})` menghasilkan 16 pijakan, `z` naik ketat, pijakan terakhir `z === 3`, semua di dalam kotak.
- [ ] **Step 2:** Gagal, implementasikan, lulus. Pindahkan kode bersama; Teduh Lebar tetap sama (bandingkan di browser).
- [ ] **Step 3:** Commit `refactor: alat gambar bersama dan tangga`.

### Task 2: Data Teras Langit

**Files:**
- Create: `src/designs/teras-langit/data.js`
- Modify: `src/lib/rumah.js`, `src/lib/data/{index,ruang}.js`
- Test: `tests/teras-langit.test.js`, `tests/rumah.test.js` (8 desain)

**Interfaces:**
- Produces: `letakRuang(d, i) -> {lantai, ruang} | null` di `rumah.js`; `lantai[n] = { nama, rooms, bukaan, perabot, luar }`; `ROOM_STYLE.stair`.

**Data** (`id:"teras-langit"`, `name:"Teras Langit"`, `style:"Modern Tropis"`, `gayaAset:"Japandi"`, `lot:[12,10]`, `bangunan:[12,6]`, `rumah:2`):

| Lantai | Ruangan | type | x | y | w | d |
|---|---|---|---|---|---|---|
| 1 | Ruang Tamu | living | 0 | 0 | 4.4 | 3.4 |
| 1 | Dapur & Makan | kitchen | 0 | 3.4 | 4.4 | 2.6 |
| 1 | Ruang Keluarga | family | 4.4 | 0 | 4 | 3.4 |
| 1 | Tangga | stair | 4.4 | 3.4 | 2.2 | 2.6 |
| 1 | Kamar Mandi | bath | 6.6 | 3.4 | 1.8 | 2.6 |
| 1 | Kamar Orang Tua | bed1 | 8.4 | 0 | 3.6 | 4 |
| 1 | Area Cuci | laundry | 8.4 | 4 | 3.6 | 2 |
| 2 | Kamar Tidur Utama | bed1 | 0 | 0 | 4.4 | 3.8 |
| 2 | Kamar Mandi Utama | bath | 0 | 3.8 | 2.4 | 2.2 |
| 2 | Ruang Kerja | work | 2.4 | 3.8 | 2 | 2.2 |
| 2 | Ruang Santai | family | 4.4 | 1.4 | 4 | 2 |
| 2 | Tangga | stair | 4.4 | 3.4 | 2.2 | 2.6 |
| 2 | Kamar Mandi Anak | bath | 6.6 | 3.4 | 1.8 | 2.6 |
| 2 | Kamar Anak 1 | bed2 | 8.4 | 0 | 3.6 | 3 |
| 2 | Kamar Anak 2 | bed2 | 8.4 | 3 | 3.6 | 3 |

Lantai 2 punya balkon (area luar) di x 4.4, y 0, 4×1,4 m.

- [ ] **Step 1:** Tes per lantai: tidak tumpang tindih, di dalam bangunan, bukaan pada dinding, pintu bebas perabot, jendela tidak tertutup kabinet (pakai tes Teduh Lebar). Tambah: `tipe(d) === "138/120"`, `bedCount === 4`, `roomCount "bath" === 3`, tangga lantai 1 dan 2 di posisi sama, `letakRuang(d,7)` = lantai 1 (indeks 0-basis) ruang 0, `letakRuang(d,99) === null`.
- [ ] **Step 2:** Gagal, tulis data, lulus. Commit `feat: data Teras Langit`.

### Task 3: Denah, 3D, fasad

**Files:**
- Create: `src/designs/teras-langit/{denah,model,fasad}.js`, `src/pages/desain/teras-langit.astro`
- Modify: `src/designs/{client,fasad}.js`, `src/components/Ringkasan.astro` (baris total menyebut jumlah lantai), `README.md`

**Interfaces:** Consumes: Task 1-2.

**Ciri visual:** dua massa bergunungan pelana menghadap jalan mengapit balkon tengah berpagar kayu; lantai 1 bata terakota, lantai 2 putih; atap arang. Carport di kanan, taman di kiri.

- [ ] **Step 1:** Denah: tombol "Lantai 1" / "Lantai 2"; lantai awal dari `letakRuang`.
- [ ] **Step 2:** 3D: tombol "Semua", "Lantai 1", "Lantai 2"; "Lantai 1" menyembunyikan lantai 2 dan atap, "Lantai 2" menyembunyikan atap; tampilan interior memotong dinding depan; tangga dari `anakTangga`; lubang lantai di atas tangga.
- [ ] **Step 3:** `npm test && npm run build`; di browser: tiga tab, kedua lantai, `?tab=2d&ruang=12`, filter "2 lantai", console bersih. Commit `feat: desain Teras Langit`.
