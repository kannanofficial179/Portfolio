import { useState } from 'react';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import AreaArt from './AreaArt.jsx';
import { areas, personal, plannedIdeas } from '../data/content.js';

function Area({ area }) {
  return (
    <div className="area-detail">
      <p><span>The need</span>{area.need}</p>
      <p><span>My part</span>{area.part}</p>
      <ul className="stacktags" aria-label="Technology">{area.tech.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export default function Build() {
  const [active, setActive] = useState(0);

  return (
    <section className="build" id="work" aria-labelledby="workTitle">
      <div className="wrap">
        <Reveal as="h2" id="workTitle" className="title">What I work on</Reveal>
        <Reveal as="p" className="intro">My professional contributions at SKM, described by area. Company systems, screens and data stay private.</Reveal>

        <div className="explorer">
          <ul className="area-list">
            {areas.map((area, i) => (
              <li key={area.id} className={active === i ? 'on' : ''}>
                <button type="button" aria-expanded={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>{area.title}</button>
                <div className="area-body"><Area area={area} /></div>
              </li>
            ))}
          </ul>
          <div className="stage-art">
            <AreaArt id={areas[active].id} />
          </div>
        </div>

        <Reveal className="project-sheet">
          <div className="sheet-head">
            <h3>Personal project</h3>
            <h4>{personal.name}</h4>
            <p className="status-live">{personal.status}</p>
            <a className="arrow-link" href={personal.code} target="_blank" rel="noopener noreferrer"><Icon name="github" />View the code</a>
          </div>
          <dl>
            <div><dt>Problem</dt><dd>{personal.problem}</dd></div>
            <div><dt>Solution</dt><dd>{personal.solution}</dd></div>
            <div><dt>My contribution</dt><dd>{personal.part}</dd></div>
            <div><dt>Technologies</dt><dd>{personal.tech.join(', ')}</dd></div>
          </dl>
        </Reveal>

        <Reveal className="upcoming">
          <p className="upcoming-title">Next personal project</p>
          <p>This space is reserved for the next thing I build on my own.</p>
        </Reveal>

        <Reveal className="experiments">
          <h3>AI experiments</h3>
          <div>
            <p className="label">Built so far</p>
            <p>None yet. An experiment appears here once it runs.</p>
          </div>
          <div>
            <p className="label">Planned ideas</p>
            <ul>{plannedIdeas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
