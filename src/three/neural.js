import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, OctahedronGeometry, Points, PointsMaterial, Quaternion, SphereGeometry, Vector3 } from 'three';
import { createStage } from './stage.js';

const BONE = 0xf1eee6, HOT = 0xff4d1f;
const places = [[-3, 1.3, 0.6], [0, 0.1, 2.4], [2.9, 1.7, 0.2], [2.4, -1.9, 0.9], [-2.2, -2, -0.3]];
const links = [[0, 1], [1, 2], [2, 3], [3, 1], [0, 4], [4, 1]];

/* Five concept nodes inside a field of smaller ones. The chosen node turns to face the viewer and
   signals run along its links. `labels` are HTML buttons that follow the nodes. */
export function mountNeural(canvas, labels) {
  const group = new Group();
  const nodes = places.map((p) => new Vector3(...p));
  // Slightly off-centre, so the chosen node does not sit on top of the one behind it.
  const front = new Vector3(0.42, 0.3, 1).normalize();
  const facing = new Quaternion();
  const point = new Vector3();
  let active = 0, hovered = -1;

  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cloud = Array.from({ length: 190 }, () => {
    const v = new Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize();
    return v.multiplyScalar(2.2 + random() * 2.3);
  });
  const near = [];
  cloud.forEach((a, i) => cloud.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 1.15) near.push(a.x, a.y, a.z, b.x, b.y, b.z); }));
  nodes.forEach((n) => [...cloud].sort((a, b) => a.distanceTo(n) - b.distanceTo(n)).slice(0, 5).forEach((c) => near.push(n.x, n.y, n.z, c.x, c.y, c.z)));

  const geometry = (values) => new BufferGeometry().setAttribute('position', new Float32BufferAttribute(values, 3));
  group.add(new LineSegments(geometry(near), new LineBasicMaterial({ color: BONE, transparent: true, opacity: 0.13 })));
  group.add(new Points(geometry(cloud.flatMap((v) => [v.x, v.y, v.z])), new PointsMaterial({ color: BONE, size: 0.07, transparent: true, opacity: 0.75 })));
  group.add(new LineSegments(geometry(links.flatMap(([a, b]) => [...places[a], ...places[b]])), new LineBasicMaterial({ color: BONE, transparent: true, opacity: 0.6 })));

  const shape = new OctahedronGeometry(0.42);
  const meshes = nodes.map((position) => {
    const mesh = new Mesh(shape, new MeshBasicMaterial({ color: BONE, wireframe: true }));
    mesh.position.copy(position);
    group.add(mesh);
    return mesh;
  });
  const bead = new SphereGeometry(0.09, 10, 10);
  const beadMaterial = new MeshBasicMaterial({ color: HOT });
  const quiet = new MeshBasicMaterial({ color: BONE, transparent: true, opacity: 0.8 });
  // Three particles travel along every link; those on the chosen node's links are larger and orange.
  const signals = links.flatMap((link, i) => [0, 1, 2].map((k) => {
    const mesh = new Mesh(bead, quiet);
    group.add(mesh);
    return { mesh, link, offset: k / 3 + i * 0.17 };
  }));

  const stage = createStage(canvas, {
    fov: 34,
    distance: 14,
    onFrame({ delta, time, width, height, still, camera }) {
      facing.setFromUnitVectors(point.copy(nodes[active]).normalize(), front);
      if (still) group.quaternion.copy(facing);
      else group.quaternion.slerp(facing, Math.min(1, delta * 2.2));
      meshes.forEach((m, i) => {
        const on = i === active;
        const over = i === hovered;
        m.material.color.setHex(on || over ? HOT : BONE);
        m.material.wireframe = !on;
        const size = on ? 1.35 : over ? 1.25 : 1;
        m.scale.setScalar(still ? size : m.scale.x + (size - m.scale.x) * Math.min(1, delta * 8));
        if (!still) m.rotation.y += delta * (on ? 1.2 : 0.4);
      });
      for (const { mesh, link: [a, b], offset } of signals) {
        const busy = a === active || b === active || a === hovered || b === hovered;
        const lead = a === active || a === hovered || !busy;
        mesh.material = busy ? beadMaterial : quiet;
        mesh.scale.setScalar(busy ? 1.15 : 0.55);
        mesh.visible = !still;
        mesh.position.lerpVectors(nodes[lead ? a : b], nodes[lead ? b : a], (time * (busy ? 0.55 : 0.25) + offset) % 1);
      }
      group.updateMatrixWorld();
      labels.forEach((label, i) => {
        point.copy(nodes[i]).applyMatrix4(group.matrixWorld);
        const depth = point.z;
        point.project(camera);
        const x = Math.min(width - label.offsetWidth / 2, Math.max(label.offsetWidth / 2, (point.x * 0.5 + 0.5) * width));
        const y = Math.min(height - 24, Math.max(24, (-point.y * 0.5 + 0.5) * height + 30));
        label.style.transform = `translate(-50%, -50%) translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        label.style.zIndex = String(10 + Math.round(depth));
      });
    }
  });
  stage.scene.add(group);

  return {
    select(index) { active = index; stage.wake(); },
    hover(index) { hovered = index; stage.wake(); },
    dispose: stage.dispose
  };
}
