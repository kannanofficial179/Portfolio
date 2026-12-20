import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { skillCategories, skills } from '../data/content.js';

const levels = { used: 'Hands-on', kit: 'In my toolkit', learn: 'Learning' };

/* Every skill as a tile. Choosing a category or level lights the matching tiles. */
export default function Matrix() {
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('');
  const lit = (s) => (category === 'All' || s.category === category) && (!level || s.level === level);
  const count = skills.filter(lit).length;

  return (
    <section className="matrix" id="skills" aria-labelledby="skillsTitle">
      <div className="wrap matrix-grid">
        <div className="matrix-side">
          <Reveal as="h2" id="skillsTitle" className="title">Skills board</Reveal>
          <div className="cat-buttons" role="group" aria-label="Skill category">
            {['All', ...skillCategories].map((c) => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
          <div className="level-buttons" role="group" aria-label="Experience level">
            {Object.entries(levels).map(([key, label]) => (
              <button type="button" key={key} className={`lv-${key}`} aria-pressed={level === key} onClick={() => setLevel(level === key ? '' : key)}>{label}</button>
            ))}
          </div>
          <p className="matrix-count" role="status">{count} {count === 1 ? 'skill' : 'skills'} highlighted</p>
        </div>
        <ul className="tiles">
          {skills.map((s) => (
            <li key={s.name} className={`tile lv-${s.level}${lit(s) ? '' : ' dim'}`}>
              <strong>{s.name}</strong>
              <span>{levels[s.level]}<span className="sr-only">, {s.category}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
