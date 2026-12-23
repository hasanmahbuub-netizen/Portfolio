import { memo, useEffect, useRef } from 'react';
import { QUALIFIE } from './content.js';
import { Story } from './bits.jsx';
import { track, useStill, useTall } from './scroll.js';

const NO = (n) => String(n).padStart(3, '0');
const SPOTS = [18, 61, 97, 139, 176, 214, 251, 297, 331];
/* 350 small ads and nine boxed ones, for 350 applicants and nine partners. */
const Ads = memo(function Ads() {
  const out = []; let b = 0;
  for (let n = 1; n <= 350; n++) { if (SPOTS[b] === n) { b++; out.push(<div key={`b${b}`} className={`boxed c${b % 3}`}><b>Talent wanted</b><span>Brand partner {b} of 9</span></div>); } out.push(<p key={n}><b>{NO(n)} Student</b> seeks a first chance. Will work hard. Ready to start.</p>); }
  return out;
});

export default function Classifieds() {
  const sheet = useRef(), lens = useRef(), inner = useRef(); const still = useStill(), tall = useTall();
  useEffect(() => {
    const S = sheet.current, L = lens.current, I = inner.current; const K = tall ? 5.2 : 3.1; let hand = false, x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const put = () => { const R = L.clientWidth / 2; L.style.transform = `translate(${x - R}px,${y - R}px)`; I.style.transform = `translate(${R - x * K}px,${R - y * K}px) scale(${K})`; };
    const go = () => { raf = 0; x += (tx - x) * .2; y += (ty - y) * .2; put(); if (Math.hypot(tx - x, ty - y) > .3) raf = requestAnimationFrame(go); }; const aim = (a, b) => { tx = a; ty = b; raf ||= requestAnimationFrame(go); };
    const size = () => { I.style.width = `${S.clientWidth}px`; I.style.height = `${S.clientHeight}px`; if (!hand) { x = tx = S.clientWidth * .62; y = ty = S.clientHeight * .4; } put(); }; const ro = new ResizeObserver(size); ro.observe(S);
    const tr = track(S, (p) => { if (!hand && !still) aim(S.clientWidth * (.5 + .34 * Math.sin(p * 9)), S.clientHeight * Math.min(.95, Math.max(.05, (p - .2) * 1.5))); }, { view: true });
    const move = (e) => { const r = S.getBoundingClientRect(); hand = true; aim(e.clientX - r.left, e.clientY - r.top - (e.pointerType === 'touch' ? L.clientWidth * .55 : 0)); }; const leave = () => { hand = false; };
    S.addEventListener('pointermove', move); S.addEventListener('pointerleave', leave); return () => { tr.stop(); ro.disconnect(); S.removeEventListener('pointermove', move); S.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, [still, tall]);
  return (
    <section className="classifieds" id="classifieds">
      <div className="ctop"><b className="big">350+</b><Story s={QUALIFIE} org="Qualifie" /></div>
      <div className="adwrap" ref={sheet} role="img" aria-label="A page of 350 tiny classified ads, one per applicant, with nine larger boxed ads for the brand partners. A magnifying glass moves over them.">
        <div className="ads"><Ads /></div>
        <div className="lens" ref={lens}><div className="glass"><div className="ads" ref={inner}><Ads /></div></div><img src="/loupe.webp" alt="" loading="lazy" /></div>
      </div>
    </section>
  );
}
