import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import RouteCanvas from './RouteCanvas.jsx';
import Icon from './Icon.jsx';
import { headline } from '../data/content.js';
import { asset, site } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

const ease = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease } }
});
const letter = {
  hidden: { opacity: 0, y: '0.45em', rotate: 5 },
  shown: (i) => ({ opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, delay: i * 0.055, ease } })
};

function Letters({ text, start, className }) {
  return (
    <span className={`name-line ${className || ''}`} aria-hidden="true">
      {text.split('').map((char, i) => <motion.span key={i} className="char" variants={letter} custom={start + i}>{char}</motion.span>)}
    </span>
  );
}

/* Uses the photo from site.js once it has loaded, otherwise the monogram. */
function usePhoto() {
  const [source, setSource] = useState(asset('assets/avatar.svg'));
  useEffect(() => {
    if (!site.photo) return;
    const image = new Image();
    image.onload = () => setSource(image.src);
    image.src = asset(site.photo);
  }, []);
  return source;
}

export default function Hero({ ready }) {
  const reduced = useReducedMotion();
  const photo = usePhoto();
  const px = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const nx = useTransform(px, (v) => -v);
  const ny = useTransform(py, (v) => -v);

  const move = (event) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set(((event.clientX - box.left) / box.width - 0.5) * 14);
    py.set(((event.clientY - box.top) / box.height - 0.5) * 14);
  };
  const reset = () => { px.set(0); py.set(0); };

  return (
    <motion.section className="hero" id="home" aria-labelledby="heroName" initial="hidden" animate={ready ? 'shown' : 'hidden'}>
      <div className="hero-copy">
        <h1 className="hero-name" id="heroName" aria-label="Kannan C">
          <Letters text="KANNAN" start={0} />
          <Letters text="C" start={6} className="name-line-accent" />
        </h1>
        <motion.p className="hero-role" variants={rise(0.4)}>Software Developer</motion.p>
        <motion.ul className="headline" aria-label="Professional headline" variants={rise(0.46)}>
          {headline.map((item) => <li key={item}>{item}</li>)}
        </motion.ul>
        <motion.p className="hero-tagline" variants={rise(0.52)}>“Building useful things for the real world.”</motion.p>
        <motion.p className="hero-intro" variants={rise(0.64)}>I build modern web and application solutions while exploring Artificial Intelligence, LLMs, RAG architectures and intelligent automation. I enjoy combining technical development, logical thinking and business understanding to solve real-world problems.</motion.p>
        <motion.div className="actions" variants={rise(0.76)}>
          <a className="btn btn-primary" href="#projects">Explore My Work</a>
          <a className="btn btn-ghost" href="#contact">Contact Me</a>
        </motion.div>
      </div>

      <motion.div className="hero-visual" variants={rise(0.3)} onPointerMove={move} onPointerLeave={reset}>
        <RouteCanvas />
        <motion.div className="avatar" style={{ x: px, y: py }}>
          <img src={photo} alt="Kannan C" width="320" height="320" />
        </motion.div>
        <motion.div className="float-card glass float-top" style={{ x: px, y: py }}>
          <span className="live-dot" />
          <span><strong>Software Developer</strong><small>SKM Egg Products Export</small></span>
        </motion.div>
        <motion.div className="float-card glass float-bottom" style={{ x: nx, y: ny }}>
          <Icon name="phone" />
          <span><strong>Web and Android</strong><small>Full-stack development</small></span>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
