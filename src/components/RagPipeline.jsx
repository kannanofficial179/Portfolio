import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { ragSteps } from '../data/content.js';

export default function RagPipeline() {
  const [step, setStep] = useState(0);
  return (
    <Reveal className="pipeline glass">
      <h3>How a RAG system answers a question</h3>
      <p className="pipeline-hint">Select a step to see what happens there.</p>
      <ol>
        {ragSteps.map(([name], i) => (
          <li key={name}><button type="button" aria-pressed={step === i} onClick={() => setStep(i)}>{name}</button></li>
        ))}
      </ol>
      <div className="pipeline-info" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            {ragSteps[step][1]}
          </motion.p>
        </AnimatePresence>
      </div>
    </Reveal>
  );
}
