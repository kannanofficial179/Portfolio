/* Hero illustration: a vehicle following a route across a street grid. */

// Closed loop in a 0..1 square, running around the avatar.
const ROUTE = [
  [0.14, 0.30], [0.30, 0.30], [0.30, 0.14], [0.66, 0.14], [0.66, 0.22], [0.86, 0.22], [0.86, 0.50],
  [0.78, 0.50], [0.78, 0.82], [0.50, 0.82], [0.50, 0.90], [0.22, 0.90], [0.22, 0.66], [0.14, 0.66], [0.14, 0.30]
];
const STOPS = [1, 6, 10];
const lengths = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const total = lengths.reduce((sum, length) => sum + length, 0);

/* Draws on the canvas until the returned cleanup function is called. */
export function drawRoute(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, frame = 0, visible = true, last = 0, travelled = 1.1;

  const pointAt = (distance) => {
    let d = ((distance % total) + total) % total;
    for (let i = 0; i < lengths.length; i++) {
      if (d <= lengths[i]) {
        const t = d / lengths[i], a = ROUTE[i], b = ROUTE[i + 1];
        return [(a[0] + (b[0] - a[0]) * t) * width, (a[1] + (b[1] - a[1]) * t) * height];
      }
      d -= lengths[i];
    }
    return [ROUTE[0][0] * width, ROUTE[0][1] * height];
  };

  const dot = (x, y, radius, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = 'rgba(140,160,255,.11)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let g = 6; g < 100; g += 8) {
      const x = (g / 100) * width, y = (g / 100) * height;
      ctx.moveTo(x, 0); ctx.lineTo(x, height);
      ctx.moveTo(0, y); ctx.lineTo(width, y);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(122,140,255,.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ROUTE.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] * width, p[1] * height));
    ctx.stroke();

    // Trail behind the vehicle, fading out.
    const tail = 0.9, steps = 40;
    ctx.lineWidth = 4;
    let previous = pointAt(travelled - tail);
    for (let s = 1; s <= steps; s++) {
      const next = pointAt(travelled - tail + (tail * s) / steps);
      ctx.strokeStyle = `rgba(63,224,232,${(s / steps).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(...previous);
      ctx.lineTo(...next);
      ctx.stroke();
      previous = next;
    }

    ctx.strokeStyle = '#9a7bff';
    ctx.lineWidth = 2.5;
    STOPS.forEach((i) => {
      dot(ROUTE[i][0] * width, ROUTE[i][1] * height, 6, '#060814');
      ctx.stroke();
    });

    const head = pointAt(travelled);
    dot(...head, 13, 'rgba(63,224,232,.2)');
    dot(...head, 5, '#eaffff');
  };

  const tick = (now) => {
    travelled += (last ? Math.min(now - last, 50) : 0) * 0.00016;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
    else draw();
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  };

  const sizes = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
  resize();
  sizes.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', update);
  update();

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange', update);
    motion.removeEventListener('change', update);
  };
}
