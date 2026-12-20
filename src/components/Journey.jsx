import { motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { site } from '../data/site.js';

export default function Journey() {
  const steps = [
    [site.graduation || 'Education', 'Bachelor of Computer Applications (BCA)', site.institution || 'Degree in computer applications'],
    ['2-month internship', 'Intern', 'SKM Egg Products Export (India) Ltd.'],
    ['August 2026 – Present', 'Software Developer', 'SKM Egg Products Export (India) Ltd.']
  ];
  return (
    <section className="section" id="journey" aria-labelledby="journeyTitle">
      <SectionHead id="journeyTitle" title="Education and career journey" />
      <div className="journey">
        <motion.span className="journey-line" aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
        <ol>
          {steps.map(([date, title, place], i) => (
            <Reveal as="li" key={title} transition={{ duration: 0.6, delay: i * 0.25 }}>
              <p className="date">{date}</p>
              <h3>{title}</h3>
              <p>{place}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
