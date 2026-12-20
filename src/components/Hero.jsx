import { motion, useMotionValue, useSpring } from 'framer-motion';
import NeuralCanvas from './NeuralCanvas.jsx';
import Icon from './Icon.jsx';
import { site } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

const ease = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease } }
});
const letter = {
  hidden: { opacity: 0, y: '0.4em' },
  shown: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.05, ease } })
};

const code = [
  [['k', 'const'], ' developer = {'],
  ['  name: ', ['s', "'Kannan C'"], ','],
  ['  role: ', ['s', "'Full-Stack Developer'"], ','],
  ['  builds: [', ['s', "'web apps'"], ', ', ['s', "'REST APIs'"], '],'],
  ['  stack: [', ['s', "'Node.js'"], ', ', ['s', "'MongoDB'"], '],'],
  ['  exploring: [', ['s', "'LLMs'"], ', ', ['s', "'RAG'"], '],'],
  ['  solves: ', ['s', "'real business problems'"]],
  ['};']
];

export default function Hero({ ready }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });

  const move = (event) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 8);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 6);
  };
  const reset = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.section className="hero" id="home" aria-labelledby="heroName" initial="hidden" animate={ready ? 'shown' : 'hidden'}>
      <NeuralCanvas />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-name" id="heroName" aria-label="Kannan C">
            {['KANNAN', 'C'].map((word, w) => (
              <span className="word" aria-hidden="true" key={word}>
                {word.split('').map((char, i) => <motion.span key={i} className="char" style={{ '--i': w * 6 + i }} variants={letter} custom={w * 6 + i}>{char}</motion.span>)}
              </span>
            ))}
          </h1>
          <motion.p className="hero-title" variants={rise(0.35)}><span>Full-Stack Developer</span><span className="bar" aria-hidden="true">|</span><span>AI &amp; RAG Enthusiast</span></motion.p>
          <motion.p className="hero-tagline" variants={rise(0.45)}>Building modern software solutions and exploring intelligent AI-powered applications.</motion.p>
          <motion.div className="actions" variants={rise(0.55)}>
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
            <span className="socials">
              {site.github && <a className="social" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>}
              {site.linkedin && <a className="social" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="in" /></a>}
            </span>
          </motion.div>
        </div>

        <motion.div className="hero-visual" variants={rise(0.3)} onPointerMove={move} onPointerLeave={reset}>
          <motion.figure className="window glass" style={{ rotateX, rotateY, transformPerspective: 1000 }} aria-label="Developer profile written as code">
            <div className="window-bar"><i /><i /><i /><span>developer.js</span></div>
            <pre><code>
              {code.map((line, n) => (
                <motion.span className="line" key={n} variants={rise(0.6 + n * 0.09)}>
                  {line.map((part, i) => (typeof part === 'string' ? part : <b key={i} className={part[0]}>{part[1]}</b>))}
                </motion.span>
              ))}
            </code></pre>
            <figcaption><span className="live-dot" />Software Developer at SKM Egg Products Export</figcaption>
          </motion.figure>
        </motion.div>
      </div>
    </motion.section>
  );
}
