import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { milestones } from '../data/content.js';
import { asset } from '../data/site.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

/* A timeline that travels sideways as you scroll on larger screens, and stacks on small ones. */
export default function Path() {
  const section = useRef(null);
  const rail = useRef(null);
  const [distance, setDistance] = useState(0);
  const pinned = useMediaQuery('(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)');
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  useEffect(() => {
    if (!pinned) return undefined;
    const measure = () => setDistance(Math.max(0, rail.current.scrollWidth - document.documentElement.clientWidth));
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(rail.current);
    window.addEventListener('resize', measure);
    return () => { sizes.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned]);

  return (
    <section ref={section} className={`path${pinned ? ' pinned' : ''}`} id="journey" aria-labelledby="journeyTitle" style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className="path-view">
        <div className="wrap">
          <h2 id="journeyTitle" className="title">The path here</h2>
          <p className="intro">Degree, technical training, a workshop, an internship, then full-time development.</p>
        </div>
        <motion.ol ref={rail} style={{ x: pinned ? x : 0 }}>
          {milestones.map((m) => (
            <li key={m.title} className={`stop stop-${m.kind}`}>
              <p className="stop-when">{m.when}</p>
              <p className="stop-label">{m.label}</p>
              <h3>{m.title}</h3>
              {m.place && <p className="stop-place">{m.place}</p>}
              <p className="stop-text">{m.text}</p>
              {m.certificate && <a className="arrow-link" href={asset(m.certificate)} target="_blank" rel="noopener noreferrer">View certificate</a>}
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
