import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { capabilities } from '../data/content.js';

const levels = [['used', 'Hands-on at work'], ['kit', 'Also in my toolkit'], ['learn', 'Currently learning']];

export default function Capabilities() {
  const [active, setActive] = useState(0);

  return (
    <section className="section" id="skills" aria-labelledby="skillsTitle">
      <Reveal as="h2" id="skillsTitle" className="display">Engineering skills <em>by how I use them</em></Reveal>
      <Reveal className="capability">
        <ul className="capability-index" aria-label="Skill categories">
          {capabilities.map((group, i) => (
            <li key={group.name}><button type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{group.name}</button></li>
          ))}
        </ul>
        <div className="capability-view">
          {capabilities.map((group, i) => (
            <div className={`panel${active === i ? ' on' : ''}`} key={group.name}>
              <h3>{group.name}</h3>
              {levels.filter(([key]) => group[key]).map(([key, label]) => (
                <div className={`level level-${key}`} key={key}>
                  <p>{label}</p>
                  <ul>{group[key].map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
