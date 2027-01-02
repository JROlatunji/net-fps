// The dinotanks, in the game's own look (bridal-forge.js), in place of saurian.js's (which dino-film.js still uses). Each comes in the same bits as those do, hung where bridal-fold.js expects to find them, so they fold as
// they always have. Which one's whose goes by seat, as it did; the colours are whoever's in it.
import * as T from 'three';
import { BONE, COLOUR, CRYSTAL, DARK, EYE, GOLD, IRON, IVORY, LIGHT, PALE, RUBBER, RUBY, SCALES, TREAD, TRIM, WHEEL, ahead, at, fang } from './bridal-forge.js';

const sides = [-1, 1];
const node = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const spike = new T.ConeGeometry(0.5, 1, 5);

// a track, from the side: its belt, its wheels, the guard over the top of it
// (split: its belt and its wheels by themselves, so that they can go round: plain-tanks.js)
function track(make, parent, s, claws, split) {
  const g = node(parent), side = s > 0 ? 1 : 0;
  const apart = (part, fn) => { const m = make(g, fn); Object.assign(m.userData, { part, side }); };
  const belt = [[1.62, -0.635], [2.02, -0.16], [1.9, 0.34], [1.5, 0.56], [-1.5, 0.56], [-1.96, 0.3], [-1.98, -0.16], [-1.56, -0.635]];
  const w = 0.5;
  const loop = (f) => {
    belt.forEach(([z, y], i) => {
      const [q, p] = belt[(i + 1) % belt.length], n = Math.max(1, Math.round(Math.hypot(q - z, p - y) / 1.1));
      for (let k = 0; k < n; k++) {
        const e = (t) => [z + ((q - z) * t) / n, y + ((p - y) * t) / n], [a, b] = e(k), [c, d] = e(k + 1);
        f.quad([-w, b, a], [w, b, a], [w, d, c], [-w, d, c], TREAD);
      }
    });
  };
  const wheel = (f) => {
    // (three big ones, each a picture on eight sides)
    for (const z of [-1.2, 0, 1.2]) {
      const r = 0.54, x = s * (w + 0.07), e = (k) => { const a = ((k + 0.5) / 8) * Math.PI * 2; return [[x, -0.06 + r * Math.sin(a), z + r * Math.cos(a)], [0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)]]; };
      for (let k = 0; k < 8; k++) { const [a, b] = [e(k), e(k + 1)]; f.tri([x, -0.06, z], a[0], b[0], [0.5, 0.5], a[1], b[1], WHEEL); }
    }
  };
  if (split) apart('belt', loop), apart('wheels', wheel);
  make(g, (f) => {
    if (!split) loop(f), wheel(f);
    for (const d of sides) {
      for (let i = 1; i < 7; i++) f.tri([d * w, belt[0][1], belt[0][0]], [d * w, belt[i][1], belt[i][0]], [d * w, belt[i + 1][1], belt[i + 1][0]], [0, 0], [1, 0], [1, 1], RUBBER);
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


// --- Bits they've all got ---
const eye = (f, s, [x0, z0], [x1, z1], y, h, tilt = 0) => f.quad([s * x0, y, z0], [s * x1, y - tilt, z1], [s * x1 * 0.96, y + h - tilt, z1], [s * x0 * 0.96, y + h, z0], EYE);
const teeth = (f, n, z, step, x, in_, y, long, r = 0.1) => { for (const s of sides) for (let k = 0; k < n; k++) { const q = s * (x - in_ * k); fang(f, [q, y, z + k * step], [q * 0.96, y + long * (k % 2 ? 0.72 : 1), z + k * step + 0.04], r); } };
const flat = (f, m, list, deep, sw, rim = TRIM, inset = 0.82) => f.on(0, m).plate(list, 0, deep, sw, rim, inset).on(0);
const disc = (r, n = 6, q = 1) => Array.from({ length: n }, (_, i) => [r * Math.cos(((i + 0.5) / n) * Math.PI * 2), r * q * Math.sin(((i + 0.5) / n) * Math.PI * 2)]);
const cheek = (f, s, x, y, z, r) => flat(f, at(s * x, y, z, 0, (s * Math.PI) / 2), disc(r), 0.14, PALE, GOLD, 0.7);
const gum = (f, w0, w1, z0, z1, y) => flat(f, at(0, y, 0, -Math.PI / 2), [[-w0, -z0], [-w1, -z1], [w1, -z1], [w0, -z0]], 0.02, RUBY, RUBBER, 0.9);
// (a tail: how thick at the root, how long, and how far up the end goes)
const tailed = (make, tail, r, long, up, more) => make(tail, (f) => {
  const q = (k) => [-k * long, r * (1 - k) ** 0.9 + 0.05, (r * (1 - k) ** 0.9 + 0.05) * 0.92, 0, up * k * k];
  ahead(f, [[0.4, r * 0.96, r * 0.86], [...q(0), TRIM], q(0.08), [...q(0.42), TRIM], q(0.5), q(1)], 6, SCALES);
  more?.(f, (k) => { const [z, w, h, , y] = q(k); return [y + h * 0.9, z, w]; });
});
const spines = (f, top, n, tall, from = 0.06, sw = GOLD) => { for (let i = 0; i < n; i++) { const k = from + (i / n) * 0.9, [y, z] = top(k), h = tall * (1 - k * 0.7); f.blade([[0, y - 0.06, z + 0.18, 0.08, 0.2], [0, y + h, z - 0.2, 0.001, 0.001]], [1, 0, 0], sw); } };
// Two rows of something up its back, each on a hinge, to lie down round the limb: [the rows, how to move them]
const ridge = (make, crest, x, draw, shut = 1.9) => {
  const rows = sides.map((s) => { const g = node(crest, s * x); make(g, (f) => draw(f, s)); return g; });
  return ({ unfold }) => rows.forEach((g, i) => { g.rotation.y = sides[i] * shut * unfold; });
};

// --- The eight of them: each makes its head, jaw, neck and tail, and says where they go ---
const SPECIES = [
  // 0: Tyrannosaurus, her right arm
  ({ make, head, jaw, neck, tail, groom }) => {
    make(head, (f) => {
      ahead(f, [[-0.95, 0.5, 0.5, 0, 0.5], [-0.35, 0.92, 0.84, 0, 0.56], [0.42, 0.88, 0.78, 0, 0.56], [0.86, 0.6, 0.56, 0, 0.42], [1.9, 0.52, 0.48, 0, 0.3], [2.3, 0.4, 0.34, 0, 0.26]], 8, SCALES);
      // the armour on it: a nose-guard, and a gold keel up the middle
      flat(f, at(0, 0.84, 0.98, -Math.PI / 2 + 0.13), [[-0.34, 0.5], [-0.3, -1.24], [0, -1.42], [0.3, -1.24], [0.34, 0.5], [0, 0.86]], 0.14, PALE, TRIM, 0.8);
      f.blade([[0, 1.24, -0.86, 0.12, 0.05], [0, 1.66, -0.5, 0.2, 0.1], [0, 1.42, 0.3, 0.16, 0.1], [0, 1.02, 0.9, 0.001, 0.001]], [1, 0, 0], GOLD);
      for (const s of sides) {
        f.blade([[s * 0.9, 1.0, -0.5, 0.16, 0.1], [s * 0.86, 1.24, 0.1, 0.24, 0.14], [s * 0.66, 1.0, 0.94, 0.16, 0.1], [s * 0.46, 0.78, 1.2, 0.001, 0.001]], [s * 0.8, 0.4, 0], GOLD);
        eye(f, s, [0.96, 0.14], [0.86, 0.78], 0.57, 0.34, 0.04), cheek(f, s, 0.88, 0.1, -0.24, 0.36);
        f.box(s * 0.22, 0.48, 2.3, 0.14, 0.12, 0.08, RUBBER);
      }
      teeth(f, 5, 0.72, 0.34, 0.52, 0.03, 0, -0.48), teeth(f, 1, 2.2, 0, 0.14, 0, 0, -0.36, 0.09);
    });
    make(jaw, (f) => {
      ahead(f, [[-0.3, 0.66, 0.2], [0.7, 0.54, 0.2, 0, -0.12], [1.7, 0.42, 0.18, 0, -0.1], [2.1, 0.3, 0.12, 0, -0.04]], 8, SCALES);
      gum(f, 0.5, 0.32, 0.2, 1.96, 0.07), teeth(f, 4, 0.86, 0.34, 0.44, 0.04, 0.02, 0.34, 0.08);
      flat(f, at(0, -0.28, 1.5, Math.PI / 2 - 0.1), [[-0.34, -0.6], [0.34, -0.6], [0.22, 0.64], [-0.22, 0.64]], 0.12, PALE, TRIM, 0.8);
    });
    make(neck, (f) => {
      ahead(f, [[-2.3, 0.72, 0.3, 0, -0.84], [-1.7, 0.86, 0.62, 0, -0.5], [-0.9, 0.74, 0.72, 0, 0.06], [-0.2, 0.62, 0.62, 0, 0.44]], 8, SCALES);
      for (let i = 0; i < 4; i++) { const z = -2.1 + i * 0.46, y = -0.44 + i * 0.36; f.blade([[0, y - 0.16, z + 0.24, 0.1, 0.24], [0, y + 0.5, z - 0.16, 0.001, 0.001]], [1, 0, 0], GOLD); }
      // (Jamal's has his bow tie on)
      if (groom) { f.box(0, -0.34, 0.16, 0.26, 0.28, 0.26, GOLD); for (const s of sides) flat(f, at(0, -0.34, 0.12), [[s * 0.1, -0.1], [s * 0.66, -0.34], [s * 0.66, 0.34], [s * 0.1, 0.1]], 0.14, RUBBER, TRIM, 0.78); }
      // two little arms
      for (const s of sides) {
        f.blade([[s * 0.66, -0.66, -0.7, 0.2, 0.18], [s * 0.86, -1.02, -0.2, 0.16, 0.14], [s * 0.8, -0.92, 0.3, 0.1, 0.1], [s * 0.78, -0.9, 0.36, 0.06, 0.06]], [1, 0, 0], SCALES);
        for (const d of sides) fang(f, [s * 0.78 + d * 0.07, -0.9, 0.28], [s * 0.76 + d * 0.12, -1.14, 0.58], 0.06);
      }
    });
    tailed(make, tail, 0.72, 3.9, 0.5, (f, top) => spines(f, top, 5, 0.5));
    return { size: 0.86, claws: true, lie: { head: [0.62, 0.1], neck: [0.16, 0.1], tail: [0.76, -0.69], sink: 0.6, out: 0.42 } };
  },

  // 1: Triceratops, her sword
  ({ make, head, jaw, neck, tail }) => {
    make(head, (f) => {
      ahead(f, [[-0.7, 0.66, 0.6, 0, 0.4], [0.1, 0.9, 0.72, 0, 0.42], [0.7, 0.7, 0.56, 0, 0.3], [1.3, 0.46, 0.44, 0, 0.14, BONE], [1.72, 0.3, 0.34, 0, 0.02, BONE], [2.0, 0.08, 0.2, 0, -0.18]], 8, SCALES);
      // the frill: a great scalloped fan, a point on every scallop
      const m = at(0, 0.5, -0.5, -0.34), n = 9, e = (i, r) => { const a = ((i / (n - 1)) * 1.44 - 0.22) * Math.PI; return [r * 1.1 * Math.cos(a), r * Math.sin(a)]; };
      const fan = Array.from({ length: n }, (_, i) => e(i, 1.84));
      flat(f, m, fan, 0.2, CRYSTAL, IVORY, 0.8), flat(f, m, fan, -0.14, DARK, TRIM, 0.86);
      f.on(0, m);
      for (let i = 0; i < n; i++) { const [a, b] = [e(i, 1.72), e(i, 2.16)]; fang(f, [...a, 0.06], [...b, 0.02], 0.17, GOLD); }
      f.on(0);
      for (const s of sides) {
        f.blade([[s * 0.5, 0.86, 0.3, 0.22, 0.22], [s * 0.66, 1.3, 1.1, 0.17, 0.17], [s * 0.64, 1.44, 1.9, 0.09, 0.09], [s * 0.56, 1.7, 2.6, 0.001, 0.001]], [1, 0, 0], BONE);
        f.box(s * 0.52, 0.86, 0.3, 0.5, 0.2, 0.5, GOLD);
        eye(f, s, [0.88, 0.14], [0.74, 0.64], 0.3, 0.3, 0.04), cheek(f, s, 0.84, 0.0, -0.16, 0.3);
      }
      f.blade([[0, 0.6, 1.1, 0.16, 0.2], [0, 1.16, 1.5, 0.001, 0.001]], [1, 0, 0], BONE);
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.56, 0.2], [0.8, 0.42, 0.2, 0, -0.04, BONE], [1.3, 0.28, 0.16, 0, 0, BONE], [1.62, 0.06, 0.08, 0, 0.06]], 6, SCALES); gum(f, 0.4, 0.2, 0.2, 1.3, 0.12); });
    make(neck, (f) => ahead(f, [[-1.5, 0.66, 0.4, 0, -0.34], [-0.9, 0.84, 0.66, 0, -0.08], [-0.2, 0.7, 0.62, 0, 0.3]], 8, SCALES));
    tailed(make, tail, 0.6, 2.5, 0.3, (f, top) => spines(f, top, 3, 0.3));
    return { size: 0.74, haunch: 0.62, lie: { head: [0.5, 0.1], neck: [0.3, 0.1], tail: [1.24, -0.5], sink: 0.4, out: 0 } };
  },

  // 2: Brachiosaurus, her shield: a neck in four, which runs down inside itself
  ({ make, head, jaw, neck, tail }) => {
    make(head, (f) => {
      ahead(f, [[-0.7, 0.5, 0.46, 0, 0.3], [0, 0.72, 0.62, 0, 0.36], [0.6, 0.56, 0.46, 0, 0.22], [1.3, 0.54, 0.34, 0, 0.08], [1.66, 0.36, 0.24, 0, 0.06]], 8, SCALES);
      flat(f, at(0, 0.3, 1.0, -Math.PI / 2 + 0.1), [[-0.4, 0.4], [-0.4, -0.56], [0.4, -0.56], [0.4, 0.4], [0, 0.6]], 0.14, PALE, TRIM, 0.78);
      f.blade([[0, 0.8, -0.5, 0.3, 0.1], [0, 1.3, -0.14, 0.32, 0.16], [0, 1.0, 0.36, 0.2, 0.1], [0, 0.6, 0.66, 0.001, 0.001]], [1, 0, 0], GOLD);
      for (const s of sides) eye(f, s, [0.72, -0.06], [0.6, 0.48], 0.28, 0.32, 0.04), cheek(f, s, 0.66, -0.06, -0.26, 0.28), f.box(s * 0.2, 0.4, 1.36, 0.14, 0.14, 0.16, RUBBER);
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.44, 0.16], [0.8, 0.48, 0.16, 0, -0.02], [1.5, 0.32, 0.12, 0, 0.02]], 6, SCALES); gum(f, 0.36, 0.28, 0.2, 1.4, 0.1); });
    const long = 1.12, lean = 0.3;
    const parts = [0, 1, 2, 3].map((i) => {
      const g = node(neck), r = 0.8 - i * 0.1;
      make(g, (f) => {
        f.loft([[0, r, r, 0, 0, TRIM], [0.16, r, r, 0, 0.04, SCALES], [long + 0.1, r - 0.08, r - 0.08, 0, lean]], 8, SCALES);
        f.blade([[0, 0.2, -r + 0.06, 0.1, 0.18], [0, 0.72, -r - 0.34, 0.001, 0.001]], [1, 0, 0], GOLD);
        f.on(0, at(0, 0.56, r - 0.02 + lean / 2, -0.26)).plate([[-0.26, 0.3], [0.26, 0.3], [0.2, -0.3], [-0.2, -0.3]], 0, 0.1, PALE, GOLD, 0.74).on(0);
      });
      return g;
    });
    tailed(make, tail, 0.66, 3.3, 0.4, (f, top) => spines(f, top, 5, 0.34));
    return {
      size: 0.74, flanks: false,
      lie: { head: [0, 0.16], neck: [-0.5, 0], tail: [3.0, -0.5], sink: 0, out: 0 },
      // (the head goes wherever the top of the neck's got to)
      move: ({ t }) => {
        const drift = T.MathUtils.smoothstep(t, 0.4, 1.3);
        parts.forEach((g, i) => g.position.set(0, i * (long - (long - 0.1) * drift), i * lean * (1 - drift)));
        head.position.set(0, -0.5 + 0.74 * (3 * (long - (long - 0.1) * drift) + long * 0.94), 0.74 * (3 * lean * (1 - drift) + lean) + 0.1);
      },
    };
  },

  // 3: Spinosaurus, her right shin and foot: the sail's two, back to back, and they come apart
  ({ make, head, jaw, neck, tail, crest }) => {
    make(head, (f) => {
      ahead(f, [[-0.8, 0.42, 0.4, 0, 0.4], [-0.2, 0.68, 0.58, 0, 0.42], [0.4, 0.54, 0.46, 0, 0.34], [1.0, 0.32, 0.32, 0, 0.18], [2.2, 0.28, 0.24, 0, 0.1], [2.6, 0.34, 0.26, 0, 0.04], [2.86, 0.2, 0.18, 0, 0.02]], 8, SCALES);
      flat(f, at(0, 0.42, 1.2, -Math.PI / 2 + 0.1), [[-0.2, 0.5], [-0.16, -1.1], [0.16, -1.1], [0.2, 0.5], [0, 0.74]], 0.1, PALE, TRIM, 0.78);
      f.blade([[0, 0.84, -0.4, 0.06, 0.1], [0, 1.24, 0.0, 0.08, 0.16], [0, 0.66, 0.7, 0.001, 0.001]], [1, 0, 0], RUBY);
      for (const s of sides) {
        eye(f, s, [0.69, -0.12], [0.56, 0.42], 0.4, 0.28, 0.04), cheek(f, s, 0.64, 0.06, -0.34, 0.26);
        f.blade([[s * 0.62, 0.74, -0.4, 0.12, 0.08], [s * 0.6, 0.94, 0.1, 0.18, 0.1], [s * 0.4, 0.6, 0.72, 0.001, 0.001]], [s * 0.8, 0.4, 0], GOLD);
      }
      teeth(f, 7, 0.66, 0.3, 0.32, 0.012, -0.06, -0.34, 0.07);
    });
    make(jaw, (f) => { ahead(f, [[-0.4, 0.5, 0.16], [0.8, 0.3, 0.14, 0, -0.08], [2.3, 0.24, 0.12, 0, -0.04], [2.6, 0.16, 0.08]], 6, SCALES); gum(f, 0.36, 0.18, 0.1, 2.4, 0.07), teeth(f, 6, 0.8, 0.28, 0.25, 0.01, 0.02, 0.28, 0.06); });
    make(neck, (f) => ahead(f, [[-1.9, 0.6, 0.5, 0, 0.5], [-1.1, 0.66, 0.6, 0, 0.34], [-0.3, 0.52, 0.5, 0, 0.38]], 8, SCALES));
    const sail = (x) => 0.5 + 1.75 * Math.sin(Math.PI * (0.1 + 0.8 * x)) ** 0.8;
    const move = ridge(make, crest, 0.05, (f, s) => {
      const n = 7, q = (i) => { const k = i / n; return [0, 1.25 - k * 2.3, sail(k)]; };
      for (let i = 0; i < n; i++) {
        const [a, b] = [q(i), q(i + 1)];
        f.quad([s * 0.02, a[1], 0], [s * 0.02, b[1], 0], [s * 0.02, ...b.slice(1)], [s * 0.02, ...a.slice(1)], i % 2 ? RUBY : SCALES);
        f.blade([[s * 0.03, a[1], -0.1, 0.05, 0.09], [s * 0.03, a[1] + 0.06, a[2] + 0.28, 0.03, 0.03]], [0, 1, 0], GOLD);
      }
    }, 2.15);
    tailed(make, tail, 0.6, 2.8, 0.3, (f, top) => spines(f, top, 5, 0.4, 0.06, RUBY));
    return { size: 0.74, claws: true, haunch: 0.9, move, lie: { head: [0.16, 0.1], neck: [0.2, 0], tail: [0.1, -0.4], crest: [-2.7, 0.86], sink: 0, out: 0 } };
  },

  // 4: Ankylosaurus, her left shin and foot: low, wide, spikes everywhere, and a club
  ({ make, head, jaw, neck, tail, crest }) => {
    make(head, (f) => {
      ahead(f, [[-0.7, 0.8, 0.4, 0, 0.3], [0, 1.04, 0.52, 0, 0.34], [0.8, 0.84, 0.44, 0, 0.24], [1.5, 0.6, 0.34, 0, 0.1, BONE], [1.86, 0.4, 0.24, 0, 0.02]], 8, SCALES);
      for (const [x, z, r] of [[0, 0.7, 0.3], [-0.42, 0.2, 0.3], [0.42, 0.2, 0.3], [0, -0.3, 0.34]]) flat(f, at(x, 0.78 - z * 0.08 - Math.abs(x) * 0.1, z, -Math.PI / 2 + 0.1), disc(r), 0.2, PALE, GOLD, 0.6);
      for (const s of sides) {
        fang(f, [s * 0.8, 0.5, -0.4], [s * 1.5, 0.94, -0.86], 0.24), fang(f, [s * 0.84, 0.1, -0.3], [s * 1.44, -0.16, -0.7], 0.2);
        eye(f, s, [1.0, 0.12], [0.84, 0.72], 0.2, 0.3, 0.03), f.box(s * 0.2, 0.26, 1.78, 0.14, 0.12, 0.1, RUBBER);
      }
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.7, 0.16], [0.9, 0.6, 0.16, 0, -0.02], [1.6, 0.36, 0.12]], 6, PALE); gum(f, 0.5, 0.3, 0.2, 1.5, 0.1); });
    make(neck, (f) => { ahead(f, [[-1.8, 0.7, 0.5, 0, 0.46], [-1.0, 0.8, 0.56, 0, 0.3], [-0.3, 0.74, 0.44, 0, 0.3]], 8, SCALES); for (const s of sides) fang(f, [s * 0.66, 0.5, -1.0], [s * 1.3, 0.9, -1.3], 0.2); });
    // (armour down both sides of its back, every plate with a spike on it)
    const move = ridge(make, crest, 0.3, (f, s) => {
      for (let i = 0; i < 4; i++) {
        const y = 0.98 - i * 0.66, m = at(s * 0.28, y, 0.08, 0, s * 0.5);
        flat(f, m, [[-0.44, -0.24], [0, -0.36], [0.44, -0.24], [0.44, 0.24], [0, 0.36], [-0.44, 0.24]], 0.24, i % 2 ? PALE : COLOUR, GOLD, 0.72);
        f.on(0, m); fang(f, [0, 0, 0.16], [s * 0.16, 0.16, 0.92], 0.2); f.on(0);
      }
    }, 1.5);
    tailed(make, tail, 0.62, 2.1, 0.2, (f) => {
      // the club
      ahead(f, [[-2.86, 0.3, 0.26, 0, 0.2], [-2.66, 0.66, 0.5, 0, 0.2, GOLD], [-2.48, 0.72, 0.52, 0, 0.2, PALE], [-2.1, 0.6, 0.46, 0, 0.2], [-1.86, 0.28, 0.26, 0, 0.18]], 8, PALE);
      for (const s of sides) fang(f, [s * 0.6, 0.2, -2.4], [s * 1.1, 0.24, -2.56], 0.2);
    });
    return { size: 0.74, haunch: 0.9, move, lie: { head: [0.14, 0.1], neck: [0.1, 0], tail: [0.1, -0.4], crest: [-2.5, 0.84], sink: 0, out: 0 } };
  },

  // 5: Stegosaurus, her left arm
  ({ make, head, jaw, neck, tail, crest }) => {
    make(head, (f) => {
      ahead(f, [[-0.8, 0.44, 0.42, 0, 0.36], [-0.1, 0.66, 0.58, 0, 0.38], [0.6, 0.48, 0.42, 0, 0.24], [1.3, 0.36, 0.32, 0, 0.08, GOLD], [1.7, 0.28, 0.24, 0, -0.04, GOLD], [1.9, 0.06, 0.14, 0, -0.14]], 8, SCALES);
      flat(f, at(0, 0.56, 0.7, -Math.PI / 2 + 0.24), [[-0.26, 0.4], [-0.24, -0.56], [0.24, -0.56], [0.26, 0.4], [0, 0.7]], 0.12, PALE, TRIM, 0.76);
      for (const s of sides) {
        eye(f, s, [0.68, -0.06], [0.54, 0.5], 0.3, 0.32, 0.04), cheek(f, s, 0.6, -0.02, -0.3, 0.28);
        flat(f, at(s * 0.3, 0.86, -0.3, 0, (s * Math.PI) / 2, 0), [[-0.3, 0], [0.3, 0], [0.34, 0.4], [0, 0.78], [-0.34, 0.4]], 0.1, CRYSTAL, GOLD, 0.74);
      }
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.44, 0.16], [0.8, 0.32, 0.16, 0, -0.02, GOLD], [1.4, 0.22, 0.12, 0, 0, GOLD], [1.6, 0.05, 0.06, 0, 0.04]], 6, SCALES); gum(f, 0.32, 0.18, 0.2, 1.3, 0.1); });
    const leaf = (r, h) => [[-r * 0.5, 0], [r * 0.5, 0], [r, h * 0.45], [r * 0.5, h * 0.84], [0, h], [-r * 0.5, h * 0.84], [-r, h * 0.45]];
    make(neck, (f) => {
      ahead(f, [[-2.2, 0.7, 0.34, 0, -0.5], [-1.5, 0.78, 0.58, 0, -0.2], [-0.7, 0.58, 0.54, 0, 0.16], [-0.2, 0.48, 0.48, 0, 0.34]], 8, SCALES);
      for (let i = 0; i < 3; i++) for (const s of sides) flat(f, at(s * 0.2, 0.44 - i * 0.14, -0.66 - i * 0.56 + (s > 0 ? 0.2 : 0), 0, Math.PI / 2, 0), leaf(0.36 + i * 0.07, 0.9 + i * 0.22), s * 0.1, CRYSTAL, GOLD, 0.76);
    });
    // (the great ones, in two rows, one a step behind the other)
    const move = ridge(make, crest, 0.4, (f, s) => {
      for (let i = 0; i < 3; i++) { const y = 0.9 - i * 0.84 - (s > 0 ? 0.36 : 0), h = 1.5 - Math.abs(i - 0.7) * 0.26; f.on(0, at(0, y, 0, Math.PI / 2, Math.PI / 2)).plate(leaf(0.54, h), 0, s * 0.12, CRYSTAL, GOLD, 0.78).plate(leaf(0.54, h), 0, -s * 0.06, PALE, GOLD, 0.78).on(0); }
    }, 2.0);
    tailed(make, tail, 0.66, 3.2, 0.4, (f, top) => {
      for (let i = 0; i < 3; i++) { const [y, z] = top(0.1 + i * 0.2); flat(f, at(0, y - 0.08, z, 0, Math.PI / 2), leaf(0.4 - i * 0.06, 0.9 - i * 0.16), 0.1, CRYSTAL, GOLD, 0.76); }
      for (const s of sides) for (const z of [-2.5, -3.0]) fang(f, [s * 0.06, 0.34, z], [s * 0.9, 0.9, z - 0.42], 0.14);
    });
    return { size: 0.84, move, lie: { head: [0.28, 0.2], neck: [0.06, 0.1], tail: [0.76, -0.69], crest: [-1.7, 0.86], sink: 0.2, out: 0.42 } };
  },

  // 6: Dilophosaurus, her right thigh: two crests, and a frill that shuts behind its head
  ({ make, head, jaw, neck, tail }) => {
    make(head, (f) => {
      ahead(f, [[-0.8, 0.44, 0.42, 0, 0.4], [-0.1, 0.68, 0.6, 0, 0.42], [0.5, 0.52, 0.48, 0, 0.32], [1.4, 0.38, 0.36, 0, 0.18], [1.8, 0.28, 0.26, 0, 0.14]], 8, SCALES);
      for (const s of sides) {
        flat(f, at(s * 0.24, 0.74, 0.4, 0, (s * Math.PI) / 2, 0), [[s * 0.9, 0], [s * -1.2, -0.3], [s * -0.9, 0.34], [s * 0.1, 1.0], [s * 0.86, 0.8]], 0.12, CRYSTAL, GOLD, 0.8);
        eye(f, s, [0.69, -0.06], [0.55, 0.5], 0.36, 0.3, 0.04), cheek(f, s, 0.62, 0.02, -0.32, 0.28), f.box(s * 0.16, 0.32, 1.78, 0.1, 0.1, 0.08, RUBBER);
      }
      teeth(f, 5, 0.6, 0.27, 0.4, 0.025, -0.06, -0.36, 0.075);
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.5, 0.16], [0.7, 0.38, 0.16, 0, -0.06], [1.6, 0.24, 0.12]], 6, SCALES); gum(f, 0.38, 0.2, 0.2, 1.5, 0.08), teeth(f, 4, 0.7, 0.26, 0.32, 0.03, 0.04, 0.26, 0.06); });
    make(neck, (f) => { ahead(f, [[-1.7, 0.62, 0.4, 0, -0.5], [-1.1, 0.68, 0.56, 0, -0.16], [-0.2, 0.5, 0.5, 0, 0.36]], 8, SCALES); });
    const fans = sides.map((s) => {
      const g = node(neck, 0, 0.34, -0.46);
      make(g, (f) => {
        const n = 5, e = (i, r) => { const a = (-0.42 + (i / n) * 0.92) * Math.PI; return [s * r * Math.cos(a), r * Math.sin(a), 0]; };
        for (let i = 0; i < n; i++) {
          f.quad(e(i, 0.5), e(i + 1, 0.5), e(i + 1, 1.5), e(i, 1.5), i % 2 ? CRYSTAL : COLOUR), f.tri(e(i, 1.5), e(i + 1, 1.5), e(i + 0.5, 1.82), [0, 0], [1, 0], [0.5, 1], TRIM);
          f.blade([[...e(i, 0.4).slice(0, 2), 0.04, 0.06, 0.05], [...e(i, 1.62).slice(0, 2), 0.04, 0.03, 0.03]], [0, 0, 1], GOLD);
        }
      });
      return g;
    });
    tailed(make, tail, 0.56, 2.8, 0.4, (f, top) => spines(f, top, 5, 0.3));
    return {
      size: 0.72, claws: true, haunch: 0.9, lie: { head: [0.56, 0.1], neck: [0.3, 0.1], tail: [0.1, -0.4], sink: 0.3, out: 0.5 },
      move: ({ drift, t }) => fans.forEach((g, i) => { g.rotation.y = sides[i] * (0.24 + 1.0 * drift - 0.3 * Math.sin(Math.PI * T.MathUtils.smoothstep(t, 0.18, 1.41))); }),
    };
  },

  // 7: Parasaurolophus, her left thigh: the long horn back off its head
  ({ make, head, jaw, neck, tail }) => {
    make(head, (f) => {
      ahead(f, [[-0.7, 0.44, 0.44, 0, 0.4], [0, 0.62, 0.6, 0, 0.42], [0.6, 0.46, 0.42, 0, 0.28], [1.3, 0.42, 0.28, 0, 0.1, PALE], [1.8, 0.54, 0.18, 0, -0.02, PALE], [2.0, 0.4, 0.12, 0, -0.06]], 8, SCALES);
      f.blade([[0, 0.66, 0.9, 0.16, 0.1], [0, 1.16, 0.2, 0.26, 0.24], [0, 1.66, -0.8, 0.26, 0.26], [0, 2.1, -1.8, 0.2, 0.2], [0, 2.16, -2.3, 0.001, 0.001]], [1, 0, 0], PALE);
      f.blade([[0, 0.9, 0.74, 0.07, 0.1], [0, 1.44, 0.2, 0.1, 0.16], [0, 1.96, -0.8, 0.1, 0.16], [0, 2.36, -1.8, 0.001, 0.001]], [1, 0, 0], GOLD);
      for (const [y, z] of [[1.42, -0.3], [1.86, -1.24]]) f.on(0, at(0, y, z, -1.14)).box(0, 0, 0, 0.58, 0.16, 0.56, TRIM).on(0);
      for (const s of sides) eye(f, s, [0.63, 0.0], [0.5, 0.54], 0.34, 0.32, 0.04), cheek(f, s, 0.56, 0.0, -0.24, 0.28);
    });
    make(jaw, (f) => { ahead(f, [[-0.3, 0.42, 0.16], [0.9, 0.34, 0.14, 0, -0.02, PALE], [1.7, 0.42, 0.1, 0, 0.0]], 6, SCALES); gum(f, 0.32, 0.32, 0.2, 1.6, 0.09); });
    make(neck, (f) => { ahead(f, [[-1.7, 0.62, 0.4, 0, -0.5], [-1.1, 0.66, 0.54, 0, -0.16], [-0.2, 0.48, 0.48, 0, 0.36]], 8, SCALES); f.blade([[0, 0.5, -0.7, 0.1, 0.1], [0, 0.5, -1.2, 0.14, 0.2], [0, 0.0, -1.7, 0.001, 0.001]], [1, 0, 0], GOLD); });
    tailed(make, tail, 0.58, 2.7, 0.3, (f, top) => spines(f, top, 4, 0.26));
    return { size: 0.72, haunch: 0.9, lie: { head: [0.56, 0.1], neck: [0.3, 0.1], tail: [0.1, -0.4], sink: 0.3, out: 0.5 } };
  },
];

