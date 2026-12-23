import { useEffect, useRef } from 'react';
import { BS23, PROOF } from './content.js';
import { Story } from './bits.jsx';
import { track, lin, useStill } from './scroll.js';

const edits = PROOF.filter((x) => x.cut);
/* A company described the way companies describe themselves, then corrected in red pen. */
export default function Proof() {
  const box = useRef(), text = useRef(); const still = useStill();
  useEffect(() => {
    const els = [...text.current.querySelectorAll('.edit')]; const set = (p) => els.forEach((e, i) => { const a = .12 + i * .14; e.style.setProperty('--cut', lin(a, a + .07, p)); e.style.setProperty('--put', lin(a + .06, a + .13, p)); });
    /* a correction that would run off the paper slides back in, and neighbours keep apart */
    const seat = () => { const edge = text.current.getBoundingClientRect().right; let last = null; els.forEach((e) => { const n = e.querySelector('ins'); n.style.marginLeft = 0; const r = n.getBoundingClientRect(); let by = Math.min(0, edge - r.right); if (last && Math.abs(last.top - r.top) < r.height / 2) by = Math.max(by, last.right + 14 - r.left); n.style.marginLeft = `${by}px`; last = { top: r.top, right: r.right + by }; }); }; document.fonts.ready.then(seat); const ro = new ResizeObserver(seat); ro.observe(text.current);
    if (still) { set(1); return () => ro.disconnect(); } const tr = track(box.current, set, { settle: [.12, .86] }); return () => { tr.stop(); ro.disconnect(); };
  }, [still]);
  return (
    <section className="proof" id="proof">
      <div className="pinned" ref={box}><div className="pin"><div className="galley"><h2 className="sr">How a company works, corrected</h2>
        <p className="gal" ref={text}>{PROOF.map((x, i) => x.cut ? <span className="edit" key={i}><ins>{x.put}</ins><del>{x.cut}</del></span> : <span key={i}>{x}</span>)}</p><p className="note">{edits.length} corrections. Same people, same orders.</p></div></div></div>
      <div className="ctop"><b className="big">Today</b><Story s={BS23} org="Brain Station 23" /></div>
    </section>
  );
}
