// What the new ones in level 3's last fight look like (docs/level-3-gunfight.md, “Who's on it”), made of the same as the rest of the cult and with the same hands (cultists.js KIT): pure black, one light, and pale blue where they
// come apart. You've got to be able to tell who's who by the outline of them: the Usher's tails, the Pallbearer's hat, the Glutton's belly, the Couple's hands. How they move is foeposes.js. Design Claude's, NOT approved.
import * as THREE from 'three';
import { KIT, MAKE, SMOKE } from './cultists.js';
import { BASE } from './implode.js';

const { V, loft, drips, light, head, arm, leg, put, group, beads, strip, M } = KIT;
const down = (s, r = 0.085) => arm(V(s * 0.27, 1.62, 0), V(s * 0.42, 1.27, -0.02), V(s * 0.4, 0.93, 0.12), r, 0.33, { curl: 0.5, palm: V(-s, 0, 0.2) });
// a flat bit of cloth, hanging: [x, y, z, half as wide] down it
const tail = (list, thick = 0.03, fade = null) => loft(list.map(([x, y, z]) => V(x, y, z)), list.map(([, , , w]) => [w, thick]), 5, M.dark, { fade: fade ?? list.map((_, i) => 0.75 * (i / (list.length - 1)) ** 2) });

// Upright, narrow, in tails, with a flower in its buttonhole
function usher() {
  const g = group(
    leg(V(-0.13, 1, 0), V(-0.18, 0.54, 0.06), V(-0.17, 0.07, -0.05), 0.085),
    leg(V(0.13, 1, 0), V(0.19, 0.54, 0.05), V(0.18, 0.07, -0.04), 0.085),
    loft([V(0, 0.94, 0), V(0, 1.14, 0.01), V(0, 1.4, 0.02), V(0, 1.6, 0.01), V(0, 1.74, 0)], [[0.17, 0.13], [0.13, 0.1], [0.22, 0.14], [0.28, 0.14], [0.08, 0.08]], 7, M.dark, { rough: 0.05 }),
    loft([V(0, 1.7, 0), V(0, 1.86, 0.03)], [0.07, 0.065], 5, M.dark),
    put(head(3, 0.42), 0, 2, 0.02, 0.04),
    down(-1), down(1),
    drips(V(0, 1.72, 0.01), 0.1, 0.2, 0.1, 9, M.ice, 0.7, 0.8),
  );
  for (const s of [-1, 1]) {
    // the tails of its coat, and the front of it cut away
    g.add(tail([[s * 0.1, 1.15, -0.1, 0.12], [s * 0.13, 0.86, -0.2, 0.13], [s * 0.16, 0.5, -0.3, 0.1], [s * 0.18, 0.2, -0.34, 0.03]]));
    g.add(loft([V(s * 0.06, 1.62, 0.13), V(s * 0.13, 1.4, 0.17), V(s * 0.05, 1.16, 0.13)], [[0.02, 0.02], [0.05, 0.015], [0.015, 0.02]], 4, M.ice));
  }
  g.add(beads(V(-0.17, 1.52, 0.16), 0.045, 6, 0.03));
  return g;
}
// Broad, bent over, in a tall hat, with its hands out for the lid
function pallbearer() {
  const g = group(
    leg(V(-0.2, 0.98, -0.04), V(-0.31, 0.52, 0.12), V(-0.3, 0.08, -0.08), 0.13),
    leg(V(0.2, 0.98, -0.04), V(0.32, 0.52, 0.1), V(0.32, 0.08, -0.1), 0.13),
    loft([V(0, 0.9, -0.06), V(0, 1.12, -0.02), V(0, 1.36, 0.03), V(0, 1.54, 0.06), V(0, 1.64, 0.12)], [[0.27, 0.2], [0.24, 0.18], [0.36, 0.23], [0.42, 0.22], [0.13, 0.12]], 7, M.dark, { rough: 0.08 }),
    put(head(1, 0.44), 0, 1.72, 0.16, 0.14),
    arm(V(-0.4, 1.5, 0.08), V(-0.58, 1.16, 0.3), V(-0.42, 1.18, 0.62), 0.11, 0.4, { curl: 1.2, dir: V(0.2, 0.5, 0.8), palm: V(0, 0.2, -1) }),
    arm(V(0.4, 1.5, 0.08), V(0.58, 1.16, 0.3), V(0.42, 1.18, 0.62), 0.11, 0.4, { curl: 1.2, dir: V(-0.2, 0.5, 0.8), palm: V(0, 0.2, -1) }),
    // the hat, and the ribbon off the back of it
    loft([V(0, 2.02, 0.02), V(0, 2.05, 0.02)], [0.3, 0.29], 10, M.dark), loft([V(0, 2.04, 0.02), V(0, 2.2, 0), V(0, 2.42, -0.02)], [0.19, 0.185, 0.21], 9, M.dark, { rough: 0.04 }),
    loft([V(0, 2.07, 0.02), V(0, 2.14, 0.01)], [0.2, 0.2], 9, M.ice, { cap: false }),
    strip([[V(0, 2.1, -0.18), V(1, 0, 0)], [V(0.03, 1.85, -0.32), V(1, 0, 0.1)], [V(-0.02, 1.55, -0.4), V(1, 0, -0.1)], [V(0.05, 1.25, -0.44), V(1, 0, 0.1)]], 0.16, M.veil),
  );
  for (const s of [-1, 1]) g.add(tail([[s * 0.2, 1.1, -0.14, 0.16], [s * 0.24, 0.75, -0.22, 0.17], [s * 0.28, 0.4, -0.26, 0.1]], 0.035));
  return g;
}
// What it's carrying: a coffin lid, with a slot. (On its own, 0 is the bottom of it and it faces +z)
function lid() {
  const out = (k, w = 0) => [[-0.4 + w, 0 + w], [-0.62 + w, 1.5], [-0.4 + w, 2.15 - w], [0.4 - w, 2.15 - w], [0.62 - w, 1.5], [0.4 - w, 0 + w]].map(([x, y]) => new THREE.Vector2(x * k, y));
  const sh = new THREE.Shape(out(1));
  const slot = new THREE.Path([[-0.34, 1.42], [0.34, 1.42], [0.34, 1.78], [-0.34, 1.78]].map(([x, y]) => new THREE.Vector2(x, y)));
  sh.holes.push(slot);
  const g = new THREE.Group();
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.09, bevelEnabled: false }), M.dark);
  slab.position.z = -0.045;
  g.add(slab);
  const edge = (list, r, mat = M.ice) => list.forEach(([x, y], i) => { const [a, b] = list[(i + 1) % list.length]; g.add(loft([V(x, y, 0.02), V(a, b, 0.02)], [r, r], 4, mat)); });
  edge([[-0.4, 0.02], [-0.62, 1.5], [-0.4, 2.13], [0.4, 2.13], [0.62, 1.5], [0.4, 0.02]], 0.05), edge([[-0.34, 1.42], [0.34, 1.42], [0.34, 1.78], [-0.34, 1.78]], 0.03);
  // icing, run down over the top of it; and handles
  for (const s of [-1, 1]) for (const y of [0.55, 1.1]) g.add(loft([V(s * 0.46, y - 0.12, 0.07), V(s * 0.46, y - 0.08, 0.14), V(s * 0.46, y + 0.08, 0.14), V(s * 0.46, y + 0.12, 0.07)], [0.02, 0.025, 0.025, 0.02], 4, M.ice));
  g.add(loft([V(-0.02, 0.25, 0.06), V(0, 0.55, 0.075), V(0.02, 0.85, 0.075), V(0, 1.18, 0.06)], [[0.05, 0.02], [0.1, 0.03], [0.1, 0.03], [0.05, 0.02]], 5, M.crack));
  const f = light(0.95);
  f.position.set(0, 1.6, 0.1);
  g.add(f);
  return g;
}
// Couldn't resist it. All belly, and there's light coming out of the cracks
function glutton() {
  const g = group(
    leg(V(-0.24, 0.42, 0), V(-0.34, 0.24, 0.06), V(-0.34, 0.05, 0), 0.13), leg(V(0.24, 0.42, 0), V(0.34, 0.24, 0.06), V(0.34, 0.05, 0), 0.13),
    loft([V(0, 0.24, -0.02), V(0, 0.42, 0.02), V(0, 0.76, 0.05), V(0, 1.08, 0.02), V(0, 1.3, -0.04), V(0, 1.4, -0.05)], [0.22, 0.52, 0.64, 0.54, 0.26, 0.1], 10, M.dark, { rough: 0.05 }),
    loft([V(0, 0.44, 0.02), V(0, 0.76, 0.05), V(0, 1.06, 0.02)], [0.56, 0.685, 0.58], 11, M.crack, { cap: false, uv: 4, uvv: 1.4 }),
    drips(V(0, 1.3, -0.04), 0.24, 0.56, 0.26, 13, M.ice, 0.8),
    put(head(4, 0.26), 0, 1.5, 0.02, -0.1),
    arm(V(-0.5, 1.06, 0.02), V(-0.8, 0.9, 0.1), V(-0.78, 0.6, 0.28), 0.1, 0.3, { curl: 0.7 }), arm(V(0.5, 1.06, 0.02), V(0.8, 0.9, 0.1), V(0.78, 0.6, 0.28), 0.1, 0.3, { curl: 0.7 }),
  );
  const f = light(2.3);
  f.position.set(0, 0.82, 0.62);
  g.add(f);
  return g;
}
// A gown, and its arms up for it
function soloist() {
  return group(
    loft([V(0, 0, 0), V(0, 0.16, 0), V(0, 0.6, 0), V(0, 1.05, 0), V(0, 1.3, 0), V(0, 1.42, 0)], [0.56, 0.46, 0.3, 0.2, 0.22, 0.08], 9, M.dark, { rough: 0.08, fade: [0.85, 0.45, 0, 0, 0, 0] }),
    drips(V(0, 1.36, 0), 0.12, 0.34, 0.18, 11, M.ice, 0.8), beads(V(0, 0.72, 0), 0.31, 10, 0.035),
    put(head(2, 0.42), 0, 1.66, 0.02, -0.12),
    arm(V(-0.2, 1.28, 0), V(-0.48, 1.36, 0.12), V(-0.6, 1.78, 0.2), 0.065, 0.32, { curl: 0.3, spread: 1, palm: V(0.4, 0, 1) }), arm(V(0.2, 1.28, 0), V(0.48, 1.36, 0.12), V(0.6, 1.78, 0.2), 0.065, 0.32, { curl: 0.3, spread: 1, palm: V(-0.4, 0, 1) }),
  );
}
// The two of them. e: which side the hand is that's holding the other's
const big = (e) => [
  arm(V(e * 0.56, 2.12, 0.02), V(e * 0.86, 1.72, 0.04), V(e * 1.02, 1.3, 0.12), 0.17, 0.5, { curl: 1.3, palm: V(-e, 0, 0.3) }),
  arm(V(-e * 0.56, 2.12, 0.02), V(-e * 0.9, 1.7, 0.1), V(-e * 0.8, 1.2, 0.34), 0.17, 0.56, { curl: 0.9, palm: V(e, 0, 0.3) }),
];
function him() {
  const g = group(
    leg(V(-0.27, 1.3, 0), V(-0.38, 0.7, 0.12), V(-0.36, 0.1, -0.06), 0.18), leg(V(0.27, 1.3, 0), V(0.4, 0.7, 0.1), V(0.4, 0.1, -0.1), 0.18),
    loft([V(0, 1.2, 0), V(0, 1.5, 0.01), V(0, 1.86, 0.04), V(0, 2.14, 0.02), V(0, 2.3, 0.04)], [[0.36, 0.27], [0.32, 0.24], [0.52, 0.33], [0.62, 0.31], [0.18, 0.17]], 8, M.dark, { rough: 0.07 }),
    put(head(1, 0.56), 0, 2.54, 0.02, 0.1),
    ...big(1),
    drips(V(0, 2.28, 0.03), 0.2, 0.6, 0.2, 13, M.crack, 0.6, 0.6),
  );
  for (const s of [-1, 1]) {
    // a bow tie, lapels, and the tails of it
    g.add(loft([V(0, 2.22, 0.24), V(s * 0.1, 2.24, 0.27), V(s * 0.19, 2.25, 0.25)], [[0.02, 0.03], [0.06, 0.03], [0.09, 0.025]], 4, M.ice));
    g.add(loft([V(s * 0.12, 2.12, 0.28), V(s * 0.26, 1.86, 0.36), V(s * 0.1, 1.5, 0.26)], [[0.03, 0.02], [0.1, 0.02], [0.03, 0.02]], 4, M.ice));
    g.add(tail([[s * 0.18, 1.5, -0.2, 0.2], [s * 0.24, 1, -0.32, 0.22], [s * 0.3, 0.45, -0.4, 0.1]], 0.04));
  }
  return g;
}
function her() {
  const g = group(
    loft([V(0, 0, 0), V(0, 0.2, 0), V(0, 0.75, 0), V(0, 1.3, 0), V(0, 1.6, 0.01), V(0, 1.9, 0.04), V(0, 2.14, 0.02), V(0, 2.3, 0.03)], [[0.98, 0.94], [0.86, 0.82], [0.62, 0.58], [0.38, 0.32], [0.29, 0.23], [0.45, 0.31], [0.54, 0.28], [0.15, 0.15]], 10, M.dark, { rough: 0.06, fade: [0.8, 0.4, 0, 0, 0, 0, 0, 0] }),
    drips(V(0, 1.34, 0), 0.38, 0.6, 0.28, 15, M.ice, 0.9), drips(V(0, 0.8, 0), 0.6, 0.82, 0.26, 19, M.ice, 0.9), drips(V(0, 2.2, 0.02), 0.2, 0.54, 0.16, 13, M.ice, 0.7, 0.6),
    beads(V(0, 0.1, 0), 0.94, 18, 0.06),
    put(head(2, 0.54), 0, 2.54, 0.02, 0.06),
    ...big(-1),
  );
  // the veil, off the back of her head, a long way
  for (const x of [-0.26, 0, 0.26]) g.add(strip([[V(x * 0.5, 2.95, -0.1), V(1, 0, 0)], [V(x * 0.9, 2.6, -0.42), V(1, 0, 0.1)], [V(x * 1.3, 1.9, -0.62), V(1, 0, 0)], [V(x * 1.8, 1.1, -0.85), V(1, 0, 0.1)], [V(x * 2.4, 0.35, -1.25), V(1, 0.1, 0)]], 0.42, M.veil));
  g.add(beads(V(0, 2.94, -0.06), 0.24, 9, 0.045));
  return g;
}

