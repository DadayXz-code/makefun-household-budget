// Grafik SVG untuk RumahKita: donat pembagian pengeluaran dan batang
// perbandingan dua bulan. Digambar dari data, tanpa pustaka dan tanpa
// gambar luar — semua bentuk dihitung di sini.

import { rupiah } from "./format.js";

// Donat: tiap irisan adalah lingkaran ber-stroke dengan dasharray.
// "bagian" berisi { label, nilai, warna }.
export function donat(bagian, ukuran = 220) {
  const total = bagian.reduce((s, b) => s + b.nilai, 0);
  const tengah = ukuran / 2;
  const jari = tengah - 22;
  const keliling = 2 * Math.PI * jari;
  let mulai = -0.25; // mulai dari atas
  const irisan = bagian
    .map((b) => {
      const porsi = total ? b.nilai / total : 0;
      const panjang = porsi * keliling;
      const celah = porsi > 0 ? 2 : 0;
      const hasil =
        `<circle cx="${tengah}" cy="${tengah}" r="${jari}" fill="none" stroke="${b.warna}" ` +
        `stroke-width="30" stroke-dasharray="${Math.max(0, panjang - celah)} ${keliling - Math.max(0, panjang - celah)}" ` +
        `stroke-dashoffset="${-mulai * keliling}" />`;
      mulai += porsi;
      return hasil;
    })
    .join("");
  return (
    `<svg class="donat" viewBox="0 0 ${ukuran} ${ukuran}" width="${ukuran}" height="${ukuran}" role="img" aria-label="Pembagian pengeluaran per kategori">` +
    `<title>Pembagian pengeluaran ${rupiah(total)} per kategori</title>` +
    `<circle cx="${tengah}" cy="${tengah}" r="${jari}" fill="none" stroke="#efe7d6" stroke-width="30" />` +
    irisan +
    `<text x="${tengah}" y="${tengah - 4}" text-anchor="middle" class="donat-angka">${rupiah(total)}</text>` +
    `<text x="${tengah}" y="${tengah + 20}" text-anchor="middle" class="donat-label">total belanja</text>` +
    `</svg>`
  );
}

// Batang mendatar sederhana: label, nilai, dan lebar relatif terhadap maks.
export function batang(label, nilai, maks, warna, teksNilai) {
  const lebar = maks ? Math.min(100, (nilai / maks) * 100) : 0;
  return (
    `<div class="baris-batang"><div class="batang-label">${label}</div>` +
    `<div class="batang-luar"><div class="batang-dalam" style="width:${lebar.toFixed(1)}%;background:${warna}"></div></div>` +
    `<div class="batang-nilai">${teksNilai}</div></div>`
  );
}

// Dua batang berdampingan untuk membandingkan November dengan Oktober.
export function batangBanding(label, nilaiBaru, nilaiLama, warnaBaru, warnaLama, teksBaru, teksLama) {
  const maks = Math.max(nilaiBaru, nilaiLama, 1);
  const lebarBaru = ((nilaiBaru / maks) * 100).toFixed(1);
  const lebarLama = ((nilaiLama / maks) * 100).toFixed(1);
  return (
    `<div class="banding"><div class="banding-judul">${label}</div>` +
    `<div class="baris-batang"><div class="batang-label">Nov 2026</div>` +
    `<div class="batang-luar"><div class="batang-dalam" style="width:${lebarBaru}%;background:${warnaBaru}"></div></div>` +
    `<div class="batang-nilai">${teksBaru}</div></div>` +
    `<div class="baris-batang"><div class="batang-label">Okt 2026</div>` +
    `<div class="batang-luar"><div class="batang-dalam" style="width:${lebarLama}%;background:${warnaLama}"></div></div>` +
    `<div class="batang-nilai">${teksLama}</div></div></div>`
  );
}
