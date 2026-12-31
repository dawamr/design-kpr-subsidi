# Galeri Desain Rumah KPR Subsidi

Landing page galeri desain rumah KPR subsidi (tipe 36) untuk inspirasi dan referensi.

## Isi

- 6 desain contoh: Minimalis, Japandi, Tropis Modern, Industrial, Skandinavia, Klasik Modern (lahan 36/60 dan 36/72), dengan filter tipe lahan, gaya, budget renovasi, dan pencarian.
- Halaman per desain: **Overview**, **Denah 2D** (SVG interaktif — klik ruangan untuk ukuran dan luas, toggle dimensi dan furnitur), dan **Model 3D** (Three.js, gaya dollhouse, preset Fasad / Interior / Dari Atas). Denah dan model digenerate dari satu data yang sama per desain.
- Mode **1 Rumah**, **2 Rumah Sampingan**, dan **2 Rumah Depan–Belakang** untuk skenario mengambil KPR dua rumah, lengkap dengan perhitungan gabungan lahan/bangunan dan catatan akses unit belakang.
- Library **Aset 3D reusable**: 31 aset prosedural berparameter (kasur, jendela, pintu, dan furnitur interior lain) dengan katalog, preview 3D interaktif, dan varian warna.

## Struktur proyek

```text
index.html            Kerangka halaman + urutan muat script
css/style.css         Semua styling
js/data-desain.js     Data desain (sumber tunggal 2D & 3D), mode 1/2 rumah, helper, fasad prosedural
js/halaman.js         Galeri (home), panduan, detail/overview per desain
js/denah-2d.js        Denah 2D interaktif (SVG)
js/aset-3d.js         Library aset 3D reusable: kasur, jendela, pintu, furnitur, dapur & kamar mandi
js/model-3d.js        Model 3D rumah (Three.js)
js/katalog-aset.js    Halaman katalog aset 3D
js/app.js             Router hash + klik tautan internal (dimuat terakhir)
vendor/three.min.js   Three.js (vendored, tanpa CDN)
```

File JS adalah script klasik yang berbagi scope global, jadi **urutan muat di `index.html` penting** — jangan diacak. Menambah desain baru cukup menambah satu objek di `DESIGNS` pada `js/data-desain.js`; denah 2D dan model 3D-nya tergenerate otomatis dari daftar `rooms`.

## Cara menjalankan

Tanpa build step. Buka `index.html` langsung di browser, atau sajikan folder ini dengan static server apa pun (mis. `python3 -m http.server`). Hanya font yang dimuat dari Google Fonts, dan halaman tetap jalan tanpa koneksi dengan font fallback.

Untuk GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