// Tall, and thin, and under a veil; a halo of light behind its head; and one long arm out to whoever it's looking after
function chaperone() {
  const g = group(
    loft([V(0, 0, 0), V(0, 0.2, 0), V(0, 0.9, 0), V(0, 1.5, 0), V(0, 1.9, 0.02), V(0, 2.12, 0.01), V(0, 2.22, 0)], [0.5, 0.42, 0.27, 0.17, 0.26, 0.24, 0.08], 9, M.dark, { rough: 0.06, fade: [0.8, 0.35, 0, 0, 0, 0, 0] }),
    drips(V(0, 2.12, 0), 0.14, 0.36, 0.3, 13, M.ice, 0.8), beads(V(0, 1.5, 0), 0.19, 10, 0.03),
    put(head(2, 0.44), 0, 2.44, 0.02, 0.02),
    arm(V(-0.24, 2, 0.02), V(-0.42, 1.9, 0.5), V(-0.34, 2.02, 1.02), 0.065, 0.42, { curl: 0.15, spread: 1, palm: V(0, -1, 0.2) }), arm(V(0.24, 2, 0.02), V(0.42, 1.9, 0.5), V(0.34, 2.02, 1.02), 0.065, 0.42, { curl: 0.15, spread: 1, palm: V(0, -1, 0.2) }),
  );
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.03, 5, 22), M.ice);
  halo.position.set(0, 2.5, -0.2), g.add(halo);
  for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283; g.add(loft([V(Math.sin(a) * 0.56, 2.5 + Math.cos(a) * 0.56, -0.2), V(Math.sin(a) * 0.76, 2.5 + Math.cos(a) * 0.76, -0.22)], [0.025, 0.005], 4, M.ice)); }
  for (const x of [-0.2, 0.2]) g.add(strip([[V(x, 2.75, -0.08), V(1, 0, 0)], [V(x * 1.4, 2.2, -0.3), V(1, 0, 0.1)], [V(x * 1.7, 1.3, -0.4), V(1, 0, 0)], [V(x * 2.2, 0.3, -0.6), V(1, 0.1, 0)]], 0.3, M.veil));
  return g;
}
// No feet: it stops at the knees, in rags. And a long pole, with a flame on the end of it
function candle() {
  const g = group(
    loft([V(0, 0.42, -0.08), V(0, 0.62, -0.03), V(0, 1, 0), V(0, 1.34, 0.02), V(0, 1.6, 0.01), V(0, 1.7, 0)], [0.36, 0.3, 0.17, 0.23, 0.26, 0.08], 8, M.dark, { rough: 0.1, fade: [0.95, 0.5, 0, 0, 0, 0] }),
    drips(V(0, 0.66, -0.02), 0.28, 0.4, 0.4, 13, M.ice, 0.9), drips(V(0, 1.6, 0), 0.1, 0.3, 0.16, 9, M.ice, 0.7),
    put(head(3, 0.4), 0, 1.96, 0.02, 0.05),
    arm(V(-0.27, 1.5, 0), V(-0.5, 1.28, 0.2), V(-0.4, 1.36, 0.52), 0.07, 0.34, { curl: 1.3, palm: V(0, 0, -1) }), arm(V(0.27, 1.5, 0), V(0.5, 1.2, 0.12), V(0.46, 0.98, 0.42), 0.07, 0.34, { curl: 1.2, palm: V(0, 0, -1) }),
  );
  return g;
}
// Half as wide again as anybody, bent double, with no neck; and up over its head in both hands, a church bell
function bell() {
  const g = group(
    leg(V(-0.42, 1.1, -0.05), V(-0.66, 0.58, 0.2), V(-0.62, 0.1, -0.08), 0.24), leg(V(0.42, 1.1, -0.05), V(0.66, 0.58, 0.18), V(0.64, 0.1, -0.1), 0.24),
    loft([V(0, 0.95, -0.1), V(0, 1.2, -0.06), V(0, 1.6, 0.08), V(0, 1.95, 0.2), V(0, 2.12, 0.34)], [[0.5, 0.38], [0.5, 0.4], [0.76, 0.5], [0.84, 0.46], [0.3, 0.24]], 9, M.dark, { rough: 0.1 }),
    drips(V(0, 1.95, 0.2), 0.5, 0.86, 0.34, 17, M.ice, 0.8, 0.6), drips(V(0, 1.2, -0.06), 0.4, 0.56, 0.3, 11, M.crack, 0.7, 0.8),
    put(head(1, 0.5), 0, 2.04, 0.56, 0.3),
    arm(V(-0.78, 1.9, 0.15), V(-1.05, 2.3, 0.3), V(-0.55, 2.72, 0.2), 0.2, 0.55, { curl: 0.9, dir: V(0.4, 1, 0), palm: V(1, 0, 0) }), arm(V(0.78, 1.9, 0.15), V(1.05, 2.3, 0.3), V(0.55, 2.72, 0.2), 0.2, 0.55, { curl: 0.9, dir: V(-0.4, 1, 0), palm: V(-1, 0, 0) }),
  );
  return g;
}
// (what it's carrying: the bell itself. 0 is the top of it)
function knell() {
  return group(
    loft([V(0, 0.02, 0), V(0, -0.08, 0), V(0, -0.34, 0), V(0, -0.8, 0), V(0, -1.08, 0), V(0, -1.2, 0)], [0.16, 0.38, 0.5, 0.6, 0.78, 0.92], 12, M.dark, { cap: false }),
    loft([V(0, -1.1, 0), V(0, -1.2, 0)], [0.84, 0.95], 12, M.ice, { cap: false }), loft([V(0, -0.34, 0), V(0, -0.4, 0)], [0.52, 0.53], 12, M.ice, { cap: false }), loft([V(0, -0.78, 0), V(0, -0.84, 0)], [0.61, 0.63], 12, M.crack, { cap: false }),
    loft([V(0, -0.9, 0), V(0, -1.26, 0)], [0.05, 0.17], 6, M.ice),
  );
}

