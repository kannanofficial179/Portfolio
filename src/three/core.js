import { AmbientLight, BoxGeometry, DirectionalLight, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { createStage } from './stage.js';

const BONE = 0xe9e6dd, HOT = 0xff4d1f, COBALT = 0x2f4bff, SLATE = 0x17171a;

/* The "core": 27 blocks that assemble on load, open up near the pointer and can be spun by dragging. */
export function mountCore(canvas) {
  const group = new Group();
  const blocks = [];
  const pointer = { x: 0, y: 0, near: 0 };
  const lean = { x: 0, y: 0, near: 0 }; // the pointer, eased, so the object follows gently
  const spin = { x: 0.55, y: -0.7, vx: 0, vy: 0 };
  let drag = null, open = 2.4;

  const stage = createStage(canvas, {
    distance: 13,
    onFrame({ delta, time, still }) {
      const scrolled = Math.min(1, window.scrollY / window.innerHeight);
      const ease = Math.min(1, delta * 4);
      for (const k in lean) lean[k] += (pointer[k] - lean[k]) * ease;
      const target = still ? 0.12 : 0.1 + lean.near * 0.32 + scrolled * 1.8;
      open = still ? target : open + (target - open) * Math.min(1, delta * 3.5);
      if (!drag) {
        spin.y += spin.vy + (still ? 0 : delta * 0.18);
        spin.x += spin.vx;
        spin.vx *= 0.94;
        spin.vy *= 0.94;
      }
      group.rotation.set(spin.x + lean.y * 0.22, spin.y + lean.x * 0.3, 0);
      for (const b of blocks) {
        const wave = still ? 0 : Math.sin(time * 1.4 + b.phase) * 0.035 * (1 + open);
        b.mesh.position.copy(b.home).multiplyScalar(1 + open * b.reach + wave);
        b.mesh.rotation.set(open * b.tilt.x, open * b.tilt.y, open * b.tilt.z);
      }
    }
  });

  const geometry = new BoxGeometry(1.12, 1.12, 1.12);
  const edges = new EdgesGeometry(geometry);
  const fill = (color) => new MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.08 });
  const materials = { bone: fill(BONE), slate: fill(SLATE), hot: fill(HOT), cobalt: fill(COBALT) };
  const line = new LineBasicMaterial({ color: BONE, transparent: true, opacity: 0.55 });

  let n = 0;
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++, n++) {
    const kind = n === 23 ? 'hot' : n === 7 ? 'cobalt' : (n * 7) % 5 < 2 ? 'bone' : 'slate';
    const mesh = new Mesh(geometry, materials[kind]);
    mesh.add(new LineSegments(edges, line));
    group.add(mesh);
    const r = (k) => (((Math.sin((n + 1) * k) * 43758.5453) % 1) + 1) % 1;
    blocks.push({ mesh, home: new Vector3(x, y, z).multiplyScalar(1.17), reach: 0.35 + r(12.9) * 0.55, phase: r(78.2) * 6.28, tilt: new Vector3(r(3.1) - 0.5, r(5.7) - 0.5, r(9.3) - 0.5) });
  }

  const sun = new DirectionalLight(0xffffff, 2.4);
  sun.position.set(4, 7, 6);
  const rim = new DirectionalLight(COBALT, 2.2);
  rim.position.set(-7, -3, 2);
  stage.scene.add(group, sun, rim, new AmbientLight(0xffffff, 0.45));

  const move = (e) => {
    const r = canvas.getBoundingClientRect();
    if (e.pointerType === 'mouse' && !stage.still) {
      pointer.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.y = (e.clientY - r.top) / r.height - 0.5;
      pointer.near = Math.max(0, 1 - Math.hypot(pointer.x, pointer.y) * 1.8);
    }
    if (drag) {
      spin.vy = (e.clientX - drag.x) * 0.006;
      spin.vx = (e.clientY - drag.y) * 0.006;
      spin.y += spin.vy;
      spin.x += spin.vx;
      drag = { x: e.clientX, y: e.clientY };
      if (stage.still) { spin.vx = spin.vy = 0; }
      stage.wake();
    }
  };
  const down = (e) => { drag = { x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); };
  const up = () => { drag = null; };
  window.addEventListener('pointermove', move, { passive: true });
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  return () => {
    window.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    stage.dispose();
  };
}
