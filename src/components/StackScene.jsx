import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { layers } from '../data/content.js';
import { useReducedMotion } from '../hooks/useMediaQuery.js';

/* What is drawn on each plane (200 x 200). */
const drawings = {
  intelligence: (
    <>
      <path d="M40 60 100 40l60 34M40 60l54 52 66-38M94 112l-42 46M94 112l60 40M100 40l-6 72" />
      {[[40, 60], [100, 40], [160, 74], [94, 112], [52, 158], [154, 152]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
    </>
  ),
  interface: <path d="M20 34h160M20 34v136h160V34M34 50h40M34 68h54v86H34zM100 68h66v36h-66zM100 118h30v36h-30zM136 118h30v36h-30z" />,
  services: (
    <>
      <path d="M24 56h50l22 28h80M24 100h152M24 148h62l20-30h70" />
      <text x="24" y="44">GET /api</text><text x="118" y="170">200 OK</text>
    </>
  ),
  data: (
    <>
      <path d="M30 40h60v44H30zM110 40h60v44h-60zM30 110h60v50H30zM110 110h60v50h-60zM90 62h20M60 84v26M140 84v26M90 135h20" />
      <text x="40" y="66">{'{ }'}</text><text x="120" y="66">{'{ }'}</text>
    </>
  )
};

export default function StackScene() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState('interface');
  const mx = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const rotateZ = useTransform(mx, (v) => -42 + v * 16);
  const rotateX = useTransform(my, (v) => 58 - v * 10);

  const move = (event) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - box.left) / box.width - 0.5);
    my.set((event.clientY - box.top) / box.height - 0.5);
  };

  return (
    <div className="scene" onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }}>
      <div className="stage" aria-hidden="true">
        <motion.div className="stack" style={{ rotateX, rotateZ }}>
          {layers.map((layer, i) => (
            <div key={layer.id} className={`plane plane-${layer.id}${active === layer.id ? ' on' : ''}`} style={{ '--level': layers.length - 1 - i }} onPointerEnter={() => setActive(layer.id)}>
              <svg viewBox="0 0 200 200">{drawings[layer.id]}</svg>
            </div>
          ))}
          {[1, 2, 3].map((n) => <span key={n} className={`packet packet-${n}`} />)}
        </motion.div>
      </div>
      <ul className="layer-list" aria-label="Layers of my work">
        {layers.map((layer) => (
          <li key={layer.id}>
            <button type="button" className={`layer-${layer.id}`} aria-pressed={active === layer.id} onClick={() => setActive(layer.id)} onPointerEnter={() => setActive(layer.id)}>
              <strong>{layer.name}</strong><span>{layer.detail}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
