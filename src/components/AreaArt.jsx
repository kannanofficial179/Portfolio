import { motion } from 'framer-motion';

/* Original, illustrative interface mockups, one per area of work (480 x 320). Generic labels and
   made-up shapes only: none of this is a real company screen or real data. */
const ease = [0.7, 0, 0.2, 1];
const R = ({ x, y, w, h, c = 'mute', r = 2 }) => <rect x={x} y={y} width={w} height={h} rx={r} className={c} />;
const T = ({ x, y, c = 'txt', children, end }) => <text x={x} y={y} className={c} textAnchor={end ? 'end' : undefined}>{children}</text>;
const Grow = ({ i = 0, x, y, w, h, c = 'mute', from = 'bottom' }) => (
  <motion.rect x={x} y={y} width={w} height={h} className={`grow ${c}`} style={{ originX: from === 'left' ? 0 : 0.5, originY: from === 'left' ? 0.5 : 1 }}
    variants={{ off: from === 'left' ? { scaleX: 0 } : { scaleY: 0 }, on: from === 'left' ? { scaleX: 1 } : { scaleY: 1 } }} transition={{ duration: 0.6, delay: 0.45 + i * 0.07, ease }} />
);
const Path = ({ d, c = 'line hotline', delay = 0.5 }) => <motion.path d={d} className={`grow ${c}`} variants={{ off: { pathLength: 0 }, on: { pathLength: 1 } }} transition={{ duration: 1.1, delay, ease: 'easeInOut' }} />;

/* Window chrome shared by every mockup: title bar and side rail. */
const Frame = ({ title, children }) => (
  <>
    <R x={0} y={0} w={480} h={320} c="win" r={0} />
    <R x={0} y={0} w={480} h={34} c="bar" r={0} />
    <R x={14} y={12} w={10} h={10} c="hot" /><R x={30} y={12} w={10} h={10} /><R x={46} y={12} w={10} h={10} />
    <T x={72} y={21}>{title}</T>
    <R x={372} y={9} w={94} h={16} c="well" />
    <R x={0} y={34} w={64} h={286} c="bar" r={0} />
    {[0, 1, 2, 3, 4].map((i) => <R key={i} x={16} y={52 + i * 30} w={32} h={14} c={i === 1 ? 'hot' : 'mute'} />)}
    {children}
  </>
);
const Card = ({ x, y, w, h }) => <R x={x} y={y} w={w} h={h} c="card" r={4} />;

