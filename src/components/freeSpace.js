/* Finds empty parts of the screen for the robot, so it never rests on text, controls or pictures. */
const solid = 'a, button, img, .mock, .object, .neural, .flow-visual, .spread figure, .mount, .blueprint, .ticker, .flow, .chip, .kinetic';

export function obstacles() {
  const found = [];
  const vw = window.innerWidth, vh = window.innerHeight;
  const add = (r) => { if (r.width && r.height && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) found.push(r); };
  const skip = (el) => el.closest('.guide, .sr-only, .boot, .skip-link, .cursor, .toast:not(.show)') || !el.checkVisibility({ visibilityProperty: true });

  const range = document.createRange();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement;
    if (!node.data.trim() || el.tagName === 'SCRIPT') continue;
    const box = el.getBoundingClientRect();
    if (box.bottom < 0 || box.top > vh || box.right < 0 || box.left > vw || skip(el)) continue;
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) add(r);
  }
  for (const el of document.querySelectorAll(solid)) if (!skip(el)) add(el.getBoundingClientRect());
  return found;
}

export const isFree = (box, taken, gap = 6) => !taken.some((r) =>
  r.right > box.left - gap && r.left < box.right + gap && r.bottom > box.top - gap && r.top < box.bottom + gap);

/* Robot sizes to try, biggest first. The drawing is 96 x 120; a talking robot needs room above it. */
const sizes = () => window.innerWidth >= 900
  ? [{ scale: 1, talk: true }, { scale: 0.75, talk: true }, { scale: 0.55, talk: true }, { scale: 0.65, talk: false }]
  : [{ scale: 0.62, talk: true }, { scale: 0.46, talk: true }, { scale: 0.46, talk: false }];

/* The space a robot of this size needs when its feet or body start at (left, top), bubble included. */
const room = (left, top, scale, talk) => {
  const w = 96 * scale, wide = talk ? Math.max(w, bubble.width) : w;
  return { left: left + w / 2 - wide / 2, top: top - (talk ? bubble.height : 0), right: left + w / 2 + wide / 2, bottom: top + 120 * scale };
};
const bubble = { width: 156, height: 50 };

/* A free place to stand with the boots on `ground`, as far to the right as possible. */
export function findPerch(taken, ground) {
  const vw = document.documentElement.clientWidth;
  for (const { scale, talk } of sizes()) {
    const y = ground - 115 * scale; // the boots are 115px down the full-size drawing
    for (let x = vw - 96 * scale - 40; x >= 8; x -= 24) {
      const box = room(x, y, scale, talk);
      box.bottom = ground - 2;
      if (box.right <= vw - 4 && box.left >= 4 && isFree(box, taken, 2)) return { x, y, scale, talk, box };
    }
  }
  const scale = 0.46;
  return { x: vw - 96 * scale - 12, y: ground - 115 * scale, scale, talk: false, box: null };
}

export function findSpot(taken, from, wander) {
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const header = document.querySelector('.site-header').offsetHeight;

  for (const { scale, talk } of sizes()) {
    const w = 96 * scale, h = 120 * scale, above = talk ? bubble.height : 0;
    const free = [];
    for (let top = header + 6; top + above + h <= vh - 8; top += 28) {
      for (let left = 8; left + w <= vw - 8; left += 28) {
        const box = room(left, top + above, scale, talk);
        if (box.left >= 4 && box.right <= vw - 4 && isFree(box, taken)) free.push({ x: left, y: top + above, scale, talk, box });
      }
    }
    if (!free.length) continue;
    if (!from) return free[free.length - 1];
    const away = (s) => Math.hypot(s.x - from.x, s.y - from.y);
    if (!wander) return free.reduce((a, b) => (away(b) < away(a) ? b : a));
    if (wander === 'up') { // after take-off: the highest free place
      const high = Math.min(...free.map((s) => s.y));
      const top = free.filter((s) => s.y === high);
      return top[Math.floor(Math.random() * top.length)];
    }
    const across = free.filter((s) => Math.abs(s.x - from.x) > vw * 0.3);
    const choices = across.length ? across : free;
    return choices[Math.floor(Math.random() * choices.length)];
  }

  // Nowhere is empty: wait, small, in the gap in the header.
  const brand = document.querySelector('.brand').getBoundingClientRect();
  return { x: brand.right + 10, y: (header - 52) / 2, scale: 0.42, talk: false, home: true, box: null };
}
