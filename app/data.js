// Data anggaran Keluarga Hartono — November 2026.
//
// Semua angka dalam rupiah dan saling menjumlah:
//   pemasukan Rp 14.000.000 - pengeluaran Rp 5.550.000 = sisa Rp 8.450.000.
// Total tiap kategori dihitung dari daftar transaksi di bawah, jadi angka di
// halaman Dashboard, Transaksi, Anggaran, dan Laporan selalu cocok.

export const NAMA_KELUARGA = "Keluarga Hartono";
export const BULAN = "November 2026";
export const BULAN_SINGKAT = "Nov 2026";

export const ANGGOTA = [
  { nama: "Budi Hartono", peran: "Ayah · staf gudang", usia: 38 },
  { nama: "Sari Hartono", peran: "Ibu · guru SD & les privat", usia: 35 },
  { nama: "Raka Hartono", peran: "Anak · kelas 6 SD", usia: 12 },
  { nama: "Nisa Hartono", peran: "Anak · kelas 2 SD", usia: 8 },
];

// Sembilan pos pengeluaran. "anggaran" adalah batas yang keluarga tetapkan
// di awal bulan; "terpakai" dihitung dari transaksi, bukan ditulis tangan.
export const KATEGORI = [
  { id: "dapur", nama: "Belanja dapur", anggaran: 2000000, warna: "#1e6b4f", catatan: "Pasar, supermarket, dan warung" },
  { id: "listrik", nama: "Listrik & air", anggaran: 500000, warna: "#2f8f6b", catatan: "Token listrik dan tagihan PDAM" },
  { id: "internet", nama: "Internet & pulsa", anggaran: 400000, warna: "#e9a13b", catatan: "Wi-Fi rumah dan pulsa dua HP" },
  { id: "transport", nama: "Transportasi", anggaran: 700000, warna: "#7a5c2e", catatan: "Bensin motor, ojek, dan parkir" },
  { id: "sekolah", nama: "Sekolah anak", anggaran: 800000, warna: "#3a6ea5", catatan: "SPP Raka dan Nisa, buku, alat tulis" },
  { id: "kesehatan", nama: "Kesehatan", anggaran: 400000, warna: "#8e44ad", catatan: "Obat, vitamin, dan periksa" },
  { id: "hiburan", nama: "Hiburan & makan di luar", anggaran: 500000, warna: "#c65d3a", catatan: "Makan di luar dan bioskop keluarga" },
  { id: "cicilan", nama: "Cicilan motor", anggaran: 500000, warna: "#5b6770", catatan: "Angsuran ke-14 dari 35 kali" },
  { id: "lain", nama: "Lain-lain", anggaran: 750000, warna: "#9a8f7a", catatan: "Perawatan rumah dan keperluan tak terduga" },
];

// Pemasukan bulan ini: 9.000.000 + 3.000.000 + 600.000 + 600.000 + 450.000 + 350.000.
export const PEMASUKAN = [
  { hari: 1, keterangan: "Gaji Budi Hartono", detail: "Staf gudang, PT Sinar Logistik", jumlah: 9000000 },
  { hari: 1, keterangan: "Gaji Sari Hartono", detail: "Guru SD Negeri 04", jumlah: 3000000 },
  { hari: 8, keterangan: "Les privat Sari", detail: "4 pertemuan, 8–15 Nov", jumlah: 600000 },
  { hari: 10, keterangan: "Jualan kue", detail: "Pesanan tetangga dan arisan", jumlah: 450000 },
  { hari: 15, keterangan: "Les privat Sari", detail: "4 pertemuan, 15–22 Nov", jumlah: 600000 },
  { hari: 22, keterangan: "Jualan kue", detail: "Pesanan akhir pekan", jumlah: 350000 },
];

