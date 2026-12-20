import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

/* A square that trails a mouse pointer, opens over anything clickable and names special actions.
   The system cursor stays visible. */
export default function Cursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 36 }), sy = useSpring(y, { stiffness: 420, damping: 36 });
  const [over, setOver] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setOver(Boolean(event.target.closest?.('a, button')));
      setLabel(event.target.closest?.('[data-cursor]')?.dataset.cursor || '');
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return <motion.div className={`cursor${over ? ' over' : ''}${label ? ' labelled' : ''}`} aria-hidden="true" style={{ x: sx, y: sy }}>{label}</motion.div>;
}
