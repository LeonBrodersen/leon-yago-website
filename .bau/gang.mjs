// Die ganze Seite in Bildschirm-Schritten: node gang.mjs <ordner> <desktop|handy|handygross> [still]
// handy ist 390 × 664 (so viel zeigt ein iPhone im Browser), handygross 390 × 844.
import { oeffnen } from './cdp.mjs';
import { rmSync, mkdirSync } from 'node:fs';
const BASIS = process.env.BASIS || 'http://localhost:8182'; // BASIS=https://www.ly-webstudio.de prüft die Live-Seite
const [ordner, art = 'desktop', still] = process.argv.slice(2);
const G = { desktop: { width: 1440, height: 900, dpr: 1, port: 9333 }, handy: { width: 390, height: 664, dpr: 2, mobile: true, port: 9334 }, handygross: { width: 390, height: 844, dpr: 2, mobile: true, port: 9334 }, klein: { width: 320, height: 568, dpr: 2, mobile: true, port: 9334 } }[art];
rmSync(ordner, { recursive: true, force: true }); mkdirSync(ordner, { recursive: true });
const seite = await oeffnen({ ...G, reduced: still === 'still', ohneJs: still === 'ohnejs' });
try {
  await seite.goto(BASIS + (process.env.SEITE || '/gingr/') + '?r=' + process.pid); // SEITE=/en/gingr/ für die englische Seite
  await seite.warte(2800);
  let n = 0;
  const bild = async (name) => { n++; await seite.shot(`${ordner}/${String(n).padStart(2, '0')}-${name}.jpg`, { quality: 70 }); };
  const scroll = async (y, ms = 1500) => { await seite.eval(`window.scrollTo(0, ${Math.round(y)}); if (window.ScrollTrigger) ScrollTrigger.update();`); await seite.warte(ms); };
  const pins = await seite.eval(`return window.ScrollTrigger ? ScrollTrigger.getAll().filter(s => s.pin).map(s => [Math.round(s.start), Math.round(s.end)]) : [];`);
  const hoehe = await seite.eval('return document.documentElement.scrollHeight');
  console.log(art, 'pins', JSON.stringify(pins), 'hoehe', hoehe, 'breite', await seite.eval('return document.documentElement.scrollWidth'), 'klassen', await seite.eval('return document.documentElement.className'));
  await bild('anfang');
  let y = 0;
  if (pins[0] && pins[0][0] === 0) {
    const [a, e] = pins[0];
    for (const [name, p] of [['mi', 1 / 3], ['fr', 2 / 3], ['beine', 1]]) { await scroll(a + (e - a) * p - (p === 1 ? 2 : 0), 1700); await bild('woche-' + name); }
    y = e;
  }
  const schritt = Math.round(G.height * 0.86);
  for (y += schritt; y < hoehe - G.height; y += schritt) { await scroll(y, 2300); await bild(String(y)); }
  await scroll(hoehe, 1500); await bild('fuss');
  console.log('fehler', JSON.stringify(seite.fehler.slice(0, 6)), 'anfragen', seite.anfragen.length, 'fremd', JSON.stringify(seite.anfragen.filter((u) => !u.startsWith(BASIS + '/') && !u.startsWith('data:') && !u.startsWith('blob:')).slice(0, 5)));
  console.log('quer', JSON.stringify(await seite.eval(`const b = document.documentElement.clientWidth; return [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > b + 1 || r.left < -1) && !e.closest('.ueb-liste, .tel, .figuren, svg'); }).slice(0, 6).map(e => e.className || e.tagName);`)));
} finally { await seite.zu(); }
