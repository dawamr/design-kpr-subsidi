# Rancangan: desain eksklusif 2 lantai dan 2 rumah jadi satu

## Tujuan

Proyek hobi. Selain 6 desain 1 rumah 1 lantai, tambahkan desain 2 lantai dan desain 2 rumah jadi satu. Tiap desain baru digambar sendiri agar terasa eksklusif, dengan komponen dan aset 3D tetap dipakai ulang.

"2 rumah jadi satu" = satu rumah utuh di lahan gabungan dua unit, dirancang dari awal (satu ruang tamu, satu dapur), bukan cerminan.

**Sasaran**

- Denah, model 3D, dan fasad tiap desain baru bebas bentuk dan tidak terikat mesin 6×6 m yang ada.
- Galeri bisa disaring menurut jumlah lantai (1 / 2) dan jumlah rumah (1 / 2 jadi satu).

**Di luar lingkup:** perkiraan biaya, mode cermin 2 rumah, mengubah tampilan 6 desain lama, editor denah.

**Gagal kalau:** desain baru terlihat seperti desain lama yang diperbesar atau digandakan, denah 2D tidak cocok dengan model 3D, atau mengubah satu desain memaksa mengubah desain lain.

## Jenis desain baru

Satu contoh tiap jenis, dikerjakan dan dinilai satu per satu sesuai urutan ini.

| # | Jenis | Lahan |
|---|---|---|
| 1 | 2 rumah jadi satu, bersebelahan, 1 lantai | 12×10 m |
| 2 | 2 rumah jadi satu, bersebelahan, 2 lantai | 12×10 m |
| 3 | 2 rumah jadi satu, depan–belakang, 1 lantai | 6×20 m |
| 4 | 2 rumah jadi satu, depan–belakang, 2 lantai | 6×20 m |
| 5 | 1 rumah, 2 lantai | 6×10 m |

Pekerjaan berhenti setelah nomor 1 sampai pemilik menilainya.

## Pendekatan

| Pilihan | Untung | Rugi |
|---|---|---|
| A. Mesin denah dibuat umum | Desain baru cukup data | Bentuk terbatas kotak, antar desain mirip |
| **B. Tiap desain digambar sendiri (dipilih pemilik)** | Bentuk bebas, eksklusif | Tiap desain jauh lebih lama |

## Susunan

```text
src/designs/<id>/
  data.js      nama, deskripsi, lahan, jumlah lantai, ruangan per lantai (koordinat)
  denah.js     gambar SVG khusus desain ini
  model.js     adegan 3D khusus desain ini
  fasad.js     ilustrasi fasad khusus desain ini
src/lib/studio/  alat bersama: panggung 3D (lampu, kamera, kontrol, bongkar),
                 dinding/bukaan/tangga, label dan dimensi SVG
src/lib/aset-3d/ tetap dipakai ulang
src/pages/desain/<id>.astro
```

- Halaman, tab, salin ringkasan, dan pager sama dengan desain lama.
- Denah dan model membaca koordinat dari `data.js` desain itu, supaya keduanya cocok.
- Desain 2 lantai punya tombol "Lantai 1 / Lantai 2" di denah dan model 3D.
- Desain lama tetap memakai mesin yang ada.

## Isi contoh nomor 1

Lahan 12×10 m, bangunan sekitar 12×6 m. Anggapan: 3 kamar tidur, 2 kamar mandi (satu di kamar utama), ruang tamu dan keluarga menyatu, dapur dan makan, area cuci, carport, taman, teras.

## Anggapan untuk nomor 3 dan 4

Lahan 6×20 m hanya punya jalan di satu ujung (depan); ujung belakang jadi halaman tertutup. Belum menghalangi nomor 1.

## Pemeriksaan

- Build dan tes lulus.
- Tes: ruangan dalam satu lantai tidak saling tumpang tindih dan tidak keluar dari lahan.
- Dilihat di browser: denah dan 3D cocok, tidak ada error.

## Diserahkan ke pelaksana

Gaya visual dan nama tiap desain, ukuran tiap ruangan, pembagian fungsi di `studio/`.
