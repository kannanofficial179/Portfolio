import { motion } from 'framer-motion';

const draw = { off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } };
const pop = { off: { scale: 0, opacity: 0 }, on: { scale: 1, opacity: 1 } };
const L = ({ d, c = '', t = 0 }) => <motion.path d={d} className={`ln ${c}`} variants={draw} transition={{ duration: 0.9, delay: 0.25 + t, ease: 'easeInOut' }} />;
const B = ({ x, y, w, h, c = 'ink', t = 0 }) => <motion.rect x={x} y={y} width={w} height={h} className={`bk ${c}`} variants={pop} transition={{ duration: 0.45, delay: 0.3 + t, ease: [0.7, 0, 0.2, 1] }} />;

/* Original poster-like compositions, one per area of work (480 x 360). No real screens or data. */
const art = {
  apps: <><L d="M30 30h420v300H30zM30 74h420M130 74v256" /><B x={46} y={46} w={14} h={14} c="hot" /><B x={46} y={98} w={66} h={12} /><B x={46} y={128} w={50} h={12} /><B x={46} y={158} w={58} h={12} /><B x={156} y={100} w={132} h={90} t={0.1} /><B x={304} y={100} w={122} h={90} c="hot" t={0.2} /><L d="M156 222h270M156 254h270M156 286h200" t={0.3} /><B x={372} y={274} w={54} h={30} c="cobalt" t={0.5} /></>,
  transport: <><L d="M0 90h480M0 180h480M0 270h480M96 0v360M240 0v360M384 0v360" c="faint" /><L d="M48 312V270H240V90H384V48" c="thick" /><L d="M48 312H384V180H432" c="hotline" t={0.4} /><B x={32} y={296} w={32} h={32} /><B x={224} y={74} w={32} h={32} t={0.2} /><B x={368} y={32} w={32} h={32} c="hot" t={0.5} /><B x={416} y={164} w={32} h={32} c="cobalt" t={0.7} /></>,
  interface: <><L d="M30 30h420v300H30z" /><B x={56} y={220} w={38} h={80} /><B x={104} y={180} w={38} h={120} t={0.08} /><B x={152} y={240} w={38} h={60} t={0.16} /><B x={200} y={130} w={38} h={170} c="hot" t={0.24} /><B x={248} y={200} w={38} h={100} t={0.32} /><L d="M56 100h120M56 70h200" t={0.2} /><L d="M370 90a62 62 0 1 1-.1 0z" c="thick" t={0.2} /><L d="M370 90a62 62 0 0 1 54 93" c="hotline" t={0.6} /><L d="M310 240h116M310 270h90M310 300h104" t={0.4} /></>,
  api: <><B x={30} y={80} w={130} h={200} /><B x={320} y={80} w={130} h={200} c="cobalt" t={0.1} /><L d="M160 130h160M300 112l20 18-20 18" c="hotline" t={0.4} /><L d="M320 232H160M180 214l-20 18 20 18" c="thick" t={0.8} /><B x={214} y={116} w={28} h={28} c="hot" t={0.6} /><B x={242} y={218} w={28} h={28} t={1} /></>,
  testing: <><L d="M40 40h260v280H40z" /><B x={66} y={72} w={34} h={34} c="cobalt" /><B x={66} y={136} w={34} h={34} c="cobalt" t={0.15} /><B x={66} y={200} w={34} h={34} c="hot" t={0.3} /><L d="M122 90h140M122 154h110M122 218h150M122 282h90M66 264h34v34H66z" t={0.2} /><L d="M322 196l44 44 86-112" c="huge" t={0.7} /></>,
  gps: <><L d="M240 180m-50 0a50 50 0 1 0 100 0a50 50 0 1 0-100 0M240 180m-105 0a105 105 0 1 0 210 0a105 105 0 1 0-210 0M240 180m-165 0a165 165 0 1 0 330 0a165 165 0 1 0-330 0" /><L d="M0 180h480M240 0v360" c="faint" /><L d="M240 180L357 63" c="hotline" t={0.4} /><B x={224} y={164} w={32} h={32} /><B x={345} y={51} w={24} h={24} c="hot" t={0.8} /><B x={120} y={252} w={18} h={18} c="cobalt" t={0.6} /></>
};

export default function AreaArt({ id }) {
  return <svg viewBox="0 0 480 360" aria-hidden="true">{art[id]}</svg>;
}
