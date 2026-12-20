import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { spotlight } from './spotlight.js';
import { work } from '../data/content.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

export default function Experience() {
  const timeline = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 0.7', 'end 0.7'] });

  return (
    <section className="section" id="experience" aria-labelledby="experienceTitle">
      <SectionHead id="experienceTitle" title="Professional experience">From a two-month internship to a full-time developer role. Project details are kept general to protect company information.</SectionHead>
      <ol className="timeline" ref={timeline}>
        <motion.li className="timeline-fill" aria-hidden="true" role="presentation" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        <li className="stop">
          <Reveal className="stop-head">
            <p className="date"><time dateTime="2026-08">August 2026</time> – Present</p>
            <h3>Software Developer</h3>
            <p>SKM Egg Products Export (India) Ltd.</p>
          </Reveal>
          <ul className="work-grid">
            {work.map(([title, text, tags]) => (
              <Reveal as="li" className="card" key={title} data-spotlight onPointerMove={spotlight}>
                <h4>{title}</h4>
                <p>{text}</p>
                <ul className="tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </Reveal>
            ))}
          </ul>
        </li>
        <li className="stop stop-small">
          <Reveal className="stop-head">
            <p className="date">Two months, before the developer role</p>
            <h3>Intern</h3>
            <p>SKM Egg Products Export (India) Ltd.</p>
          </Reveal>
        </li>
      </ol>
    </section>
  );
}
