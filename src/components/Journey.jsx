import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { contributions } from '../data/content.js';
import { site } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

function Milestone({ kind, when, note, title, place, summary, more, open, children }) {
  return (
    <li className={`milestone milestone-${kind}`}>
      <Reveal className="when">
        <p>{when}</p>
        {note && <span>{note}</span>}
      </Reveal>
      <Reveal className="what">
        <h3>{title}</h3>
        {place && <p className="place">{place}</p>}
        <p className="summary">{summary}</p>
        {children && (
          <details open={open}>
            <summary>{more}</summary>
            {children}
          </details>
        )}
      </Reveal>
    </li>
  );
}

export default function Journey() {
  const list = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.7', 'end 0.7'] });

  return (
    <section className="section" id="journey" aria-labelledby="journeyTitle">
      <Reveal as="h2" id="journeyTitle" className="display">Career &amp; learning <em>journey</em></Reveal>
      <Reveal as="p" className="lead journey-lead">From technical training, to an internship, to full-time software development.</Reveal>
      <ol className="milestones" ref={list}>
        <motion.li className="thread" aria-hidden="true" role="presentation" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        <Milestone kind="study" when="BCA" note={site.graduation} title="Bachelor of Computer Applications" place={site.institution}
          summary="Degree studies in computer applications." />
        <Milestone kind="training" when="2025" note="15-day internship training" title="Internship Training in Cyber Security"
          place="Training Trains Software Technologies & Institute, Erode"
          summary={<><time dateTime="2025-05-27">27 May</time> to <time dateTime="2025-06-13">13 June 2025</time></>}
          more="What it covered">
          <p>Basic cyber security training, giving an understanding of its fundamental concepts.</p>
        </Milestone>
        <Milestone kind="work" when="Internship" note="2 months" title="Software internship" place="SKM Egg Products Export (India) Ltd."
          summary="A two-month internship at SKM, before joining full time." />
        <Milestone kind="work" when="Now" note={<><time dateTime="2026-08">August 2026</time> – Present</>} title="Software Developer" place="SKM Egg Products Export (India) Ltd."
          summary="Full-time role, contributing to internal business software." more="My contributions" open>
          <ul className="contributions">
            {contributions.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
          </ul>
          <p className="private">Details are kept general to protect company information.</p>
        </Milestone>
      </ol>
    </section>
  );
}
