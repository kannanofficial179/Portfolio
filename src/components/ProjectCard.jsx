import { motion, useMotionValue, useSpring } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { spotlight } from './spotlight.js';
import { asset } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

export default function ProjectCard({ project, flip }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  const move = (event) => {
    spotlight(event);
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 7);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 5);
  };
  const reset = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <Reveal as="article" className={`project${flip ? ' project-flip' : ''}`} data-spotlight onPointerMove={move} onPointerLeave={reset}>
      <div className="project-art">
        <motion.img src={asset(project.image)} alt={project.alt} width="640" height="460" loading="lazy" decoding="async" style={{ rotateX, rotateY, transformPerspective: 900 }} />
      </div>
      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {project.status && <p className="status"><span />Status: {project.status}</p>}
        <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <details className="more">
          <summary>What it covers</summary>
          <ul>{project.covers.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      </div>
    </Reveal>
  );
}
