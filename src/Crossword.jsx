import { useEffect, useMemo, useRef, useState } from 'react';
import { ODOO } from './content.js';

const W = 13, H = 10;
const at = (w, i) => (w.across ? [w.x + i, w.y] : [w.x, w.y + i]);

/* What I learned in Odoo, filled in by hand in the order an order travels. A clue lights up its word, a word its clue. */
export default function Crossword() {
  const box = useRef(), [on, setOn] = useState(-1), [go, setGo] = useState(false);
  const { cells, nums } = useMemo(() => {
    const cells = {}, starts = [...new Set(ODOO.words.map((w) => w.y * 100 + w.x))].sort((a, b) => a - b); let t = 0;
    ODOO.words.forEach((w, k) => { [...w.w].forEach((ch, i) => { const id = at(w, i).join(); cells[id] ||= { ch, t: t++, in: [] }; cells[id].in.push(k); }); t += 3; });
    return { cells, nums: ODOO.words.map((w) => starts.indexOf(w.y * 100 + w.x) + 1) };
  }, []);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); o.disconnect(); } }, { threshold: .35 }); o.observe(box.current); return () => o.disconnect(); }, []);
  return (
    <section className="cross" id="odoo">
      <div className="intro"><h2>{ODOO.title}</h2>{ODOO.cols.map((t) => <p key={t}>{t}</p>)}</div>
      <div className={`grid${go ? ' go' : ''}`} ref={box} role="img" aria-label={`A finished crossword. The answers are ${ODOO.words.map((w) => w.w).join(', ')}.`} onPointerLeave={() => setOn(-1)}>
        {[...Array(W * H)].map((_, i) => { const x = i % W, y = (i - x) / W, c = cells[`${x},${y}`], k = c && ODOO.words.findIndex((w) => w.x === x && w.y === y); return c ? <span key={i} className={c.in.includes(on) ? 'hot' : ''} style={{ '--t': c.t, '--r': `${(Math.sin(c.t * 2.7) * 5).toFixed(1)}deg` }} onPointerEnter={() => setOn(c.in.includes(on) ? on : c.in[0])}>{k >= 0 && <small>{nums[k]}</small>}<i>{c.ch}</i></span> : <span key={i} className="no" />; })}
      </div>
      <ol className="clues">{ODOO.words.map((w, k) => <li key={w.w}><button className={on === k ? 'hot' : ''} onPointerEnter={() => setOn(k)} onFocus={() => setOn(k)} onBlur={() => setOn(-1)} onClick={() => setOn(k)}><b>{nums[k]} {w.across ? 'across' : 'down'}</b><span>{w.clue}{w.note && <em>{w.note}</em>}<strong className="sr">Answer: {w.w}</strong></span></button></li>)}</ol>
    </section>
  );
}
