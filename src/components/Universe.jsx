import { useState } from 'react';
import NeuralCanvas from './NeuralCanvas.jsx';
import Reveal from './Reveal.jsx';
import RagPipeline from './RagPipeline.jsx';
import { concepts } from '../data/content.js';

/* Spread the concepts evenly on an ellipse around the centre (values are percentages). */
const spots = concepts.map((_, i) => {
  const angle = (i / concepts.length) * Math.PI * 2 - Math.PI / 2;
  return { x: +(50 + 39 * Math.cos(angle)).toFixed(2), y: +(50 + 42 * Math.sin(angle)).toFixed(2) };
});

export default function Universe() {
  const [active, setActive] = useState(1);
  const [name, text, tech] = concepts[active];

  return (
    <div className="universe">
      <NeuralCanvas />
      <section className="section" id="ai" aria-labelledby="aiTitle">
        <Reveal as="h2" id="aiTitle" className="display">The AI universe <em>I’m exploring</em></Reveal>
        <Reveal as="p" className="lead">Hover or select a concept. These are areas I’m learning, not claims of production experience.</Reveal>

        <Reveal className="constellation">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="39" ry="42" vectorEffect="non-scaling-stroke" />
            {spots.map((spot, i) => (
              <g key={concepts[i][0]} className={i === active ? 'on' : ''}>
                <line x1="50" y1="50" x2={spot.x} y2={spot.y} vectorEffect="non-scaling-stroke" />
                <line x1={spot.x} y1={spot.y} x2={spots[(i + 1) % spots.length].x} y2={spots[(i + 1) % spots.length].y} vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          <p className="core">Artificial Intelligence</p>
          <ul>
            {concepts.map(([label], i) => (
              <li key={label} style={{ '--x': `${spots[i].x}%`, '--y': `${spots[i].y}%` }}>
                <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} onFocus={() => setActive(i)}>{label}</button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="explain" aria-live="polite">
          <h3>{name}</h3>
          <p>{text}</p>
          <p className="related"><span>Related technologies</span>{tech.join(', ')}</p>
        </div>

        <RagPipeline />
      </section>
    </div>
  );
}