// Pengeluaran bulan ini, urut tanggal. Jumlah per kategori:
// dapur 1.800.000 · listrik 450.000 · internet 350.000 · transport 600.000
// sekolah 750.000 · kesehatan 300.000 · hiburan 400.000 · cicilan 500.000
// lain-lain 400.000 — total Rp 5.550.000.
export const PENGELUARAN = [
  { hari: 1, keterangan: "Paket internet rumah", kategori: "internet", jumlah: 250000 },
  { hari: 2, keterangan: "SPP Raka (kelas 6 SD)", kategori: "sekolah", jumlah: 350000 },
  { hari: 2, keterangan: "SPP Nisa (kelas 2 SD)", kategori: "sekolah", jumlah: 250000 },
  { hari: 2, keterangan: "Pasar tradisional", kategori: "dapur", jumlah: 320000 },
  { hari: 3, keterangan: "Token listrik", kategori: "listrik", jumlah: 250000 },
  { hari: 4, keterangan: "Bensin motor", kategori: "transport", jumlah: 100000 },
  { hari: 5, keterangan: "Cicilan motor", kategori: "cicilan", jumlah: 500000 },
  { hari: 5, keterangan: "Supermarket", kategori: "dapur", jumlah: 410000 },
  { hari: 6, keterangan: "Makan di luar", kategori: "hiburan", jumlah: 180000 },
  { hari: 7, keterangan: "Pulsa Budi", kategori: "internet", jumlah: 50000 },
  { hari: 7, keterangan: "Pulsa Sari", kategori: "internet", jumlah: 50000 },
  { hari: 8, keterangan: "Obat & vitamin", kategori: "kesehatan", jumlah: 130000 },
  { hari: 9, keterangan: "Pasar tradisional", kategori: "dapur", jumlah: 285000 },
  { hari: 10, keterangan: "Tagihan air PDAM", kategori: "listrik", jumlah: 120000 },
  { hari: 11, keterangan: "Bensin motor", kategori: "transport", jumlah: 120000 },
  { hari: 12, keterangan: "Buku & alat tulis", kategori: "sekolah", jumlah: 150000 },
  { hari: 13, keterangan: "Potong rambut Raka & Nisa", kategori: "lain", jumlah: 90000 },
  { hari: 14, keterangan: "Supermarket", kategori: "dapur", jumlah: 365000 },
  { hari: 15, keterangan: "Ojek online", kategori: "transport", jumlah: 85000 },
  { hari: 16, keterangan: "Bioskop keluarga", kategori: "hiburan", jumlah: 220000 },
  { hari: 18, keterangan: "Token listrik", kategori: "listrik", jumlah: 80000 },
  { hari: 18, keterangan: "Bensin motor", kategori: "transport", jumlah: 110000 },
  { hari: 19, keterangan: "Perawatan rumah", kategori: "lain", jumlah: 160000 },
  { hari: 20, keterangan: "Pasar & warung", kategori: "dapur", jumlah: 240000 },
  { hari: 21, keterangan: "Periksa ke puskesmas", kategori: "kesehatan", jumlah: 170000 },
  { hari: 24, keterangan: "Hadiah ulang tahun", kategori: "lain", jumlah: 150000 },
  { hari: 25, keterangan: "Bensin & parkir", kategori: "transport", jumlah: 185000 },
  { hari: 26, keterangan: "Supermarket", kategori: "dapur", jumlah: 180000 },
];

// Tujuan menabung keluarga. "terkumpul" adalah saldo tabungan tujuan itu
// sampai akhir November; "bulanIni" adalah bagian dari sisa Rp 8.450.000
// yang dialokasikan ke tujuan tersebut bulan ini.
export const TUJUAN = [
  { id: "darurat", nama: "Dana darurat", target: 30000000, terkumpul: 18450000, bulanIni: 3000000, catatan: "Enam bulan pengeluaran, untuk jaga-jaga kalau ada yang sakit atau motor rusak." },
  { id: "pendidikan", nama: "Pendidikan anak", target: 50000000, terkumpul: 21300000, bulanIni: 2500000, catatan: "Biaya masuk SMP Raka tahun depan dan tabungan kuliah jangka panjang." },
  { id: "renovasi", nama: "Renovasi dapur", target: 15000000, terkumpul: 6750000, bulanIni: 1450000, catatan: "Ganti atap bocor dan meja dapur sebelum musim hujan puncak." },
  { id: "liburan", nama: "Liburan keluarga", target: 6000000, terkumpul: 4200000, bulanIni: 1000000, catatan: "Tiga hari di Yogyakarta saat libur sekolah Desember." },
];

// Sisa yang belum dialokasikan ke tujuan: dana cadangan di rekening.
// Cek alokasi: 3.000.000 + 2.500.000 + 1.450.000 + 1.000.000 (tujuan)
// + 500.000 (cadangan) = 8.450.000, sama dengan sisa bulan ini.
export const DANA_CADANGAN = 500000;

// Perbandingan dengan bulan lalu, untuk halaman Laporan.
export const BULAN_LALU = {
  bulan: "Oktober 2026",
  pemasukan: 13500000,
  pengeluaran: 5900000,
};

// ---- Turunan: semua total dihitung dari daftar di atas. ----

export function totalPemasukan() {
  return PEMASUKAN.reduce((s, p) => s + p.jumlah, 0);
}

export function totalPengeluaran() {
  return PENGELUARAN.reduce((s, p) => s + p.jumlah, 0);
}

export function terpakaiPerKategori(id) {
  return PENGELUARAN.filter((p) => p.kategori === id).reduce((s, p) => s + p.jumlah, 0);
}

export function totalAnggaran() {
  return KATEGORI.reduce((s, k) => s + k.anggaran, 0);
}

export function sisaBulanIni() {
  return totalPemasukan() - totalPengeluaran();
}

export function tingkatTabungan() {
  return sisaBulanIni() / totalPemasukan();
}

export function namaKategori(id) {
  const k = KATEGORI.find((x) => x.id === id);
  return k ? k.nama : id;
}

export function warnaKategori(id) {
  const k = KATEGORI.find((x) => x.id === id);
  return k ? k.warna : "#5b6770";
}
