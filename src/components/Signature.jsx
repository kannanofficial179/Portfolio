import { useCallback, useEffect, useRef } from 'react';
import { useBinaryName } from '../hooks/useBinaryName.js';

const rows = ['KANNAN', '.EXE'];

export default function Signature() {
  const canvas = useRef(null);
  const name = useRef(null);
  const track = useRef(null);
  const binary = useRef(null);

  // How far the cube and name have got: over the held scroll, or a short scroll if the hero can't be held.
  const progress = useCallback(() => {
    if (!track.current) return 0;
    const held = track.current.offsetHeight - track.current.firstElementChild.offsetHeight;
    const run = held > 40 ? held * 0.85 : window.innerHeight * 0.15;
    return Math.min(1, Math.max(0, window.scrollY / run));
  }, []);
  useBinaryName(binary, name, progress);

  useEffect(() => {
    let dispose, gone = false;
    import('../three/core.js').then(({ mountCore }) => {
      if (gone) return;
      dispose = mountCore(canvas.current, progress);
      canvas.current.parentElement.classList.add('live');
    }).catch(() => {}); // Without WebGL the flat drawing stays.
    return () => { gone = true; dispose?.(); };
  }, [progress]);

  // Kinetic name: letters near the pointer widen, the others tighten, so each line keeps its length.
  useEffect(() => {
    const lines = [...name.current.querySelectorAll('.kinetic')];
    // Hold the hero while the cube solves, whenever the whole hero fits on the screen.
    const hold = () => {
      const hero = track.current.firstElementChild;
      const over = hero.offsetHeight - window.innerHeight;
      // A few pixels of overflow are fine: the hero then sticks with its bottom edge on screen.
      track.current.classList.toggle('held', over <= 60);
      hero.style.setProperty('--stick', `${Math.min(0, -over)}px`);
    };
    const fit = () => {
      // On wide screens the name leaves the right-hand column to the cube.
      const room = name.current.clientWidth * (window.innerWidth >= 900 ? 0.79 : 1);
      if (!room) return;
      name.current.style.fontSize = '100px';
      const widest = Math.max(...lines.map((l) => l.offsetWidth));
      name.current.style.fontSize = `${Math.min((room / widest) * 93, window.innerHeight * 0.26)}px`;
      hold();
    };
    document.fonts.ready.then(fit);
    fit();
    window.addEventListener('resize', fit);

    const moves = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    const onMove = (e) => {
      if (!moves.matches || progress() < 1) return; // only once the name is built
      for (const line of lines) {
        const letters = [...line.children];
        const pull = letters.map((l) => {
          const r = l.getBoundingClientRect();
          return Math.max(0, 1 - Math.hypot(e.clientX - (r.left + r.width / 2), (e.clientY - (r.top + r.height / 2)) * 0.7) / 320);
        });
        const mean = pull.reduce((a, b) => a + b, 0) / pull.length;
        letters.forEach((l, i) => {
          l.style.setProperty('--wdth', (100 + (pull[i] - mean) * 55).toFixed(1));
          l.style.setProperty('--wght', Math.round(850 - pull[i] * 500));
        });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('resize', fit); window.removeEventListener('pointermove', onMove); };
  }, [progress]);

  let order = 0;
  return (
    <div className="hero-track" id="home" ref={track}>
    <section className="signature" aria-labelledby="heroName">
      <canvas ref={binary} className="binary" aria-hidden="true" />

      <div className="object" data-cursor="drag">
        <svg className="object-flat" viewBox="0 0 200 200" aria-hidden="true">
          <path d="M100 20 170 60v80l-70 40-70-40V60Z M30 60l70 40 70-40 M100 100v80" />
        </svg>
        <canvas ref={canvas} aria-hidden="true" />
        <p className="solve-hint" aria-hidden="true">Scroll to solve the cube and build the name</p>
      </div>

      <div className="sig-intro">
        <p className="sig-title"><span>Full-Stack Developer</span><span>AI &amp; RAG Enthusiast</span></p>
        <p className="sig-tagline">Building practical software. Exploring intelligent systems. Solving real-world problems.</p>
      </div>

      <h1 id="heroName" ref={name} className="sig-name">
        <span className="sr-only">Kannan C</span>
        {rows.map((row) => (
          <span key={row} className="kinetic-row" aria-hidden="true">
            <span className="kinetic">
              {[...row].map((letter, i) => <span key={i} style={{ '--i': order++ }}><b>{letter}</b></span>)}
            </span>
          </span>
        ))}
      </h1>

      <div className="sig-foot">
        <p className="sig-creed">Beyond the interface</p>
        <p>Full-Stack Developer at SKM Egg Products Export (India) Ltd.</p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">See my work</a>
          <a className="btn btn-line" href="#contact">Let’s connect</a>
        </div>
      </div>
    </section>
    </div>
  );
}
