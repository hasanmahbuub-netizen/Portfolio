import { useState } from 'react';
import { ME, TOMORROW } from './content.js';
import { useUnit } from './scroll.js';

const d = new Date(); d.setDate(d.getDate() + 1);
const date = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const CO = 'Your company';

/* The contact form sets the type of tomorrow's front page as the visitor writes. Sending opens their email app. */
export default function Tomorrow() {
  const [co, setCo] = useState(''), [pick, setPick] = useState(0), [name, setName] = useState(''), [msg, setMsg] = useState(''), [state, setState] = useState('set'); const page = useUnit(760);
  const t = TOMORROW[pick], who = co.trim() || CO, head = t.head.replace('{co}', who), size = head.length > 52 ? 'sm' : head.length > 40 ? 'md' : '';
  const send = (e) => {
    e.preventDefault(); const body = `Hello Mahbub,\n\nI am ${name.trim()}${co.trim() ? ` from ${co.trim()}` : ''}, and ${t.ask}.\n\n${msg.trim() ? `${msg.trim()}\n\n` : ''}Tomorrow’s headline: “${head}”\n`; const url = `mailto:${ME.email}?subject=${encodeURIComponent(`Tomorrow’s headline: ${head}`)}&body=${encodeURIComponent(body)}`;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; setState(calm ? 'out' : 'spin'); setTimeout(() => { setState('out'); window.location.href = url; }, calm ? 0 : 1150);
  };
  return (
    <section className="tomorrow" id="contact">
      <div className="desk">
        <div className="ask"><h2>Tomorrow’s front page is still empty</h2><p>Tell me what is stuck and watch it get printed.</p></div>
        <form onSubmit={send}>
          <label>Your company<input value={co} onChange={(e) => setCo(e.target.value)} maxLength={28} autoComplete="organization" placeholder="Name on the headline" /></label>
          <fieldset><legend>What is stuck?</legend>{TOMORROW.map((x, i) => <label key={x.pick} className="pick"><input type="radio" name="pick" checked={pick === i} onChange={() => setPick(i)} /><span>{x.pick}</span></label>)}</fieldset>
          <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></label>
          <label>Anything else<textarea rows="2" value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
          <button className="btn" type="submit">Print it and write the email</button>
          <p className="after" role="status">{state === 'out' ? 'Your email app should be open with the message written. Press send there.' : `Opens your email app, addressed to ${ME.email}.`}</p>
        </form>
        <div className="stage"><div className={`tpage ${state}`} ref={page} aria-live="polite">
          <p className="ears"><span>{date}</span><span>First edition</span></p><p className="mast" aria-hidden="true"><span className="m1"><i>Mahbub</i></span><span className="m2"><i>Chronicle</i></span></p>
          <h3 className={size}>{head}</h3><p className="tdeck">{t.deck}</p>
          <div className="tcols" aria-hidden="true"><div className="tbox"><b>{who}</b><span>Before: stuck. After: moving.</span></div><div>{[...Array(9)].map((_, i) => <i key={i} />)}</div><div>{[...Array(9)].map((_, i) => <i key={i} />)}</div></div>
        </div></div>
      </div>
      <address><a href={`mailto:${ME.email}`}>{ME.email}</a><a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a><span>Printed in Dhaka by Mahbub Hasan Anik</span></address>
    </section>
  );
}
