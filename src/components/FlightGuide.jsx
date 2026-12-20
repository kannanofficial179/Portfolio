import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion';
import Robot from './Robot.jsx';
import { useJourney } from '../hooks/useJourney.js';
import { findPerch, findSpot, isFree, obstacles } from './freeSpace.js';
import './flight.css';

/* Sections in page order: id, then what the robot tells you about it. */
/* Hobbay speaks as Kannan's assistant, introducing the boss section by section. */
const stops = [
  ['home', 'Hi, I’m Hobbay', 'Kannan is my boss'],
  ['about', 'About my boss', 'Kannan builds software'],
  ['work', 'Boss’s work', 'What Kannan has built'],
  ['ai', 'AI and RAG', 'Kannan is exploring it'],
  ['skills', 'Boss’s skills', 'What Kannan works with'],
  ['credentials', 'Certificates', 'Kannan earned these'],
  ['journey', 'Boss’s journey', 'How Kannan got here'],
  ['contact', 'Talk to my boss', 'Say hello to Kannan']
];
const ids = stops.map(([id]) => id);

/* What it says while being handled with the mouse or a finger. */
const moods = { curious: 'Drag me!', oh: 'Ooh, careful!', dizzy: 'Whoa, I’m dizzy!', phew: 'Phew, thank you!', giggle: 'Hee, that tickles!' };
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* The robot flies around the screen by itself and only settles where there is nothing to cover.
   It can be picked up and moved; while it is flying past something it lets clicks through. */
