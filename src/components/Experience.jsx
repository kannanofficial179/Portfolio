import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { work } from '../data/content.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

export default function Experience() {
  const timeline = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 0.7', 'end 0.7'] });

  return (
    <section className="section" id="experience" aria-labelledby="experienceTitle">
      <SectionHead id="experienceTitle" title="Professional experience">From a two-month internship to a full-time developer role at the same company.</SectionHead>
      <ol className="route-timeline" ref={timeline}>
        <motion.li className="route-fill" aria-hidden="true" role="presentation" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        <Reveal as="li" className="stop">
          <div className="stop-head">
            <h3>Software Developer</h3>
            <p className="stop-org">SKM Egg Products Export (India) Ltd.</p>
            <p className="stop-date"><time dateTime="2026-08">August 2026</time> – Present</p>
          </div>
          <ul className="work-grid">
            {work.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
          </ul>
        </Reveal>
        <Reveal as="li" className="stop stop-small">
          <div className="stop-head">
            <h3>Intern</h3>
            <p className="stop-org">SKM Egg Products Export (India) Ltd.</p>
            <p className="stop-date">Two months, before the developer role</p>
          </div>
        </Reveal>
      </ol>
    </section>
  );
}
