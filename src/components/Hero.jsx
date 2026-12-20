import { motion } from 'framer-motion';
import StackScene from './StackScene.jsx';

const ease = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease } }
});

export default function Hero({ ready }) {
  return (
    <motion.section className="hero" id="home" aria-labelledby="heroName" initial="hidden" animate={ready ? 'shown' : 'hidden'}>
      <div className="hero-copy">
        <motion.p className="hello" variants={rise(0)}>Hello, I’m Kannan.</motion.p>
        <motion.h1 id="heroName" variants={rise(0.08)}>KANNAN <span>C</span></motion.h1>
        <motion.p className="hero-title" variants={rise(0.18)}><span>Full-Stack Developer |</span> <span>AI &amp; RAG Enthusiast |</span> <span>Business-Minded Problem Solver</span></motion.p>
        <motion.p className="hero-intro" variants={rise(0.26)}>I turn everyday business problems into working software, from web dashboards and APIs to the data behind them, and I’m learning where AI fits in.</motion.p>
        <motion.div className="actions" variants={rise(0.34)}>
          <a className="btn btn-solid" href="#work">Explore My Work</a>
          <a className="btn btn-line" href="#contact">Let’s Connect</a>
        </motion.div>
        <motion.p className="now" variants={rise(0.42)}>Software Developer at SKM Egg Products Export (India) Ltd. since August 2026</motion.p>
      </div>
      <motion.div className="hero-visual" variants={rise(0.2)}>
        <StackScene />
      </motion.div>
      <a className="scroll-cue" href="#work"><span aria-hidden="true" />Scroll</a>
    </motion.section>
  );
}
