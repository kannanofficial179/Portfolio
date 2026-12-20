import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import SkillCard from './SkillCard.jsx';
import { filters, interests, skillGroups, strengths } from '../data/content.js';

export default function Skills() {
  const [filter, setFilter] = useState('all');
  const shown = skillGroups.filter((group) => filter === 'all' || group.cat === filter);

  return (
    <section className="section" id="skills" aria-labelledby="skillsTitle">
      <SectionHead id="skillsTitle" title="Technical skills">Full-stack development, with an interest in building complete, scalable and practical solutions. Each skill is marked by how I use it today.</SectionHead>

      <Reveal className="skill-controls">
        <div className="filters" role="group" aria-label="Filter skills by category">
          {filters.map(([key, label]) => <button type="button" key={key} data-filter={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}
        </div>
        <ul className="legend">
          <li><i className="dot dot-used" />Used in my work and projects</li>
          <li><i className="dot dot-kit" />Also in my toolkit</li>
        </ul>
      </Reveal>
      <p className="sr-only" role="status">Showing {shown.length} skill categories</p>

      <Reveal className="skill-grid" id="skillGrid">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((group) => (
            <motion.div className="card-slot" key={group.title} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
              <SkillCard {...group} />
            </motion.div>
          ))}
        </AnimatePresence>
      </Reveal>

      <Reveal className="strengths">
        <h3>Professional strengths</h3>
        <p>How I approach the work, whatever the technology.</p>
        <ul>{strengths.map((item) => <li key={item}>{item}</li>)}</ul>
      </Reveal>

      <Reveal className="interests">
        <h3>Interests I’m exploring</h3>
        <p>Personal curiosity, not claimed professional experience.</p>
        <ul>{interests.map((item) => <li key={item}>{item}</li>)}</ul>
      </Reveal>
    </section>
  );
}
