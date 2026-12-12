// Baut /gingr/index.html und /en/gingr/index.html im Webseiten-Zweig aus seite.html (die englische über
// en.mjs) und daneben je eine Vorschau als eine Datei.
import fs from 'node:fs';
import { PAARE, LAGEN } from './en.mjs';
const S = new URL('.', import.meta.url).pathname.replace(/\/$/, ''); // der Ordner dieser Datei
const W = S.replace(/\/[^/]+$/, ''); // das Repo: der Ordner über diesem

// heatColor wie in gingr.js
const RUHE = '#33302A', AKZENT = '#F0942E', MIN_TINT = 0.12;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const zuL = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const vonL = c => c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
function oklab([R, G, B]) {
  const r = zuL(R / 255), g = zuL(G / 255), b = zuL(B / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const k = c => Math.max(0, Math.min(255, Math.round(255 * vonL(Math.max(0, Math.min(1, c)))))).toString(16).padStart(2, '0');
function vonOklab(L, A, B) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return '#' + k(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) + k(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) + k(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
}
const LR = oklab(hex(RUHE)), LA = oklab(hex(AKZENT));
export function farbe(w) { if (!(w > 0)) return RUHE; if (w >= 1) return AKZENT; const t = MIN_TINT + (1 - MIN_TINT) * w; return vonOklab(...[0, 1, 2].map(i => LR[i] + (LA[i] - LR[i]) * t)); }

const regionen = JSON.parse(fs.readFileSync(`${S}/regionen.json`, 'utf8'));
const js = fs.readFileSync(`${W}/gingr.js`, 'utf8');
const UEBUNG = eval('(' + js.match(/var UEBUNG = (\{[\s\S]*?\n  \});/)[1] + ')');
const TRAININGS = eval('(' + js.match(/var TRAININGS = (\{[\s\S]*?\n  \});/)[1] + ')');
function woche(namen) {
  const s = {};
  for (const n of namen) for (const [u, z] of TRAININGS[n]) { for (const m of UEBUNG[u][0]) s[m] = (s[m] || 0) + z; for (const m of UEBUNG[u][1]) s[m] = (s[m] || 0) + z / 2; }
  const h = Math.max(...Object.values(s)); return Object.fromEntries(Object.entries(s).map(([m, v]) => [m, v / h]));
}
const STAND = { diese: woche(['druecken', 'ziehen', 'oberkoerper']) };
function farben(stand, seite) {
  return regionen[seite].map((ms, i) => `--r${i}:${farbe(Math.max(0, ...ms.map(m => stand[m] || 0)))}`).join(';');
}

const VORLAGE = fs.readFileSync(`${S}/seite.html`, 'utf8');
function englisch(t) {
  for (const [de, en] of [...LAGEN, ...PAARE]) {
    if (!t.includes(de)) throw new Error('en.mjs: steht nicht mehr in seite.html: ' + de.slice(0, 90));
    t = t.replaceAll(de, en);
  }
  return t;
}
// Lagen auf den Handy-Bildern: {{L:x0,y0,x1,y1}} im 600er-Raster (600 × 1303,64) wird zu Prozent der Bildfläche,
// {{L:…:qx,qy}} nimmt die Pixel von einer anderen Stelle; {{F:px}} ist eine Schriftgröße im selben Raster.
const H600 = 600 * 2868 / 1320;
const r3 = n => +n.toFixed(3);
function seite(vorlage) {
  const html = vorlage
    .replace('{{SYMBOLE}}', fs.readFileSync(`${S}/symbole.svg.txt`, 'utf8'))
    .replaceAll('{{QR}}', fs.readFileSync(`${S}/qr.svg.txt`, 'utf8').trim())
    .replace('{{BANK}}', fs.readFileSync(`${S}/bank.svg.txt`, 'utf8').trim())
    .replace(/\{\{FARBEN:(\w+):(\w+)\}\}/g, (_, s, seite) => farben(STAND[s], seite))
    .replace(/\{\{L:([\d.]+),([\d.]+),([\d.]+),([\d.]+)(?::([\d.]+),([\d.]+))?\}\}/g, (_, x0, y0, x1, y1, qx, qy) =>
      `--x:${r3(x0 / 6)};--y:${r3(y0 / H600 * 100)};--w:${r3((x1 - x0) / 6)};--h:${r3((y1 - y0) / H600 * 100)}` + (qx === undefined ? '' : `;--sx:${r3(qx / 6)};--sy:${r3(qy / H600 * 100)}`))
    .replace(/\{\{F:([\d.]+)\}\}/g, (_, px) => `${r3(px / H600 * 100)}cqh`);
  if (/\{\{/.test(html)) throw new Error('Platzhalter übrig');
  return html;
}
// Deutsche Wörter, die in der englischen Seite stehen geblieben sind: gelesen werden nur Text, alt, aria-label
// und content, nicht die Klassennamen und nicht die Kommentare.
function deutschesUebrig(html) {
  const ohne = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script(?! type="application\/(ld\+)?json")[\s\S]*?<\/script>/g, '').replace(/<svg class="vorrat"[\s\S]*?<\/svg>/, '');
  const lesbar = [...ohne.matchAll(/(?:alt|aria-label|content)="([^"]*)"/g)].map(m => m[1]).join('\n') + '\n' + ohne.replace(/<[^>]+>/g, '\n');
  const erlaubt = /haftungsbeschränkt|Handball Herren|Datenschutz|Widerruf|Deutsch/g;
  return [...new Set((lesbar.replace(erlaubt, '').match(/[^\n]*(?:[äöüÄÖÜß]|\b(?:und|oder|der|die|das|für|mit|ist|dein|deine|kostenlos|Woche|Satz|laden|bei|nicht|auf)\b)[^\n]*/g) || []).map(z => z.trim().slice(0, 90)))];
}

// Vorschau: alles in einer Datei, Verweise auf die Webseite absolut. Der Sprachknopf führt zur Vorschau der
// anderen Sprache, wenn ihre Adresse hier steht.
const VORSCHAU = { de: 'https://claude.ai/artifact/6UWQcNWg4WdMMdqAgSUiCb', en: 'https://claude.ai/artifact/5jwuKg4ubNzEMX2XyVzhUm' };
const SUCHE = {
  de: 'Draft of the GingR app website in the world of its gym poster: ginger ground, heavy black type, the GRATIS tag on a string, the bench-press figure and one large real phone in which a set gets ticked. Then the muscle figure that fills through a sample training week, three friends screens, what is free compared with Hevy and Strong, and a ginger download close.',
  en: 'Draft of the English GingR app website in the world of its gym poster: ginger ground, heavy black type, the FREE tag on a string, the bench-press figure and one large real phone in which a set gets ticked. Then the muscle figure that fills through a sample training week, three phones with friends, a comparison with Hevy and Strong in giant figures, and the download links.',
};
const b64 = (p, typ) => `data:${typ};base64,${fs.readFileSync(p).toString('base64')}`;
const css = fs.readFileSync(`${W}/gingr-seite.css`, 'utf8').replace(/url\("\/fonts\/([\w-]+)\.woff2"\)/g, (_, n) => `url("${b64(`${W}/fonts/${n}.woff2`, 'font/woff2')}")`);
function vorschau(html, sprache) {
  const andere = sprache === 'de' ? 'en' : 'de';
  const v = html
    .replace(/<link rel="stylesheet"[^>]+>/, () => `<style>${css}</style>`)
    .replace(/<link rel="preload"[^>]+>\n/, '')
    .replace(/\s*<link rel="(icon|apple-touch-icon|manifest)"[^>]+>/g, '')
    .replace(/<script src="\/assets\/vendor\/gsap.min.js[^>]+><\/script>\n\s*<script src="\/assets\/vendor\/ScrollTrigger[^>]+><\/script>\n\s*<script src="\/gingr.js[^>]+><\/script>/, '')
    .replace(/\s*srcset="[^"]+"\s*sizes="[^"]+"/g, '')
    .replace(/\/assets\/img\/([\w-]+)\.webp/g, (_, n) => b64(`${W}/assets/img/${n}.webp`, 'image/webp'))
    .replace(/(<a class="sprache" href=")[^"]+/, (_, a) => a + (VORSCHAU[andere] || (andere === 'en' ? '/en/gingr/' : '/gingr/')))
    .replace(/(href)="\/(?!\/)/g, '$1="https://www.ly-webstudio.de/')
    .replace('</title>', () => `</title>\n    <meta name="claude:search" content="${SUCHE[sprache]}">`)
    .replace('</body>', () => `<script>${fs.readFileSync(`${W}/assets/vendor/gsap.min.js`, 'utf8')}</script>\n<script>${fs.readFileSync(`${W}/assets/vendor/ScrollTrigger.min.js`, 'utf8')}</script>\n<script>${js}</script>\n</body>`);
  const datei = sprache === 'de' ? 'index.html' : 'en.html';
  fs.mkdirSync(`${S}/vorschau`, { recursive: true });
  fs.writeFileSync(`${S}/vorschau/${datei}`, v);
  console.log('vorschau', datei, (v.length / 1024 / 1024).toFixed(2), 'MB', 'reste:', (v.match(/(src|href)="\/[^/]/g) || []).length);
}

const de = seite(VORLAGE);
fs.writeFileSync(`${W}/gingr/index.html`, de);
console.log('gingr/index.html', (de.length / 1024).toFixed(1), 'KB; hilft', farbe(0.35));
vorschau(de, 'de');

const en = seite(englisch(VORLAGE));
fs.writeFileSync(`${W}/en/gingr/index.html`, en);
console.log('en/gingr/index.html', (en.length / 1024).toFixed(1), 'KB');
const uebrig = deutschesUebrig(en);
if (uebrig.length) console.log('DEUTSCH ÜBRIG in en/gingr/index.html:\n  ' + uebrig.join('\n  '));
vorschau(en, 'en');
