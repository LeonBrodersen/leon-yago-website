import fs from 'node:fs';
import { createRequire } from 'node:module';
const GYMAPP = process.env.GYMAPP || new URL('../../GymApp/', import.meta.url).pathname; // das App-Repo, sonst der Ordner GymApp neben diesem Repo
const ts = createRequire(GYMAPP)('typescript');
const src = fs.readFileSync(GYMAPP + 'src/components/charts/body-paths.ts', 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const out = {};
new Function('exports', 'require', js)(out, () => ({}));
const art = out.BODY_ARTWORK.male;
const W = out.BODY_W, H = out.BODY_H;
let sym = '', regions = {};
for (const side of ['front', 'back']) {
  const id = side === 'front' ? 'vorn' : 'hinten';
  regions[id] = art[side].regions.map(r => r.muscles);
  sym += `<symbol id="koerper-${id}" viewBox="0 0 ${W} ${H}"><path fill="var(--silhouette,#26241F)" d="${art[side].outline}"/>` +
    art[side].regions.map((r, i) => `<path fill="var(--r${i},#33302A)" d="${r.paths.join('')}"/>`).join('') + '</symbol>';
}
fs.writeFileSync('symbole.svg.txt', sym);
fs.writeFileSync('regionen.json', JSON.stringify(regions));
console.log(W, H, (sym.length/1024).toFixed(1)+' KB', Object.fromEntries(Object.entries(regions).map(([k,v])=>[k,v.length])));
console.log(JSON.stringify(regions));
