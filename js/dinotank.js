// The dinotanks, in the game's own look (bridal-forge.js), in place of saurian.js's. Each comes in the same bits as those do, hung where bridal-fold.js expects to find them, so they fold as
// they always have; `size` and `lie` are how big it is and where it goes, where that's different. Only Jamal's Tyrannosaurus so far: the Groom's seeing that one first.
import * as T from 'three';
import { COLOUR, DARK, EYE, GOLD, IRON, IVORY, LIGHT, PALE, RUBBER, RUBY, SCALES, TREAD, TRIM, WHEEL, across, ahead, at, fang } from './bridal-forge.js';

const sides = [-1, 1];
const node = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const spike = new T.ConeGeometry(0.5, 1, 5);

// a track, from the side: its belt, its wheels, the guard over the top of it
function track(make, parent, s, claws) {
  const g = node(parent);
  const belt = [[1.62, -0.635], [2.02, -0.16], [1.9, 0.34], [1.5, 0.56], [-1.5, 0.56], [-1.96, 0.3], [-1.98, -0.16], [-1.56, -0.635]];
  const w = 0.5;
  make(g, (f) => {
    belt.forEach(([z, y], i) => {
      const [q, p] = belt[(i + 1) % belt.length], n = Math.max(1, Math.round(Math.hypot(q - z, p - y) / 1.1));
      for (let k = 0; k < n; k++) {
        const e = (t) => [z + ((q - z) * t) / n, y + ((p - y) * t) / n], [a, b] = e(k), [c, d] = e(k + 1);
        f.quad([-w, b, a], [w, b, a], [w, d, c], [-w, d, c], TREAD);
      }
    });
    for (const d of sides) {
      for (let i = 1; i < 7; i++) f.tri([d * w, belt[0][1], belt[0][0]], [d * w, belt[i][1], belt[i][0]], [d * w, belt[i + 1][1], belt[i + 1][0]], [0, 0], [1, 0], [1, 1], RUBBER);
      // (three big wheels, each a picture on eight sides)
      if (d === s) for (const z of [-1.2, 0, 1.2]) {
        const r = 0.54, x = d * (w + 0.07), e = (k) => { const a = ((k + 0.5) / 8) * Math.PI * 2; return [[x, -0.06 + r * Math.sin(a), z + r * Math.cos(a)], [0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)]]; };
        for (let k = 0; k < 8; k++) { const [a, b] = [e(k), e(k + 1)]; f.tri([x, -0.06, z], a[0], b[0], [0.5, 0.5], a[1], b[1], WHEEL); }
      }
    }
    // the guard: their colour, gold at the front of it, and a lamp
    f.block(0.56, 0.84, [0.62, 2.0], [0.5, 1.8], COLOUR, GOLD, COLOUR);
    f.box(0, 0.5, 2.0, 1.2, 0.36, 0.3, TRIM, TRIM, GOLD);
    f.box(s * 0.28, 0.52, 2.17, 0.42, 0.18, 0.08, LIGHT);
    if (claws) for (let i = -1; i < 2; i++) fang(f, [i * 0.34, 0.12, 1.86], [i * 0.38, -0.5, 2.66], 0.17);
  });
  return g;
}

function gun(make, parent) {
  const g = node(parent);
  make(g, (f) => {
    ahead(f, [[-0.7, 0.3, 0.3, 0, 0, DARK], [-0.4, 0.5, 0.5, 0, 0, COLOUR], [0.5, 0.46, 0.46, 0, 0, TRIM], [0.72, 0.4, 0.4]], 6);
    ahead(f, [[0.6, 0.24, 0.24, 0, 0, IRON], [2.3, 0.22, 0.22, 0, 0, GOLD], [2.45, 0.34, 0.34, 0, 0, COLOUR], [2.9, 0.32, 0.32, 0, 0, GOLD], [3.05, 0.26, 0.26]], 6, IRON, false);
    f.plate([[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]], 2.98, 0.04, LIGHT, LIGHT);
  });
  return g;
}

