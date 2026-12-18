# PustakaILHAM — Website Informasi dan Ulasan Buku

## Identitas Mahasiswa
- **Nama:** [Ilham Iqliluddin Ramadhan]
- **NIM:** [241091700442]
- **Kelas:** 05SISE001 SI
- **Nomor Absensi:** 10
- **Tema Proyek:** Tema 10 — Website Informasi dan Ulasan Buku
## Link Video Penjelasan Website Informasi dan Ulasan Buku
**LINK VIDEO** https://drive.google.com/drive/folders/1_HezNHv2mYikRxJHewqmx-n2Bf2Ub9rx?usp=sharing
**LINK GITHUB** https://ilhamjr748-ops.github.io/Ulasan-Buku_Ilham-Iqliluddin-Ramadhan/

## Deskripsi & Tujuan Pengembangan
**PustakaILHAM** adalah aplikasi web interaktif bertema *Full Thick Claymorphism* yang dirancang untuk membantu pembaca menemukan informasi katalog buku (judul, penulis, kategori, rating, dan sinopsis) sekaligus memberikan penilaian serta ulasan pembaca secara langsung.

## Daftar Fitur Utama
1. **Halaman Utama & Navigasi Semantik**: Menggunakan struktur HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
2. **Katalog Buku & Pencarian Real-Time**: Menampilkan koleksi buku dengan fitur filter kategori dan pencarian judul/penulis.
3. **Panel Detail Buku Interaktif**: Menampilkan detail lengkap dan sampul buku menggunakan animasi jQuery `.slideDown()` dan `.slideUp()`.
4. **Formulir Penilaian & Ulasan Buku**: Dilengkapi validasi JavaScript untuk kolom wajib, format email, dan nomor telepon (10–13 digit).
5. **Pengelolaan Data Ulasan (`localStorage`)**: Menyimpan, memfilter, dan menghapus ulasan pembaca secara dinamis.
6. **Integrasi AJAX (`$.ajax()`)**: Memuat koleksi buku tambahan dari file `buku.json` tanpa memuat ulang halaman (*no page reload*).

## Teknologi yang Digunakan
- HTML5 Semantik
- CSS3 (Responsive Grid, Flexbox, Custom Properties, Thick Claymorphism UI)
- JavaScript ES6 (DOM Manipulation, Array, Looping `for`, `continue`, `break`, Event Handling, `localStorage`)
- jQuery 3.7.1 (CDN)
- AJAX & JSON (`buku.json`)

## Struktur Folder Proyek
```text
PustakaILHAM/
├── index.html
├── style.css
├── script.js
├── buku.json
└── README.md
```
