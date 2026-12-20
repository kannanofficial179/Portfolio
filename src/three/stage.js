import { PerspectiveCamera, Scene, WebGLRenderer } from 'three';

/* Shared set-up: sizes the canvas to its box, draws only while on screen, and cleans up. */
export function createStage(canvas, { fov = 32, distance = 12, onFrame }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.1, 100);
  camera.position.z = distance;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0, visible = false, width = 1, height = 1, last = 0;

  const draw = (time) => {
    const delta = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    onFrame({ delta, time: time / 1000, width, height, still, camera });
    renderer.render(scene, camera);
  };
  const loop = (time) => {
    draw(time);
    frame = visible && !still ? requestAnimationFrame(loop) : 0;
  };
  // With reduced motion, one frame is drawn each time something changes.
  const wake = () => { if (!frame && visible) frame = requestAnimationFrame(loop); };

  const sizes = new ResizeObserver(() => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Pull back on narrow boxes so the whole object stays in view.
    camera.position.z = distance / Math.min(1, camera.aspect * 1.05);
    camera.updateProjectionMatrix();
    wake();
  });
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    wake();
  });
  sizes.observe(canvas);
  seen.observe(canvas);

  return {
    scene, camera, still, wake,
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      renderer.dispose();
    }
  };
}
