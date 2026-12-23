import { useEffect, useRef, useState } from 'react';
import Front from './Front.jsx';
import { art, film, fit } from './film.js';
import { track, step, mix, useTall, useStill } from './scroll.js';

const now = new Date();
const date = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
const hour = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Dhaka' }).format(now);
const edition = `${hour < 4 || hour > 20 ? 'Night' : hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'} edition, Dhaka`;

/* The folded paper spins in, opens as you scroll, and hands over to the live page at the same size and place. */
export default function Hero() {
  const tall = useTall(), still = useStill(); const box = useRef(), cv = useRef(), live = useRef(), vid = useRef(), rest = useRef(), hint = useRef(); const [spun, setSpun] = useState(false), playing = useRef(false), reel = useRef();
  /* no video within a second and a bit (slow line, autoplay off): show the paper */
  useEffect(() => { const id = setTimeout(() => { if (!playing.current) setSpun(true); reel.current?.start(); }, 1300); return () => clearTimeout(id); }, []);
  const v = tall ? '-m' : '', ratio = tall ? 1560 / 720 : .75, count = tall ? 40 : 60;
  useEffect(() => {
    const L = live.current; if (still) { L.style.opacity = 1; L.style.pointerEvents = ''; return; }
    const c = cv.current, x = c.getContext('2d'); let tr = null; const f = film(`/film/open${v}`, count, () => tr?.redraw(), () => { for (let i = 0; i < 9; i++) new Image().src = art(`/pages/p${i}.webp`); }); /* then the booklet, before anyone reaches it */ reel.current = f;
    const draw = (p) => {
      const t = Math.min(p / .97, 1), top = step(.4, .97, p); const w = innerWidth, h = innerHeight, s = Math.max(1, h / (w * ratio)), W = w * s, H = w * ratio * s, y = mix((h - H) / 2, 0, top), xx = (w - W) / 2;
      Object.assign(rest.current.style, { width: `${W}px`, height: `${H}px`, transform: `translate(${xx}px,${y}px)` }); if (vid.current) Object.assign(vid.current.style, { width: `${W}px`, height: `${H}px`, transform: `translate(${xx}px,${y}px)` });
      const moving = p > .004; if (moving) { f.start(); setSpun(true); } const im = moving && f.get(t); c.style.opacity = im ? 1 : 0;
      if (im) { const d = fit(c); x.setTransform(d, 0, 0, d, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(im, xx, y, W, H); }
      const done = p > .985; L.style.opacity = done ? 1 : 0; L.style.pointerEvents = done ? '' : 'none'; hint.current.style.opacity = 1 - step(.01, .07, p);
    };
    tr = track(box.current, draw, { ease: .14 }); return () => { tr.stop(); f.stop(); };
  }, [still, v, ratio, count]);
  return (
    <>
      <section className="hero" ref={box} aria-label="The front page, folded" id="top">
        <div className="pin">
          <img ref={rest} className="rest" style={{ opacity: still || spun ? 1 : 0 }} src={art(`/film/rest${v}.webp`)} alt="A folded newspaper, the Mahbub Chronicle. Headline: From 300 pet shops to Brain Station 23." fetchPriority="high" />
          {!still && !spun && <video ref={vid} className="rest" src={art(`/film/spin${v}.mp4`)} autoPlay muted playsInline onPlaying={() => { playing.current = true; reel.current?.start(); }} onEnded={() => setSpun(true)} onError={() => setSpun(true)} />}
          <canvas ref={cv} aria-hidden="true" />
          <p className="hint" ref={hint}>Scroll to open the paper</p>
        </div>
      </section>
      <div className={`live${tall ? ' tall' : ''}`} ref={live}><Front date={date} edition={edition} tall={tall} /></div>
    </>
  );
}
