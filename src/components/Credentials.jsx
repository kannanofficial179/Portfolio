import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Title from './Title.jsx';
import Viewer from './Viewer.jsx';
import { certificateCategories, certificates } from '../data/content.js';
import { asset, site } from '../data/site.js';

// Fixed wording, so the pre-rendered page matches what the browser renders.
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const readable = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};
const tabs = ['All', ...certificateCategories.filter((c) => certificates.some((x) => x.category === c))];
const thumb = (path) => asset(path.replace('certs/', 'certs/thumb/'));

/* The published images have signatures, verification links, numbers and contact details blanked. */
export default function Credentials() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const shown = certificates.filter((c) => filter === 'All' || c.category === filter);
  const items = shown.map((c) => ({
    title: c.name,
    sub: `${c.issuer}, ${readable(c.date)}`,
    node: <img src={asset(c.image)} alt={`Certificate: ${c.name}, ${c.issuer}`} />
  }));
  // The link still opens the image without JavaScript, or in a new tab on a modified click.
  const view = (e, i) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setOpen(i);
  };

  return (
    <section className="credentials" id="credentials" aria-labelledby="credTitle">
      <div className="wrap">
        <Title id="credTitle">Education &amp; certifications</Title>
        <Reveal className="degree">
          <p className="degree-name">Bachelor of Computer Applications</p>
          <p>{site.institution}{site.graduation && `, ${site.graduation}`}</p>
        </Reveal>
        <p className="training-note">Also completed: cyber security internship training (shown below) and a technical workshop.</p>

        <div className="cert-filters" role="group" aria-label="Filter certificates">
          {tabs.map((tab) => <button type="button" key={tab} aria-pressed={filter === tab} onClick={() => setFilter(tab)}>{tab}</button>)}
        </div>
        <p className="sr-only" role="status">Showing {shown.length} certificates</p>

        <ul className="wall">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((c, i) => (
              <motion.li key={c.name} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}>
                <a href={asset(c.image)} target="_blank" rel="noopener noreferrer" data-cursor="open" onClick={(e) => view(e, i)}>
                  <span className="mount"><img src={thumb(c.image)} alt="" loading="lazy" /></span>
                  <span className="placard">
                    <strong>{c.name}</strong>
                    <span>{c.issuer}</span>
                    <time dateTime={c.date}>{readable(c.date)}</time>
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <Viewer items={items} index={open} setIndex={setOpen} label="Certificate viewer" />
      </div>
    </section>
  );
}
