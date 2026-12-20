import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { concepts, flow } from '../data/content.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

export default function AiFlow() {
  const track = useRef(null);
  const [step, setStep] = useState(0);
  const [concept, setConcept] = useState(1);
  // On larger screens the diagram stays put while scrolling moves the question through it.
  const pinned = useMediaQuery('(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)');
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (pinned) setStep(Math.min(flow.length - 1, Math.max(0, Math.floor(v * flow.length))));
  });

  const choose = (i) => {
    if (!pinned) return setStep(i);
    const el = track.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / flow.length) * (el.offsetHeight - window.innerHeight) });
    return undefined;
  };

  return (
    <section className="ai" id="ai" aria-labelledby="aiTitle">
      <div className={`flow-track${pinned ? ' pinned' : ''}`} ref={track}>
        <div className="flow-view">
          <div className="wrap">
            <h2 id="aiTitle" className="title">How an AI answer gets built</h2>
            <p className="intro">The architecture I’m studying: retrieval-augmented generation. {pinned ? 'Keep scrolling' : 'Select a stage'} to follow one question through it. This is learning, not a production system.</p>

            <ol className="flow">
              {flow.map((stage, i) => (
                <li key={stage.name} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => choose(i)}>
                    {i === step && <motion.i className="packet" layoutId="packet" transition={{ type: 'spring', stiffness: 260, damping: 28 }} />}
                    <span>{stage.name}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="flow-detail" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.2 }}>
                  <p className="sample">{flow[step].sample}</p>
                  <p>{flow[step].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap concepts">
        <h3>Concepts I’m learning</h3>
        <ul>
          {concepts.map(([name], i) => (
            <li key={name}><button type="button" aria-pressed={concept === i} onClick={() => setConcept(i)}>{name}</button></li>
          ))}
        </ul>
        <p className="concept-text" aria-live="polite"><strong>{concepts[concept][0]}</strong> {concepts[concept][1]} <em>Status: learning.</em></p>
      </div>
    </section>
  );
}
