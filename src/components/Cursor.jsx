import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

/* A soft ring that trails a mouse pointer and opens over anything clickable.
   The system cursor stays visible. */
export default function Cursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 36 }), sy = useSpring(y, { stiffness: 420, damping: 36 });
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setOver(Boolean(event.target.closest?.('a, button')));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return <motion.div className={`cursor${over ? ' over' : ''}`} aria-hidden="true" style={{ x: sx, y: sy }} />;
}
