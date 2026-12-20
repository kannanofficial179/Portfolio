import { useState } from 'react';
import Reveal from './Reveal.jsx';
import Title from './Title.jsx';
import { certificateCategories, certificates } from '../data/content.js';
import { asset, site } from '../data/site.js';

// Fixed wording, so the pre-rendered page matches what the browser renders.
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const readable = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};
const tabs = ['All', ...certificateCategories.filter((c) => certificates.some((x) => x.category === c))];

/* A copy of the certificate with signatures, verification links, numbers and contact details blanked. */
function Plate({ cert }) {
  return (
    <a className="plate" data-cursor="open" href={asset(cert.image)} target="_blank" rel="noopener noreferrer">
      <img src={asset(cert.image)} alt={`Certificate: ${cert.name}, ${cert.issuer}`} loading="lazy" />
      <span>Open full size</span>
    </a>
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
        <Title id="credTitle">Education &amp; certifications</Title>
        <Reveal className="degree">
          <p className="degree-name">Bachelor of Computer Applications</p>
          <p>{site.institution}{site.graduation && `, ${site.graduation}`}</p>
        </Reveal>
        <p className="training-note">Also completed: cyber security internship training (listed below) and a technical workshop.</p>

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
