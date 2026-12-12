// Mehrere Bilder (oder Ausschnitte davon) nebeneinander auf ein Blatt: node kontakt.mjs <aus.jpg> <zoom> <x,y,w,h | ganz> <spalten> <bild> [bild …]
import { oeffnen } from './cdp.mjs';
import { writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { execFileSync } from 'node:child_process';
const [aus, zoomS, schnitt, spaltenS, ...bilder] = process.argv.slice(2);
const zoom = Number(zoomS), spalten = Number(spaltenS);
const groesse = (p) => { const t = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', p]).toString(); return [Number(/pixelWidth: (\d+)/.exec(t)[1]), Number(/pixelHeight: (\d+)/.exec(t)[1])]; };
const zellen = bilder.map((p) => {
  const [bw, bh] = groesse(p);
  const [x, y, w, h] = schnitt === 'ganz' ? [0, 0, bw, bh] : schnitt.split(',').map(Number);
  return { p, w: w * zoom, h: h * zoom, stil: `width:${w * zoom}px;height:${h * zoom}px;background:url(file://${p}) -${x * zoom}px -${y * zoom}px / ${bw * zoom}px ${bh * zoom}px no-repeat` };
});
const zw = Math.max(...zellen.map((z) => z.w)), zh = Math.max(...zellen.map((z) => z.h));
const breite = Math.ceil(spalten * (zw + 8) + 8), hoehe = Math.ceil(Math.ceil(zellen.length / spalten) * (zh + 26) + 8);
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#444;font:12px -apple-system,sans-serif;color:#fff}.g{display:grid;grid-template-columns:repeat(${spalten},${zw}px);gap:8px;padding:8px}.z b{display:block;height:18px;font-weight:500;overflow:hidden;white-space:nowrap}.z i{display:block;image-rendering:auto}</style><div class="g">${zellen.map((z) => `<div class="z"><b>${basename(z.p)}</b><i style="${z.stil}"></i></div>`).join('')}</div>`;
const datei = aus.replace(/\.jpg$/, '.html'); writeFileSync(datei, html);
const seite = await oeffnen({ width: breite, height: hoehe, dpr: 1, port: 9337 });
try { await seite.goto('file://' + datei); await seite.warte(300); await seite.shot(aus, { quality: 85 }); console.log(aus, breite + '×' + hoehe); } finally { await seite.zu(); }
