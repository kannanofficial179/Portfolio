import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { certificateCategories, certificates } from '../data/content.js';

// Fixed wording and UTC, so the pre-rendered page matches what the browser renders.
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const readable = (iso) => {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${months[month - 1]} ${year}`;
};

const tabs = ['All', ...certificateCategories.filter((category) => certificates.some((c) => c.category === category))];

export default function Certificates() {
  const [filter, setFilter] = useState('All');
  const shown = certificates.filter((c) => filter === 'All' || c.category === filter);

  return (
    <section className="section" id="certificates" aria-labelledby="certificatesTitle">
      <Reveal as="h2" id="certificatesTitle" className="display">Certifications <em>&amp; training</em></Reveal>
      <Reveal className="cert-filters" role="group" aria-label="Filter certificates by category">
        {tabs.map((tab) => (
          <button type="button" key={tab} aria-pressed={filter === tab} onClick={() => setFilter(tab)}>
            {tab} <span>{tab === 'All' ? certificates.length : certificates.filter((c) => c.category === tab).length}</span>
          </button>
        ))}
      </Reveal>
      <p className="sr-only" role="status">Showing {shown.length} certificates</p>
      <Reveal as="ul" className="certs">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li key={c.name} className={c.category === 'Internships' ? 'feature' : ''} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="cert-date"><time dateTime={c.date}>{readable(c.date)}</time></p>
              <h3>{c.name}</h3>
              <p className="issuer">{c.issuer}</p>
              {c.duration && <p className="duration">Duration: {c.duration}</p>}
              <ul className="stacktags" aria-label="Skills">{c.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </motion.li>
          ))}
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
