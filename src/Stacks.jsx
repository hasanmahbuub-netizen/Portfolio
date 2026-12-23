import { useEffect, useRef } from 'react';
import { KUTUSH } from './content.js';
import { Story } from './bits.jsx';
import { art, film, fit } from './film.js';
import { track, useStill, useTall } from './scroll.js';

/* where the tall pile starts and the labels end in the upright picture, as parts of its height */
const PILE = .48, BASE = .87;

/* 40 newspapers against 130: the same paper stacked 1 and 3.25 times. */
export default function Stacks() {
  const box = useRef(), cv = useRef(), num = useRef(); const still = useStill(), tall = useTall(); const v = tall ? '-m' : '', count = tall ? 30 : 44;
  useEffect(() => {
    const c = cv.current, x = c.getContext('2d'), words = num.current.closest('.told');
    /* wide: the picture fills the screen. upright: it shrinks until the tall pile fits under the words, and its edges stretch to fill the rest */
    const draw = (im) => {
      const w = innerWidth, h = innerHeight, iw = im.width, ih = im.height; let s = Math.max(w / iw, h / ih), X = w - iw * s, Y = h - ih * s;
      if (tall) { const end = words.lastElementChild.getBoundingClientRect().bottom - c.getBoundingClientRect().top; s = Math.min(s, (h * .98 - end - 14) / (ih * (BASE - PILE))); X = (w - iw * s) / 2; Y = h * .98 - ih * s * BASE; }
      const W = iw * s, H = ih * s, d = fit(c); x.setTransform(d, 0, 0, d, 0, 0);
      if (tall) { x.drawImage(im, 0, 0, iw, 2, 0, 0, w, Y + 1); if (X > 0) { x.drawImage(im, 0, 0, 2, ih, 0, Y, X + 1, H); x.drawImage(im, iw - 2, 0, 2, ih, X + W - 1, Y, X + 1, H); } }
      x.drawImage(im, X, Y, W, H);
    };
    if (still) { num.current.textContent = '3.25'; const im = new Image(), go = () => im.naturalWidth && draw(im); im.onload = go; im.src = art(`/film/stacks${v}.webp`); document.fonts.ready.then(go); addEventListener('resize', go); return () => { im.onload = null; removeEventListener('resize', go); }; }
    let tr = null; const f = film(`/film/stacks${v}`, count, () => tr?.redraw());
    tr = track(box.current, (p0) => { const p = Math.min(1, p0 / .8); const im = f.get(p); if (im) draw(im); num.current.textContent = (1 + 2.25 * Math.round(p * (count - 1)) / (count - 1)).toFixed(2).replace(/^1\.00$/, '1'); }, { settle: [.03, .8] });
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); f.start(); } }, { rootMargin: '250%' }); near.observe(box.current);
    return () => { near.disconnect(); tr.stop(); f.stop(); };
  }, [still, v, count, tall]);
  return (
    <section className="stacks pinned" id="stacks" ref={box}>
      <div className="pin"><img className="cover" src={art(`/film/stacks${v}.webp`)} alt="Two stacks of newspapers. The second is 3.25 times as tall as the first." loading="lazy" /><canvas ref={cv} aria-hidden="true" />
        <div className="told"><b className="big"><span ref={num}>3.25</span><i>times</i></b><Story s={KUTUSH} org="Kutush pet shop" /></div>
      </div>
    </section>
  );
}
