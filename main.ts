// RumahKita — program penyerahan entry (Node 22, pustaka standar saja).
//
// Tugasnya satu: menyalin app/ dan screenshots/ dari repo ini ke direktori
// keluaran, lalu menulis dossier.json di sana dengan pustaka make.fun yang
// sudah divendor (vendor/makefun-frontend.ts — jangan diubah, karena
// penilai membangun ulang dossier dengan salinan yang sama dan
// membandingkan byte per byte).
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Aturan yang dijaga di sini:
// - Tidak pernah menghapus direktori keluaran itu sendiri; hanya isinya
//   yang dibersihkan sebelum disalin ulang.
// - Tidak menulis apa pun di samping skrip ini (repo penilai read-only).
// - Deterministik: dua kali jalan menghasilkan byte yang sama.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const akarRepo = fileURLToPath(new URL(".", import.meta.url));
const keluaran = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Siapkan direktori keluaran, lalu kosongkan isinya (bukan direktorinya).
mkdirSync(keluaran, { recursive: true });
for (const isi of readdirSync(keluaran)) {
  rmSync(join(keluaran, isi), { recursive: true, force: true });
}

// Salin situs (app/) dan tangkapan layar (screenshots/) ke keluaran.
cpSync(join(akarRepo, "app"), join(keluaran, "app"), { recursive: true });
mkdirSync(join(keluaran, "screenshots"), { recursive: true });
let jumlahTangkapan = 0;
if (existsSync(join(akarRepo, "screenshots"))) {
  cpSync(join(akarRepo, "screenshots"), join(keluaran, "screenshots"), { recursive: true });
  jumlahTangkapan = readdirSync(join(keluaran, "screenshots")).length;
}

// Tulis dossier: ringkasan yang dibaca juri (tangkapan layar, berkas dan
// byte first load, dan sumber situs). Batasnya mengikuti penilai.
writeFileSync(
  join(keluaran, "dossier.json"),
  buildDossier(keluaran, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log("RumahKita diserahkan ke " + keluaran + " (" + jumlahTangkapan + " tangkapan layar)");
