// node tools/shot.mjs <url> <out.png> <width> <height> [scrollY|#id[+px]] [reduce] ...   Several shots: separate with "--".
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const jobs = []; let cur = []; for (const a of process.argv.slice(2)) { if (a === '--') { jobs.push(cur); cur = []; } else cur.push(a); } jobs.push(cur);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'chr-')), port = 9300 + Math.floor(Math.random() * 500);
const c = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${tmp}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const sl = (ms) => new Promise((r) => setTimeout(r, ms)); let t; for (let i = 0; i < 60; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); if (t) break; } catch { /* not up yet */ } await sl(200); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let id = 0; const P = {};
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) P[d.id]?.(d.result || d); else if (d.method === 'Runtime.exceptionThrown') console.log('EXCEPTION', d.params.exceptionDetails.text, d.params.exceptionDetails.exception?.description); else if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) console.log('CONSOLE', d.params.args.map((a) => a.value || a.description).join(' ')); };
const s = (method, params = {}) => new Promise((r) => { P[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await s('Page.enable'); await s('Runtime.enable'); let last = '';
for (const [url, out, w, h, at = '0', red] of jobs) {
  await s('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: +(process.env.DSF || 1), mobile: +w < 700 });
  await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: red ? 'reduce' : 'no-preference' }] });
  const key = url + w + h + red; if (key !== last) { await s('Page.navigate', { url }); await sl(+(process.env.LOAD || 1800)); last = key; }
  const r = await s('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(async()=>{const a=${JSON.stringify(at)};let y;if(a[0]==='#'){const [i,o]=a.split('+');y=document.querySelector(i).getBoundingClientRect().top+scrollY+(+o||0)}else y=+a;scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,${+(process.env.SETTLE || 1500)}));const D=document.documentElement;return [scrollY,D.scrollHeight,D.scrollWidth>innerWidth?'OVERFLOW '+D.scrollWidth:'']})()` });
  if (process.env.CSS) { await s('Runtime.evaluate', { expression: `document.head.append(Object.assign(document.createElement('style'),{textContent:${JSON.stringify(process.env.CSS)}}))` }); await sl(500); }
  const p = await s('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(out, Buffer.from(p.data, 'base64')); console.log(path.basename(out), r.result?.value?.join(' '));
}
ws.close(); c.kill(); await sl(400); fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 });