function rex(make, head, jaw, neck, tail) {
  // --- a great deep skull, hard over the eyes, and square at the end of it
  make(head, (f) => {
    ahead(f, [[-0.95, 0.5, 0.5, 0, 0.5], [-0.35, 0.92, 0.84, 0, 0.56], [0.42, 0.88, 0.78, 0, 0.56], [0.86, 0.6, 0.56, 0, 0.42], [1.9, 0.52, 0.48, 0, 0.3], [2.3, 0.4, 0.34, 0, 0.26]], 8, SCALES);
    // the armour on it: a silver nose-guard, and a gold keel up the middle
    f.on(0, at(0, 0.86, 0.98, -Math.PI / 2 + 0.13)).plate([[-0.34, 0.5], [-0.3, -1.24], [0, -1.42], [0.3, -1.24], [0.34, 0.5], [0, 0.86]], -0.03, 0.14, PALE, TRIM, 0.8).on(0);
    f.blade([[0, 1.24, -0.86, 0.12, 0.05], [0, 1.66, -0.5, 0.2, 0.1], [0, 1.42, 0.3, 0.16, 0.1], [0, 1.02, 0.9, 0.001, 0.001]], [1, 0, 0], GOLD);
    for (const s of sides) {
      // a brow like an axe, an eye under it, and the hinge of the jaw
      f.blade([[s * 0.9, 1.0, -0.5, 0.16, 0.1], [s * 0.86, 1.24, 0.1, 0.24, 0.14], [s * 0.66, 1.0, 0.94, 0.16, 0.1], [s * 0.46, 0.78, 1.2, 0.001, 0.001]], [s * 0.8, 0.4, 0], GOLD);
      const e = [[s * 0.9, 0.94, 0.08], [s * 0.8, 0.84, 0.82], [s * 0.86, 0.56, 0.74], [s * 0.96, 0.58, 0.14]];
      f.quad(e[3], e[2], e[1], e[0], EYE);
      f.on(0, at(s * 0.88, 0.1, -0.24, 0, (s * Math.PI) / 2)).plate([[0.36, 0], [0.18, 0.34], [-0.18, 0.34], [-0.36, 0], [-0.18, -0.34], [0.18, -0.34]], 0, 0.14, PALE, GOLD, 0.7).on(0);
      f.box(s * 0.22, 0.48, 2.3, 0.14, 0.12, 0.08, RUBBER);
      for (let k = 0; k < 5; k++) { const z = 0.72 + k * 0.34, x = s * (0.52 - 0.03 * k); fang(f, [x, 0.0, z], [x * 0.96, -0.36 - 0.12 * (k % 2 ? 0 : 1), z + 0.05], 0.1); }
    }
    for (const x of [-0.14, 0.14]) fang(f, [x, 0.0, 2.2], [x, -0.36, 2.24], 0.09);
  });
  make(jaw, (f) => {
    ahead(f, [[-0.3, 0.66, 0.2, 0, 0.0], [0.7, 0.54, 0.2, 0, -0.12], [1.7, 0.42, 0.18, 0, -0.1], [2.1, 0.3, 0.12, 0, -0.04]], 8, SCALES);
    f.on(0, at(0, 0.08, 1.0, -Math.PI / 2 - 0.02)).plate([[-0.42, 0.7], [-0.3, -0.96], [0.3, -0.96], [0.42, 0.7]], 0, 0.02, RUBY, RUBBER, 0.9).on(0);
    f.on(0, at(0, -0.28, 1.5, Math.PI / 2 - 0.1)).plate([[-0.34, -0.6], [0.34, -0.6], [0.22, 0.64], [-0.22, 0.64]], 0, 0.12, PALE, TRIM, 0.8).on(0);
    for (const s of sides) for (let k = 0; k < 4; k++) { const z = 0.86 + k * 0.34; fang(f, [s * (0.44 - 0.04 * k), 0.02, z], [s * (0.42 - 0.04 * k), 0.34, z + 0.03], 0.08); }
  });
  // --- the neck: back and down from there on to the deck, two little arms, and (it's Jamal's) a bow tie
  make(neck, (f) => {
    ahead(f, [[-2.3, 0.72, 0.3, 0, -0.84], [-1.7, 0.86, 0.62, 0, -0.5], [-0.9, 0.74, 0.72, 0, 0.06], [-0.2, 0.62, 0.62, 0, 0.44]], 8, SCALES);
    for (let i = 0; i < 4; i++) { const z = -2.1 + i * 0.46, y = -0.44 + i * 0.36; f.blade([[0, y - 0.16, z + 0.24, 0.1, 0.24], [0, y + 0.5, z - 0.16, 0.001, 0.001]], [1, 0, 0], GOLD); }
    const b = at(0, -0.34, 0.16);
    f.on(0, b).block(-0.14, 0.14, [0.13, 0.12], [0.13, 0.12], GOLD);
    for (const s of sides) f.on(0, at(0, -0.34, 0.12)).plate(s > 0 ? [[0.1, -0.1], [0.66, -0.34], [0.66, 0.34], [0.1, 0.1]] : [[-0.1, 0.1], [-0.66, 0.34], [-0.66, -0.34], [-0.1, -0.1]], 0, 0.14, RUBBER, TRIM, 0.78);
    f.on(0);
    for (const s of sides) {
      f.blade([[s * 0.66, -0.66, -0.7, 0.2, 0.18], [s * 0.86, -1.02, -0.2, 0.16, 0.14], [s * 0.8, -0.92, 0.3, 0.1, 0.1], [s * 0.78, -0.9, 0.36, 0.06, 0.06]], [1, 0, 0], SCALES);
      for (const d of sides) fang(f, [s * 0.78 + d * 0.07, -0.9, 0.28], [s * 0.76 + d * 0.12, -1.14, 0.58], 0.06);
    }
  });
  // --- and the tail, straight out behind, and up at the end
  make(tail, (f) => {
    ahead(f, [[0.5, 0.7, 0.62, 0, 0.05], [-0.5, 0.74, 0.66, 0, 0.1], [-0.72, 0.7, 0.62, 0, 0.1, TRIM], [-0.9, 0.62, 0.56, 0, 0.12], [-2.0, 0.4, 0.38, 0, 0.18], [-2.2, 0.42, 0.4, 0, 0.2, TRIM], [-2.34, 0.34, 0.32, 0, 0.21], [-3.9, 0.06, 0.06, 0, 0.5]], 6, SCALES);
    for (let i = 0; i < 5; i++) { const z = -0.1 - i * 0.68, h = 0.68 - i * 0.1; f.blade([[0, h - 0.02, z + 0.2, 0.09, 0.22], [0, h + 0.46 - i * 0.05, z - 0.22, 0.001, 0.001]], [1, 0, 0], GOLD); }
  });
}

