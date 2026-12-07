// Anteprima locale del sito (solo per controllarlo, non serve online).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const radice = new URL(".", import.meta.url).pathname;
const tipi = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg" };
createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  if (p.endsWith("/")) p += "index.html";
  let dati;
  try { dati = await readFile(join(radice, p)); }
  catch (e) { console.error("non letto:", p, e.code); return res.writeHead(404).end("non trovato"); }
  res.writeHead(200, { "content-type": tipi[extname(p)] ?? "application/octet-stream" }).end(dati);
}).listen(Number(process.env.PORT ?? 3200));
