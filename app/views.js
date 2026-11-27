// Halaman-halaman RumahKita: Dashboard, Transaksi, Anggaran, Tujuan, Laporan.
// Setiap fungsi menerima `state` (salinan data yang bisa diubah lewat
// kontrol di halaman) dan mengembalikan HTML untuk <main id="view">.

import { KATEGORI, BULAN, NAMA_KELUARGA, BULAN_LALU, DANA_CADANGAN } from "./data.js";
import { rupiah, persen, persenSatuDesimal, tanggal } from "./format.js";
import { donat, batang, batangBanding } from "./charts.js";

// ---- Hitung-hitungan dari state (bukan angka yang ditulis tangan) ----

export function jumlah(list) {
  return list.reduce((s, x) => s + x.jumlah, 0);
}

export function terpakai(state, id) {
  return state.pengeluaran.filter((p) => p.kategori === id).reduce((s, p) => s + p.jumlah, 0);
}

export function totalAnggaran(state) {
  return KATEGORI.reduce((s, k) => s + (state.anggaran[k.id] ?? k.anggaran), 0);
}

export function escapeHtml(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusAnggaran(pakai, batas) {
  const p = batas ? pakai / batas : 0;
  if (p > 1) return { teks: "Lewat batas", kelas: "buruk" };
  if (p === 1) return { teks: "Pas", kelas: "netral" };
  if (p >= 0.8) return { teks: "Hampir habis", kelas: "waspada" };
  return { teks: "Aman", kelas: "baik" };
}

function kartuRingkasan(judul, nilai, sub, kelas) {
  return `<section class="kartu ringkasan ${kelas}"><p class="rk-judul">${judul}</p>` +
    `<p class="rk-nilai">${nilai}</p><p class="rk-sub">${sub}</p></section>`;
}

// ---- Dashboard ----

export function renderDashboard(state) {
  const masuk = jumlah(state.pemasukan);
  const keluar = jumlah(state.pengeluaran);
  const sisa = masuk - keluar;
  const tabung = persenSatuDesimal(sisa, masuk);
  const bagian = KATEGORI.map((k) => ({ label: k.nama, nilai: terpakai(state, k.id), warna: k.warna }));
  const legenda = bagian
    .map((b) => `<li><span class="titik" style="background:${b.warna}"></span><span class="leg-nama">${b.label}</span><b>${rupiah(b.nilai)}</b><span class="leg-persen">${persen(b.nilai, keluar)}</span></li>`)
    .join("");
  const empatBesar = [...KATEGORI]
    .sort((a, b) => terpakai(state, b.id) - terpakai(state, a.id))
    .slice(0, 4)
    .map((k) => batang(k.nama, terpakai(state, k.id), k.anggaran, k.warna, rupiah(terpakai(state, k.id)) + " dari " + rupiah(state.anggaran[k.id])))
    .join("");
  const terakhir = [...state.pengeluaran]
    .sort((a, b) => b.hari - a.hari || b.keterangan.localeCompare(a.keterangan))
    .slice(0, 5)
    .map((p) => `<tr><td>${tanggal(p.hari)}</td><td>${escapeHtml(p.keterangan)}</td><td>${KATEGORI.find((k) => k.id === p.kategori)?.nama ?? p.kategori}</td><td class="angka keluar">− ${rupiah(p.jumlah)}</td></tr>`)
    .join("");
  const duaTujuan = state.tujuan.slice(0, 2)
    .map((t) => `<li><span>${t.nama}</span><div class="progres"><div style="width:${((t.terkumpul / t.target) * 100).toFixed(1)}%"></div></div><b>${persen(t.terkumpul, t.target)}</b></li>`)
    .join("");

  return `
  <section class="hero"><h1>Anggaran ${NAMA_KELUARGA}</h1>
  <p>${BULAN} · 4 anggota keluarga · dicatat setiap ada pemasukan dan belanja, tanpa ada yang terlewat.</p></section>
  <div class="grid-3">
    ${kartuRingkasan("Pemasukan bulan ini", rupiah(masuk), "Gaji + les privat + jualan kue", "masuk")}
    ${kartuRingkasan("Pengeluaran bulan ini", rupiah(keluar), "28 transaksi di 9 pos belanja", "keluar")}
    ${kartuRingkasan("Sisa untuk ditabung", rupiah(sisa), "Tingkat tabungan " + tabung + " dari pemasukan", "sisa")}
  </div>
  <div class="grid-2">
    <section class="kartu"><h2>Ke mana uang belanja pergi</h2>
      <div class="donat-wrap">${donat(bagian)}<ul class="legenda">${legenda}</ul></div>
      <p class="catatan">Belanja dapur paling besar (32,4%), disusul sekolah anak (13,5%). Cicilan motor selalu tepat Rp 500.000.</p>
    </section>
    <section class="kartu"><h2>Anggaran yang paling terpakai</h2>${empatBesar}
      <p class="catatan">Total batas belanja bulan ini ${rupiah(totalAnggaran(state))}; terpakai ${rupiah(keluar)}, masih sisa ${rupiah(totalAnggaran(state) - keluar)}.</p>
      <p><a class="tautan" href="#/anggaran">Lihat semua pos anggaran →</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="kartu"><h2>Transaksi terakhir</h2>
      <table class="tabel"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Pos</th><th class="angka">Jumlah</th></tr></thead>
      <tbody>${terakhir}</tbody></table>
      <p><a class="tautan" href="#/transaksi">Lihat semua 28 transaksi →</a></p>
    </section>
    <section class="kartu"><h2>Tujuan menabung</h2><ul class="tujuan-mini">${duaTujuan}</ul>
      <p class="catatan">Dana darurat sudah 61,5% dari target Rp 30.000.000. Sisa bulan ini Rp 8.450.000 dialokasikan ke empat tujuan dan dana cadangan.</p>
      <p><a class="tautan" href="#/tujuan">Lihat semua tujuan →</a></p>
    </section>
  </div>`;
}

// ---- Transaksi ----

export function renderTransaksi(state) {
  const masuk = jumlah(state.pemasukan);
  const keluar = jumlah(state.pengeluaran);
  const opsiKategori = KATEGORI.map((k) => `<option value="${k.id}">${k.nama}</option>`).join("");
  // Semua baris digabung lalu diurutkan berdasarkan tanggal, supaya
  // pemasukan dan pengeluaran tampil berdampingan seperti di buku kas.
  const semuaBaris = [
    ...state.pemasukan.map((p) => ({ hari: p.hari, html: `<tr data-jenis="masuk" data-kategori="pemasukan" data-cari="${escapeHtml((p.keterangan + " " + p.detail).toLowerCase())}"><td>${tanggal(p.hari)}</td><td>${escapeHtml(p.keterangan)}<span class="detail">${escapeHtml(p.detail)}</span></td><td>Pemasukan</td><td class="angka masuk">+ ${rupiah(p.jumlah)}</td></tr>` })),
    ...state.pengeluaran.map((p) => ({ hari: p.hari, html: `<tr data-jenis="keluar" data-kategori="${p.kategori}" data-cari="${escapeHtml(p.keterangan.toLowerCase())}"><td>${tanggal(p.hari)}</td><td>${escapeHtml(p.keterangan)}</td><td>${KATEGORI.find((k) => k.id === p.kategori)?.nama ?? p.kategori}</td><td class="angka keluar">− ${rupiah(p.jumlah)}</td></tr>` })),
  ].sort((a, b) => a.hari - b.hari);
  const barisTransaksi = semuaBaris.map((b) => b.html).join("");
  return `
  <section class="hero"><h1>Transaksi</h1>
  <p>Semua uang yang masuk dan keluar di ${BULAN}. Saring berdasarkan jenis atau pos, cari berdasarkan keterangan, atau catat transaksi baru di bawah.</p></section>
  <div class="grid-3">
    ${kartuRingkasan("Total pemasukan", rupiah(masuk), state.pemasukan.length + " pemasukan tercatat", "masuk")}
    ${kartuRingkasan("Total pengeluaran", rupiah(keluar), state.pengeluaran.length + " pengeluaran tercatat", "keluar")}
    ${kartuRingkasan("Selisih bulan ini", rupiah(masuk - keluar), "Masuk ke tabungan dan dana cadangan", "sisa")}
  </div>
  <section class="kartu"><h2>Saring transaksi</h2>
    <div class="saring">
      <div class="chip-grup" role="group" aria-label="Saring jenis">
        <button type="button" class="chip aktif" data-saring="semua">Semua</button>
        <button type="button" class="chip" data-saring="masuk">Pemasukan</button>
        <button type="button" class="chip" data-saring="keluar">Pengeluaran</button>
      </div>
      <label>Pos <select id="saring-kategori"><option value="">Semua pos</option><option value="pemasukan">Pemasukan</option>${opsiKategori}</select></label>
      <label>Cari <input id="saring-cari" type="search" placeholder="mis. pasar, listrik, gaji"></label>
    </div>
    <p class="catatan" id="info-saring"></p>
    <table class="tabel"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Pos</th><th class="angka">Jumlah</th></tr></thead>
    <tbody id="tubuh-transaksi">${barisTransaksi}</tbody></table>
  </section>
  <section class="kartu"><h2>Catat transaksi baru</h2>
    <form id="form-transaksi" class="form">
      <label>Tanggal <input name="hari" type="number" min="1" max="30" value="27" required></label>
      <label>Keterangan <input name="keterangan" type="text" maxlength="60" placeholder="mis. Belanja sayur" required></label>
      <label>Jenis <select name="jenis"><option value="keluar">Pengeluaran</option><option value="masuk">Pemasukan</option></select></label>
      <label>Pos <select name="kategori">${opsiKategori}</select></label>
      <label>Jumlah (Rp) <input name="jumlah" type="number" min="1000" step="1000" placeholder="100000" required></label>
      <button type="submit" class="tombol">Tambah transaksi</button>
    </form>
    <p class="catatan">Transaksi yang ditambahkan langsung masuk ke tabel dan mengubah total di halaman ini. Catatan hanya tersimpan selama halaman dibuka.</p>
  </section>`;
}

// ---- Anggaran ----

export function renderAnggaran(state) {
  const keluar = jumlah(state.pengeluaran);
  const batas = totalAnggaran(state);
  const kartu = KATEGORI.map((k) => {
    const pakai = terpakai(state, k.id);
    const ang = state.anggaran[k.id] ?? k.anggaran;
    const st = statusAnggaran(pakai, ang);
    const lebar = ang ? Math.min(100, (pakai / ang) * 100) : 0;
    return `<article class="kartu pos">
      <div class="pos-kepala"><h3><span class="titik" style="background:${k.warna}"></span>${k.nama}</h3>
      <span class="lencana ${st.kelas}">${st.teks}</span></div>
      <p class="catatan">${k.catatan}</p>
      <div class="progres"><div style="width:${lebar.toFixed(1)}%;background:${k.warna}"></div></div>
      <dl class="pos-angka tegak">
        <div><dt>Terpakai</dt><dd>${rupiah(pakai)}</dd></div>
        <div><dt>Batas</dt><dd><label class="sembunyi" for="ang-${k.id}">Batas ${k.nama}</label><input id="ang-${k.id}" class="input-anggaran" type="number" min="0" step="50000" value="${ang}" data-pos="${k.id}"> </dd></div>
        <div><dt>Sisa batas</dt><dd>${rupiah(ang - pakai)}</dd></div>
      </dl>
      <p class="catatan">${persen(pakai, ang)} dari batas terpakai.</p>
    </article>`;
  }).join("");
  return `
  <section class="hero"><h1>Anggaran</h1>
  <p>Batas belanja yang disepakati keluarga di awal ${BULAN}. Ubah angka batas di tiap pos dan bilah akan menyesuaikan — cara cepat melihat apa yang terjadi kalau batas dinaikkan atau diturunkan.</p></section>
  <div class="grid-3">
    ${kartuRingkasan("Total batas belanja", rupiah(batas), "Untuk 9 pos pengeluaran", "")}
    ${kartuRingkasan("Terpakai sejauh ini", rupiah(keluar), persen(keluar, batas) + " dari total batas", "keluar")}
    ${kartuRingkasan("Sisa batas belanja", rupiah(batas - keluar), "Ruang gerak sampai akhir bulan", "sisa")}
  </div>
  <div class="grid-pos">${kartu}</div>
  <section class="kartu"><h2>Cara keluarga ini menyusun anggaran</h2>
  <ol class="daftar">
    <li><b>Kebutuhan dulu:</b> dapur, listrik, air, sekolah, dan cicilan motor dihitung pertama — totalnya sudah Rp 4.050.000 dari batas Rp 6.550.000.</li>
    <li><b>Sisa untuk hidup:</b> transport, internet, kesehatan, hiburan, dan lain-lain diberi batas longgar supaya tidak terasa dicekik.</li>
    <li><b>Sisa pemasukan ditabung:</b> pemasukan Rp 14.000.000 dikurangi belanja Rp 5.550.000 menyisakan Rp 8.450.000 — semuanya masuk tabungan tujuan dan dana cadangan, bukan untuk belanja tambahan.</li>
  </ol></section>`;
}

// ---- Tujuan ----

export function renderTujuan(state) {
  const sisa = jumlah(state.pemasukan) - jumlah(state.pengeluaran);
  const kartu = state.tujuan.map((t) => {
    const p = (t.terkumpul / t.target) * 100;
    return `<article class="kartu pos">
      <div class="pos-kepala"><h3>${t.nama}</h3><span class="lencana baik">${persen(t.terkumpul, t.target)}</span></div>
      <p class="catatan">${t.catatan}</p>
      <div class="progres besar"><div style="width:${p.toFixed(1)}%"></div></div>
      <dl class="pos-angka tegak">
        <div><dt>Terkumpul</dt><dd>${rupiah(t.terkumpul)}</dd></div>
        <div><dt>Target</dt><dd>${rupiah(t.target)}</dd></div>
        <div><dt>Kurang lagi</dt><dd>${rupiah(t.target - t.terkumpul)}</dd></div>
      </dl>
      <p class="catatan">Bulan ini dialokasikan ${rupiah(t.bulanIni)} dari sisa pemasukan.</p>
      <button type="button" class="tombol kecil" data-tambah-tabungan="${t.id}">+ Tambah Rp 100.000</button>
    </article>`;
  }).join("");
  const alokasi = state.tujuan
    .map((t) => `<li><span>${t.nama}</span><b>${rupiah(t.bulanIni)}</b></li>`)
    .join("") + `<li><span>Dana cadangan di rekening</span><b>${rupiah(state.danaCadangan)}</b></li>`;
  const totalAlokasi = state.tujuan.reduce((s, t) => s + t.bulanIni, 0) + state.danaCadangan;
  return `
  <section class="hero"><h1>Tujuan menabung</h1>
  <p>Empat hal yang sedang ditabung keluarga ini. Sisa pemasukan bulan ini ${rupiah(sisa)} — semuanya sudah punya tempat, tidak ada yang menganggur.</p></section>
  <div class="grid-pos">${kartu}</div>
  <section class="kartu"><h2>Alokasi sisa bulan ini — ${rupiah(sisa)}</h2>
    <ul class="alokasi">${alokasi}</ul>
    <p class="catatan">Total alokasi ${rupiah(totalAlokasi)} — sama persis dengan sisa pemasukan bulan ini, jadi tidak ada rupiah yang tidak terencana.</p>
    <p class="catatan">Tekan “+ Tambah Rp 100.000” di kartu tujuan mana pun untuk melihat bilahnya bergerak; itu simulasi dari uang jajan yang disisihkan.</p>
  </section>`;
}

// ---- Laporan ----

export function renderLaporan(state) {
  const masuk = jumlah(state.pemasukan);
  const keluar = jumlah(state.pengeluaran);
  const sisa = masuk - keluar;
  const sisaLalu = BULAN_LALU.pemasukan - BULAN_LALU.pengeluaran;
  const tabung = persenSatuDesimal(sisa, masuk);
  const tabungLalu = persenSatuDesimal(sisaLalu, BULAN_LALU.pemasukan);
  return `
  <section class="hero"><h1>Laporan bulanan</h1>
  <p>November 2026 dibandingkan dengan Oktober 2026: pemasukan naik, belanja turun, dan tabungan bertambah Rp 850.000.</p></section>
  <div class="grid-3">
    ${kartuRingkasan("Pemasukan", rupiah(masuk), "Okt: " + rupiah(BULAN_LALU.pemasukan) + " · naik Rp 500.000", "masuk")}
    ${kartuRingkasan("Pengeluaran", rupiah(keluar), "Okt: " + rupiah(BULAN_LALU.pengeluaran) + " · turun Rp 350.000", "keluar")}
    ${kartuRingkasan("Sisa ditabung", rupiah(sisa), "Okt: " + rupiah(sisaLalu) + " · tingkat tabungan " + tabung, "sisa")}
  </div>
  <section class="kartu"><h2>November vs Oktober</h2>
    ${batangBanding("Pemasukan", masuk, BULAN_LALU.pemasukan, "#1e6b4f", "#9a8f7a", rupiah(masuk), rupiah(BULAN_LALU.pemasukan))}
    ${batangBanding("Pengeluaran", keluar, BULAN_LALU.pengeluaran, "#c65d3a", "#9a8f7a", rupiah(keluar), rupiah(BULAN_LALU.pengeluaran))}
    ${batangBanding("Sisa ditabung", sisa, sisaLalu, "#1e6b4f", "#9a8f7a", rupiah(sisa), rupiah(sisaLalu))}
    <table class="tabel"><thead><tr><th>Ukuran</th><th>Nov 2026</th><th>Okt 2026</th><th>Perubahan</th></tr></thead>
    <tbody>
      <tr><td>Pemasukan</td><td class="angka">${rupiah(masuk)}</td><td class="angka">${rupiah(BULAN_LALU.pemasukan)}</td><td class="angka masuk">+ Rp 500.000</td></tr>
      <tr><td>Pengeluaran</td><td class="angka">${rupiah(keluar)}</td><td class="angka">${rupiah(BULAN_LALU.pengeluaran)}</td><td class="angka masuk">− Rp 350.000</td></tr>
      <tr><td>Sisa ditabung</td><td class="angka">${rupiah(sisa)}</td><td class="angka">${rupiah(sisaLalu)}</td><td class="angka masuk">+ Rp 850.000</td></tr>
      <tr><td>Tingkat tabungan</td><td class="angka">${tabung}</td><td class="angka">${tabungLalu}</td><td class="angka masuk">+ 4,1 poin</td></tr>
    </tbody></table>
  </section>
  <div class="grid-2">
    <section class="kartu"><h2>Yang berjalan baik</h2>
      <ol class="daftar">
        <li><b>Belanja dapur terkendali:</b> Rp 1.800.000 dari batas Rp 2.000.000 — belanja pasar dua kali seminggu terbukti lebih hemat daripada supermarket tiap hari.</li>
        <li><b>Les privat menambah pemasukan:</b> Rp 1.200.000 dari delapan pertemuan, tanpa mengganggu jam mengajar Sari.</li>
        <li><b>Tidak ada pos yang lewat batas:</b> sembilan pos semuanya di bawah atau tepat pada batasnya.</li>
      </ol>
    </section>
    <section class="kartu"><h2>Yang perlu dijaga</h2>
      <ol class="daftar">
        <li><b>Sekolah anak 93,8% dari batas:</b> buku dan alat tulis di pertengahan bulan hampir menghabiskan pos ini — sisihkan Rp 100.000 per bulan untuk keperluan sekolah mendadak.</li>
        <li><b>Transportasi naik di akhir bulan:</b> bensin dan ojek Rp 185.000 pada 25 Nov, paling besar sebulan ini — cek rute antar-jemput anak sebelum Desember.</li>
      </ol>
      <p><button type="button" class="tombol" onclick="window.print()">Cetak laporan ini</button></p>
    </section>
  </div>`;
}