function Guide() {
  const { index } = useJourney(ids);
  const [talk, setTalk] = useState(false);
  const [crossing, setCrossing] = useState(false);
  const [mode, setMode] = useState('fly'); // fly, landing, landed or launch
  const [look, setLook] = useState('left');
  const state = useRef('fly');
  const [solve, setSolve] = useState('idle'); // the hero cube: idle, think or solved
  const solving = useRef('idle');
  const [mood, setMood] = useState(''); // set while being handled
  const grip = useRef(null);
  const calm = useRef(0);
  const [mine, setMine] = useState(false); // its own project is on screen
  const spot = useRef(null);
  const move = useRef(() => {});

  const x = useMotionValue(-200), y = useMotionValue(120), size = useMotionValue(1);
  const flight = { stiffness: 45, damping: 13 };
  const sx = useSpring(x, flight), sy = useSpring(y, flight), scale = useSpring(size, { stiffness: 140, damping: 22 });
  const speed = useVelocity(sx);
  const lean = useTransform(speed, [-900, 0, 900], [-18, 0, 18]);
  // The bubble sits over the robot but never runs off the side of the screen.
  const middle = useTransform([sx, scale], ([left, s]) => clamp(left + 48 * s, 82, window.innerWidth - 82) - left);
  const wake = useTransform(speed, [-700, -60, 0, 60, 700], [1, 0, 0, 0, 1]);

  useEffect(() => {
    let timer = 0, launched = 0, lastScroll = 0;
    const become = (next) => { state.current = next; setMode(next); };

    const fly = (next) => {
      if (!spot.current) { // first arrival: fly in from the right edge
        sx.jump(window.innerWidth);
        sy.jump(next.y);
      }
      spot.current = next;
      x.set(next.x); y.set(next.y); size.set(next.scale);
      setTalk(next.talk);
      setLook(next.x + 48 * next.scale > window.innerWidth / 2 ? 'left' : 'right');
    };

    // Once the footer is on screen the robot lands on it; scrolling back up fires the engine again.
    const grounded = () => {
      const floor = document.querySelector('.footer').getBoundingClientRect().top;
      return floor < window.innerHeight - 24 ? floor : null;
    };

    // How far the hero cube has got, measured the same way the hero does it.
    const cube = () => {
      const track = document.querySelector('.hero-track');
      const held = track.offsetHeight - track.firstElementChild.offsetHeight;
      const done = window.scrollY / (held > 40 ? held * 0.85 : window.innerHeight * 0.15);
      const next = done < 0.02 || track.getBoundingClientRect().bottom < window.innerHeight * 0.5 ? 'idle' : done < 0.98 ? 'think' : 'solved';
      const changed = next !== solving.current;
      solving.current = next;
      if (changed) setSolve(next);
      return changed;
    };

    // wander: go somewhere new (true or 'up'). Otherwise move only if covered.
    move.current = (wander) => {
      if (state.current === 'held' || state.current === 'dropped') return; // the visitor is in charge
      // When the cube starts turning, come and watch it from the nearest empty place.
      if (cube() && solving.current === 'think' && spot.current) {
        const box = document.querySelector('.object').getBoundingClientRect();
        fly(findSpot(obstacles(), { x: box.left - 120, y: box.top + 40 }, false));
        return;
      }
      const floor = grounded();
      if (floor !== null) {
        fly(findPerch(obstacles(), floor));
        if (state.current !== 'landed') become('landing');
        return;
      }
      if (state.current === 'landing' || state.current === 'landed') {
        become('launch');
        clearTimeout(launched);
        launched = setTimeout(() => become('fly'), 1300);
        fly(findSpot(obstacles(), spot.current, 'up'));
        return;
      }
      const taken = obstacles();
      if (!wander && spot.current && !spot.current.home && isFree(spot.current.box, taken)) return;
      fly(findSpot(taken, spot.current, wander));
    };

    const onScroll = () => {
      lastScroll = performance.now();
      if (!timer) timer = setTimeout(() => { timer = 0; move.current(false); }, 100);
    };
    const onResize = () => { spot.current = null; onScroll(); };
    const watch = setInterval(() => {
      if (document.hidden || !spot.current) return;
      const resting = Math.hypot(sx.getVelocity(), sy.getVelocity()) < 20;
      if (state.current === 'landing' && Math.abs(sy.get() - y.get()) < 4 && resting) become('landed');
      if (state.current !== 'fly') { setCrossing(false); return; }
      // While flying past text the robot turns see-through, so the words stay readable.
      const s = scale.get(), here = { left: sx.get(), top: sy.get(), right: sx.get() + 96 * s, bottom: sy.get() + 120 * s };
      const covering = !spot.current.home && !isFree(here, obstacles(), 0);
      setCrossing(covering);
      // Words can slide in under a parked robot: if it has stopped on something, move on.
      if (covering && resting) move.current(false);
    }, 150);
    const stroll = setInterval(() => {
      if (!document.hidden && spot.current && state.current === 'fly' && solving.current === 'idle' && performance.now() - lastScroll > 900) move.current(true);
    }, 4500);
    const begin = setTimeout(() => move.current(true), 1400);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer); clearTimeout(launched); clearTimeout(begin); clearInterval(watch); clearInterval(stroll);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [x, y, size, sx, sy, scale]);

  // Picking the robot up. A hard shake makes it dizzy.
  const release = () => {
    const held = grip.current;
    if (!held) return;
    grip.current = null;
    state.current = 'dropped';
    setMode('dropped');
    setMood(held.dizzy ? 'dizzy' : held.moved < 6 ? 'giggle' : 'phew');
    calm.current = setTimeout(() => {
      setMood('');
      state.current = 'fly';
      setMode('fly');
      move.current(false);
    }, held.dizzy ? 2600 : 2200);
  };
  const grab = (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    clearTimeout(calm.current);
    const s = scale.get(), big = Math.max(s, 0.8); // grows a little, so it is easy to see under a finger
    grip.current = { dx: (e.clientX - sx.get()) / s * big, dy: (e.clientY - sy.get()) / s * big, at: [e.clientX, e.clientY], moved: 0, dizzy: false, shake: [] };
    state.current = 'held';
    size.set(big);
    setMode('held');
    setCrossing(false);
    setMood('oh');
  };
  const drag = (e) => {
    const held = grip.current;
    if (!held) return;
    const now = performance.now(), step = Math.hypot(e.clientX - held.at[0], e.clientY - held.at[1]);
    held.at = [e.clientX, e.clientY];
    held.moved += step;
    held.shake = [...held.shake.filter(([t]) => now - t < 700), [now, step]];
    if (!held.dizzy && held.shake.reduce((sum, [, d]) => sum + d, 0) > Math.min(900, window.innerWidth * 1.6)) {
      held.dizzy = true;
      setMood('dizzy');
    }
    const s = size.get();
    const left = clamp(e.clientX - held.dx, 0, window.innerWidth - 96 * s), top = clamp(e.clientY - held.dy, 56, window.innerHeight - 120 * s);
    x.set(left); y.set(top);
    sx.jump(left); sy.jump(top);
    spot.current = { x: left, y: top, scale: s, talk: false, box: { left, top, right: left + 96 * s, bottom: top + 120 * s } };
  };
  const hover = (on) => (e) => { if (e.pointerType === 'mouse' && !grip.current && state.current !== 'dropped') setMood(on ? 'curious' : ''); };
  useEffect(() => () => clearTimeout(calm.current), []);

  // A new section is worth a look for a better spot.
  useEffect(() => { if (spot.current) move.current(false); }, [index]);

  // The Hobbay project is the robot itself, so it speaks up while that is in the middle of the screen.
  useEffect(() => {
    const look = () => {
      const r = document.querySelector('[data-mine]')?.getBoundingClientRect();
      setMine(!!r && Math.min(r.right, window.innerWidth) - Math.max(r.left, 0) > 0.75 * Math.min(r.width, window.innerWidth) && r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2);
    };
    const timer = setInterval(look, 200);
    return () => clearInterval(timer);
  }, []);

  let [pose, title, text] = stops[index];
  if (pose === 'work' && mine) [title, text] = ['That’s me!', 'I work in this one too'];
  if (pose === 'home' && solve !== 'idle') {
    pose = solve;
    title = solve === 'think' ? 'Hmm, solving it…' : 'Solved!';
    text = '';
  }

  return (
    <motion.div className={`guide ${mode} look-${look}${mood ? ` face-${mood}` : ''}${crossing ? ' crossing' : ''}`} data-stop={pose} style={{ x: sx, y: sy }} aria-hidden="true">
      <motion.div className="body" style={{ scale }}>
        <motion.i className="wake" style={{ opacity: wake }} />
        <motion.div className="lean" style={{ rotate: lean }}>
          <div className="hover"><Robot key={pose} pose={pose} /></div>
        </motion.div>
      </motion.div>
      <motion.div className="grip" data-cursor="drag" style={{ scale }} onPointerDown={grab} onPointerMove={drag} onPointerUp={release} onPointerCancel={release} onPointerEnter={hover(true)} onPointerLeave={hover(false)} />
      {(mood || (talk && !crossing)) && (
        <motion.div className="say-at" style={{ x: middle }}>
          <p key={mood || title} className="say"><strong>{moods[mood] || title}</strong>{!mood && text && <span>{text}</span>}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

/* Nothing is pre-rendered: without JavaScript there is no robot. */
export default function FlightGuide() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Guide /> : null;
}