// A haunch, from the side: up from the track to the body. On an arm it's the other way up (bridal-fold.js), and becomes a guard down the forearm
const HAUNCH = [[0.66, 0.3], [1.3, 0.94], [2.2, 1.04], [2.8, 0.5], [2.84, -0.34], [2.2, -0.98], [1.3, -0.72], [0.72, -0.22]];
const THIGH = [[1.6, 0.5], [2.3, 0.54], [2.5, 0], [2.1, -0.5], [1.5, -0.34]];

export function dinotank(u) {
  const { make } = u, arm = Boolean(u.forearm);
  const root = node(u.travel), hull = node(root), head = node(root), tail = node(root), neck = node(root), crest = node(root);
  const jaw = node(head, 0, -0.25, 0.04);
  (jaw.name = 'Jaw'), (head.name = 'Head'), (tail.name = 'Tail');
  const kind = SPECIES[u.station]({ make, head, jaw, neck, tail, crest, groom: u.pilot?.char === 'groom' });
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
    const t = track(make, root, s, kind.claws, u.split);
    treads.push(t), guns.push(gun(make, root)), (guns.at(-1).name = 'Gun ' + (s > 0 ? 1 : 0));
    for (const z of [-1.28, 1.28]) for (const c of [0x57faff, 0xfff1cb]) {
      const m = new T.Mesh(spike, new T.MeshBasicMaterial({ color: c }));
      m.scale.set(c === 0x57faff ? 0.56 : 0.32, 1, c === 0x57faff ? 0.56 : 0.32), m.position.set(0, -1, z), (m.rotation.x = Math.PI);
      t.add(m), jets.push(m);
    }
  }
  const big = arm ? 1 : kind.haunch;
  return {
    ...kind, root, head, jaw, treads, hull, tail, neck, guns, jets, hatch, crest,
    // drawn looking in from the side: across it's up from the rail, and up it's along the limb
    haunch: big && ((f, sign) => {
      const way = arm ? 1 : -1, to = (list) => list.map(([a, b]) => [sign * way * a * big, b * big]);
      f.on(0, at(sign * (arm ? 0.02 : 0.24), 0, 0, 0, (sign * Math.PI) / 2));
      f.plate(to(HAUNCH), 0, arm ? 0.5 : 0.3, SCALES, TRIM, 0.8).plate(to(THIGH), arm ? 0.46 : 0.28, 0.2, PALE, GOLD, 0.76).on(0);
    }),
  };
}
