import { useEffect, useRef } from 'react';

const GLYPHS = ['{', '}', '<', '>', '/', ';', '(', ')', '=', '0', '1', '+'];

/* The name drawn with code characters that assemble on load and move away from the pointer.
   The real <h1> stays in the page for screen readers, search engines and as a fallback. */
export default function NameField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const box = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let parts = [], sprites = [], under = null, size = 8, frame = 0, width = 0, height = 0, disposed = false;
    const pointer = { x: -9999, y: -9999 };

    const sprite = (glyph, colour, ratio) => {
      const c = document.createElement('canvas');
      c.width = c.height = Math.ceil(size * 1.6 * ratio);
      const g = c.getContext('2d');
      g.scale(ratio, ratio);
      g.font = `700 ${size * 1.35}px ui-monospace, Consolas, monospace`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = colour;
      g.fillText(glyph, size * 0.8, size * 0.8);
      return c;
    };

    const build = () => {
      width = box.clientWidth;
      if (!width) return;
      const lines = width < 620 ? ['KANNAN', 'C'] : ['KANNAN C'];
      const mask = document.createElement('canvas');
      const m = mask.getContext('2d');
      m.font = '800 100px Bricolage, sans-serif';
      const fontSize = Math.min((width * 100) / m.measureText(lines[0]).width * 0.99, 300);
      height = Math.ceil(fontSize * (lines.length === 2 ? 1.75 : 0.92));
      mask.width = width;
      mask.height = height;
      m.font = `800 ${fontSize}px Bricolage, sans-serif`;
      m.textBaseline = 'alphabetic';
      lines.forEach((line, i) => m.fillText(line, 0, fontSize * (0.76 + i * 0.84)));
      const pixels = m.getImageData(0, 0, width, height).data;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      size = Math.max(3.4, width / 230);

      // A faint solid copy of the letters keeps the name readable while the characters move.
      under = document.createElement('canvas');
      under.width = width;
      under.height = height;
      const u = under.getContext('2d');
      u.drawImage(mask, 0, 0);
      u.globalCompositeOperation = 'source-in';
      u.fillStyle = 'rgba(236, 238, 244, .2)';
      u.fillRect(0, 0, width, height);
      sprites = ['#eceef4', '#5fd9e6', '#a190ff'].map((colour) => GLYPHS.map((glyph) => sprite(glyph, colour, ratio)));

      parts = [];
      for (let y = size / 2; y < height; y += size) {
        for (let x = size / 2; x < width; x += size) {
          if (pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] < 128) continue;
          const roll = Math.random();
          parts.push({
            hx: x, hy: y,
            x: still.matches ? x : Math.random() * width, y: still.matches ? y : Math.random() * height,
            vx: 0, vy: 0,
            s: sprites[roll < 0.86 ? 0 : roll < 0.95 ? 1 : 2][Math.floor(Math.random() * GLYPHS.length)]
          });
        }
      }
      box.classList.add('drawn');
      wake();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      const d = size * 1.9;
      ctx.drawImage(under, 0, 0, width, height);
      for (const p of parts) ctx.drawImage(p.s, p.x - d / 2, p.y - d / 2, d, d);
    };

    const tick = () => {
      let moving = false;
      const reach = Math.max(70, width * 0.085);
      for (const p of parts) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < reach && dist > 0.1) {
          const push = ((reach - dist) / reach) * 3.2;
          p.vx += (dx / dist) * push;
          p.vy += (dy / dist) * push;
        }
        p.vx = (p.vx + (p.hx - p.x) * 0.035) * 0.82;
        p.vy = (p.vy + (p.hy - p.y) * 0.035) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.04) moving = true;
      }
      paint();
      // Stop drawing once everything has settled, to save battery.
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    function wake() {
      if (still.matches) paint();
      else if (!frame) frame = requestAnimationFrame(tick);
    }

    const move = (event) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = event.clientX - r.left;
      pointer.y = event.clientY - r.top;
      wake();
    };
    const leave = () => { pointer.x = pointer.y = -9999; wake(); };

    let lastWidth = 0;
    const sizes = new ResizeObserver(() => {
      if (box.clientWidth !== lastWidth) { lastWidth = box.clientWidth; build(); }
    });
    document.fonts.load('800 100px Bricolage').finally(() => { if (!disposed) sizes.observe(box); });
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointercancel', leave);
    canvas.addEventListener('pointerup', leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', move);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointercancel', leave);
      canvas.removeEventListener('pointerup', leave);
    };
  }, []);

  return <canvas ref={ref} className="name-field" aria-hidden="true" />;
}