Object.assign(MAKE, { usher, pallbearer, lid, glutton, soloist, him, her, chaperone, candle, bell, knell });
Object.assign(SMOKE, { usher: 8, pallbearer: 9, lid: 2, glutton: 9, soloist: 8, him: 12, her: 14, chaperone: 9, candle: 10, bell: 14, knell: 3 });
Object.assign(BASE, { usher: [0, 1, 0], pallbearer: [0, 0.98, 0], lid: [0, 0, 0], glutton: [0, 0.42, 0], soloist: [0, 0.2, 0], him: [0, 1.3, 0], her: [0, 0.6, 0], chaperone: [0, 0.8, 0], candle: [0, 1, 0], bell: [0, 1.1, 0], knell: [0, -0.6, 0] });
// Where each of them bends, for troupe.js: m up its hips are, and its neck
export const JOINTS = { usher: [1, 1.78], pallbearer: [0.98, 1.6], lid: [-9, 99], glutton: [0.3, 1.4], soloist: [0.3, 1.42], him: [1.3, 2.3], her: [1.35, 2.3], chaperone: [0.9, 2.26], candle: [0.8, 1.74], bell: [1.1, 2.6], knell: [-9, 99], watcher: [-9, 99], carver: [1.75, 3.9], starer: [2.4, 4.7], choirmaster: [0.6, 4.05] };
