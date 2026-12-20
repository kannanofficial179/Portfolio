import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Title from './Title.jsx';
import { milestones } from '../data/content.js';
import { asset } from '../data/site.js';

/* An editorial timeline: a line fills as you read down, and each chapter's word slides in. */
export default function Path() {
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.75', 'end 0.6'] });

  return (
    <section className="path" id="journey" aria-labelledby="journeyTitle">
      <div className="wrap">
        <Title id="journeyTitle">The path here</Title>
        <p className="intro">Degree, technical training, a workshop, an internship, then full-time development.</p>
        <div className="timeline" ref={list}>
          <motion.i className="timeline-fill" aria-hidden="true" style={{ scaleY: scrollYProgress }} />
          <ol>
            {milestones.map((m) => (
              <motion.li key={m.title} className={`stop stop-${m.kind}`} initial="off" whileInView="on" viewport={{ once: true, amount: 0.35 }}>
                <motion.p className="stop-when" variants={{ off: { clipPath: 'inset(0 100% 0 0)' }, on: { clipPath: 'inset(0 0% 0 0)' } }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>{m.when}</motion.p>
                <motion.div className="stop-body" variants={{ off: { y: 28, opacity: 0 }, on: { y: 0, opacity: 1 } }} transition={{ duration: 0.6, delay: 0.15, ease: [0.7, 0, 0.2, 1] }}>
                  <p className="stop-label">{m.label}</p>
                  <h3>{m.title}</h3>
                  {m.place && <p className="stop-place">{m.place}</p>}
                  <p className="stop-text">{m.text}</p>
                  {m.certificate && <a className="arrow-link" href={asset(m.certificate)} target="_blank" rel="noopener noreferrer">View certificate</a>}
                </motion.div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
