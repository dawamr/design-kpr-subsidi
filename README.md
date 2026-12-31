# Galeri Desain Rumah KPR Subsidi

Galeri desain rumah KPR subsidi (tipe 36) untuk inspirasi dan referensi, dibangun dengan Astro.

## Isi

- 6 desain: Minimalis, Japandi, Tropis Modern, Industrial, Skandinavia, Klasik Modern (lahan 36/60 dan 36/72), dengan filter tipe lahan, gaya, budget renovasi, dan pencarian.
- Halaman per desain: **Overview**, **Denah 2D** (SVG interaktif), dan **Model 3D** (Three.js). Denah dan model digenerate dari satu data yang sama.
- Mode **1 Rumah**, **2 Rumah Sampingan**, dan **2 Rumah Depan–Belakang**.
- Katalog **Aset 3D**: 31 aset prosedural dengan preview interaktif dan varian warna.

## Menjalankan

Perlu Node 22.23.4 atau lebih baru.

```bash
npm install
```

```bash
npm run dev
```

Lalu buka alamat yang ditampilkan, di bawah path `/design-kpr-subsidi/`. Perintah lain: `npm test`, `npm run build`, `npm run preview`.

## Struktur

```text
src/pages/             satu berkas per halaman; desain/<id>.astro per desain
src/layouts/           Base (topbar) dan Desain (kerangka halaman desain)
src/components/        kartu, pemilih mode, fasad, ringkasan, denah
src/lib/data/          satu berkas data per desain + index.js (urutan)
src/lib/               perhitungan mode, URL, fasad SVG, teks ringkasan
src/lib/client/        JavaScript browser: tab, denah 2D, model 3D, filter, katalog
src/lib/aset-3d/       library aset 3D
tests/                 tes perhitungan mode, URL, dan aset
```

## Mengkustom halaman desain

Tiap desain punya berkas sendiri di `src/pages/desain/`. Isi slot `tambahan` untuk menambah seksi di bawah overview halaman itu saja:

```astro
<Desain design={d}>
  <section slot="tambahan" class="section">Konten khusus desain ini</section>
</Desain>
```

## Menambah desain

1. Buat `src/lib/data/<id>.js` (salin salah satu yang ada).
2. Daftarkan di `src/lib/data/index.js`.
3. Buat `src/pages/desain/<id>.astro`.

Gaya baru juga perlu entri di `src/lib/aset-3d/gaya.js`. Tes `enam desain dengan urutan tetap` di `tests/mode.test.js` perlu ikut diperbarui.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml`. Di GitHub, Settings → Pages → Source harus diset ke **GitHub Actions**.
