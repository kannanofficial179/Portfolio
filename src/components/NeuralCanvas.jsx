import { useEffect, useRef } from 'react';

/* A slowly drifting network of nodes with occasional signals travelling along links. */
export default function NeuralCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, nodes = [], frame = 0, last = 0, clock = 0, visible = true;

    const seed = () => {
      // Fewer nodes on small screens keeps phones smooth.
      const count = width < 700 ? 26 : 56;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.012, vy: (Math.random() - 0.5) * 0.012
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const reach = width < 700 ? 110 : 150;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > reach) continue;
          const strength = 1 - d / reach;
          ctx.strokeStyle = `rgba(128,140,255,${(strength * 0.22).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if ((i * 7 + j) % 23 === 0) {
            const t = (clock * 0.00025 + i * 0.13) % 1;
            ctx.fillStyle = `rgba(94,226,235,${(strength * 0.9).toFixed(3)})`;
            ctx.fillRect(a.x + (b.x - a.x) * t - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
          }
        }
        ctx.fillStyle = 'rgba(170,180,255,.55)';
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    };

    const tick = (now) => {
      const delta = last ? Math.min(now - last, 50) : 0;
      last = now;
      clock += delta;
      for (const n of nodes) {
        n.x += n.vx * delta; n.y += n.vy * delta;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !still.matches) frame = requestAnimationFrame(tick);
      else draw();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const changed = canvas.clientWidth !== width;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (changed) seed();
      draw();
    };

    const sizes = new ResizeObserver(resize);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    resize();
    sizes.observe(canvas);
    seen.observe(canvas);
    document.addEventListener('visibilitychange', update);
    still.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', update);
      still.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}
