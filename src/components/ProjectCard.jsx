import { motion, useMotionValue, useSpring } from 'framer-motion';
import Reveal from './Reveal.jsx';
import { spotlight } from './spotlight.js';
import { asset } from '../data/site.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

export default function ProjectCard({ project }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  const move = (event) => {
    spotlight(event);
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 6);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 4);
  };
  const reset = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <Reveal as="article" className="card project" data-spotlight onPointerMove={move} onPointerLeave={reset}>
      <motion.img src={asset(project.image)} alt={project.alt} width="640" height="460" loading="lazy" decoding="async" style={{ rotateX, rotateY, transformPerspective: 900 }} />
      <p className="kind">{project.category}</p>
      <h4>{project.name}</h4>
      <p>{project.description}</p>
      {project.status && <p className="status"><span />Status: {project.status}</p>}
      <h5>Areas I’ve been involved in</h5>
      <ul className="involved">{project.involvement.map((item) => <li key={item}>{item}</li>)}</ul>
      <ul className="tags" aria-label="Technology stack">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
    </Reveal>
  );
}
