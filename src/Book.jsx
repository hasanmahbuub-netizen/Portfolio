import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from './content.js';
import { art } from './film.js';
import { book } from './book-gl.js';
import { track, useStill, useTall } from './scroll.js';

const Cap = ({ p, on }) => <div className={`cap${on ? ' on' : ''}`} inert={!on}><h3>{p.name}</h3><p><b>{p.line}</b></p><p>{p.more}</p>{p.href && <a className="btn" href={p.href} target="_blank" rel="noreferrer">{p.cta}</a>}</div>;

/* The supplement. Scrolling turns its pages; the buttons and arrow keys scroll. */
export default function Book() {
  const box = useRef(), cv = useRef(); const still = useStill(), tall = useTall(); const [at, setAt] = useState(0); const steps = tall ? PROJECTS.length : PROJECTS.length / 2;
  useEffect(() => {
    if (still) return; let b, tr; const el = box.current;
    const io = new IntersectionObserver((e) => { if (!e.some((x) => x.isIntersecting) || b) return; b = book(cv.current, () => tr.redraw()); tr = track(el, (p) => {
      /* hold each spread for a while, turn in between */
      const f = p * (steps + .8), i = Math.floor(f), t = i >= steps ? steps : i + Math.min(1, Math.max(0, (f - i - .42) / .58)); b?.draw(t, tall); setAt(Math.round(t)); }, { ease: .13 }); }, { rootMargin: '120% 0px' });
    io.observe(el); return () => { io.disconnect(); tr?.stop(); b?.free(); };
  }, [still, tall, steps]);
  const go = (n) => { const el = box.current, k = Math.min(steps, Math.max(0, n)); window.scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * (k + .2) / (steps + .8), behavior: 'smooth' }); };
  if (still) return <section className="book flat" id="projects"><h2 className="blk">Things I built</h2><div className="shelf">{PROJECTS.map((p, i) => <div key={p.name}><img src={art(`/pages/p${i + 1}.webp`)} alt="" loading="lazy" /><Cap p={p} on /></div>)}</div></section>;
  const shown = (i) => tall ? at === i + 1 : at === Math.floor(i / 2) + 1;
  return (
    <section className="book pinned" id="projects" ref={box} style={{ height: `${(steps + 1) * 78 + 60}vh` }} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); }}>
      <div className="pin">
        <h2 className="sr">Things I built: eight projects</h2><canvas key={String(tall)} ref={cv} aria-hidden="true" onClick={(e) => go(at + (e.clientX > innerWidth / 2 ? 1 : -1))} />
        <div className={`intro${at === 0 ? ' on' : ''}`}><p>A supplement of eight products I made or designed. Scroll and the pages turn.</p></div>
        <div className="caps">{PROJECTS.map((p, i) => <Cap key={p.name} p={p} on={shown(i)} />)}</div>
        <div className="turn"><button onClick={() => go(at - 1)} disabled={at === 0}>Back</button><ol>{PROJECTS.map((p, i) => <li key={p.name}><button className={shown(i) ? 'on' : ''} onClick={() => go(tall ? i + 1 : Math.floor(i / 2) + 1)}>{p.name}</button></li>)}</ol><button onClick={() => go(at + 1)} disabled={at === steps}>Turn the page</button></div>
      </div>
    </section>
  );
}
