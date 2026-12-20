import { AnimatePresence, motion } from 'framer-motion';

const draw = { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 0.9, ease: 'easeInOut' } };
const Line = ({ d, className = '' }) => <motion.path d={d} className={`ln ${className}`} {...draw} />;
const Dot = ({ x, y, r = 9, className = '' }) => <motion.circle cx={x} cy={y} r={r} className={`dot ${className}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.45 }} />;

/* Original abstract compositions, one per area of work (400 x 400). */
const art = {
  apps: <><Line d="M70 70h110v110H70zM220 70h110v110H220zM70 220h110v110H70z" /><Line d="M220 220h110v110H220z" className="hot" /><Line d="M180 125h40M125 180v40M275 180v40M180 275h40" className="soft" /><Dot x={275} y={275} r={16} /></>,
  transport: <><Line d="M40 320C110 320 90 200 170 200S240 290 290 230 300 90 360 70" className="hot" /><Line d="M40 90h320M40 160h320M110 40v320M250 40v320" className="soft" /><Dot x={40} y={320} /><Dot x={170} y={200} /><Dot x={290} y={230} /><Dot x={360} y={70} r={16} /></>,
  interface: <><Line d="M50 60h300v280H50zM50 105h300M140 105v235" /><Line d="M165 290V220M205 290V180M245 290V240M285 290V145M325 290V200" className="hot thick" /><Line d="M72 140h46M72 170h46M72 200h30" className="soft" /></>,
  api: <><Line d="M40 130h90v140H40zM270 130h90v140h-90z" /><Line d="M130 170C190 170 210 170 270 170M270 230C210 230 190 230 130 230" className="hot" /><Dot x={200} y={170} /><Dot x={200} y={230} className="violet" /><Line d="M62 165h46M62 195h30M292 165h46M292 195h30" className="soft" /></>,
  testing: <><Line d="M200 60a140 140 0 1 0 .1 0zM200 105a95 95 0 1 0 .1 0z" className="soft" /><Line d="M120 205l55 55 110-120" className="hot thick" /><Dot x={340} y={200} className="violet" /><Dot x={70} y={130} r={6} /></>,
  gps: <><Line d="M200 200m-40 0a40 40 0 1 0 80 0a40 40 0 1 0-80 0M200 200m-95 0a95 95 0 1 0 190 0a95 95 0 1 0-190 0M200 200m-150 0a150 150 0 1 0 300 0a150 150 0 1 0-300 0" className="soft" /><Line d="M200 200L306 94" className="hot" /><Dot x={200} y={200} r={14} /><Dot x={306} y={94} /><Dot x={110} y={272} r={7} className="violet" /></>
};

export default function AreaArt({ id }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.svg key={id} viewBox="0 0 400 400" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
        {art[id]}
      </motion.svg>
    </AnimatePresence>
  );
}
