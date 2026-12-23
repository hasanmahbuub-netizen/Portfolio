/* Only used by tools/sheets.sh: the pages of the supplement, 900 x 1200, photographed into public/pages. */
import './pages.css';
import { PROJECTS } from './content.js';
const pic = (p) => `/tools/art/shot_${p}.png`;
const Img = ({ p, h }) => <div className="im" style={{ height: h }}><img src={pic(p)} alt="" /></div>;
const Bar = ({ p, n, c }) => <header className={c}><b>{p.kind}</b><i>Page {n + 1}</i></header>;
const SIZE = { Meek: 300, KUMO: 395, Bishod: 236, 'Khao San': 205, 'Lead Agent': 186, 'Work OS': 296, Pipeline: 194, Hustl: 280 };
const T = [
  (p, n) => <><Bar p={p} n={n} c="k" /><h1 className="bl" style={{ fontSize: SIZE[p.name] }}>{p.name}</h1><Img p={p.pic} h={462} /><div className="two"><div className="bx y"><h2>{p.line}</h2></div><p>{p.more}</p></div></>,
  (p, n) => <><Bar p={p} n={n} c="r" /><div className="full r"><h1 className="go" style={{ fontSize: SIZE[p.name] }}>{p.name}</h1></div><Img p={p.pic} h={410} /><div className="two"><p>{p.more}</p><h2 className="rd">{p.line}</h2></div></>,
  (p, n) => <><Bar p={p} n={n} c="y" /><Img p={p.pic} h={440} /><h1 className="di" style={{ fontSize: SIZE[p.name] }}>{p.name}</h1><div className="two"><h2>{p.line}</h2><div className="bx k"><p>{p.more}</p></div></div></>,
  (p, n) => <><Bar p={p} n={n} c="k" /><div className="full y"><h1 className="bl" style={{ fontSize: SIZE[p.name] }}>{p.name}</h1><h2>{p.line}</h2></div><Img p={p.pic} h={440} /><p className="wide">{p.more}</p></>,
];
export default function Page({ n }) {
  if (n === 0) return <div className="pg cover"><h1 className="bl">Things he built</h1><div className="cv k"><p>Eight products, from Quran recitation to crochet plushies.</p></div><div className="mos">{PROJECTS.map((p) => <img key={p.name} src={pic(p.pic)} alt="" />)}</div><ol>{PROJECTS.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.kind}</span></li>)}</ol></div>;
  const p = PROJECTS[n - 1]; return <div className="pg">{T[(n - 1) % 4](p, n)}</div>;
}
