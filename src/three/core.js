import { BoxGeometry, Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, Vector3 } from 'three';
import { createStage } from './stage.js';

// Scrambled, the cube is a mix of the site's blue, bone and orange. Solved, the front spells K in
// orange blocks on dark ones, while the top is plain bone and the right side plain blue.
const BLUE = 0x2f4bff, BONE = 0xf1eee6, ORANGE = 0xff4d1f, DARK = 0x2a2a33;
const FRONT_LETTER = ['X.X', 'XX.', 'X.X']; // rows from the top
// The faces of a block: +x, -x, +y, -y, +z (front), -z.
const FACES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const AXES = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)];
// The scramble, as [axis, layer, direction]. Scrolling plays it backwards.
const MOVES = [[1, 1, 1], [0, 1, -1], [2, 1, 1], [1, -1, -1], [0, -1, 1], [2, -1, -1], [1, 1, -1], [0, 1, 1], [2, 1, -1], [1, 0, 1]];
const SOLVED_VIEW = { x: 0.55, y: -0.55 }; // square enough on to read the letters
const GAP = 1.02;
const smooth = (t) => t * t * (3 - 2 * t);

/* A Rubik's cube that starts scrambled and solves itself, turn by turn, as `progress` goes 0 to 1.
   It leans toward the pointer and can be spun by dragging until it is solved. */
export function mountCore(canvas, progress) {
  const group = new Group();
  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };
  const spin = { x: 0.5, y: -0.55, vx: 0, vy: 0 };
  const turn = new Quaternion();
  const spot = new Vector3();
  let drag = null, shown = progress();

  const body = new BoxGeometry(0.98, 0.98, 0.98);
  const sticker = new PlaneGeometry(0.86, 0.86);
  const black = new MeshBasicMaterial({ color: 0x0b0b0d });
  const fading = []; // every block face, with the colour it starts as and the colour it ends as
  const dim = new Color(DARK);

  const cubies = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    const mesh = new Mesh(body, black);
    FACES.forEach(([fx, fy, fz]) => {
      if ((fx && x !== fx) || (fy && y !== fy) || (fz && z !== fz)) return;
      const from = new Color(fx ? BLUE : fy ? BONE : ORANGE);
      const to = fz === 1 ? new Color(FRONT_LETTER[1 - y][x + 1] === 'X' ? ORANGE : DARK) : from;
      const face = new Mesh(sticker, new MeshBasicMaterial({ color: from }));
      fading.push({ color: face.material.color, from, to });
      face.position.set(fx, fy, fz).multiplyScalar(0.492);
      face.lookAt(fx, fy, fz);
      mesh.add(face);
    });
    group.add(mesh);
    cubies.push({ mesh, states: [{ at: new Vector3(x, y, z), q: new Quaternion() }] });
  }

  // Where every cubie sits after each scramble move, so any point of the solve can be drawn directly.
  MOVES.forEach(([axis, layer, dir], n) => {
    turn.setFromAxisAngle(AXES[axis], (dir * Math.PI) / 2);
    for (const c of cubies) {
      const { at, q } = c.states[n];
      const moving = at.getComponent(axis) === layer;
      c.states.push(moving ? { at: at.clone().applyQuaternion(turn).round(), q: turn.clone().multiply(q) } : { at, q });
    }
  });

  const stage = createStage(canvas, {
    distance: 12.5,
    onFrame({ delta, still }) {
      const goal = progress();
      shown = still ? goal : shown + (goal - shown) * Math.min(1, delta * 9);
      const done = Math.min(MOVES.length, shown * MOVES.length);
      const whole = Math.floor(done);
      const n = MOVES.length - whole; // scramble moves still to be undone
      const part = smooth(done - whole);
      const [axis, layer, dir] = MOVES[Math.max(0, n - 1)];
      turn.setFromAxisAngle(AXES[axis], (-dir * part * Math.PI) / 2);
      const open = (1 - shown) * 0.1;
      // The letter colours come in over the second half of the solve.
      const lettered = smooth(Math.min(1, Math.max(0, (shown - 0.45) / 0.5)));
      // Each changing block dims to dark and lights up again, so colours never blend into new ones.
      for (const f of fading) {
        if (f.from === f.to) continue;
        if (lettered < 0.5) f.color.lerpColors(f.from, dim, lettered * 2);
        else f.color.lerpColors(dim, f.to, lettered * 2 - 1);
      }

      for (const { mesh, states } of cubies) {
        const { at, q } = states[n];
        mesh.position.copy(spot.copy(at).multiplyScalar(GAP + open));
        mesh.quaternion.copy(q);
        if (n > 0 && at.getComponent(axis) === layer) {
          mesh.position.applyQuaternion(turn);
          mesh.quaternion.premultiply(turn);
        }
      }

      const ease = Math.min(1, delta * 4);
      lean.x += (pointer.x - lean.x) * ease;
      lean.y += (pointer.y - lean.y) * ease;
      if (!drag) {
        spin.y += spin.vy + (still ? 0 : delta * 0.16 * (1 - shown));
        spin.x += spin.vx;
        spin.vx *= 0.94;
        spin.vy *= 0.94;
      }
      // As it nears solved, turn it to the same clean three-face view every time.
      const settle = smooth(shown);
      const away = Math.atan2(Math.sin(spin.y - SOLVED_VIEW.y), Math.cos(spin.y - SOLVED_VIEW.y));
      group.rotation.set(
        SOLVED_VIEW.x + (spin.x - SOLVED_VIEW.x) * (1 - settle) + lean.y * 0.18,
        SOLVED_VIEW.y + away * (1 - settle) + lean.x * 0.24,
        0
      );
    }
  });
  stage.scene.add(group);

  const move = (e) => {
    const r = canvas.getBoundingClientRect();
    if (e.pointerType === 'mouse' && !stage.still) {
      pointer.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.y = (e.clientY - r.top) / r.height - 0.5;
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
  window.addEventListener('scroll', stage.wake, { passive: true });
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  return () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('scroll', stage.wake);
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    stage.dispose();
  };
}
