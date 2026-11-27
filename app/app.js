// RumahKita — router dan interaksi.
// Situs satu halaman dengan lima rute hash (#/dashboard, #/transaksi,
// #/anggaran, #/tujuan, #/laporan). State hidup di memori: menambah
// transaksi, mengubah batas anggaran, atau menambah tabungan langsung
// mengubah tampilan dan total, tanpa memuat ulang halaman.

import { KATEGORI, PEMASUKAN, PENGELUARAN, TUJUAN, DANA_CADANGAN, BULAN } from "./data.js";
import { rupiah } from "./format.js";
import {
  renderDashboard,
  renderTransaksi,
  renderAnggaran,
  renderTujuan,
  renderLaporan,
  escapeHtml,
  jumlah,
  terpakai,
} from "./views.js";

const RUTE = {
  "/dashboard": { judul: "Dashboard", gambar: renderDashboard },
  "/transaksi": { judul: "Transaksi", gambar: renderTransaksi },
  "/anggaran": { judul: "Anggaran", gambar: renderAnggaran },
  "/tujuan": { judul: "Tujuan", gambar: renderTujuan },
  "/laporan": { judul: "Laporan", gambar: renderLaporan },
};

// State hidup di memori selama halaman dibuka: salinan data yang boleh
// berubah lewat kontrol di halaman (tambah transaksi, ubah batas anggaran,
// tambah tabungan). Memuat ulang halaman mengembalikan angka awal.
const state = {
  pemasukan: PEMASUKAN.map((p) => ({ ...p })),
  pengeluaran: PENGELUARAN.map((p) => ({ ...p })),
  anggaran: Object.fromEntries(KATEGORI.map((k) => [k.id, k.anggaran])),
  tujuan: TUJUAN.map((t) => ({ ...t })),
  danaCadangan: DANA_CADANGAN,
};

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll(".nav a")];

function ruteAktif() {
  const hash = location.hash.replace(/^#/, "") || "/dashboard";
  return RUTE[hash] ? hash : "/dashboard";
}

function gambar() {
  const rute = ruteAktif();
  const halaman = RUTE[rute];
  document.title = halaman.judul + " — RumahKita · " + BULAN;
  view.innerHTML = halaman.gambar(state);
  for (const a of navLinks) {
    const href = a.getAttribute("href") ?? "";
    if (href === "#" + rute) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
  pasangInteraksi(rute);
}

// ---- Interaksi per halaman ----

function saringTransaksi() {
  const chip = document.querySelector(".chip.aktif");
  const jenis = chip ? chip.dataset.saring : "semua";
  const pos = document.getElementById("saring-kategori")?.value ?? "";
  const cari = (document.getElementById("saring-cari")?.value ?? "").trim().toLowerCase();
  const baris = [...document.querySelectorAll("#tubuh-transaksi tr")];
  let tampil = 0;
  for (const tr of baris) {
    const cocokJenis = jenis === "semua" || tr.dataset.jenis === jenis;
    const cocokPos = !pos || tr.dataset.kategori === pos;
    const cocokCari = !cari || (tr.dataset.cari ?? "").includes(cari);
    const ya = cocokJenis && cocokPos && cocokCari;
    tr.style.display = ya ? "" : "none";
    if (ya) tampil += 1;
  }
  const info = document.getElementById("info-saring");
  if (info) info.textContent = "Menampilkan " + tampil + " dari " + baris.length + " transaksi.";
}

function pasangInteraksi(rute) {
  if (rute === "/transaksi") {
    saringTransaksi();
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((c) => c.classList.remove("aktif"));
        chip.classList.add("aktif");
        saringTransaksi();
      });
    });
    document.getElementById("saring-kategori")?.addEventListener("change", saringTransaksi);
    document.getElementById("saring-cari")?.addEventListener("input", saringTransaksi);
    document.getElementById("form-transaksi")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = new FormData(e.target);
      const hari = Math.max(1, Math.min(30, Number(form.get("hari")) || 1));
      const keterangan = String(form.get("keterangan") ?? "").trim();
      const jumlahRp = Number(form.get("jumlah")) || 0;
      const jenis = String(form.get("jenis"));
      const kategori = String(form.get("kategori"));
      if (!keterangan || jumlahRp <= 0) return;
      if (jenis === "masuk") {
        state.pemasukan.push({ hari, keterangan, detail: "Dicatat manual", jumlah: jumlahRp });
      } else {
        state.pengeluaran.push({ hari, keterangan, kategori, jumlah: jumlahRp });
      }
      gambar();
      const info = document.getElementById("info-saring");
      if (info) info.textContent = "Ditambahkan: " + keterangan + " — " + rupiah(jumlahRp) + ".";
    });
  }

  if (rute === "/anggaran") {
    document.querySelectorAll(".input-anggaran").forEach((input) => {
      input.addEventListener("change", () => {
        const nilai = Math.max(0, Number(input.value) || 0);
        state.anggaran[input.dataset.pos] = nilai;
        gambar();
      });
    });
  }

  if (rute === "/tujuan") {
    document.querySelectorAll("[data-tambah-tabungan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = state.tujuan.find((x) => x.id === btn.dataset.tambahTabungan);
        if (!t) return;
        t.terkumpul = Math.min(t.target, t.terkumpul + 100000);
        gambar();
      });
    });
  }
}

window.addEventListener("hashchange", gambar);
gambar();
