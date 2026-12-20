import { useState } from 'react';
import Title from './Title.jsx';
import { skillCategories, skills } from '../data/content.js';

const levels = { used: 'Hands-on', kit: 'In my toolkit', learn: 'Learning' };

/* A chart of what I know: area down the side, experience level across the top. */
export default function Matrix() {
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('');
  const lit = (s) => (category === 'All' || s.category === category) && (!level || s.level === level);
  const count = skills.filter(lit).length;

  return (
    <section className="matrix" id="skills" aria-labelledby="skillsTitle">
      <div className="wrap">
        <Title id="skillsTitle">Skills board</Title>
        <div className="filters">
          <div role="group" aria-label="Skill category">
            {['All', ...skillCategories].map((c) => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
          <div role="group" aria-label="Experience level">
            {Object.entries(levels).map(([key, label]) => (
              <button type="button" key={key} className={`lv lv-${key}`} aria-pressed={level === key} onClick={() => setLevel(level === key ? '' : key)}>{label}</button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{count} skills highlighted</p>

        <table className="chart">
          <caption className="sr-only">Skills by area and experience level</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Area</span></th>
              {Object.entries(levels).map(([key, label]) => <th scope="col" key={key}>{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {skillCategories.map((c) => (
              <tr key={c} className={category === 'All' ? '' : category === c ? 'on' : 'dim'}>
                <th scope="row"><button type="button" aria-pressed={category === c} onClick={() => setCategory(category === c ? 'All' : c)}>{c}</button></th>
                {Object.keys(levels).map((key) => (
                  <td key={key}>
                    <ul>{skills.filter((s) => s.category === c && s.level === key).map((s, i) => <li key={s.name} style={{ '--i': i }} className={`chip lv-${key}${lit(s) ? '' : ' dim'}`}>{s.name}</li>)}</ul>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