const art = {
  apps: {
    body: <Frame title="Requests">
      {[['New', 80], ['In progress', 212], ['Done', 344]].map(([name, x], col) => (
        <g key={name}>
          <T x={x} y={58} c="sub">{name}</T>
          {[0, 1, 2].slice(0, 3 - (col === 2)).map((i) => (
            <g key={i}><Card x={x} y={68 + i * 76} w={122} h={66} /><R x={x + 10} y={80 + i * 76} w={74} h={7} c="bone" /><R x={x + 10} y={94 + i * 76} w={96} h={5} /><Grow x={x + 10} y={114 + i * 76} w={40} h={9} c={col === 0 ? 'hot' : col === 1 ? 'blue' : 'ok'} from="left" i={col + i} /></g>
          ))}
        </g>
      ))}
    </Frame>,
    float: <><Card x={296} y={216} w={164} h={86} /><T x={310} y={236}>New request</T><R x={310} y={246} w={136} h={16} c="well" /><R x={310} y={272} w={62} h={18} c="hot" /></>
  },
  transport: {
    body: <Frame title="Trips">
      <Card x={76} y={46} w={236} h={262} />
      {[0, 1, 2, 3, 4].map((i) => <R key={i} x={76} y={82 + i * 48} w={236} h={1} c="rule" />)}
      {[0, 1, 2].map((i) => <R key={i} x={122 + i * 66} y={46} w={1} h={262} c="rule" />)}
      <Path d="M100 280V226H190V130H268V80" />
      <R x={93} y={273} w={14} h={14} c="bone" /><R x={183} y={172} w={14} h={14} c="blue" /><R x={261} y={73} w={14} h={14} c="hot" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><Card x={324} y={46 + i * 68} w={144} h={58} /><T x={336} y={66 + i * 68} c="sub">{['Scheduled', 'On the way', 'Arrived', 'Scheduled'][i]}</T><R x={336} y={74 + i * 68} w={100} h={5} /><Grow x={336} y={86 + i * 68} w={[40, 82, 120, 24][i]} h={6} c={['mute', 'hot', 'ok', 'mute'][i]} from="left" i={i} /></g>
      ))}
    </Frame>,
    float: <><Card x={178} y={196} w={130} h={52} /><T x={190} y={216}>Next stop</T><R x={190} y={226} w={92} h={7} c="hot" /></>
  },
  interface: {
    body: <Frame title="Overview">
      {['Open', 'Today', 'Closed'].map((name, i) => (
        <g key={name}><Card x={76 + i * 134} y={46} w={122} h={62} /><T x={88 + i * 134} y={66} c="sub">{name}</T><Grow x={88 + i * 134} y={76} w={[56, 78, 96][i]} h={18} c={['hot', 'bone', 'blue'][i]} from="left" i={i} /></g>
      ))}
      <Card x={76} y={120} w={256} h={188} /><T x={88} y={140} c="sub">Activity by day</T>
      {[52, 84, 66, 118, 96, 140, 74].map((h, i) => <Grow key={i} i={i} x={92 + i * 33} y={292 - h} w={20} h={h} c={i === 5 ? 'hot' : 'mute'} />)}
      <Card x={344} y={120} w={124} h={188} /><T x={356} y={140} c="sub">Status</T>
      <circle cx={406} cy={196} r={36} className="ring" /><Path d="M406 160a36 36 0 1 1-34 48" c="line ringhot" />
      {[0, 1, 2].map((i) => <g key={i}><R x={356} y={250 + i * 18} w={8} h={8} c={['hot', 'blue', 'mute'][i]} /><R x={372} y={251 + i * 18} w={[64, 48, 74][i]} h={6} /></g>)}
    </Frame>,
    float: <><Card x={230} y={132} w={108} h={46} /><T x={240} y={150} c="sub">Peak day</T><R x={240} y={159} w={74} h={8} c="hot" /></>
  },
  api: {
    body: <Frame title="Integrations">
      <Card x={76} y={46} w={130} h={118} /><T x={88} y={68}>Application</T>{[0, 1, 2].map((i) => <R key={i} x={88} y={84 + i * 22} w={[100, 74, 90][i]} h={10} c="well" />)}
      <Card x={338} y={46} w={130} h={118} /><T x={350} y={68}>Service</T>{[0, 1, 2].map((i) => <R key={i} x={350} y={84 + i * 22} w={[80, 104, 66][i]} h={10} c="well" />)}
      <Path d="M206 82H338" /><Path d="M338 128H206" c="line blueline" delay={1} />
      <T x={272} y={74} c="sub mid">request</T><T x={272} y={146} c="sub mid">response</T>
      <Card x={76} y={176} w={392} h={132} />
      {[['GET', 'ok'], ['POST', 'blue'], ['PUT', 'hot'], ['GET', 'ok']].map(([verb, c], i) => (
        <g key={i}><R x={88} y={188 + i * 29} w={44} h={18} c={c} /><T x={110} y={201 + i * 29} c="verb mid">{verb}</T><R x={146} y={194 + i * 29} w={[150, 190, 120, 170][i]} h={6} /><T x={456} y={201 + i * 29} c="sub" end>200 OK</T></g>
      ))}
    </Frame>,
    float: <><Card x={214} y={88} w={116} h={34} /><T x={272} y={110} c="txt mid">{'{ "ok": true }'}</T></>
  },
  testing: {
    body: <Frame title="Test run">
      <Card x={76} y={46} w={250} h={262} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}><R x={90} y={62 + i * 40} w={20} h={20} c={i === 4 ? 'hot' : 'ok'} /><path d={i === 4 ? `M95 ${67 + i * 40}l10 10m0-10l-10 10` : `M94 ${72 + i * 40}l5 5 8-10`} className="line tick" /><R x={122} y={65 + i * 40} w={[120, 160, 96, 140, 172, 110][i]} h={6} c="bone" /><R x={122} y={76 + i * 40} w={[70, 90, 60, 100, 80, 50][i]} h={4} /></g>
      ))}
      <Card x={338} y={46} w={130} h={120} /><T x={350} y={68} c="sub">Progress</T>
      <R x={350} y={82} w={106} h={10} c="well" /><Grow x={350} y={82} w={88} h={10} c="ok" from="left" />
      <R x={350} y={106} w={84} h={6} /><R x={350} y={122} w={98} h={6} /><R x={350} y={138} w={60} h={6} />
      <Card x={338} y={178} w={130} h={130} />
      {[0, 1, 2, 3, 4, 5].map((i) => <R key={i} x={350 + (i % 3) * 8} y={192 + i * 18} w={[92, 70, 84, 58, 96, 66][i]} h={6} c={i === 3 ? 'hot' : 'mute'} />)}
    </Frame>,
    float: <><Card x={200} y={214} w={180} h={58} /><T x={214} y={236}>1 issue to trace</T><R x={214} y={248} w={122} h={8} c="hot" /></>
  },
  gps: {
    body: <Frame title="Live map">
      <R x={64} y={34} w={416} h={286} c="map" r={0} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M64 ${62 + i * 48}C180 ${30 + i * 52} 320 ${104 + i * 40} 480 ${54 + i * 50}`} className="line road" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${112 + i * 104} 34C${80 + i * 110} 130 ${160 + i * 96} 220 ${108 + i * 108} 320`} className="line road" />)}
      <Path d="M96 276C150 250 160 180 226 176S310 190 330 130 390 96 420 80" />
      <circle cx={420} cy={80} r={22} className="pulse" /><circle cx={420} cy={80} r={8} className="hot" />
      <circle cx={226} cy={176} r={7} className="bone" /><circle cx={96} cy={276} r={7} className="blue" />
    </Frame>,
    float: <><Card x={292} y={214} w={170} h={88} /><T x={306} y={236}>Vehicle</T><R x={306} y={246} w={12} h={12} c="ok" /><T x={326} y={256} c="sub">Moving</T><R x={306} y={270} w={138} h={6} /><R x={306} y={284} w={96} h={6} /></>
  }
};

export default function AreaArt({ id }) {
  const { body, float } = art[id];
  return (
    <svg className="mock" viewBox="0 0 480 320" aria-hidden="true">
      {body}
      <g className="mock-float">{float}</g>
    </svg>
  );
}
