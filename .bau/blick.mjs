// Ein Bild des Fensters an einer Stelle: node blick.mjs <aus.jpg> <breite> <höhe> <auswahl> <versatz> [warte ms] [url]
// <auswahl> „ende“ scrollt ans Seitenende. CSP=1 hängt der Seite die Regel an, mit der ein Artefakt keine Daten nachladen darf.
import { oeffnen } from './cdp.mjs';
const [aus, b, h, auswahl, versatz = '0', warte = '2500', url = 'http://localhost:8182/gingr/'] = process.argv.slice(2);
const seite = await oeffnen({ width: +b, height: +h, dpr: +(process.env.DPR ?? 1), mobile: +b < 600, port: 9339 });
try {
  await seite.goto(url + (url.startsWith('file:') ? '' : '?b=' + process.pid));
  await seite.warte(2200);
  const y = auswahl === 'ende' ? await seite.eval('return document.documentElement.scrollHeight') : await seite.eval(`return Math.round(document.querySelector(${JSON.stringify(auswahl)}).getBoundingClientRect().top + scrollY - ${+versatz});`);
  await seite.eval(`window.scrollTo(0, ${y}); if (window.ScrollTrigger) ScrollTrigger.update();`);
  if (process.env.JS) await seite.eval(process.env.JS);
  await seite.warte(+warte);
  await seite.shot(aus, { quality: 80 });
  console.log('fehler', JSON.stringify(seite.fehler.slice(0, 4)));
} finally { await seite.zu(); }
