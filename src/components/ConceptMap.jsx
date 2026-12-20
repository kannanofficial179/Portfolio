import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { concepts, links } from '../data/content.js';

const byId = Object.fromEntries(concepts.map((c) => [c.id, c]));

export default function ConceptMap() {
  const [active, setActive] = useState('rag');
  return (
    <Reveal className="map glass">
      <h3>How the ideas connect</h3>
      <p className="hint">Select a concept to see what it means and what it links to.</p>
      <div className="map-stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {links.map(([a, b]) => (
            <line key={a + b} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} className={a === active || b === active ? 'on' : ''} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <ul>
          {concepts.map((c) => (
            <li key={c.id} style={{ '--x': `${c.x}%`, '--y': `${c.y}%` }}>
              <button type="button" aria-pressed={active === c.id} onClick={() => setActive(c.id)}>{c.name}</button>
            </li>
          ))}
        </ul>
      </div>
      <p className="map-info" aria-live="polite"><strong>{byId[active].name}.</strong> {byId[active].text}</p>
    </Reveal>
  );
}
