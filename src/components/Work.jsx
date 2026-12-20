import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import { experiments, personal, professional } from '../data/content.js';
import { asset } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

function Showcase({ project, flip }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <article className={`showcase${flip ? ' flip' : ''}`} ref={ref}>
      <Reveal className="art">
        <motion.div className="art-shift" style={{ y: reduced ? 0 : y }}>
          <img src={asset(project.art)} alt={project.alt} width="960" height="640" loading="lazy" decoding="async" />
        </motion.div>
      </Reveal>
      <Reveal className="showcase-text">
        <p className="category">{project.category}</p>
        <h4>{project.name}</h4>
        <p>{project.description}</p>
        {project.status && <p className="status">Status: {project.status}</p>}
        <p className="label">Where I’ve contributed</p>
        <ul className="rows">{project.involvement.map((item) => <li key={item}>{item}</li>)}</ul>
        <ul className="stacktags" aria-label="Technology">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </Reveal>
    </article>
  );
}

export default function Work() {
  const rail = useRef(null);
  const slide = (direction) => rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' });

  return (
    <section className="section" id="work" aria-labelledby="workTitle">
      <Reveal as="h2" id="workTitle" className="display">Selected Work <em>&amp; Engineering Contributions</em></Reveal>

      <Reveal className="chapter">
        <h3>Professional contributions</h3>
        <p>Internal SKM work, described in general terms. No public links, and the artwork contains no company data.</p>
      </Reveal>
      {professional.map((project, i) => <Showcase key={project.name} project={project} flip={i % 2 === 1} />)}

      <Reveal className="chapter">
        <h3>Personal projects</h3>
        <p>Built outside company work.</p>
      </Reveal>
      {personal.map((project) => (
        <Reveal as="article" className="strip" key={project.name}>
          <h4>{project.name}</h4>
          <div>
            <p>{project.description}</p>
            <ul className="stacktags" aria-label="Technology">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </div>
          <a className="arrow-link" href={project.code} target="_blank" rel="noopener noreferrer"><Icon name="github" />View the code</a>
        </Reveal>
      ))}

      <Reveal className="chapter with-controls">
        <div>
          <h3>AI experiments</h3>
          <p>Ideas in RAG, LLMs and intelligent applications that I plan to explore. None is built yet.</p>
        </div>
        <div className="rail-controls">
          <button type="button" onClick={() => slide(-1)} aria-label="Scroll experiments back">←</button>
          <button type="button" onClick={() => slide(1)} aria-label="Scroll experiments forward">→</button>
        </div>
      </Reveal>
      <ul className="rail" ref={rail} tabIndex={0} aria-label="AI experiment ideas">
        {experiments.map(([title, text]) => (
          <li key={title}>
            <span>Planned exploration</span>
            <h4>{title}</h4>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
