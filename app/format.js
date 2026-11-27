// Format angka dan tanggal untuk situs RumahKita.
// Satu tempat untuk semua tampilan uang, supaya "Rp 14.000.000" tertulis
// sama di setiap halaman.

export function rupiah(nilai) {
  const n = Math.round(nilai);
  return "Rp " + n.toLocaleString("id-ID");
}

export function rupiahSingkat(nilai) {
  if (nilai >= 1000000) {
    const jt = nilai / 1000000;
    const teks = Number.isInteger(jt) ? String(jt) : jt.toFixed(1).replace(".", ",");
    return "Rp " + teks + " jt";
  }
  if (nilai >= 1000) return "Rp " + Math.round(nilai / 1000) + " rb";
  return "Rp " + Math.round(nilai);
}

export function persen(bagian, total) {
  if (!total) return "0%";
  const p = (bagian / total) * 100;
  return (Number.isInteger(p) ? String(p) : p.toFixed(1).replace(".", ",")) + "%";
}

export function persenSatuDesimal(bagian, total) {
  if (!total) return "0,0%";
  return ((bagian / total) * 100).toFixed(1).replace(".", ",") + "%";
}

export function tanggal(hari) {
  return hari + " Nov 2026";
}

export function selisihRupiah(sekarang, lalu) {
  const d = sekarang - lalu;
  if (d === 0) return "Rp 0";
  return (d > 0 ? "+ " : "− ") + rupiah(Math.abs(d));
}
