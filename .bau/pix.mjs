// Pixel aus den Store-Bildern lesen, in Prozent der Bildfläche.
//   node pix.mjs <bild> farbe x,y [x,y …]            Farbe an Punkten (Punkte in Pixeln des 600er-Rasters)
//   node pix.mjs <bild> kasten x0,y0,x1,y1 [tol]     Kasten aller Pixel im Fenster, die vom Grund (Ecke oben links des Fensters) abweichen
//   node pix.mjs <bild> zeile y x0 x1                Farbläufe entlang einer Zeile
//   node pix.mjs <bild> spalte x y0 y1               Farbläufe entlang einer Spalte
// Alle Eingaben im 600×1304-Raster (wie die Bilder, die ich ansehe), Ausgaben in Prozent und im 600er-Raster.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const GYMAPP = process.env.GYMAPP || new URL('../../GymApp/', import.meta.url).pathname; // das App-Repo, sonst der Ordner GymApp neben diesem Repo
const require = createRequire(GYMAPP + 'package.json');
const { PNG } = require('pngjs');

const [name, was, ...rest] = process.argv.slice(2);
const png = PNG.sync.read(readFileSync(`${GYMAPP}assets/store/screenshots-de-2026-12-07/${name}.png`));
const K = png.width / 600;
const px = (x, y) => { const i = (Math.round(y * K) * png.width + Math.round(x * K)) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
const fern = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]));
const pz = (v, von) => +(v / von * 100).toFixed(3);
const H600 = png.height / K;

if (was === 'farbe') {
  for (const p of rest) { const [x, y] = p.split(',').map(Number); console.log(p, hex(px(x, y))); }
} else if (was === 'kasten') {
  const [x0, y0, x1, y1] = rest[0].split(',').map(Number); const tol = Number(rest[1] ?? 14);
  const grund = px(x0, y0); let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  for (let Y = Math.round(y0 * K); Y <= Math.round(y1 * K); Y++) for (let X = Math.round(x0 * K); X <= Math.round(x1 * K); X++) {
    const i = (Y * png.width + X) * 4; if (fern([png.data[i], png.data[i + 1], png.data[i + 2]], grund) > tol) { a = Math.min(a, X); b = Math.min(b, Y); c = Math.max(c, X); d = Math.max(d, Y); }
  }
  if (a === Infinity) console.log('nichts gefunden, Grund', hex(grund));
  else console.log(`grund ${hex(grund)}  600er: x ${(a / K).toFixed(1)}..${((c + 1) / K).toFixed(1)}  y ${(b / K).toFixed(1)}..${((d + 1) / K).toFixed(1)}  |  --x:${pz(a, png.width)};--y:${pz(b, png.height)};--w:${pz(c + 1 - a, png.width)};--h:${pz(d + 1 - b, png.height)}`);
} else if (was === 'zeile' || was === 'spalte') {
  const [fest, von, bis] = rest.map(Number); const laeufe = []; let start = Math.round(von * K), alt = null;
  for (let t = Math.round(von * K); t <= Math.round(bis * K); t++) {
    const X = was === 'zeile' ? t : Math.round(fest * K), Y = was === 'zeile' ? Math.round(fest * K) : t; const i = (Y * png.width + X) * 4; const c = [png.data[i], png.data[i + 1], png.data[i + 2]];
    if (alt && fern(c, alt) > 10) { laeufe.push([start, t - 1, alt]); start = t; }
    alt = alt && fern(c, alt) <= 10 ? alt : c;
  }
  laeufe.push([start, Math.round(bis * K), alt]);
  for (const [s, e, c] of laeufe) if (e - s >= 2) console.log(`${(s / K).toFixed(1)}..${((e + 1) / K).toFixed(1)}  ${hex(c)}  (${pz(s, was === 'zeile' ? png.width : png.height)}% .. ${pz(e + 1, was === 'zeile' ? png.width : png.height)}%)`);
}
console.error(`[${png.width}×${png.height}, 600er-Höhe ${H600.toFixed(1)}]`);
