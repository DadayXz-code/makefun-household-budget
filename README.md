# RumahKita — best-household-budget-site-20261126-1457 entry

[![best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/DadayXz-code/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/DadayXz-code/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_campaign=best-household-budget-site-20261126-1457)

**RumahKita** adalah situs anggaran rumah tangga untuk keluarga fiktif **Keluarga Hartono** (Budi, Sari, Raka, dan Nisa) di bulan **November 2026**. Semua angka di situs ini saling menjumlah dan dihitung dari transaksi yang tercatat — bukan angka hiasan:

- **Pemasukan Rp 14.000.000** — gaji Budi Rp 9.000.000, gaji Sari Rp 3.000.000, les privat Rp 1.200.000, jualan kue Rp 800.000.
- **Pengeluaran Rp 5.550.000** — 28 transaksi di 9 pos belanja (dapur, listrik & air, internet, transportasi, sekolah, kesehatan, hiburan, cicilan motor, lain-lain).
- **Sisa Rp 8.450.000** — semuanya dialokasikan ke empat tujuan menabung (dana darurat, pendidikan anak, renovasi dapur, liburan keluarga) dan dana cadangan.

## Lima halaman, semua berfungsi

| Halaman | Isi |
| --- | --- |
| **Dashboard** | Ringkasan pemasukan, pengeluaran, dan sisa; donat pembagian belanja; pos anggaran yang paling terpakai; 5 transaksi terakhir; ringkasan tujuan. |
| **Transaksi** | 34 transaksi November 2026; saring berdasarkan jenis, pos, atau kata kunci; tambah transaksi baru dan total langsung berubah. |
| **Anggaran** | 9 pos dengan batas, terpakai, sisa, dan status (Aman / Hampir habis / Pas / Lewat batas); ubah angka batas dan bilah menyesuaikan. |
| **Tujuan** | 4 tujuan menabung dengan progres ke target; tombol “+ Tambah Rp 100.000” menggerakkan bilah; alokasi sisa bulan ini yang jumlahnya pas Rp 8.450.000. |
| **Laporan** | November vs Oktober 2026 (pemasukan, pengeluaran, sisa, tingkat tabungan), hal yang berjalan baik, hal yang perlu dijaga, dan tombol cetak. |

## Menjalankan

```sh
node serve.ts        # buka http://localhost:8080
```

Situs ini statis dan luring: semua berkas ada di `app/` (HTML, CSS, dan modul JavaScript), tanpa permintaan jaringan apa pun. Tata letaknya menyesuaikan layar HP.

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, pustaka standar saja) menyalin `app/` dan `screenshots/` ke direktori keluaran lalu menulis `dossier.json` dengan pustaka `vendor/makefun-frontend.ts`. Menjalankannya dua kali menghasilkan byte yang sama.

## Struktur

- `app/index.html` — kerangka situs dan navigasi lima halaman.
- `app/app.js` — router hash dan interaksi (saring, tambah transaksi, ubah batas, tambah tabungan).
- `app/views.js` — lima halaman, dirender dari data.
- `app/data.js` — semua angka Keluarga Hartono November 2026.
- `app/format.js` — format rupiah, persen, dan tanggal.
- `app/charts.js` — grafik donat dan batang SVG yang digambar dari data.
- `app/style.css` — gaya situs (krem hangat, hijau tua, kuning kunyit).
- `screenshots/` — 4 tangkapan layar situs ini, diambil sendiri dari kode situs dengan peramban headless: `1-dashboard.jpg` (sampul, desktop 1280×800), `2-transaksi.jpg`, `3-tujuan.jpg`, dan `4-dashboard-phone.jpg` (HP 390×844).
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit, tanpa diubah.

Dibangun untuk bounty make.fun — https://make.fun/bounty/best-household-budget-site-20261126-1457?ref=c1yxpfdh
