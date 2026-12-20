import { useState } from 'react';
import { motion } from 'framer-motion';
import Viewer from './Viewer.jsx';
import ComingSoon from './ComingSoon.jsx';
import Title from './Title.jsx';
import Icon from './Icon.jsx';
import AreaArt from './AreaArt.jsx';
import Tilt from './Tilt.jsx';
import { areas, personal, plannedIdeas } from '../data/content.js';
import { asset } from '../data/site.js';
import { useSideScroll } from '../hooks/useSideScroll.js';

const names = [...areas.map((a) => a.title), personal.name];
const inView = { initial: 'off', whileInView: 'on', viewport: { amount: 0.45 } };

export default function Build() {
  const { section, rail, pinned, index, goTo, x, height, onScroll } = useSideScroll();
  const [open, setOpen] = useState(null);
  const exhibits = areas.map((a) => ({ title: a.title, sub: 'Illustrative mockup, not a company screen', node: <AreaArt id={a.id} /> }));
  const show = (i) => (e) => { if (pinned && e.target.matches(':focus-visible')) goTo(i); };

  return (
    <section className="build" id="work" aria-labelledby="workTitle">
      <div className="wrap build-head">
        <Title id="workTitle">What I work on</Title>
        <p className="intro">My professional contributions at SKM, described by area, then a project of my own. Company systems, screens and data stay private, so the mockups are illustrative.</p>
      </div>

      <div ref={section} className={`side${pinned ? ' pinned' : ''}`} style={{ height }}>
        <div className="side-view">
          <motion.ul ref={rail} className="rail" style={{ x }} onScroll={onScroll} tabIndex={pinned ? undefined : 0} aria-label="Work, scrolls sideways">
            {areas.map((area, i) => (
              <motion.li key={area.id} className={`spread spread-${i % 3}`} {...inView} onFocus={show(i)}>
                <h3><span className="kind">Professional contribution</span>{area.title}</h3>
                <dl>
                  <div><dt>The need</dt><dd>{area.need}</dd></div>
                  <div><dt>My part</dt><dd>{area.part}</dd></div>
                  <div><dt>Technology</dt><dd><ul className="tech">{area.tech.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
                </dl>
                <Tilt className="shot" variants={{ off: { clipPath: 'inset(0 0 0 100%)' }, on: { clipPath: 'inset(0 0 0 0%)' } }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>
                  <button type="button" className="enlarge" onClick={() => setOpen(i)} aria-label={`Enlarge the ${area.title} mockup`}>
                    <AreaArt id={area.id} />
                  </button>
                  <figcaption>Illustrative mockup. Select to enlarge.</figcaption>
                </Tilt>
              </motion.li>
            ))}
            <li className="spread spread-own" onFocus={() => pinned && goTo(areas.length)}>
              <h3><span className="kind">Personal project</span>{personal.name}</h3>
              <dl>
                <div><dt>Problem</dt><dd>{personal.problem}</dd></div>
                <div><dt>Solution</dt><dd>{personal.solution}</dd></div>
                <div><dt>My contribution</dt><dd>{personal.part}</dd></div>
                <div><dt>Technology</dt><dd><ul className="tech">{personal.tech.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
              </dl>
              <figure className="browser">
                <span aria-hidden="true"><i /><i /><i /></span>
                <img src={asset('assets/og-image.png')} alt="The opening screen of this portfolio" width="1200" height="630" loading="lazy" />
                <figcaption>
                  <span className="status-live">{personal.status}</span>
                  <a className="arrow-link" href={personal.code} target="_blank" rel="noopener noreferrer"><Icon name="github" />View the code</a>
                </figcaption>
              </figure>
            </li>
          </motion.ul>

          <div className="rail-nav" role="group" aria-label="Jump to a project">
            {names.map((name, i) => (
              <button type="button" key={name} aria-current={index === i ? 'true' : undefined} onClick={() => goTo(i)}>
                <i aria-hidden="true" /><span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap">
        <ComingSoon />
        <div className="experiments">
          <h3>AI experiments</h3>
          <div>
            <p className="label">Built so far</p>
            <p>None yet. An experiment appears here once it runs.</p>
          </div>
          <div>
            <p className="label">Planned ideas</p>
            <ul>{plannedIdeas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
          </div>
        </div>
      </div>
      <Viewer items={exhibits} index={open} setIndex={setOpen} label="Mockup viewer" />
    </section>
  );
}
