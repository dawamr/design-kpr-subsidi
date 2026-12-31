# Rancangan: migrasi ke Astro

## Tujuan

Proyek hobi. Tiap halaman desain dikerjakan custom, sementara komponen dan aset 3D tetap dipakai ulang di semua halaman.

**Sasaran**

- Setiap desain punya berkas halaman sendiri yang bebas diubah.
- Bagian standar (kartu, pemilih mode, tab, denah 2D, model 3D, ringkasan) menjadi komponen bersama.
- Semua fitur yang ada sekarang tetap jalan: 6 desain, 3 mode unit, filter galeri, denah 2D, model 3D, katalog 31 aset, panduan, salin ringkasan, unduh SVG.

**Di luar lingkup:** desain atau fitur baru, perubahan tampilan, backend, React, TypeScript.

**Gagal kalau:** ada fitur yang hilang, atau mengubah satu halaman desain memaksa mengubah halaman lain.

## Pendekatan

| Pilihan | Untung | Rugi |
|---|---|---|
| **Astro (dipilih)** | Satu berkas per halaman, komponen bersama, hasil statis | Ada build step |
| Vite tanpa framework | Perubahan paling kecil | Halaman custom tetap dirakit dari string HTML |
| TanStack Start | Siap untuk server dan data | Tampilan ditulis ulang ke React, kemampuan servernya tidak dipakai |

## Struktur

```text
src/
  layouts/Base.astro        topbar, font, CSS global, toast
  layouts/Desain.astro      kepala halaman, pemilih mode, tab, pager, footer
  components/               KartuDesain, PemilihMode, Fasad, Ringkasan, Denah2D, Model3D
  lib/data/<id>.js          satu berkas data per desain
  lib/data/index.js         daftar dan urutan desain
  lib/                      mode unit, helper, fasad SVG (fungsi murni)
  lib/client/               denah 2D, model 3D, filter galeri, katalog
  lib/aset-3d/              aset dipecah per kategori + registry
  pages/index.astro
  pages/aset.astro
  pages/panduan.astro
  pages/desain/<id>.astro   satu berkas per desain
```

## Keputusan

- **URL:** `/desain/<id>/?tab=2d&mode=samping&ruang=2`. Id desain tidak berubah. Tab tetap dalam satu halaman, jadi seksi custom tidak perlu dibagi ke tiga berkas.
- **Mode unit:** hampir semua isi berubah mengikuti mode. Bagian teks dan fasad dirender saat build untuk ketiga mode, lalu CSS menampilkan yang aktif. Denah 2D dan model 3D tetap digambar di browser. Mode terbawa antarhalaman lewat `?mode=`.
- **Fungsi:** variabel global `unitMode` diganti parameter, supaya fungsi yang sama bisa dipakai saat build dan di browser.
- **Three.js:** paket npm versi 0.186.x (sama dengan `vendor/`), `vendor/` dihapus.
- **CSS:** `style.css` tetap global. Gaya khusus satu desain ditulis di berkas halamannya.
- **Tautan lama `#/...`:** halaman utama mengalihkannya ke URL baru.
- **Hosting:** GitHub Pages lewat GitHub Actions, base path `/design-kpr-subsidi/`. Sumber Pages di Settings perlu diganti ke "GitHub Actions" (dilakukan pemilik repo).

## Asumsi yang perlu dikonfirmasi

- Situs hanya perlu jalan di browser biasa lewat GitHub Pages atau server lokal, tidak di dalam panel/iframe. Penanganan klik khusus di router lama dibuang.
- Membuka `index.html` langsung dari folder (`file://`) tidak lagi didukung.

## Urutan pengerjaan

Di branch terpisah; `main` tidak berubah sampai selesai.

1. Kerangka Astro, data, dan galeri.
2. Satu desain lengkap (`kala-japandi`): overview, 2D, 3D.
3. Lima desain lain.
4. Katalog aset, panduan, pengalihan tautan lama.
5. Deploy, hapus berkas lama, perbarui README.

## Pemeriksaan

- `astro build` sukses.
- Tes unit untuk perhitungan mode (lahan, tipe, budget, jumlah kamar).
- Bandingkan versi lama dan baru di browser untuk tiap halaman dan ketiga mode.

## Diserahkan ke pelaksana

Pembagian detail modul, nama fungsi, dan pemecahan berkas aset.
