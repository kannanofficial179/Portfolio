import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { certificateCategories, certificates } from '../data/content.js';
import { site } from '../data/site.js';

// Fixed wording, so the pre-rendered page matches what the browser renders.
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const readable = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};
const tabs = ['All', ...certificateCategories.filter((c) => certificates.some((x) => x.category === c))];

/* A preview made from the certificate's public details only, never the scan itself. */
function Plate({ cert }) {
  return (
    <div className="plate">
      <p className="plate-issuer">{cert.issuer}</p>
      <p className="plate-name">Kannan C</p>
      <p className="plate-title">{cert.name}</p>
      <p className="plate-date">Completed {readable(cert.date)}</p>
      {cert.duration && <p className="plate-date">Duration: {cert.duration}</p>}
      <ul>{cert.skills.map((s) => <li key={s}>{s}</li>)}</ul>
    </div>
  );
}

export default function Credentials() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(certificates[0].name);
  const shown = certificates.filter((c) => filter === 'All' || c.category === filter);
  const current = shown.find((c) => c.name === selected) || shown[0];

  return (
    <section className="credentials" id="credentials" aria-labelledby="credTitle">
      <div className="wrap">
        <Reveal as="h2" id="credTitle" className="title">Education &amp; certifications</Reveal>
        <Reveal className="degree">
          <p className="degree-name">Bachelor of Computer Applications</p>
          <p>{site.institution}{site.graduation && `, ${site.graduation}`}</p>
        </Reveal>
        <p className="training-note">Also completed: 15-day cyber security internship training (listed below) and a one-day technical workshop.</p>

        <div className="cert-filters" role="group" aria-label="Filter certificates">
          {tabs.map((tab) => <button type="button" key={tab} aria-pressed={filter === tab} onClick={() => setFilter(tab)}>{tab}</button>)}
        </div>
        <p className="sr-only" role="status">Showing {shown.length} certificates</p>

        <div className="archive">
          <ul>
            {shown.map((c) => (
              <li key={c.name} className={c.name === current.name ? 'on' : ''}>
                <button type="button" aria-expanded={c.name === current.name} onClick={() => setSelected(c.name)} onPointerEnter={(e) => e.pointerType === 'mouse' && setSelected(c.name)}>
                  <span>{c.name}</span>
                  <time dateTime={c.date}>{readable(c.date)}</time>
                </button>
                <div className="plate-inline"><Plate cert={c} /></div>
              </li>
            ))}
          </ul>
          <div className="preview"><Plate cert={current} /></div>
        </div>
      </div>
    </section>
  );
}
