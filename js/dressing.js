import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BOXES, MANHOLES } from './level1.js';
import { CLIMBING } from './horde.js';
import { carriage, ferryTrim, fitted, prop } from './props.js';
import { landmarks } from './landmarks.js';

// Static details share a draw per neighbourhood. Only moving objects need transforms.
export function dress(owner) {
  const batches = new Map(),
    moving = [],
    replaced = new Set(),
    pi = Math.PI;
  const mat = owner.painted;
  function place(g, x, y, z, update) {
    if (update) {
      const m = new T.Mesh(g, mat);
      m.position.set(x, y, z);
      owner.scene.add(m);
      moving.push((...args) => update(m, ...args));
      return;
    }
    const k = Math.floor(x / 24) + ',' + Math.floor(z / 24);
    if (!batches.has(k)) batches.set(k, []);
    batches.get(k).push(g.translate(x, y, z));
  }
  const add = (kind, x, y, z, w, h, d, r = 0, update) => place(fitted(kind, w, h, d, r), x, y, z, update);
  const kinds = new Set(
    'mbox table couch shelf bed vent tank barricade dumpster trash crates counter fridge breaker boiler car newsbox hydrant stall elevator bench console seat planter door'.split(
      ' ',
    ),
  );
  for (const box of BOXES) {
    let { min: a, max: b, kind, gate } = box;
    if (!kinds.has(kind)) continue;
    replaced.add(box);
    const w = b.x - a.x,
      h = b.y - a.y,
      d = b.z - a.z,
      x = a.x + w / 2,
      y = a.y,
      z = a.z + d / 2;
    let r = w < d ? pi / 2 : 0;
    if (kind === 'car') {
      kind = box.look ? box.look : box.style === 1 ? 'taxi' : a.x === -115 ? 'van' : a.x > 0 || a.x === -70 ? 'sedan' : 'car';
      r = w > d ? pi / 2 : x > 0 ? pi : 0;
    }
    if (kind === 'breaker' || kind === 'fridge') r = pi / 2;
    if (kind === 'mbox') r = 0;
    if (kind === 'elevator') {
      const facing = y < 0 ? pi : 0;
      add('lift', x, y, z, w, h, d, facing);
      for (const s of [-1, 1])
        add(
          'elevator',
          x + s * w * 0.21,
          y + 0.12,
          z + Math.cos(facing) * d * 0.45,
          w * 0.42,
          h - 0.24,
          0.08,
          facing,
          (m, state, on, dt) => {
            const open = state.leg === 3 || !on('subwayGate');
            m.position.x = T.MathUtils.damp(m.position.x, x + s * w * (open ? 0.41 : 0.21), 11, dt);
            m.scale.x = T.MathUtils.damp(m.scale.x, open ? 0.05 : 1, 11, dt);
          },
        );
      continue;
    }
    if (kind === 'bench') r = pi;
    if (kind === 'barricade' && gate !== 'barriers') kind = 'gate';
    const count = gate === 'barriers' ? 5 : 1;
    for (let i = 0; i < count; i++)
      add(
        kind,
        a.x + (w * (i + 0.5)) / count,
        y,
        z,
        w / count,
        h,
        d,
        r,
        gate === 'train'
          ? (m, state, on) => (m.visible = on(gate))
          : gate
            ? (m, state, on, dt) => {
                const closed = on(gate);
                if (kind === 'barricade') {
                  m.rotation.x = T.MathUtils.damp(m.rotation.x, closed ? 0 : -1.57, 10, dt);
                  m.rotation.z = (i - 2) * m.rotation.x * 0.12;
                  m.visible = closed || m.rotation.x > -1.55;
                  return;
                }
                if (kind === 'door' && m.userData.closed !== closed) {
                  m.userData.closed = closed;
                  const c = m.geometry.attributes.color;
                  const light = new T.Color(closed ? 0xc63835 : 0x79ffa1);
                  for (let j = 0; j < c.count; j++)
                    if (m.geometry.attributes.position.getY(j) > h * 0.88 && m.geometry.attributes.position.getY(j) < h * 0.93)
                      c.setXYZ(j, light.r, light.g, light.b);
                  c.needsUpdate = true;
                }
                m.position.y = T.MathUtils.damp(m.position.y, closed ? y : y + h, 18, dt);
                m.visible = closed || m.position.y < y + h * 0.95;
              }
            : null,
      );
    if (kind === 'breaker') place(prop('lever'), b.x + 0.05, y + h * 0.52, z, (m, state) => (m.rotation.z = state.esb ? -2.7 : -0.24));
  }
  for (const hole of MANHOLES) place(prop('rim'), hole.x, 0.012, hole.z);
  for (const hole of MANHOLES)
    add('manhole', hole.x, -0.045, hole.z, 1.1, 0.065, 1.1, 0, (m, state, on, dt, dogs) => {
      let lift = false;
      for (const dog of dogs.values())
        if (dog.state === CLIMBING && Math.hypot(dog.x - hole.x, dog.z - hole.z) < 1) {
          lift = true;
          break;
        }
      m.rotation.x = T.MathUtils.damp(m.rotation.x, lift ? 1.35 : 0, 14, dt);
      m.position.y = -0.045 + 0.54 * Math.sin(m.rotation.x);
    });
  add('flowers', -1.5, 0.75, 60.25, 0.44, 0.52, 0.44);
  for (let i = 0; i < 3; i++) add('gift', -2.21 + i * 0.29, 0.75, 60.71, 0.27, 0.22 + i * 0.056, 0.27);
  add('chair', -2.97, 0, 60, 0.55, 0.94, 0.59, pi / 2);
  for (let i = 0; i < 3; i++) add('transom', -5.6 + i * 1.45, 1.22, 44.39, 1.32, 1.33, 0.12);
  for (const z of [-42.95, -41.63, -40.31, -38.99, -37.67]) add('washer', -14, 0, z, 1.02, 1.34, 1.24, pi / 2);
  for (const z of [-42.95, -41.63, -40.31]) add('dryer', -14, 1.34, z, 1.02, 1.21, 1.24, pi / 2);
  add('table', -10.6, 0, -43.08, 2.54, 0.92, 0.83);
  add('basket', -10.27, 0.92, -43.08, 0.71, 0.53, 0.68);
  for (const z of [21, -17]) add('bin', 6.39, 0, z, 0.7, 1.07, 0.7);
  for (const x of [-190, -174, -159]) add('route', x, -3.35, -70.47, 2.31, 0.94, 0.12, pi);
  for (const x of [-196, -152]) {
    add('ticket', x, -6, -70.65, 1.1, 1.93, 0.68, pi);
    add('turnstile', x, -6, -72, 0.83, 1.02, 1.1);
  }
  for (const x of [-187, -173, -159]) place(carriage(x === -159), x, -6, -79.7, (m, state, on) => (m.visible = on('train')));
  for (const x of [-162.2, -156.2])
    for (const s of [-1, 1])
      add('trainDoor', x + 0.4 * s, -6, -77.97, 0.79, 2.52, 0.13, 0, (m, state, on) => {
        m.visible = on('train');
        m.position.x = x + s * (0.4 + 0.84 * Math.min(1, state.st === 'train' ? state.t * 2 : 1));
      });
  place(ferryTrim(), 400, 0, 0);
  for (const s of [-1, 1]) {
    add('rail', 400 + 5.88 * s, 0, 369, 0.14, 1.1, 5, pi / 2);
    add('bollard', 400 + 5 * s, 0, 363, 0.76, 1, 0.76);
    add('lifebuoy', 400 + 2.82 * s, 1, 365.84, 0.95, 0.95, 0.21, pi);
    add('transom', 400 + 2.45 * s, 1.1, 366, 2.22, 1.36, 0.12, pi);
    for (const t of [-1, 1]) add('lifebuoy', 400 + s * 13, 0.64, t * 6.22, 1, 1, 0.2);
  }
  owner.add(landmarks(true));
  for (const batch of batches.values()) owner.add(new T.Mesh(mergeGeometries(batch), mat));
  owner.updateDetails = (...args) => {
    for (const f of moving) f(...args);
  };
  return replaced;
}
