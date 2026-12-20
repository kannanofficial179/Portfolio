import { motion } from 'framer-motion';

const draw = { off: { pathLength: 0 }, on: { pathLength: 1 } };

/* The next personal project: a blueprint being sketched, clearly not a finished product. */
export default function ComingSoon() {
  return (
    <motion.div className="upcoming" initial="off" whileInView="on" viewport={{ once: true, amount: 0.3 }}>
      <div className="upcoming-text">
        <p className="in-dev"><i aria-hidden="true" />In development</p>
        <h3>Next personal project</h3>
        <p>This space is reserved for the next thing I build on my own.</p>
      </div>
      <div className="blueprint" aria-hidden="true">
        <svg viewBox="0 0 480 280">
          {['M20 20h440v240H20z', 'M20 60h440M140 60v200', 'M40 86h80M40 116h64M40 146h72', 'M164 84h132v72H164z', 'M312 84h128v72H312z', 'M164 176h276v64H164z', 'M164 84l132 72M296 84l-132 72'].map((d, i) => (
            <motion.path key={d} d={d} variants={draw} transition={{ duration: 0.9, delay: i * 0.18, ease: 'easeInOut' }} />
          ))}
        </svg>
        <span className="scan" />
      </div>
    </motion.div>
  );
}
