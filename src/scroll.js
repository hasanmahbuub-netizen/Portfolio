import { useSyncExternalStore, useLayoutEffect, useRef } from 'react';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/* Eased step of p between a and b. */
export const step = (a, b, p) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lin = (a, b, p) => clamp((p - a) / (b - a));
export const mix = (a, b, t) => a + (b - a) * t;

const items = new Set(); let raf = 0, last = 0, moved = 0;
function frame() {
  raf = 0; let busy = false; const vh = window.innerHeight, t = performance.now(), dt = Math.min(80, t - last); last = t;
  for (const it of items) {
    const r = it.el.getBoundingClientRect(); const near = r.bottom > -vh && r.top < vh * 2;
    if (!near && it.p !== null && !it.moving) continue;
    const at = it.view ? clamp((vh - r.top) / (vh + r.height)) : clamp(-r.top / Math.max(1, r.height - vh));
    /* settle = [from, to]: left standing between the two, the scene plays on to the end */
    let goal = at; if (it.settle) { const [a, b] = it.settle; if (at < it.at - .002 || at < a) it.floor = 0; it.at = at; if (at >= a && at < b && near) { it.floor = Math.max(it.floor, at); if (t - moved > 350 && it.floor < b) it.floor = Math.min(b, it.floor + dt * .00022); if (it.floor < b) busy = true; } goal = Math.max(at, it.floor); }
    const p = it.p === null || !near ? goal : it.p + (goal - it.p) * (1 - Math.pow(1 - it.ease, Math.max(dt, 4) / 16.7)); it.moving = Math.abs(goal - p) > .0004; const next = it.moving ? p : goal;
    if (it.moving) busy = true; if (next !== it.p || it.dirty) { it.p = next; it.dirty = false; it.fn(next); }
  }
  if (busy) wake(); else last = performance.now();
}
function wake() { raf ||= requestAnimationFrame(frame); }
if (typeof window !== 'undefined') { addEventListener('scroll', () => { moved = performance.now(); wake(); }, { passive: true }); addEventListener('resize', () => { items.forEach((i) => { i.dirty = true; }); wake(); }); }

/* Calls fn(0..1) as el passes. Default: progress through a pinned section. view: from entering to leaving the screen. */
export function track(el, fn, { view = false, ease = .16, settle } = {}) {
  const it = { el, fn, view, ease, settle, at: 0, floor: 0, p: null, dirty: true }; items.add(it); wake();
  return { stop: () => items.delete(it), redraw: () => { it.dirty = true; wake(); } };
}

const media = (q) => { const m = window.matchMedia(q); return [(cb) => { m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); }, () => m.matches]; };
const tall = media('(max-aspect-ratio: 9/10)'), still = media('(prefers-reduced-motion: reduce)');
export const useTall = () => useSyncExternalStore(...tall);
export const useStill = () => useSyncExternalStore(still[0], () => still[1]() || !!navigator.connection?.saveData);

/* One design pixel, --u, as plain px: Safari applies page zoom twice to font sizes made from cqw, so text outgrew its boxes at 115%. */
export function useUnit(n) {
  const ref = useRef(null);
  useLayoutEffect(() => { const e = ref.current, set = () => e.style.setProperty('--u', `${parseFloat(getComputedStyle(e).width) / n}px`); set(); const o = new ResizeObserver(set); o.observe(e); return () => o.disconnect(); }, [n]);
  return ref;
}