// Which of them have been made again. By seat, as saurian.js's are
const MADE = { 0: rex };
export const remade = (u) => Boolean(u.make && MADE[u.station]);
export function dinotank(u) {
  const { make } = u;
  const root = node(u.travel), hull = node(root), head = node(root), tail = node(root), neck = node(root), crest = node(hull);
  const jaw = node(head, 0, -0.25, 0.04);
  MADE[u.station](make, head, jaw, neck, tail);
  // the back of it, once she's up: vents, between two doors
  make(hull, (f) => {
    f.block(1.0, 1.6, [1.3, 1.9], [0.95, 1.5], DARK, DARK, IRON);
    for (const z of [-0.8, 0, 0.8]) f.box(0, 1.64, z, 1.1, 0.14, 0.34, RUBBER, TRIM, LIGHT);
  });
  const hatch = sides.map((s) => {
    const lid = node(hull, s * 0.97, 1.62, 0);
    make(lid, (f) => f.block(0, 0.22, [0.34, 1.34, -s * 0.2], [0.24, 1.16, -s * 0.2], PALE, TRIM, IVORY));
    return lid;
  });
  const treads = [], guns = [], jets = [];
  for (const s of sides) {
    const t = track(make, root, s, u.station === 0);
    treads.push(t), guns.push(gun(make, root));
    for (const z of [-1.28, 1.28]) for (const c of [0x57faff, 0xfff1cb]) {
      const m = new T.Mesh(spike, new T.MeshBasicMaterial({ color: c }));
      m.scale.set(c === 0x57faff ? 0.56 : 0.32, 1, c === 0x57faff ? 0.56 : 0.32), m.position.set(0, -1, z), (m.rotation.x = Math.PI);
      t.add(m), jets.push(m);
    }
  }
  const shadow = node(root);
  return {
    root, head, jaw, treads, hull, tail, neck, guns, jets, shadow, hatch, crest,
    size: 0.86, sink: 0.6, lie: { head: [0, 0.62, 0.1], neck: [0, 0.16, 0.1], tail: 1.0 },
    // what it stands on: a haunch each side, up from the track to the body of it; and behind her forearms, a fin
    haunch: (rail, sign) => make(rail, (f) => {
      const out = at(sign * 0.02, 0, 0, 0, (sign * Math.PI) / 2);
      // (drawn looking in from the side: across it's along the rail's z, and up it's along the arm)
      f.on(0, out).plate([[0.66, 0.3], [1.3, 0.94], [2.2, 1.04], [2.8, 0.5], [2.84, -0.34], [2.2, -0.98], [1.3, -0.72], [0.72, -0.22]].map(([a, b]) => [sign * a, b])[sign > 0 ? 'slice' : 'reverse'](), 0, 0.5, SCALES, TRIM, 0.8);
      f.plate([[1.6, 0.5], [2.3, 0.54], [2.5, 0], [2.1, -0.5], [1.5, -0.34]].map(([a, b]) => [sign * a, b])[sign > 0 ? 'slice' : 'reverse'](), 0.46, 0.22, PALE, GOLD, 0.76).on(0);
      f.box(0, 0, -0.5, 0.3, 0.7, 0.9, IRON);
    }),
    // and along its back, what its neck slides on
    link: (g, i, length) => make(g, (f) => {
      const w = 0.24 - i * 0.045;
      f.box(0, -length / 2, 0, w * 2, length, 0.3, i === 1 ? GOLD : IRON, i === 1 ? TRIM : DARK);
      f.box(0, -length + 0.1, 0, w * 2.4, 0.18, 0.4, TRIM);
    }),
  };
}
