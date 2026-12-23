import { lazy, Suspense, useEffect, useState } from 'react';
import Hero from './Hero.jsx';
import Front from './Front.jsx';
import Company from './Company.jsx';
import Dots from './Dots.jsx';
import Stacks from './Stacks.jsx';
import Classifieds from './Classifieds.jsx';
import Crossword from './Crossword.jsx';
import Proof from './Proof.jsx';
import Book from './Book.jsx';
import Tomorrow from './Tomorrow.jsx';
import { ALSO, JOBS, LETTERS, ME, NAV, PERSON, RULES, SERVICES } from './content.js';
import { useStill } from './scroll.js';

const sheet = import.meta.env.DEV ? new URLSearchParams(location.search).get('sheet') : null;
const Page = import.meta.env.DEV ? lazy(() => import('./Pages.jsx')) : null;

function Bar() {
  const [open, setOpen] = useState(false); useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return <header className="bar"><a className="me" href="#top">{ME.name}</a><nav className={open ? 'open' : ''} aria-label="Main">{NAV.slice(0, 5).map(([t, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t}</a>)}</nav><a className="cta" href="#contact" onClick={() => setOpen(false)}>Write to me</a><button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button></header>;
}

export default function App() {
  const still = useStill();
  if (sheet?.startsWith('front')) return <div className={sheet === 'front-m' ? 'tall' : ''}><Front tall={sheet === 'front-m'} /></div>;
  if (sheet) return <Suspense><Page n={+sheet.slice(1)} /></Suspense>;
  return (
    <div className={still ? 'still' : ''}>
      <Bar />
      <main>
        <Hero /><Company /><Dots /><Stacks /><Classifieds /><Crossword /><Proof />
        <section className="letters" id="letters"><h2 className="blk">Letters to the editor</h2><div>{LETTERS.map((l) => <article key={l.q}><h3>{l.q}</h3><p className="from">{l.from}</p><p>{l.a}</p></article>)}</div></section>
        <Book />
        <section className="services" id="services"><h2 className="sr">Services</h2>{SERVICES.map((s, i) => <article key={s.what} className={`ad${i}`}><p className="need">{s.need}?</p><h3>{s.what}</h3><p>{s.how}</p><p className="first"><b>First step</b> {s.first}</p></article>)}</section>
        <section className="person" id="experience"><h2>{PERSON.title}</h2><div>{PERSON.cols.map((t) => <p key={t}>{t}</p>)}</div></section>
        <section className="record">
          <div className="jobs"><h2>The record</h2><table><tbody>{JOBS.map((j) => <tr key={j.org}><th scope="row">{j.org}</th><td>{j.role}</td><td>{j.dates}</td></tr>)}</tbody></table><dl className="also">{ALSO.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
          <div className="rules"><h2>House rules</h2><dl>{RULES.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
        </section>
        <Tomorrow />
      </main>
    </div>
  );
}
