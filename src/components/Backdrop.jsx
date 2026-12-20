import { motion, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

export default function Backdrop() {
  const { scrollY } = useScroll();
  const still = useMediaQuery('(max-width: 960px), (prefers-reduced-motion: reduce)');
  const slow = useTransform(scrollY, (y) => y * 0.12);
  const counter = useTransform(scrollY, (y) => y * -0.08);
  const faint = useTransform(scrollY, (y) => y * 0.05);
  return (
    <div className="backdrop" aria-hidden="true">
      <motion.div className="glow glow-a" style={{ y: still ? 0 : slow }} />
      <motion.div className="glow glow-b" style={{ y: still ? 0 : counter }} />
      <motion.div className="glow glow-c" style={{ y: still ? 0 : faint }} />
    </div>
  );
}
