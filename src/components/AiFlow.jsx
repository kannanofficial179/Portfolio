import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Title from './Title.jsx';
import FlowVisual from './FlowVisual.jsx';
import { concepts, flow } from '../data/content.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const nodes = ['LLMs', 'RAG', 'Embeddings', 'Vector databases', 'AI Agents'];
// Which node each concept belongs to, in the order of the concept list.
const home = [0, 1, 2, 3, 3, 4, 0, 0, 4];
const lead = [0, 1, 2, 3, 5];

function Neural({ concept, setConcept }) {
  const canvas = useRef(null);
  const labels = useRef([]);
  const scene = useRef(null);
  const node = home[concept];
  const [peek, setPeek] = useState(null);
  // Hovering or focusing a node previews its explanation; selecting keeps it.
  const look = (i) => { setPeek(i); scene.current?.hover(i ?? -1); };
  const [name, text] = concepts[peek === null ? concept : lead[peek]];

  useEffect(() => {
    let gone = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('../three/neural.js').then(({ mountNeural }) => {
        if (gone) return;
        canvas.current.parentElement.classList.add('live');
        scene.current = mountNeural(canvas.current, labels.current);
        scene.current.select(Number(canvas.current.dataset.node));
      }).catch(() => {}); // Without WebGL the nodes stay as a plain row of buttons.
    }, { rootMargin: '400px' });
    near.observe(canvas.current);
    return () => { gone = true; near.disconnect(); scene.current?.dispose(); };
  }, []);

  useEffect(() => { scene.current?.select(node); }, [node]);

  return (
    <div className="neural">
      <canvas ref={canvas} data-node={node} aria-hidden="true" />
      <div role="group" aria-label="Concept map">
        {nodes.map((label, i) => (
          <button type="button" key={label} ref={(el) => { labels.current[i] = el; }} aria-pressed={node === i} onClick={() => setConcept(lead[i])}
            onPointerEnter={(e) => e.pointerType === 'mouse' && look(i)} onPointerLeave={() => look(null)} onFocus={() => look(i)} onBlur={() => look(null)}>{label}</button>
        ))}
      </div>
      <p className="concept-text" aria-live="polite"><strong>{name}</strong> {text} <em>Status: learning.</em></p>
    </div>
  );
}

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
      <div className="wrap ai-map">
        <div>
          <Title id="aiTitle">Inside an AI system</Title>
          <p className="intro">Concepts I’m learning. Choose one to see where it sits. This is learning, not a production system.</p>
          <ul className="concept-list">
            {concepts.map(([name], i) => (
              <li key={name}><button type="button" aria-pressed={concept === i} onClick={() => setConcept(i)}>{name}</button></li>
            ))}
          </ul>
        </div>
        <Neural concept={concept} setConcept={setConcept} />
      </div>

      <div className={`flow-track${pinned ? ' pinned' : ''}`} ref={track}>
        <div className="flow-view">
          <div className="wrap">
            <h3 className="flow-title">How an AI answer gets built</h3>
            <p className="intro">Retrieval-augmented generation. {pinned ? 'Keep scrolling' : 'Select a stage'} to follow one question through it.</p>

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
                <motion.div key={step} className="stage-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.2 }}>
                  <div>
                    <p className="sample">{flow[step].sample}</p>
                    <p>{flow[step].text}</p>
                  </div>
                  <FlowVisual step={step} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
