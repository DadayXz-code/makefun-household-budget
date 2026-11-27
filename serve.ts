// Server statis kecil untuk mencoba RumahKita di komputer sendiri
// (Node 22, pustaka standar saja). Bukan bagian dari situs yang dinilai.
//
//   node serve.ts            → http://localhost:8080
//   node serve.ts --port 9000 → http://localhost:9000
//
// Hanya melayani berkas di bawah app/; jalur di luar itu ditolak.

import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const akar = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const argPort = process.argv.indexOf("--port");
const diminta = argPort === -1 ? 8080 : Number(process.argv[argPort + 1]);
const port = Number.isInteger(diminta) && diminta > 0 && diminta < 65536 ? diminta : 8080;

const TIPE = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let jalur = url.pathname;
  try {
    jalur = decodeURIComponent(jalur);
  } catch {
    res.writeHead(400).end("bad request");
    return;
  }
  if (jalur.endsWith("/")) jalur += "index.html";
  const berkas = resolve(join(akar, normalize(jalur)));
  if (berkas !== akar && !berkas.startsWith(akar + sep)) {
    res.writeHead(403).end("forbidden");
    return;
  }
  let ukuran;
  try {
    const info = statSync(berkas);
    if (!info.isFile()) throw new Error("bukan berkas");
    ukuran = info.size;
  } catch {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, {
    "content-type": TIPE[extname(berkas).toLowerCase()] ?? "application/octet-stream",
    "content-length": ukuran,
    "cache-control": "no-store",
  });
  createReadStream(berkas).pipe(res);
}).listen(port, "127.0.0.1", () => {
  console.log("RumahKita di http://localhost:" + port);
});
