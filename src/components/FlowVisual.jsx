import { motion } from 'framer-motion';

/* One small animated picture for each stage of the retrieval workflow. */
const ease = [0.7, 0, 0.2, 1];
const Box = ({ x, y, w, h, c = 'f-bone', d = 0, ...rest }) => (
  <motion.rect x={x} y={y} width={w} height={h} className={c} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: d, duration: 0.4, ease }} {...rest} />
);
const Wire = ({ d, delay = 0.2 }) => <motion.path d={d} className="f-wire" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: 0.7, ease: 'easeInOut' }} />;
const dots = Array.from({ length: 28 }, (_, i) => [30 + (i % 7) * 50 + (i % 3) * 9, 26 + Math.floor(i / 7) * 46 + (i % 4) * 6]);
const near = [9, 10, 17];

const stages = [
  <><Box x={30} y={40} w={250} h={90} /><path d="M70 130v36l44-36z" className="f-bone" />{[190, 160, 110].map((w, i) => <Box key={w} x={52} y={60 + i * 20} w={w} h={8} c="f-ink" d={0.25 + i * 0.15} />)}<Box x={300} y={112} w={26} h={26} c="f-hot" d={0.7} /></>,
  <>{[52, 104, 76, 140, 36, 118, 88, 60, 128, 96].map((h, i) => <motion.rect key={i} x={24 + i * 34} width={22} className={i % 4 === 3 ? 'f-hot' : 'f-bone'} initial={{ attrY: 170, height: 0 }} animate={{ attrY: 170 - h, height: h }} transition={{ delay: i * 0.05, duration: 0.5, ease }} />)}</>,
  <>{dots.map(([x, y], i) => <Box key={i} x={x} y={y} w={8} h={8} c={near.includes(i) ? 'f-hot' : 'f-dim'} d={i * 0.015} />)}{near.map((n, i) => <Wire key={n} d={`M180 100L${dots[n][0] + 4} ${dots[n][1] + 4}`} delay={0.5 + i * 0.12} />)}<Box x={170} y={90} w={20} h={20} d={0.35} /></>,
  <>{[0, 1, 2].map((i) => <motion.g key={i} initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.15, duration: 0.5, ease }}><rect x={30 + i * 22} y={24 + i * 34} width={180} height={104} className="f-card" />{[140, 110, 128].map((w, j) => <rect key={j} x={46 + i * 22} y={42 + i * 34 + j * 18} width={w} height={6} className="f-ink" />)}</motion.g>)}<Wire d="M258 110h62l-14-14m14 14l-14 14" delay={0.6} /></>,
  <><Box x={130} y={50} w={100} h={100} c="f-hot" />{[0, 1, 2].map((i) => <g key={i}><Wire d={`M20 ${60 + i * 40}H130`} delay={i * 0.1} /><Wire d={`M230 ${60 + i * 40}H340`} delay={0.6 + i * 0.1} /></g>)}{[0, 1, 2, 3].map((i) => <motion.rect key={i} x={150 + (i % 2) * 40} y={70 + Math.floor(i / 2) * 40} width={20} height={20} className="f-ink" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }} />)}</>,
  <><Box x={30} y={28} w={260} h={110} />{[216, 232, 150].map((w, i) => <motion.rect key={w} x={50} y={50 + i * 24} height={9} className="f-ink" initial={{ width: 0 }} animate={{ width: w }} transition={{ delay: 0.3 + i * 0.3, duration: 0.4 }} />)}<Box x={30} y={152} w={96} h={26} c="f-hot" d={1.3} /><Wire d="M298 152l12 12 26-30" delay={1.2} /></>
];

export default function FlowVisual({ step }) {
  return (
    <svg key={step} className="flow-visual" viewBox="0 0 360 200" aria-hidden="true">
      {stages[step]}
    </svg>
  );
}
