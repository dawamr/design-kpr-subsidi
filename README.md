# Galeri Desain Rumah KPR Subsidi

Galeri desain rumah KPR subsidi (tipe 36) untuk inspirasi dan referensi, dibangun dengan Astro.

## Isi

- 6 desain 1 rumah tipe 36: Minimalis, Japandi, Tropis Modern, Industrial, Skandinavia, Klasik Modern (lahan 36/60 dan 36/72). Aruna Minimalis, Kala Japandi, Senja Tropis, Batu Industrial, dan Lumi Skandinavia sudah digambar ulang sebagai desain eksklusif. Selain itu ada Teduh Lebar (2 rumah jadi satu, 1 lantai, 72/120) dan Teras Langit (2 rumah jadi satu, 2 lantai, 138/120) di `src/designs/`. Galeri bisa disaring menurut jumlah rumah, jumlah lantai, tipe lahan, gaya, dan kata kunci.
- Halaman per desain: **Overview**, **Denah 2D** (SVG interaktif), dan **Model 3D** (Three.js). Denah dan model digenerate dari satu data yang sama.
- Katalog **Aset 3D**: 32 aset prosedural dengan preview interaktif dan varian warna.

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
src/components/        kartu, fasad, ringkasan, denah
src/lib/data/          data desain lama + index.js (urutan)
src/designs/           desain eksklusif: data, model 3D, fasad per desain
src/lib/studio/        alat gambar bersama untuk desain eksklusif (denah dan model satu lantai)
src/lib/               URL, fasad SVG, helper
src/lib/client/        JavaScript browser: tab, denah 2D, model 3D, filter, katalog
src/lib/aset-3d/       library aset 3D
tests/                 tes data, URL, dan aset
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

Gaya baru juga perlu entri di `src/lib/aset-3d/gaya.js`. Tes `delapan desain dengan urutan tetap` di `tests/rumah.test.js` perlu ikut diperbarui.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml`. Di GitHub, Settings → Pages → Source harus diset ke **GitHub Actions**.
