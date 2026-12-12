// Sucht jede Lage des deutschen Bildes im englischen: node mess.mjs <de.png> <en.png> <fenster> x0,y0,x1,y1 …
// Eingaben im 600er-Raster, Ausgabe: Verschiebung im 600er-Raster und wie gut die Stelle passt (0 = gleich).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const GYMAPP = process.env.GYMAPP || new URL('../../GymApp/', import.meta.url).pathname; // das App-Repo, sonst der Ordner GymApp neben diesem Repo
const require = createRequire(GYMAPP + 'package.json');
const { PNG } = require('pngjs');
const [de, en, fenster, ...kaesten] = process.argv.slice(2);
const A = PNG.sync.read(readFileSync(de)), B = PNG.sync.read(readFileSync(en));
const f = A.width / 600, F = Math.round(+fenster * f);
const grau = (P, x, y) => { const i = (y * P.width + x) * 4; return (P.data[i] * 2 + P.data[i + 1] * 5 + P.data[i + 2]) / 8; };
for (const k of kaesten) {
  const [x0, y0, x1, y1] = k.split(',').map(n => Math.round(+n * f));
  let best = [Infinity, 0, 0], null0 = 0;
  for (let dy = -F; dy <= F; dy++) for (let dx = -6; dx <= 6; dx += 1) {
    let s = 0, n = 0;
    for (let y = y0; y < y1; y += 2) { const yb = y + dy; if (yb < 0 || yb >= B.height) { s += 1e6; continue; }
      for (let x = x0; x < x1; x += 2) { const xb = x + dx; if (xb < 0 || xb >= B.width) continue; s += Math.abs(grau(A, x, y) - grau(B, xb, yb)); n++; } }
    s /= n || 1;
    if (dx === 0 && dy === 0) null0 = s;
    if (s < best[0]) best = [s, dx, dy];
  }
  console.log(k.padEnd(28), 'dx', (best[1] / f).toFixed(1).padStart(5), 'dy', (best[2] / f).toFixed(1).padStart(6), 'passt', best[0].toFixed(2).padStart(6), 'ohne Verschiebung', null0.toFixed(2));
}
