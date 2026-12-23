/* One result in words: headline, what happened in short paragraphs, and who it was for. */
export function Story({ s, org, children }) {
  return (
    <div className="story"><h2>{s.title}</h2>{children}{s.cols.map((t) => <p key={t}>{t}</p>)}<p className="who"><b>{org}</b><br />{s.role}<br />{s.dates}</p></div>
  );
}
