import { oeffnen } from './cdp.mjs';
const seite = await oeffnen({ width: 1200, height: 630, dpr: 1, port: 9337 });
try {
  await seite.goto(process.argv[2]); // http://localhost:8182/.bau/teilen.html, mit ?lang=en das englische Bild (über den Server, sonst lädt die Schrift nicht)
  await seite.eval('await document.fonts.ready;');
  await seite.warte(900);
  await seite.shot(process.argv[3], { quality: 88 });
  console.log('fehler', JSON.stringify(seite.fehler.slice(0, 4)));
} finally { await seite.zu(); }
