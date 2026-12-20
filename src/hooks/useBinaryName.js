import { useEffect } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);
const START = 0.085; // how far into the scroll each next letter begins
const SPAN = 0.21; // how much scroll one letter takes to form

/* Builds the hero name out of 0s and 1s as the page scrolls, one letter at a time.
   The digits are drawn on a canvas; each finished letter is handed over to the real text. */
export function useBinaryName(canvasRef, nameRef, progress) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    let letters = [], sprites = {}, size = 8, width = 0, height = 0, frame = 0, shown = progress(), gone = false;

    const sprite = (digit, colour, ratio) => {
      const c = document.createElement('canvas');
      c.width = c.height = Math.ceil(size * 1.5 * ratio);
      const g = c.getContext('2d');
      g.scale(ratio, ratio);
      g.font = `700 ${size * 1.3}px ui-monospace, Consolas, monospace`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = colour;
      g.fillText(digit, size * 0.75, size * 0.75);
      return c;
    };

    const measure = () => {
      const box = hero.getBoundingClientRect();
      const glyphs = [...nameRef.current.querySelectorAll('.kinetic b')];
      if (!glyphs.length || !box.width) return;
      width = Math.round(box.width);
      height = Math.round(box.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const font = parseFloat(getComputedStyle(nameRef.current).fontSize);
      size = Math.max(5, font / 19);
      sprites = Object.fromEntries([['bone', '#e9e6dd'], ['hot', '#ff4d1f']].map(([k, colour]) => [k, ['0', '1'].map((d) => sprite(d, colour, ratio))]));

      const mask = document.createElement('canvas');
      const m = mask.getContext('2d', { willReadFrequently: true });
      const nameTop = nameRef.current.getBoundingClientRect().top - box.top;
      letters = glyphs.map((el) => {
        const r = el.getBoundingClientRect();
        const w = Math.ceil(r.width), h = Math.ceil(r.height);
        mask.width = w;
        mask.height = h;
        m.font = `850 ${font}px Anybody, sans-serif`;
        const metrics = m.measureText(el.textContent);
        // Where CSS puts the baseline inside a line box of this height.
        const baseline = h / 2 + (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
        m.setTransform(w / metrics.width, 0, 0, 1, 0, 0);
        m.fillText(el.textContent, 0, baseline);
        const pixels = m.getImageData(0, 0, w, h).data;
        const digits = [];
        for (let y = size / 2; y < h; y += size) {
          for (let x = size / 2; x < w; x += size) {
            if (pixels[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] < 128) continue;
            digits.push({
              x: r.left - box.left + x, y: r.top - box.top + y,
              fromX: Math.random() * width, fromY: nameTop - height * 0.15 + Math.random() * (height - nameTop + height * 0.15),
              delay: Math.random() * 0.3, bit: Math.random() < 0.5 ? 0 : 1, loose: Math.random() < 0.3
            });
          }
        }
        return { el, digits, colour: el.closest('.kinetic-row').nextElementSibling ? 'bone' : 'hot' };
      });
      paint();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      const d = size * 1.5;
      letters.forEach(({ el, digits, colour }, i) => {
        const t = clamp((shown - i * START) / SPAN);
        const solid = smooth(clamp((t - 0.78) / 0.22));
        el.style.opacity = solid;
        if (solid >= 1) return;
        for (const p of digits) {
          const go = smooth(clamp((t - p.delay * 0.6) / 0.62));
          // Before its turn only a scattering of faint digits shows.
          const alpha = go === 0 ? (p.loose ? 0.2 : 0) : (0.25 + 0.75 * go) * (1 - solid);
          if (!alpha) continue;
          ctx.globalAlpha = alpha;
          ctx.drawImage(sprites[colour][go > 0 && go < 1 ? (p.bit + Math.floor(go * 8)) % 2 : p.bit], p.fromX + (p.x - p.fromX) * go - d / 2, p.fromY + (p.y - p.fromY) * go - d / 2, d, d);
        }
      });
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      const goal = progress();
      shown += (goal - shown) * 0.22;
      if (Math.abs(goal - shown) < 0.002) shown = goal;
      paint();
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

    const sizes = new ResizeObserver(() => requestAnimationFrame(() => { if (!gone) measure(); }));
    document.fonts.load('850 100px Anybody').finally(() => { if (!gone) sizes.observe(hero); });
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      for (const { el } of letters) el.style.opacity = '';
    };
  }, [canvasRef, nameRef, progress]);
}
