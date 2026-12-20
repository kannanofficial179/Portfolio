import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { interests, strengths } from '../data/content.js';
import { asset, site } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

const statement = 'I’m a full-stack developer and business-minded problem solver. I learn how the work really happens, then turn it into software people can use.';

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* One large statement that lights up word by word as it is scrolled. */
export default function About() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = statement.split(' ');

  return (
    <section className="about" id="about" aria-labelledby="aboutTitle">
      <h2 id="aboutTitle" className="sr-only">About me</h2>
      <p className="about-statement" ref={ref}>
        {reduced
          ? statement
          : words.map((word, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>)}
      </p>
      <div className="about-notes">
        {site.photo && <img className="portrait" src={asset(site.photo)} alt="Portrait of Kannan C" width="720" height="960" loading="lazy" />}
        <p>Full-stack development is my main interest, and I’m exploring AI engineering with large language models and retrieval. Outside work I’m curious about {interests.join(', ')}.</p>
      </div>
      <div className="ticker" aria-label="Professional strengths">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>{strengths.map((item) => <li key={item}>{item}</li>)}</ul>
        ))}
      </div>
    </section>
  );
}
