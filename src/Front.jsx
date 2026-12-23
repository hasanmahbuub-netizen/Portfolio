import { LEAD, NAV, STORIES, ME, SERVICES, PROJECTS } from './content.js';

/* The front page. The same markup is photographed by tools/sheets.mjs and printed on the paper in Blender. */
export default function Front({ date = 'Today’s edition', edition = 'Printed in Dhaka' }) {
  return (
    <div className="sheet">
      <article className="front" id="front">
        <p className="ears"><span>{date}</span><span>One reader, one edition</span><span>{edition}</span></p>
        <h1 className="mast" aria-label="The Mahbub Chronicle"><span className="m1" aria-hidden="true"><i>Mahbub</i></span><span className="m2" aria-hidden="true"><i>Chronicle</i></span></h1>
        <nav className="menu" aria-label="Sections">{NAV.map(([t, id]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
        <div className="lead">
          <figure className="shot">
            <img src="/portrait-back.webp" alt="" decoding="sync" /><img src="/portrait-print.webp" decoding="sync" alt="Mahbub Hasan Anik in a grey suit and glasses, printed in newspaper dots, his pocket square in red" />
            <figcaption><b>{ME.name}</b>{ME.role}<br />{ME.company}, Dhaka</figcaption>
          </figure>
          <div>
            <h2 className="head">{LEAD.headline}</h2>
            <p className="deck">{LEAD.deck}</p>
            <div className="cols">{LEAD.body.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
        <div className="under">{STORIES.map((s) => <a key={s.id} href={`#${s.id}`}><b>{s.num}</b><span>{s.line}</span><em>{s.org}</em></a>)}</div>
        <div className="foot">
          <section className="bk"><h3>Where does work get stuck?</h3><p>In an approval on paper, a stock count in Excel, an answer only one person knows.</p><ol>{SERVICES.map((s) => <li key={s.what}>{s.what}</li>)}</ol></section>
          <section className="yl"><h3>Your name in tomorrow’s paper</h3><p>Tell me what is stuck at your company. I will set the headline.</p><a className="bt" href="#contact">Write to me</a></section>
          <section className="rd"><h3>Things he built</h3><p>Eight products in one supplement, from Quran recitation to crochet plushies. Turn the pages yourself.</p><ol>{PROJECTS.slice(0, 6).map((p) => <li key={p.name}>{p.name}</li>)}</ol></section>
        </div>
        <div className="fold" />
      </article>
    </div>
  );
}
