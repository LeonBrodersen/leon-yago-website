// Ein kleiner Treiber für headless Chrome über das DevTools-Protokoll, ohne Abhängigkeiten.
// const seite = await oeffnen({ width: 1440, height: 900, dpr: 1 }); await seite.goto(url);
// await seite.eval('…'); await seite.shot('/pfad.jpg'); await seite.zu();
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { tmpdir } from 'node:os';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

export async function oeffnen({ width, height, dpr = 1, mobile = false, port = 9333, reduced = false, ohneJs = false }) {
  const proc = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${port}`, '--hide-scrollbars', '--disable-gpu', '--no-first-run',
    `--user-data-dir=${tmpdir()}/gingr-chrome-${port}`, 'about:blank',
  ], { stdio: 'ignore' });
  const ende = setTimeout(() => proc.kill('SIGKILL'), 170000); // Chrome beendet sich nie von selbst
  let ziel;
  for (let i = 0; i < 60 && !ziel; i++) {
    await new Promise((r) => setTimeout(r, 150));
    try {
      const liste = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      ziel = liste.find((t) => t.type === 'page');
    } catch { /* noch nicht da */ }
  }
  if (!ziel) { proc.kill('SIGKILL'); throw new Error('Chrome antwortet nicht'); }
  const ws = new WebSocket(ziel.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let nr = 0;
  const offen = new Map();
  const lauscher = new Map();
  const fehler = [];
  const anfragen = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && offen.has(m.id)) { const [r, j] = offen.get(m.id); offen.delete(m.id); m.error ? j(new Error(m.error.message)) : r(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') fehler.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') fehler.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
    else if (m.method === 'Network.requestWillBeSent') anfragen.push(m.params.request.url);
    else if (m.method && lauscher.has(m.method)) { const f = lauscher.get(m.method); lauscher.delete(m.method); f(m.params); }
  };
  const send = (method, params = {}) => new Promise((r, j) => { const id = ++nr; offen.set(id, [r, j]); ws.send(JSON.stringify({ id, method, params })); });
  const warteAuf = (method) => new Promise((r) => lauscher.set(method, r));
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true });
  if (ohneJs) await send('Emulation.setScriptExecutionDisabled', { value: true });
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
  if (mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  if (reduced) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  return {
    fehler,
    anfragen,
    async goto(url) { const geladen = warteAuf('Page.loadEventFired'); await send('Page.navigate', { url }); await geladen; },
    async eval(expression) {
      const r = await send('Runtime.evaluate', { expression: `(async () => { ${expression} })()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    warte: (ms) => new Promise((r) => setTimeout(r, ms)),
    async shot(pfad, { clip, quality = 78 } = {}) {
      const params = { format: pfad.endsWith('.png') ? 'png' : 'jpeg', quality };
      if (clip) params.clip = { scale: 1, ...clip };
      const r = await send('Page.captureScreenshot', params);
      mkdirSync(dirname(pfad), { recursive: true });
      writeFileSync(pfad, Buffer.from(r.data, 'base64'));
    },
    async zu() { clearTimeout(ende); try { ws.close(); } catch { /* egal */ } proc.kill('SIGKILL'); },
  };
}
