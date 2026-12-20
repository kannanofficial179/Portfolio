import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { interests, principles, strengths } from '../data/content.js';
import { asset, site } from '../data/site.js';

export default function Thinking() {
  const [active, setActive] = useState(0);

  return (
    <section className="section" id="about" aria-labelledby="aboutTitle">
      <Reveal as="h2" id="aboutTitle" className="display">How I think <em>&amp; build</em></Reveal>
      <Reveal as="p" className="statement">I like software that earns its place in someone’s working day.</Reveal>

      <Reveal className="principles">
        <ul>
          {principles.map(([title, text], i) => (
            <li key={title} className={active === i ? 'on' : ''}>
              <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} onFocus={() => setActive(i)}>{title}</button>
              <p className="inline-text">{text}</p>
            </li>
          ))}
        </ul>
        <div className="principle-view" aria-hidden="true">
          {site.photo && <img src={asset(site.photo)} alt="" width="120" height="120" />}
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
              {principles[active][1]}
            </motion.p>
          </AnimatePresence>
        </div>
      </Reveal>

      <Reveal as="p" className="prose"><strong>Also how I work:</strong> {strengths.join(', ').toLowerCase()}.</Reveal>
      <Reveal as="p" className="prose"><strong>What I’m curious about:</strong> {interests.join(', ')}.</Reveal>
    </section>
  );
}
