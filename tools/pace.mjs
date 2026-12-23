// node tools/pace.mjs <dist folder> <width> <height> <runs> [slow]   Serves a production build and scrolls it with a steady wheel, down then up, taking no pictures. slow = 4 makes the processor four times slower. Lists every frame over 34 ms with its place on the page and the script behind it.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import http from 'node:http'; import os from 'node:os'; import path from 'node:path';
const [dist, w = '1440', h = '810', runs = '2', slow = '1'] = process.argv.slice(2), type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const web = http.createServer((q, r) => { let f = path.join(dist, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = m ? +m[1] : 0, z = m && m[2] ? +m[2] : b.length - 1; r.writeHead(m ? 206 : 200, { 'Content-Type': type[path.extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'max-age=3600', 'Content-Length': z - a + 1, ...(m && { 'Content-Range': `bytes ${a}-${z}/${b.length}` }) }); r.end(b.subarray(a, z + 1)); }); });
await new Promise((r) => web.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${web.address().port}/`, sl = (t) => new Promise((r) => setTimeout(r, t));
async function run(n) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pace-')), c = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${tmp}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let t; for (let i = 0; i < 60 && !t; i++) { await sl(200); try { const port = fs.readFileSync(path.join(tmp, 'DevToolsActivePort'), 'utf8').split('\n')[0]; t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch { /* not up yet */ } }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let id = 0; const P = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) P[d.id]?.(d.result || d); else if (d.method === 'Runtime.exceptionThrown') console.log('EXCEPTION', d.params.exceptionDetails.exception?.description); };
  const s = (method, params = {}) => new Promise((r) => { P[++id] = r; ws.send(JSON.stringify({ id, method, params })); }), js = async (e) => (await s('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: e })).result?.value;
  await s('Page.enable'); await s('Runtime.enable'); await s('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: false }); await s('Page.navigate', { url }); await sl(2500);
  await js(`window.__f=[];window.__l=[];new PerformanceObserver(l=>{for(const e of l.getEntries())__l.push([e.startTime,e.duration,(e.scripts||[]).map(x=>x.invoker+' '+Math.round(x.duration)).join(', '),Math.round(e.startTime+e.duration-(e.renderStart||0))])}).observe({type:'long-animation-frame'});(function f(t){__f.push([t,scrollY]);requestAnimationFrame(f)})(performance.now())`);
  if (+slow > 1) await s('Emulation.setCPUThrottlingRate', { rate: +slow });
  const max = await js('document.documentElement.scrollHeight-innerHeight');
  for (const dir of ['down', 'up']) {
    await js('__f.length=0;__l.length=0'); const t0 = Date.now();
    await s('Input.synthesizeScrollGesture', { x: +w / 2, y: +h / 2, yDistance: dir === 'down' ? -max : max, speed: 1100, gestureSourceType: 'mouse', preventFling: true });
    const r = JSON.parse(await js(`JSON.stringify((()=>{const d=__f.slice(1).map((x,i)=>[x[0]-__f[i][0],x[1],x[0]]),q=d.map(x=>x[0]).sort((a,b)=>a-b);return{n:d.length,med:q[q.length>>1],p95:q[Math.floor(q.length*.95)],p99:q[Math.floor(q.length*.99)],end:scrollY,slow:d.filter(x=>x[0]>34).map(x=>[Math.round(x[0]),Math.round(x[1]),(__l.find(l=>l[0]<x[2]&&l[0]+l[1]>x[2]-x[0])||[0,0,'no script'])[2]])}})())`));
    console.log(`run ${n} ${dir} ${((Date.now() - t0) / 1000).toFixed(0)}s: ${r.n} frames, median ${r.med.toFixed(1)}, p95 ${r.p95.toFixed(1)}, p99 ${r.p99.toFixed(1)}, over 34 ms: ${r.slow.length}, ends at ${r.end}`); r.slow.forEach((x) => console.log(`   ${x[0]} ms at ${x[1]}  ${x[2]}`));
  }
  ws.close(); c.kill(); await sl(300); fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
for (let n = 1; n <= +runs; n++) await run(n); web.close();
