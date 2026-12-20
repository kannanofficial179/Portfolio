import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/* Leans its content a few degrees toward a mouse pointer, for depth. */
export default function Tilt({ className, children, ...props }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0), py = useMotionValue(0);
  const spring = { stiffness: 160, damping: 20 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), spring);

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const rest = () => { px.set(0); py.set(0); };

  return (
    <motion.figure className={className} {...props}>
      <motion.div className="tilt" style={{ rotateX, rotateY }} onPointerMove={move} onPointerLeave={rest}>{children}</motion.div>
    </motion.figure>
  );
}
