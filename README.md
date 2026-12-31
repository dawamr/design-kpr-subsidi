# Galeri Desain Rumah KPR Subsidi

Landing page galeri desain rumah KPR subsidi (tipe 36) untuk inspirasi dan referensi.

## Isi

- 6 desain contoh: Minimalis, Japandi, Tropis Modern, Industrial, Skandinavia, Klasik Modern (lahan 36/60 dan 36/72), dengan filter tipe lahan, gaya, budget renovasi, dan pencarian.
- Halaman per desain: **Overview**, **Denah 2D** (SVG interaktif — klik ruangan untuk ukuran dan luas, toggle dimensi dan furnitur), dan **Model 3D** (Three.js, gaya dollhouse, preset Fasad / Interior / Dari Atas). Denah dan model digenerate dari satu data yang sama per desain.
- Mode **1 Rumah**, **2 Rumah Sampingan**, dan **2 Rumah Depan–Belakang** untuk skenario mengambil KPR dua rumah, lengkap dengan perhitungan gabungan lahan/bangunan dan catatan akses unit belakang.
- Library **Aset 3D reusable**: 31 aset prosedural berparameter (kasur, jendela, pintu, dan furnitur interior lain) dengan katalog, preview 3D interaktif, dan varian warna.

## Cara menjalankan

Satu file statis, tanpa build step. Buka `index.html` langsung di browser, atau sajikan folder ini dengan static server apa pun. Semua aset (termasuk Three.js) sudah ter-inline di `index.html`; hanya font yang dimuat dari Google Fonts, dan halaman tetap jalan tanpa koneksi dengan font fallback.

Untuk GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.
