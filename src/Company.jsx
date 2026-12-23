import { useEffect, useRef } from 'react';
import MARK from './mark.json';
import { COMPANY, PITCH } from './content.js';
import { art, fit } from './film.js';
import { track, step, lin, mix, useStill, useTall } from './scroll.js';

const N = MARK.p.length / 2, SEEDS = 2;
/* Every dot has a place in the mark. The two nearest its middle are the two who started. The rest arrive around them. */
const D = [...Array(N).keys()].map((i) => ({ x: MARK.p[i * 2] / 1000, y: MARK.p[i * 2 + 1] / 1000, a: i * 2.39996 })).sort((a, b) => Math.hypot(a.x - .5, a.y - .5) - Math.hypot(b.x - .5, b.y - .5));

/* Brain Station 23, in its own colours: two dots become exactly 950, and the 950 are its mark. */
export default function Company() {
  const box = useRef(), cv = useRef(), num = useRef(), a = useRef(), b = useRef(), m = useRef(), word = useRef(); const still = useStill(), tall = useTall();
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d');
    const draw = (p0) => {
      const p = still ? 1 : p0, w = c.clientWidth, h = c.clientHeight, d = fit(c); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      const W = tall ? Math.min(w * .78, h * .4) : Math.min(w * .4, h * .66), H = W * MARK.h, X = tall ? (w - W) / 2 : w * .75 - W / 2, Y = tall ? h * .87 - H - W * .16 : (h - H) / 2 - W * .05, cell = W * MARK.cell;
      const grow = step(.1, .62, p), set = step(.6, .84, p), count = Math.round(mix(SEEDS, N, Math.pow(grow, 1.7))), turn = (1 - set) * p * 1.5, cx = X + W / 2, cy = Y + H / 2, gap = cell * mix(1.9, .62, Math.min(1, grow * 1.6));
      g.fillStyle = '#159fe3'; g.beginPath(); let first;
      for (let i = 0; i < count; i++) {
        const q = D[i], r = i < SEEDS ? Math.max(gap * .8, cell * mix(1.6, .5, step(.1, .3, p))) : gap * Math.sqrt(i + .6), t = (i < SEEDS ? i * Math.PI : q.a) + turn, sx = cx + r * Math.cos(t), sy = cy + r * Math.sin(t), own = Math.min(1, Math.max(0, set * 1.6 - (i / N) * .6)), e = own * own * (3 - 2 * own);
        const x = mix(sx, X + q.x * W, e), y = mix(sy, Y + q.y * H, e), age = Math.min(1, (count - i) / 26 + (i < SEEDS ? 1 : 0)), R = cell * mix(.34, .42, e) * (i < SEEDS ? mix(3.4, 1, step(.1, .3, p)) : age);
        if (i < SEEDS && set < 1) { (first ||= []).push([x, y, R]); continue; } g.moveTo(x + R, y); g.arc(x, y, R, 0, 7);
      }
      g.fill(); if (first) { g.fillStyle = '#fff'; g.beginPath(); for (const [x, y, R] of first) { g.moveTo(x + R, y); g.arc(x, y, R, 0, 7); } g.globalAlpha = 1 - set * .999; g.fill(); g.globalAlpha = set; g.fillStyle = '#159fe3'; g.fill(); g.globalAlpha = 1; }
      const o = lin(.8, .92, p), k = word.current.style; k.opacity = o; k.width = `${W}px`; k.left = `${X}px`; k.top = `${Y + H + W * .07}px`; k.clipPath = `inset(0 ${(1 - o) * 100}% 0 0)`;
      num.current.textContent = count >= N ? '950+' : count; a.current.style.opacity = 1 - step(.1, .18, p); m.current.style.opacity = step(.18, .25, p) * (1 - step(.52, .57, p)); b.current.style.opacity = step(.57, .64, p);
    };
    const tr = track(box.current, draw, { settle: [.45, .95] }); return () => tr.stop();
  }, [still, tall]);
  const C = COMPANY, T = C.team;
  return (
    <section className="company" id="bs23">
      <div className="pinned" ref={box}><div className="pin">
        <canvas ref={cv} role="img" aria-label="Two dots become 950, and the 950 dots form the Brain Station 23 logo." />
        <div className="grown"><b className="big" ref={num}>950+</b><div><p ref={a}>{C.start.line}</p><p ref={m} aria-hidden="true">{C.middle}</p><p ref={b}>{C.end.line}</p></div></div>
        <img className="word" ref={word} src={art('/bs23-word.webp')} alt="Brain Station 23" />
      </div></div>
      <div className="firm">
        <h2>{C.title}</h2><p className="lede">{C.lede}</p>
        <dl>{C.facts.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      </div>
      <div className="team">
        <div className="unit"><img src={art('/erp23.webp')} alt="ERP23" width="700" height="152" loading="lazy" /><h3>{T.title}</h3><p>{T.text}</p><dl>{T.facts.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl><p className="job">{C.job}</p></div>
        <a className="city" href={PITCH.href} target="_blank" rel="noreferrer"><img src={art('/city.webp')} alt="A model office building in blue and white, from the ERP23 pitch" width="1000" height="907" loading="lazy" /><span><b>{PITCH.title}</b>{PITCH.text}<i>{PITCH.cta}</i></span></a>
      </div>
      <p className="source">Company figures come from Brain Station 23’s ERP23 pitch.</p>
    </section>
  );
}
