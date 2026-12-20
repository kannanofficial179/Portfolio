import { motion } from 'framer-motion';

/* A section heading that rises out of a slot, with a bar that wipes across as it arrives. */
export default function Title({ id, children }) {
  return (
    <motion.h2 className="title" id={id} initial="hide" whileInView="show" viewport={{ once: true, margin: '0px 0px -8% 0px' }}>
      <span className="title-slot">
        <motion.span variants={{ hide: { y: '105%' }, show: { y: '0%' } }} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}>{children}</motion.span>
      </span>
      <motion.i aria-hidden="true" variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 0.8, delay: 0.25, ease: [0.7, 0, 0.2, 1] }} />
    </motion.h2>
  );
}
