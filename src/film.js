/* A numbered picture sequence. The small files are all kept (every eighth first); only the pictures near the playhead, and a few spread along the way, stay decoded.
   Decoding happens ahead of time and off the main thread, so scrolling back never waits for a picture. */
const NEAR = 6, SPREAD = 12, HANDS = 3;
/* some browsers cannot turn an AVIF file into a bitmap directly: use an ordinary picture there */
const bitmap = (file) => createImageBitmap(file).catch(async () => { const im = new Image(), url = URL.createObjectURL(file); im.src = url; try { await im.decode(); return im; } finally { URL.revokeObjectURL(url); } });
/* Pictures keep their names between editions, and browsers keep them for a week. Raise the number after printing again, here and in index.html, so nobody sees an old photo inside a new page. */
export const art = (path) => `${path}?v=2`;
export function film(dir, count, onLoad, onAll) {
  const files = new Array(count), pics = new Array(count), failed = new Set(), at = new Set(); let started = false, over = false, head = 0;
  const order = []; for (const s of [8, 4, 2, 1]) for (let i = 0; i < count; i += s) if (!order.includes(i)) order.push(i); if (!order.slice(0, 9).includes(count - 1)) order.splice(1, 0, count - 1);
  const anchor = (i) => i % SPREAD === 0 || i === count - 1, wanted = (i) => anchor(i) || Math.abs(i - head) <= NEAR;
  const load = async () => { const next = async () => { const i = order.shift(); if (i === undefined || over) return; try { const r = await fetch(art(`${dir}/${String(i).padStart(3, '0')}.avif`)); if (r.ok) { files[i] = await r.blob(); decode(); } } catch { /* the neighbour stands in */ } return next(); }; await Promise.all([0, 1, 2, 3, 4, 5].map(next)); if (!over) onAll?.(); };
  function decode() {
    for (let i = 0; i < count; i++) if (pics[i] && !wanted(i)) { pics[i].close?.(); pics[i] = undefined; }
    while (at.size < HANDS) {
      let best = -1; for (let i = 0; i < count; i++) if (files[i] && !pics[i] && !at.has(i) && !failed.has(i) && wanted(i) && (best < 0 || Math.abs(i - head) < Math.abs(best - head))) best = i;
      if (best < 0) return; const i = best; at.add(i);
      bitmap(files[i]).then((b) => { if (over || !wanted(i)) b.close?.(); else { pics[i] = b; onLoad?.(i); } }, () => failed.add(i)).finally(() => { at.delete(i); if (!over) decode(); });
    }
  }
  return {
    start() { if (!started) { started = true; load(); } },
    get(p) { const w = Math.round(p * (count - 1)); if (w !== head) { head = w; decode(); } for (let d = 0; d < count; d++) { if (pics[w - d]) return pics[w - d]; if (pics[w + d]) return pics[w + d]; } return null; },
    stop() { over = true; for (const b of pics) b?.close?.(); pics.length = 0; },
  };
}
export function fit(canvas) {
  const d = Math.min(window.devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
  return d;
}
