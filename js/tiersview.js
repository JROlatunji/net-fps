// Where level 3's last fight is, drawn (docs/level-3-gunfight.md; tiers.js has what's solid): the three tiers, the Gallery, the Boom and the wreckage, out of the same station as the rest of it; the experimental module, with the
// clock on it and the plug; the hill; and the cake, coming down over the top of all of it. And, if you're too slow, where it lands. decksview.js has it. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castModel } from './cast.js';
import { Doom } from './doom.js';
import { W } from './homeward.js';
import { Rescue } from './rescue.js';
import { Haul } from './haul.js';
import { BOOM, D, SHORT } from './doomed.js';
import { BURNS, BURN_GATES, BLOCKS, COLUMNS, COLUMN_GATES, COVER_GATES, CRATES, FLIGHTS, HIGH, HILL, ISLES, LANDINGS, LOW, MODULE, ORGANS, PLUG, ROOFS, SMASHED, STEP, STEPS, TABLE, TALL, TIERS, TUNNEL, VEILS, WALKS, WALK_END, WALK_GATES, WRECKS, Z } from './tiers.js';
import { U as VURST } from './vurst.js';
import { BigModule, FRONT, SEAT } from './bigmodule.js';
import { T as RULES } from './gunfight.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
// What a veil's made of, wherever there's some of it: across the way up, and round Vurst (vurstview.js), so you can see it's the same. s: along it; y: up it, m; low: 1 at the hem, 0 at the top
export const VEIL = `const vec3 TINT = vec3(.42, .8, 1.);
  float veil(float s, float y, float low, float time) { float fold = .5 + .5 * sin(s * 2.6 + sin(s * .9 + time * .5) * 1.6 + y * .19); float lace = step(.86, sin(s * 9.) * sin(y * 9. + sin(s * 2.) * .7)); return .07 + .2 * fold * fold + .16 * lace * low; }`;
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const VIOLET = 0xb65cff;
const FIRE = 0xff7a20;
const GHRILL = 4.8; // m up she is (bosses.js)
const floorOf = (z) => TIERS.findLast((t) => z >= t[2])[4];

// What never moves. box, beam, can, tone: decksview.js still()'s, and list what they put things on
export function tiersLook(view, { box, beam, can, tone: plain, list }) {
  // (brighter than the rest of the station: you've got to be able to see what's a step and what's behind it, with all that going on)
  const tone = (k, kind = 0) => plain(k * 1.75, kind);
  const { L } = view;
  const S = 4;
  const U = TUNNEL;
  TIERS.forEach(([x0, x1, z0, z1, y], n) => {
    const hole = [n ? z0 : U.down, n ? U.up : z1]; // (the tunnel's: nothing there)
    const inHole = (a, b, c, d) => n < 2 && b > U.x0 + 0.01 && a < U.x1 - 0.01 && d > hole[0] + 0.01 && c < hole[1] - 0.01;
    const plate = (a, b, c, d) => { const id = a * 31 + c * 17 + n; box(a, b, y - 0.5, y - 0.012 * Math.floor(3 * some(id, 1)), Z(d), Z(c), tone(0.8 + 0.5 * some(id, 2), 4)); };
    for (let x = x0; x < x1 - 0.1; x += S) for (let z = z0; z < z1 - 0.1; z += S) {
      const [b, d] = [Math.min(x1, x + S), Math.min(z1, z + S)];
      if (!inHole(x, b, z, d)) { plate(x, b, z, d); continue; }
      if (x < U.x0) plate(x, U.x0, z, d);
      if (b > U.x1) plate(U.x1, b, z, d);
      const [a, e] = [Math.max(x, U.x0), Math.min(b, U.x1)];
      if (z < hole[0]) plate(a, e, z, hole[0]);
      if (d > hole[1]) plate(a, e, hole[1], d);
    }
    if (n < 2) box(x0 + 0.2, U.x0 - 0.1, n ? -1 : -1.2, y - 0.5, Z(z1) + 0.2, Z(z0) - 0.15, tone(0.55)), box(U.x1 + 0.1, x1 - 0.2, n ? -1 : -1.2, y - 0.5, Z(z1) + 0.2, Z(z0) - 0.15, tone(0.55));
    else box(x0 + 0.2, x1 - 0.2, -1, y - 0.5, Z(z1) + 0.2, Z(z0) - 0.15, tone(0.55));
    // the front of it: like icing round the side of a cake, only it's pipes and plates. And a pale line along the top, so you can see it's a step
    if (n) {
      for (let x = x0; x < x1 - 0.1; x += 2) { if (FLIGHTS.some(([a, b, m]) => m === n - 1 && x + 2 > a && x < b) || (n === 1 && x + 2 > U.x0 && x < U.x1)) continue; const id = x * 13 + n; box(x + 0.05, x + 1.95, y - 1.9, y - 0.22, Z(z0) - 0.02, Z(z0) + 0.06 + 0.1 * some(id, 1), tone(0.45 + 0.35 * some(id, 2))); if (some(id, 3) > 0.6) beam([x + 1, y - 1.9, Z(z0) + 0.2], [x + 1, y - 0.3, Z(z0) + 0.2], 0.12, tone(0.9)); }
      box(x0, x1, y - 0.2, y + 0.005, Z(z0) - 0.02, Z(z0) + 0.1, tone(1.6));
    }
    // (the edge of it, torn)
    for (const [w, at] of [[z1 - z0, (s) => [x0, Z(z0 + s)]], [z1 - z0, (s) => [x1, Z(z0 + s)]]]) for (let s = 0.4; s < w; s += 1.2) {
      const id = s * 7 + w + n * 5 + at(0)[0];
      const [x, z] = at(s);
      beam([x, y - 0.3, z], [x + 0.7 * (some(id, 4) - 0.5), y - 0.4 - 0.4 - 1.8 * some(id, 3) ** 2, z + 0.7 * (some(id, 5) - 0.5)], 0.08 + 0.34 * some(id, 6), tone(0.3 + 0.6 * some(id, 7)));
    }
    box(x0 - 0.05, x0 + 0.12, y - 0.1, y + 0.02, Z(z1), Z(z0), tone(1.4)), box(x1 - 0.12, x1 + 0.05, y - 0.1, y + 0.02, Z(z1), Z(z0), tone(1.4));
  });
  // up from one to the next
  for (const [x0, x1, n] of FLIGHTS) for (let k = 0; k < STEPS; k++) { const y = TIERS[n][4] + (2 * (k + 1)) / STEPS; const z = TIERS[n][3] - 5 + (5 * k) / STEPS; box(x0, x1, y - 0.2, y, Z(z + 5 / STEPS), Z(z), tone(k % 2 ? 0.9 : 1.1, 4)), box(x0, x1, y - 0.05, y + 0.006, Z(z + 0.07), Z(z), tone(1.7)), box(x0 + 0.1, x1 - 0.1, TIERS[n][4], y - 0.2, Z(z + 5 / STEPS), Z(z) - 0.1, tone(0.45)); }
  // to hide behind. (The low ones at the bottom go: they're below, one at a time)
  const crate = ([x0, x1, z0, z1], h, put = box) => {
    const y = floorOf(z0);
    const id = x0 * 13 + z0 * 7;
    put(x0, x1, y, y + h - 0.1, Z(z1), Z(z0), tone(0.5 + 0.25 * some(id, 1))), put(x0 - 0.06, x1 + 0.06, y + h - 0.1, y + h, Z(z1) - 0.06, Z(z0) + 0.06, tone(1.4));
    for (const z of [z0 + 0.25, z1 - 0.25]) put(x0 - 0.03, x1 + 0.03, y + h * 0.45, y + h * 0.45 + 0.12, Z(z) - 0.03, Z(z) + 0.03, tone(0.35));
    for (let x = x0 + 0.5; x < x1 - 0.3; x += 1) put(x - 0.06, x + 0.06, y + 0.05, y + h - 0.12, Z(z0) - 0.02, Z(z0) + 0.04, tone(0.3));
  };
  // What each of them is depends on where it is: pews in the chapel, crates in the catering, tables further up; and columns either side of the aisle
  const pew = ([x0, x1, z0, z1]) => {
    const y = floorOf(z0);
    const id = x0 * 13 + z0 * 7;
    box(x0, x1, y + 0.42, y + 0.54, Z(z1), Z(z0), tone(0.8, 4)), box(x0, x1, y + 0.42, y + LOW, Z(z1), Z(z1) + 0.16, tone(0.6 + 0.2 * some(id, 1), 4)), box(x0 - 0.05, x1 + 0.05, y + LOW - 0.1, y + LOW, Z(z1) - 0.05, Z(z1) + 0.22, tone(1.45));
    for (const x of [x0, x1 - 0.16]) box(x, x + 0.16, y, y + LOW + 0.12, Z(z1), Z(z0), tone(0.5)), box(x - 0.03, x + 0.19, y + LOW + 0.12, y + LOW + 0.2, Z(z1) - 0.03, Z(z0) + 0.03, tone(1.3));
    for (let x = x0 + 0.7; x < x1 - 0.5; x += 0.9) if (some(x + id, 3) > 0.3) box(x, x + 0.34, y + 0.54, y + 0.62, Z(z1) + 0.25, Z(z1) + 0.6, tone(1.2));
  };
  // (a long table, with a cloth of icing run down over it, and what's left on it)
  const table = ([x0, x1, z0, z1], h = LOW) => {
    const y = floorOf(z0);
    box(x0 + 0.15, x1 - 0.15, y, y + h - 0.14, Z(z1) + 0.12, Z(z0) - 0.12, tone(0.5)), box(x0, x1, y + h - 0.14, y + h, Z(z1), Z(z0), tone(1.45));
    for (const z of [z0 - 0.02, z1 + 0.02]) for (let x = x0 + 0.15; x < x1 - 0.1; x += 0.42) { const long = 0.2 + 0.7 * some(x * 7 + z, 4); box(x - 0.17, x + 0.17, y + h - long, y + h - 0.04, Z(z) - 0.04, Z(z) + 0.04, tone(1.35)); }
  };
  const chapel = (c) => c[1] < -12.5 && c[2] < TIERS[0][3];
  const pewed = CRATES.map((c, i) => [c, i]).filter(([, i]) => i >= SMASHED + BURNS.length);
  for (const [c] of pewed) chapel(c) ? pew(c) : c[2] > TIERS[1][2] && c[2] < TIERS[2][2] ? table(c) : crate(c, LOW);
  BLOCKS.forEach((c, i) => {
    const [x0, x1, z0, z1] = c;
    const y = floorOf(z0);
    // (the chapel's wall, with its windows out; the aisle's columns; and stacks of whatever came with the catering)
    crate(c, TALL);
  });
  // the porch, and the catering stacks: solid, with a top to get up on, and steps up one end
  ROOFS.forEach(([x0, x1, z0, z1], n) => {
    if (n) for (let x = x0; x < x1 - 0.1; x += 3.2) for (const [y0, y1] of [[0, 1.48], [1.52, HIGH]]) { const id = x * 5 + y0; box(x + 0.05, x + 3.15, y0, y1, Z(z1), Z(z0), tone(0.45 + 0.4 * some(id, 1))); for (const z of [z0 - 0.02, z1 + 0.02]) for (let q = x + 0.4; q < x + 3; q += 0.42) box(q, q + 0.12, y0 + 0.12, y1 - 0.12, Z(z) - 0.03, Z(z) + 0.03, tone(0.32)); }
    else { box(x0, x1, 0, HIGH - 0.2, Z(z1) + 0.2, Z(z0) - 0.2, tone(0.42)); for (let x = x0 + 0.4; x < x1; x += 2.6) for (const z of [z0 + 0.1, z1 - 0.1]) can([x, 0, Z(z)], [x, HIGH - 0.2, Z(z)], 0.22, 1.1); for (let x = x0 + 1.7; x < x1 - 1; x += 2.6) box(x - 0.45, x + 0.45, 0.5, 2.3, Z(z0) - 0.02, Z(z0) + 0.05, tone(1, 1)); }
    box(x0 - 0.1, x1 + 0.1, HIGH - 0.2, HIGH, Z(z1) - 0.1, Z(z0) + 0.1, tone(1, 4)), box(x0 - 0.12, x1 + 0.12, HIGH - 0.1, HIGH + 0.015, Z(z0) - 0.04, Z(z0) + 0.14, tone(1.7)), box(x0 - 0.12, x1 + 0.12, HIGH - 0.1, HIGH + 0.015, Z(z1) - 0.14, Z(z1) + 0.04, tone(1.7));
    for (let k = 0; k < STEPS; k++) { const a = x0 - 4.4 + 0.44 * k; const y = (HIGH * (k + 1)) / STEPS; box(a, a + 0.44, 0, y - 0.05, Z(z1) + 0.05, Z(z0) - 0.05, tone(0.5)), box(a, a + 0.44, y - 0.06, y, Z(z1), Z(z0), tone(k % 2 ? 1 : 1.3, 4)); }
    view.lamp(V((x0 + x1) / 2, HIGH + 1, Z((z0 + z1) / 2)), n ? 0xffc070 : L.look.neon, 11, 1.7);
  });
  // the top table: long enough for everybody who isn't coming
  { const [x0, x1, z0, z1] = TABLE; table(TABLE); for (let k = 0; k < 9; k++) { const x = x0 + 0.9 + k * 0.88; if (some(k, 3) > 0.25) can([x, 2 + LOW, Z(z0 + 0.7)], [x, 2 + LOW + 0.14, Z(z0 + 0.7)], 0.24, 1.6); } void x1, z1; view.lamp(V(0, 6, Z(46.4)), 0xffd9a0, 13, 1.6); }
  // the organ, in two halves: all pipes
  for (const [x0, x1, z0, z1] of ORGANS) {
    box(x0, x1, 4, 4 + HIGH, Z(z1), Z(z0), tone(0.4)), box(x0 - 0.08, x1 + 0.08, 4 + HIGH - 0.14, 4 + HIGH, Z(z1) - 0.08, Z(z0) + 0.08, tone(1.4));
    const [face, out] = x0 < 0 ? [x1, x0 + 0.5] : [x0, x1 - 0.5];
    for (let z = z0 + 0.35, k = 0; z < z1 - 0.2; z += 0.5, k++) can([face, 4.1, Z(z)], [face, 6.8, Z(z)], 0.17, 1.25), can([out, 7, Z(z)], [out, 8.6 + 2.6 * Math.abs(Math.sin(k * 0.5)), Z(z)], 0.2, 1.3);
  }
  // the tunnel: its floor, its sides, its roof, and a light at each end of it
  box(U.x0, U.x1, U.y - 0.4, U.y, Z(U.open), Z(U.flat), tone(0.7, 4));
  for (const x of [U.x0, U.x1]) box(x - 0.12, x + 0.12, U.y - 0.3, 0.02, Z(TIERS[0][3]), Z(U.down), tone(0.6)), box(x - 0.12, x + 0.12, U.y - 0.3, 2.02, Z(U.up), Z(TIERS[0][3]), tone(0.6)), box(x - 0.14, x + 0.14, 1.94, 2.03, Z(U.up), Z(U.open), tone(1.6)), box(x - 0.14, x + 0.14, -0.05, 0.03, Z(TIERS[0][3]), Z(U.down), tone(1.6));
  box(U.x0, U.x1, 1.7, 1.99, Z(U.open), Z(TIERS[0][3]), tone(0.8, 4)), box(U.x0, U.x1, 1.6, 2.02, Z(TIERS[0][3]) - 0.05, Z(TIERS[0][3]) + 0.12, tone(1.7)), box(U.x0, U.x1, 1.6, 2.02, Z(U.open) - 0.1, Z(U.open) + 0.05, tone(1.6));
  for (let k = 0; k < 4; k++) { const y = (U.y * k) / 4; const z = U.down + ((U.flat - U.down) * k) / 4; box(U.x0, U.x1, U.y - 0.2, y - 0.01, Z(z + 0.5), Z(z), tone(k % 2 ? 0.9 : 1.1, 4)); }
  for (let k = 0; k < 11; k++) { const y = U.y + ((2 - U.y) * (k + 1)) / 11; const z = U.open + ((U.up - U.open) * k) / 11; box(U.x0, U.x1, U.y - 0.2, y, Z(z + (U.up - U.open) / 11), Z(z), tone(k % 2 ? 0.9 : 1.1, 4)), box(U.x0, U.x1, y - 0.05, y + 0.006, Z(z + 0.07), Z(z), tone(1.6)); }
  view.lamp(V(0, 1.1, Z(28)), 0xffa040, 8, 1.8), view.lamp(V(0, 2.4, Z(32.2)), 0xffa040, 8, 1.4);
  // what the stairs at the ends of the bottom tier come up on to
  for (const [x0, x1, z0, z1, y] of LANDINGS) {
    for (let x = x0; x < x1 - 0.1; x += 2.6) for (let z = z0; z < z1 - 0.1; z += 2.75) box(x, Math.min(x1, x + 2.6), y - 0.5, y - 0.01 * Math.floor(3 * some(x + z)), Z(Math.min(z1, z + 2.75)), Z(z), tone(0.85 + 0.4 * some(x * 3 + z, 2), 4));
    box(x0 + 0.2, x1 - 0.2, -1, y - 0.5, Z(z1) + 0.2, Z(z0) - 0.1, tone(0.5)), box(x0, x1, y - 0.14, y + 0.02, Z(z1) - 0.06, Z(z1) + 0.06, tone(1.5));
    const out = x0 < 0 ? x0 : x1; box(out - 0.07, out + 0.07, y - 0.14, y + 0.02, Z(z1), Z(z0), tone(1.5));
    view.lamp(V((x0 + x1) / 2, y + 1.6, Z(z1 - 1.5)), 0xffc070, 10, 1.8);
  }
  // the steps up the far end of the walkways. (The walkways themselves come down, a length at a time: they're below)
  for (const x0 of WALKS.length ? [WALKS[0][0], WALKS[3][0]] : []) for (let k = 0; k < STEPS; k++) { const y = (HIGH * (STEPS - k)) / STEPS; const z = WALK_END + 0.42 * k; box(x0, x0 + 3, 0, y - 0.05, Z(z + 0.42), Z(z), tone(0.5)), box(x0, x0 + 3, y - 0.06, y, Z(z + 0.42), Z(z), tone(k % 2 ? 1 : 1.3, 4)); }
  // What goes, when Vurst goes through it: each of them a thing of its own
  const alone = (make) => { const from = list.length; make(); return list.splice(from); };
  view.crates = [
    // (pews on the chapel's side, and crates on the other)
    ...CRATES.slice(0, SMASHED).map((c) => alone(() => (c[1] < -8 && c[1] - c[0] > 2 ? pew(c) : crate(c, LOW)))),
    ...WALKS.map(([x0, x1, z0, z1]) => alone(() => {
      for (let z = z0; z < z1 - 0.1; z += 1.5) box(x0, x1, HIGH - 0.35, HIGH - 0.01 * Math.floor(3 * some(z + x0)), Z(Math.min(z1, z + 1.46)), Z(z), tone(0.9 + 0.4 * some(z * 3 + x0, 2), 4));
      for (const x of [x0, x1 - 0.4]) box(x, x + 0.4, 0, HIGH - 0.35, Z(z0 + 2.45), Z(z0 + 2.05), tone(0.8)), beam([x + 0.2, 1.2, Z(z0 + 2.25)], [x + 0.2, HIGH - 0.3, Z(z0 + 0.7)], 0.14, tone(0.7)), beam([x + 0.2, 1.2, Z(z0 + 2.25)], [x + 0.2, HIGH - 0.3, Z(z0 + 3.8)], 0.14, tone(0.7));
      for (const x of [x0, x1]) box(x - 0.07, x + 0.07, HIGH - 0.14, HIGH + 0.02, Z(z1), Z(z0), tone(1.7));
    })),
    // the pillars: all there is left when he's come down
    ...COLUMNS.map(([x0, x1, z0, z1], i) => alone(() => {
      const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
      for (let y = 0.6; y < 5.1; y += 1.55) { const w = 1.02 + 0.06 * some(y + i, 2); box(x - w, x + w, y, y + 1.5, Z(z) - w, Z(z) + w, tone(0.95 + 0.25 * some(y + i, 1))), box(x - w + 0.2, x + w - 0.2, y, y + 1.52, Z(z) - w - 0.08, Z(z) + w + 0.08, tone(1.2)), box(x - w - 0.08, x + w + 0.08, y, y + 1.52, Z(z) - w + 0.2, Z(z) + w - 0.2, tone(1.2)); }
      box(x0, x1, 0, 0.6, Z(z1), Z(z0), tone(1.25)), box(x0, x1, 5.15, 5.7, Z(z1), Z(z0), tone(1.5));
    })),
    // and what there is on the middle tier, till Fûtlong's looked at it
    ...BURNS.map((c) => alone(() => (chapel(c) ? pew(c) : table(c)))),
  ];
  // What's floating off either side: whole pieces of the station, torn off. Lit along the edges, so you can see where you're coming down; and a strip of light on the near one, on the way
  for (const [i, { e, y, box: [x0, x1, z0, z1], wall, low, step, spots }] of ISLES.entries()) {
    for (let x = x0; x < x1 - 0.1; x += 2.5) for (let z = z0; z < z1 - 0.1; z += 2.5) box(x, x + 2.5, y - 0.4, y - 0.01 * Math.floor(3 * some(x + z)), Z(z + 2.5), Z(z), tone(0.75 + 0.4 * some(x * 3 + z, 2), 4));
    for (const [a, b, c, d] of [[x0 - 0.1, x0 + 0.1, z0, z1], [x1 - 0.1, x1 + 0.1, z0, z1], [x0, x1, z0 - 0.1, z0 + 0.1], [x0, x1, z1 - 0.1, z1 + 0.1]]) box(a, b, y - 0.35, y + 0.03, Z(d), Z(c), tone(1.8));
    for (let z = wall[2]; z < wall[3] - 0.1; z += 1.3) box(wall[0], wall[1], y, y + TALL - 0.3 * some(z + i, 7), Z(Math.min(wall[3], z + 1.26)), Z(z), tone(0.65 + 0.35 * some(z, 8), 4));
    for (const h of [0.1, 1.3]) box(wall[0] - 0.05, wall[1] + 0.05, y + h, y + h + 0.1, Z(wall[3]), Z(wall[2]), tone(1.4));
    for (const [a, b, c, d, h = LOW] of [...low, [...step, STEP]]) box(a, b, y, y + h - 0.1, Z(d), Z(c), tone(0.6)), box(a - 0.05, b + 0.05, y + h - 0.1, y + h, Z(d) - 0.05, Z(c) + 0.05, tone(1.4));
    const [cx, cz] = [(x0 + x1) / 2, (z0 + z1) / 2];
    can([cx - 4, y - 2.2, Z(cz - 1)], [cx + 4, y - 2.6, Z(cz + 1)], 2, 0.75);
    for (let k = 0; k < 9; k++) beam([cx + 8 * (some(i + k, 1) - 0.5), y - 0.5, Z(cz + 8 * (some(i + k, 2) - 0.5))], [cx + 13 * (some(i + k, 3) - 0.5), y - 3 - 4 * some(i + k, 4), Z(cz + 13 * (some(i + k, 5) - 0.5))], 0.14 + 0.24 * some(k, 6), tone(0.5 + 0.5 * some(k, 7)));
    const near = e < 0 ? x1 - 0.6 : x0 + 0.6;
    view.lamp(V(near, y + 0.8, Z(z0 + 1.4)), 0xffc070, 9, 2.4), view.lamp(V(cx, y + 2.4, Z(cz)), L.look.neon, 13, 2.2), view.lamp(V(spots[1][0], y + 1.6, Z(z1 - 1.5)), L.look.neon, 8, 1.1);
  }
  // wreckage, drifting (so it says: it doesn't move, or what stands on it would have to)
  WRECKS.forEach(([x0, x1, z0, z1, y], i) => {
    const [x, z] = [(x0 + x1) / 2, (z0 + z1) / 2];
    box(x0, x1, y - 0.7, y, Z(z1), Z(z0), tone(0.9, 4)), box(x0 - 0.05, x1 + 0.05, y - 0.14, y + 0.01, Z(z1) - 0.05, Z(z0) + 0.05, tone(1.5));
    can([x - 2.6, y - 2.2, Z(z)], [x + 2.4, y - 2.6, Z(z + 1)], 1.5, 0.8);
    for (let k = 0; k < 7; k++) beam([x + 3 * (some(i + k, 1) - 0.5), y - 0.6, Z(z + 3 * (some(i + k, 2) - 0.5))], [x + 7 * (some(i + k, 3) - 0.5), y - 2 - 2.5 * some(i + k, 4), Z(z + 7 * (some(i + k, 5) - 0.5))], 0.12 + 0.2 * some(k, 6), tone(0.5 + 0.5 * some(k, 7)));
    view.lamp(V(x, y + 1.6, Z(z)), L.look.neon, 8, 1.6);
  });
  // (the module's bigmodule.js.) The length of the station that it's on the end of
  can([-28, 1, Z(MODULE.z0 + 27)], [28, 1, Z(MODULE.z0 + 27)], 3.6, 0.8);
  // what it's all stood on; and solar wings, a long way out
  can([-37, -8, Z(13)], [37, -8, Z(13)], 5.5, 0.8), can([-29, -7, Z(39)], [29, -7, Z(39)], 5, 0.75), can([0, -8, Z(-6)], [0, -8, Z(68)], 5, 0.7);
  for (const e of [-1, 1]) for (const z of [10, 37, 62]) {
    beam([e * 21, -9, Z(z)], [e * 74, 4, Z(z)], 0.5, tone(0.7));
    list.push([new THREE.Matrix4().compose(V(e * 92, 8 + 5 * some(z, 8), Z(z)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.9, 0, e * 0.22)), V(36, 9, 0.12)), tone(1, 2)]);
  }
  // light: along the edges of each tier, and up the sides of the steps
  for (const [x0, x1, z0, z1, y] of TIERS) for (const x of [x0 + 1, x1 - 1]) for (const z of [z0 + 2, (z0 + z1) / 2, z1 - 2]) view.lamp(V(x, y + 1.4, Z(z)), L.look.neon, 13, 1.7).burn = x + z * 3;
  for (const [z, y] of [[4, 0], [14, 0], [23, 0], [33, 2], [44, 2], [52, 4], [61, 4]]) for (const e of [-1, 1]) view.lamp(V(e * 7, y + 3.6, Z(z)), 0x6f9fd8, 17, 0.95);
  for (const [x, z, y] of [[-22, 14, 0], [22, 14, 0], [0, 13, 0], [-17, 38, 2], [17.6, 37, 2]]) view.lamp(V(x, y + 4, Z(z)), 0x6f9fd8, 20, 0.9);
}
// And the cult's candles: up both sides of the Aisle, all the way
export function tiersCandles() {
  const at = [];
  for (let z = 1.5; z < 65; z += 1.7) for (const e of [-1, 1]) {
    const id = z * 3 + e;
    if (some(id, 9) < 0.18 || (z > 34.6 && z < 40.6)) continue;
    at.push([e * (3.6 + 0.35 * some(id, 21)), floorOf(z), Z(z + 0.6 * some(id, 22)), 0.15 + 0.42 * some(id, 24)]);
  }
  return at.filter(([x, , z]) => ![...CRATES, ...BLOCKS, ...COLUMNS, TABLE].some(([a, b, c, d]) => x > a - 0.2 && x < b + 0.2 && z < Z(c) + 0.2 && z > Z(d) - 0.2));
}

const FALLS = [...COVER_GATES, ...WALK_GATES, ...COLUMN_GATES, ...BURN_GATES]; // (what Vurst can have down, in the order `smash` says them)
const DOWN = [...CRATES.slice(0, SMASHED), ...WALKS, ...COLUMNS];
BURNS.forEach((c, n) => (DOWN[100 + n] = c)); // (Fûtlong's: gaze.js)
const view_ = (t, id) => t.view.foes?.all.get(id);
export class TiersView {
  // mesh: decksview.js still()'s: a list of blocks, as one thing
  constructor(view, mesh) {
    Object.assign(this, { view, game: view.game, own: [], t: 0, sparks: [] });
    this.root = new THREE.Group();
    view.root.add(this.root);
    this.crates = view.crates.map((l) => mesh(l));
    this.face(), this.ring(), this.veils();
    if (view.cake) this.cake = view.cake;
    this.embers();
    this.hot = [[-10, 13, Z(7)], [10, 15, Z(27)], [-7, 17, Z(49)], [7, 15, Z(62)]].map(([x, y, z]) => Object.assign(view.lamp(V(x, y, z), 0xff8a3a, 26, 1.4), { k: 0 }));
    this.root.traverse((o) => (o.userData.moves = true));
  }
  keep(o) {
    this.own.push(o);
    return o;
  }
  // The front of the module: the clock, and the plug
  face() {
    const c = (this.board = Object.assign(document.createElement('canvas'), { width: 96, height: 36 }));
    this.ink = c.getContext('2d');
    this.map = this.keep(new THREE.CanvasTexture(c));
    this.map.magFilter = this.map.minFilter = THREE.NearestFilter;
    this.map.generateMipmaps = false, (this.map.colorSpace = THREE.SRGBColorSpace);
    const board = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(7.6, 2.85)), this.keep(new THREE.MeshBasicMaterial({ map: this.map, fog: false })));
    board.position.set(0, 12.6, Z(MODULE.z0) + 0.62);
    const frame = new THREE.Mesh(this.view.L.cube, this.keep(this.game.lambert({ color: 0x39424d })));
    frame.scale.set(8.1, 3.3, 0.4), frame.position.set(0, 12.6, Z(MODULE.z0) + 0.3);
    this.root.add(frame, board);
    // where it goes in: the holster on the front, with four quarters of light round it
    this.module = new BigModule(this.game, this.root, Z(MODULE.z0), (o) => this.keep(o));
    const at = (this.at = V(PLUG.x, SEAT, Z(MODULE.z0) + 0.1));
    this.arcs = [0, 1, 2, 3].map((n) => { const m = new THREE.Mesh(this.keep(new THREE.RingGeometry(2.3 + 0.56 * n, 2.62 + 0.56 * n, 40)), this.keep(new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))); m.position.copy(at).setZ(at.z + 0.02 * n), (m.renderOrder = 3); this.root.add(m); return m; });
    this.halo = this.view.sprite(VIOLET, 6);
    this.lamp = this.view.lamp(at.clone().add(V(0, 0.4, 1.4)), 0xa838ff, 14, 2.2);
    // the magnet, once it's in
    this.magnet = new THREE.Group();
    const model = castModel('magnet');
    if (model) {
      const o = model.scene.clone(true);
      const box = new THREE.Box3();
      o.updateMatrixWorld(true);
      o.traverse((q) => { if (!q.isMesh) return; if (/Line|Field/.test(q.name) || q.parent?.name === 'Field') return void (q.visible = false); q.material = this.keep(this.game.lambert({ map: q.material.map ?? null, color: q.material.color ?? 0xffffff, side: THREE.DoubleSide, emissive: 0x3a1650 })); box.union(new THREE.Box3().setFromObject(q)); });
      const size = box.getSize(V());
      const k = 1.9 / Math.max(size.x, size.y, size.z);
      o.scale.multiplyScalar(k), o.position.sub(box.getCenter(V()).multiplyScalar(k)), this.magnet.add(o);
    }
    this.magnet.position.copy(at).setZ(Z(MODULE.z0) + FRONT.z), (this.magnet.visible = false), this.root.add(this.magnet);
    // its field: loops of it, out and round and back
    this.lines = Array.from({ length: 9 }, (_, n) => {
      const a = (n / 9) * Math.PI * 2;
      const p = Array.from({ length: 22 }, (_, i) => { const u = (i / 21) * Math.PI; const r = 1.4 + 1.5 * (n % 3); return V(Math.cos(a) * Math.sin(u) * r, Math.sin(a) * Math.sin(u) * r, 0.2 + (1 - Math.cos(u)) * r * 0.9 - 0.4); });
      const m = new THREE.Line(this.keep(new THREE.BufferGeometry().setFromPoints(p)), this.keep(new THREE.LineBasicMaterial({ color: VIOLET, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
      m.position.copy(this.magnet.position), (m.visible = false), this.root.add(m);
      return m;
    });
  }
  // The hill: where you've got to be, and how far on it is
  ring() {
    const u = (this.u = { time: this.view.L.clock, k: { value: 0 }, on: { value: 0 }, back: { value: 0 }, show: { value: 0 } });
    this.hill = new THREE.Mesh(this.keep(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2)), this.keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 p; void main() { p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time, k, on, back, show; varying vec2 p;
      void main() {
        float r = length(p);
        if (r > 1.) discard;
        float a = fract(atan(p.x, -p.y) / 6.2831853 + .5);
        float edge = step(.955, r);
        float dash = step(.35, fract(a * 26. + time * mix(.18, -.9, back)));
        float done = step(a, k);
        // (it fills up round the edge, and there's a wash going in to the middle of it while there's somebody there)
        float band = step(.86, r) * step(r, .94) * done;
        float wash = step(.7, fract(r * 3. + time * mix(-.0, .7, on) * mix(1., -1.6, back))) * (.1 + .12 * on) * step(r, .84);
        vec3 c = mix(vec3(.62, .3, 1.), vec3(1., .42, .12), back);
        float b = edge * mix(dash, 1., on) * (.55 + .45 * on) + band * .95 + wash + .05;
        gl_FragColor = vec4(c * floor(b * 6. + .5) / 6. * show, 1.);
      }` })));
    this.hill.scale.set(HILL.rx, 1, HILL.rz), this.hill.position.set(HILL.x, 4.05, HILL.z), (this.hill.renderOrder = 2);
    this.root.add(this.hill);
  }
  // What's across the way up, till you've won where you are: a veil, hung from nothing. You can see them through it. Brighter where you're close to it; and it tears, from the middle out
  veils() {
    this.sheets = VEILS.map(({ gate, y, bits }) => {
      const at = [];
      const high = 7.5;
      for (const [x0, x1, z0, z1] of bits) {
        const [a, b] = x1 - x0 > z1 - z0 ? [[x0, (z0 + z1) / 2], [x1, (z0 + z1) / 2]] : [[(x0 + x1) / 2, z0], [(x0 + x1) / 2, z1]];
        const [p, q, r, s] = [[a[0], y, Z(a[1])], [b[0], y, Z(b[1])], [b[0], y + high, Z(b[1])], [a[0], y + high, Z(a[1])]];
        at.push(...p, ...q, ...r, ...p, ...r, ...s);
      }
      const g = this.keep(new THREE.BufferGeometry());
      g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
      const u = { time: this.view.L.clock, gone: { value: 0 }, eye: { value: V(0, 0, 0) }, base: { value: y }, high: { value: high }, torn: { value: 0 }, push: { value: 0 }, rip: { value: 0 } };
      const m = new THREE.Mesh(g, this.keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time, gone, base, high, torn, push, rip; uniform vec3 eye; varying vec3 p; ${VEIL}
        void main() {
          float s = p.x + p.z, h = (p.y - base) / high;
          float near = 1. - smoothstep(1.5, 9., distance(p, eye));
          float hem = 1. - smoothstep(.0, .035, abs(h - .02));
          float k = (veil(s, p.y, 1. - h, time) + .5 * hem) * (1. - h * h) + near * .13;
          // (each third of Vurst takes a third of this: from the top, in rags)
          float rag = 1. - torn * (.92 + .5 * sin(s * .7 + 1.) * sin(s * 1.9) + .16 * sin(s * 5.3));
          if (torn > .01 && h > rag) discard;
          k += torn > .01 ? .9 * smoothstep(.05, 0., rag - h) : 0.;
          // (and somebody coming through it: it bulges, and then it's got a hole in it, and then it hasn't)
          vec2 q = vec2((p.x - ${VURST.at.toFixed(1)}) / 2.6, (p.y - 4.6) / 3.9);
          k += push * .9 * smoothstep(1.5, .2, length(q)) * (.6 + .4 * sin(length(q) * 9. - time * 9.));
          float o = length(q * vec2(1. + .16 * sin(p.y * 6.), 1.)) / max(rip, .001);
          if (rip > .02 && o < 1.) discard;
          k += rip > .02 ? 1.3 * smoothstep(1.3, 1., o) : 0.;
          // (tearing: from the middle, both ways, with a bright edge to it)
          float d = abs(p.x) / 36. + .12 * sin(p.y * 5.) * sin(s * 3.) + .18 * h;
          float open = gone * 1.5 - .25;
          if (gone > 0. && d < open) discard;
          k += gone > 0. ? 1.2 * (1. - smoothstep(0., .07, d - open)) : 0.;
          gl_FragColor = vec4(vec3(.42, .8, 1.) * floor(k * 9. + .5) / 9., 1.);
        }` })));
      (m.renderOrder = 3), (m.frustumCulled = false), this.root.add(m);
      return Object.assign(m, { u, gate, t: 9 });
    });
  }
  // Bits of cake, on fire; and what's being pulled in
  embers() {
    this.sparkle = new THREE.InstancedMesh(this.view.L.cube, this.keep(new THREE.MeshBasicMaterial({ fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), 160);
    this.sparkle.frustumCulled = false;
    for (let i = 0; i < 160; i++) this.sparkle.setMatrixAt(i, _m.makeScale(0, 0, 0)), this.sparkle.setColorAt(i, _c.set(FIRE));
    this.root.add(this.sparkle);
    this.n = 0;
    this.flames = Array.from({ length: 24 }, () => { const s = this.view.sprite(FIRE, 4); (s.material.map = this.view.L.cult.puff), (s.material.needsUpdate = true); return s; });
    this.bright = this.view.lamp(V(0, -9999, 0), 0xffa050, 60, 0);
  }
  spark(p, v, life, s, color, to = null) {
    const i = (this.n = (this.n + 1) % 160);
    this.sparks[i] = { p: p.clone(), v: v.clone(), t: 0, life, s, to };
    this.sparkle.setColorAt(i, _c.set(color)), (this.sparkle.instanceColor.needsUpdate = true);
  }

  // Every frame. k: the snapshot's; act: what's going on
  update(k, act, dt, time, gateOn) {
    const { game } = this;
    this.t += dt;
    this.crates.forEach((m, i) => (m.visible = gateOn(FALLS[i])));
    for (const m of this.sheets) { const on = gateOn(m.gate); (m.t = on ? 0 : m.t + dt), (m.u.gone.value = Math.min(1, m.t / 1.1)), (m.visible = m.t < 1.1), m.u.eye.value.copy(game.camera.position); }
    // (the first one's Vurst's: it's his that comes down)
    { const { u } = this.sheets[0]; const b = k.bo && k.bo[0] === 0 ? k.bo : null; const o = b && view_(this, b[1]); const doing = o?.do === 'emerge' ? o.t : -1; const go = (v, to, rate) => (v.value += (to - v.value) * (1 - Math.exp(-rate * dt)));
      go(u.torn, b ? b[5] * 0.3 : 0, 3), go(u.push, doing > 1.6 && doing < 3.3 ? 1 : 0, 6), go(u.rip, doing > 3.22 && doing < 4.1 ? 1 : 0, doing > 3.2 && doing < 4.1 ? 16 : 4); }
    // the clock: our own, put right by the host's
    const host = k.cl ?? 0;
    const running = act === 'fight';
    this.clock = this.clock === undefined || Math.abs(this.clock - host) > 0.6 ? host : running ? Math.max(0, this.clock - dt) : host;
    const hill = act === 'fight' && k.hd !== undefined;
    const won = act === 'clear';
    if (act !== this.act) (this.since = 0), (this.act = act);
    this.since += dt;
    this.tell(running || act === 'in' ? this.clock : won ? host : 0, won);
    // the hill, and what's lit round the plug
    const waiting = k.lg === 4;
    const to = (o, key, v, rate = 6) => (o[key].value += (v - o[key].value) * (1 - Math.exp(-rate * dt)));
    this.k = hill ? k.hd : won ? 1 : 0;
    const jam = hill && k.st ? 1 : 0; // (Ghrill's got it: haul.js)
    to(this.u, 'k', this.k, 9), to(this.u, 'on', hill && k.in ? 1 : 0), to(this.u, 'back', hill && (k.bk || jam) ? 1 : 0, 10), to(this.u, 'show', hill || waiting ? 1 : won ? Math.max(0, 1 - this.since) : 0.12, 3);
    this.arcs.forEach((m, n) => { const u = clamp(this.k * 4 - n); const beat = hill && !k.bk ? 0.12 * Math.sin(time * (6 + 10 * this.k)) : 0; m.material.opacity = (waiting ? 0.35 + 0.35 * Math.sin(time * 5 - n * 0.9) : 0.1) + 0.75 * (u >= 1 ? 1 : u * (0.6 + 0.4 * Math.sin(time * 18))) + beat, m.material.color.set(hill && jam && u > 0 ? FIRE : hill && k.bk && u > 0 && u < 1 ? 0x3c9cff : VIOLET); });
    const plugged = hill || won;
    this.module.update(this.k, { on: plugged, back: hill && k.bk, jam, ready: waiting }, time);
    this.magnet.visible = plugged;
    this.load(plugged, dt);
    if (plugged) (this.magnet.rotation.z += dt * (0.6 + 7 * this.k)), this.magnet.scale.setScalar(1 + 0.35 * this.k + 0.03 * Math.sin(time * 30) * this.k);
    this.lines.forEach((m, n) => { m.visible = plugged; if (plugged) (m.rotation.z = time * (0.3 + 0.5 * this.k) * (n % 2 ? 1 : -1)), m.scale.setScalar((0.5 + 1.5 * this.k) * (0.8 + 0.3 * ((time * 0.7 + n / 9) % 1))), (m.material.opacity = (0.2 + 0.6 * this.k) * (1 - ((time * 0.7 + n / 9) % 1))); });
    (this.halo.visible = true), this.halo.position.copy(this.at).setZ(this.at.z + 0.9), this.halo.scale.setScalar(waiting ? 5 + 1.6 * Math.sin(time * 5) : 3.4 + 9 * this.k ** 1.5), (this.halo.material.opacity = 0.75);
    (this.lamp.k = 0.7 + 1.8 * this.k + 0.2 * Math.sin(time * 9) * this.k), (this.lamp.r = 14 + 16 * this.k);
    // everything that isn't tied down, on its way to it
    if (hill && k.in && !k.bk && Math.random() < dt * (6 + 40 * this.k)) this.spark(V((Math.random() - 0.5) * 26, 4 + Math.random() * 6, Z(49 + 15 * Math.random())), V(0, 1, 0), 1.6, 0.05 + 0.06 * Math.random(), Math.random() < 0.5 ? VIOLET : 0xd8c8ff, this.at);
    this.fall(act, dt, time, plugged);
    this.haul ??= new Haul(this.root);
    const she = jam && k.bo && view_(this, k.bo[1]), her = she ? { x: she.x, y: GHRILL, z: she.z } : null;
    if (this.cake) this.haul.update(this.at, this.cake.position, this.big ?? 68, { k: this.k, on: won || k.in, back: hill && k.bk, show: hill || (won && this.since < W.circle), her }, dt, time);
    this.hum(hill ? this.k : 0, hill && k.bk, dt);
    for (const [i, o] of this.sparks.entries()) {
      if (!o || o.t > o.life) continue;
      o.t += dt;
      if (o.to) { _p.copy(o.to).sub(o.p); const d = _p.length(); o.v.addScaledVector(_p.divideScalar(d || 1), 26 * dt); if (d < 0.8) o.t = o.life + 1; }
      o.p.addScaledVector(o.v, dt);
      const s = o.t > o.life ? 0 : o.s * (o.to ? 1 : 1 - o.t / o.life);
      this.sparkle.setMatrixAt(i, _m.compose(o.p, _q.setFromEuler(_e.set(o.t * 5 + i, o.t * 4, 0)), _s.setScalar(s)));
    }
    this.sparkle.instanceMatrix.needsUpdate = true;
    void game;
  }
  // The magnet's in somebody's pocket till then (the Groom, Jan 1: you don't see it with anybody). Whoever gets there first, out it comes, and straight in
  load(plugged, dt) {
    this.flown = plugged ? (this.flown ?? 9) + dt : 9; // (9: it's been in there a while, if you've only just got here)
    const u = soft(this.flown / 0.7), seat = _p.copy(this.at).setZ(Z(MODULE.z0) + FRONT.z);
    this.magnet.position.copy(seat);
    if (u < 1 && this.pocket) this.magnet.position.lerpVectors(this.pocket, seat, u), (this.magnet.position.y += 1.2 * Math.sin(Math.PI * u)), this.magnet.scale.multiplyScalar(mix(0.05, 1, u));
  }
  // The numbers
  tell(s, won) {
    const n = Math.ceil(s - 0.01);
    const text = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
    const low = n <= 60 && !won;
    const lit = !low || n > 10 || this.t % 0.5 < 0.32;
    const key = text + low + lit + won;
    if (key === this.told) return;
    this.told = key;
    const g = this.ink;
    (g.fillStyle = '#0a0710'), g.fillRect(0, 0, 96, 36);
    (g.fillStyle = won ? '#c9a2ff' : low ? '#ff6a1e' : '#ffb04a'), (g.globalAlpha = lit ? 1 : 0.35);
    // (seven strokes to a number, as on any clock)
    const digit = (d, x) => { const on = SEG[d]; const [w, h] = [15, 26]; [[2, 0, w - 4, 3], [w - 3, 2, 3, h / 2 - 2], [w - 3, h / 2 + 1, 3, h / 2 - 3], [2, h - 3, w - 4, 3], [0, h / 2 + 1, 3, h / 2 - 3], [0, 2, 3, h / 2 - 2], [2, h / 2 - 1, w - 4, 3]].forEach((r, i) => on[i] === '1' && g.fillRect(x + r[0], 5 + r[1], r[2], r[3])); };
    digit(+text[0], 14), g.fillRect(36, 12, 4, 4), g.fillRect(36, 21, 4, 4), digit(+text[2], 46), digit(+text[3], 67);
    g.globalAlpha = 1;
    this.map.needsUpdate = true;
  }
  // The cake. It's the clock: lower, and bigger, and more on fire
  fall(act, dt, time, plugged) {
    const { cake } = this;
    const u = clamp(1 - this.clock / RULES.clock);
    const won = act === 'clear';
    const late = act === 'late';
    let p;
    let size = 68;
    if (late && this.round > 0) { const s = clamp(this.since / 1.5); this.front ??= cake?.position.clone() ?? V(0, 50, Z(-10)); p = this.front.clone().lerp(V(40, -70, Z(-170)), s * s); }
    else if (late) { const s = this.since; p = V(0, mix(40, 15, s / 1.5), mix(Z(84), Z(-60), s / 1.5)); }
    else if (won) {
      // (it stops dead. It sways, a bit; it's a very big cake)
      const s = soft(this.since / 1.1);
      this.from ??= cake?.position.clone() ?? V(0, 60, Z(120));
      p = this.from.clone().lerp(V(0, 27, Z(56)), s), p.y += 0.35 * Math.sin(this.since * 1.4) * s, (size = mix(68, 42, s));
    } else (this.from = null), (p = V(mix(70, 0, soft(u)), mix(150, 41, u ** 0.8), mix(Z(400), Z(88), u ** 0.7)));
    // The magnet's got hold of it: round it swings, over your heads, and it comes down in front of you, past Ghrill, and that's where it stays (the Groom, Jan 2: “we never see the cake getting closer because it's behind us”)
    if (act === 'fight') {
      (this.round = this.k !== undefined && plugged ? soft(this.flown / 4.4) : 0), (this.front = null);
      this.near = plugged ? (this.near ?? this.k) + (this.k - (this.near ?? this.k)) * (1 - Math.exp(-2.2 * dt)) : null;
      if (this.round) { const w = this.round, v = 1 - w, q = _u.set(mix(58, 10, this.near), mix(84, 42, this.near), Z(mix(-140, -8, this.near))); p.multiplyScalar(v * v).addScaledVector(_v.set(-45, 235, Z(60)), 2 * v * w).addScaledVector(q, w * w); }
    }
    this.big = size;
    if (this.k && act === 'fight') p.x += 0.5 * this.k * Math.sin(time * 9);
    const fire = won ? Math.max(0, 1 - this.since / 1.2) : clamp((u - 0.1) / 0.75);
    if (cake) (cake.visible = !(late && this.since > 1.5)), cake.position.copy(p), cake.rotation.set(0.24 + 0.12 * Math.sin(time * (0.4 + 2 * u)) * (won ? 0.2 : 1), time * (won ? 0.05 : 0.3), 0.18 * (won ? 0.3 : 1)), cake.scale.setScalar(size);
    this.flames.forEach((s, i) => { s.visible = fire > 0.02 && cake?.visible !== false; const a = i * 2.4 + time * 0.8; s.position.set(p.x + Math.sin(a) * 15, p.y - 9 + 14 * ((time * 0.9 + some(i)) % 1), p.z + Math.cos(a) * 12 - 6), s.scale.set((8 + 5 * some(i)) * (0.35 + fire), (13 + 8 * some(i, 2) + 3 * Math.sin(time * 17 + i * 3)) * (0.35 + fire), 1), s.material.color.set(i % 2 ? 0xff4a10 : 0xffa030), (s.material.opacity = Math.min(1, 1.5 * fire) * (1 - 0.8 * ((time * 0.9 + some(i)) % 1))); });
    if (fire > 0.15 && !won && Math.random() < dt * 34 * fire) this.spark(_u.copy(p).add(_p.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 20)), V((Math.random() - 0.5) * 6, 5 + 8 * Math.random(), -10 - 16 * Math.random()), 2, 0.6 + 0.8 * Math.random(), Math.random() < 0.6 ? FIRE : 0xffd9a0);
    // (and the light of it, on everything: from blue to orange)
    const glow = won ? 0.35 * Math.max(0, 1 - this.since / 3) + 0.25 : fire ** 1.4;
    for (const [i, l] of this.hot.entries()) l.k = 1.9 * glow * (0.95 + 0.1 * Math.sin(time * 13 + i * 2));
    (this.bright.k = 1.6 * fire * (1 - 0.92 * (this.round ?? 0))), this.bright.p.copy(p).setY(Math.max(8, p.y - 8));
  }
  // A hum, that goes up as it fills. And down, if it's going down
  hum(k, back, dt) {
    const { sound } = this.game;
    const ctx = sound?.ctx;
    if (!ctx || ctx.state !== 'running') return;
    if (!k && !this.buzz) return;
    if (!this.buzz) {
      const [a, b, g, f] = [ctx.createOscillator(), ctx.createOscillator(), ctx.createGain(), ctx.createBiquadFilter()];
      (a.type = 'sawtooth'), (b.type = 'triangle'), (f.type = 'lowpass'), (f.frequency.value = 420), (g.gain.value = 0);
      a.connect(f), b.connect(f), f.connect(g), g.connect(sound.bed), a.start(), b.start();
      this.buzz = { a, b, g, f };
    }
    const { a, b, g, f } = this.buzz;
    const t = ctx.currentTime;
    const hz = 55 * 2 ** (2 * k);
    a.frequency.setTargetAtTime(hz * (back ? 0.94 : 1), t, 0.12), b.frequency.setTargetAtTime(hz * 1.502, t, 0.12), f.frequency.setTargetAtTime(300 + 1700 * k, t, 0.2), g.gain.setTargetAtTime(k ? 0.018 + 0.03 * k : 0, t, k ? 0.2 : 0.05);
    if (!k && (this.quiet = (this.quiet ?? 0) + dt) > 1) a.stop(), b.stop(), g.disconnect(), (this.buzz = null), (this.quiet = 0);
  }
  react(e) {
    const { view, game } = this;
    if (e.what === 'smash') { const [x0, x1, z0, z1] = DOWN[e.n]; for (let i = 0; i < 5; i++) view.foes?.crumble(V(mix(x0, x1, i / 4), e.n < SMASHED + WALKS.length ? 0.8 : 0.6 + 1.2 * i, Z((z0 + z1) / 2)), [0x8fa3b5, 0x4e5d6c, 0xdfeaf2, 0x2c3640], 9, 7, 0.34); }
    if (e.what === 'unseal') {
      const y = 2 * e.n;
      const z = Z(e.n ? 55.2 : 26.8);
      for (let i = 0; i < 9; i++) view.foes?.crumble(V((i - 4) * 4, y + 2 + 2 * some(i), z), [0x9fe0ff, 0xffffff, 0x4aa6d8], 9, 5, 0.12);
      view.hear('shieldBreak', 1.5, 0, 0.55, { x: 0, z }), view.hear('bell', 0.9, 0.1, 1.5, { x: 0, z }), view.hear('sdRumble', 0.6, 0, 1.5, { x: 0, z }), (game.shake = Math.max(game.shake ?? 0, 0.4));
      return true;
    }
    if (e.what === 'plug') { const at = view.where(e.p); (this.pocket = at ? V(at.x, at.y + 1, at.z) : null), (this.flown = 0); view.hear('clang', 1.3, 0, 0.5, PLUG), view.hear('ready', 1.2, 0.15, 0.4, PLUG), view.hear('thunder', 1, 0.35, 0.6), (game.shake = Math.max(game.shake ?? 0, 0.5)); return true; }
    if (e.what === 'charged') {
      // (and that's it: the music stops, dead. Silence, and a cake)
      const s = game.sound;
      if (s?.musicDip) s.musicDip.gain.cancelScheduledValues(s.ctx.currentTime), s.musicDip.gain.setTargetAtTime(0.0001, s.ctx.currentTime, 0.03), (this.hushed = true);
      view.hear('thunder', 1.4, 0, 0.45), view.hear('sdRumble', 1.2, 0.1, 0.4), view.hear('sdLand', 1.3, 1.1, 0.3), (game.shake = Math.max(game.shake ?? 0, 1));
      return true;
    }
    if (e.what === 'blank') return game.switchOff.shut(game), true;
    if (e.what === 'late') { view.hear('flood', 1.4, 0, 0.4), view.hear('sdRumble', 1.4, 0, 0.6), view.hear('burn', 1.2, 0.2, 0.5), (game.shake = 1); return true; }
    if (e.what === 'leg') { if (e.n === 4) view.hear('ready', 0.8, 0.4, 0.5); return true; }
    return false;
  }
  unhush() {
    const s = this.game.sound;
    if (this.hushed && s?.musicDip) s.musicDip.gain.cancelScheduledValues(s.ctx.currentTime), s.musicDip.gain.setTargetAtTime(1, s.ctx.currentTime, 0.4);
    this.hushed = false;
  }

  // --- Too late: doom.js. (It's the whole of the scene, while it's on: nothing else is drawn) ---
  film(d, dt) {
    const k = d?.dk;
    if (d?.st === 'decks' && k && this.act === 'clear') { this.got ??= new Rescue(this.view, this.cake); if (this.since > W.circle) return this.party(dt); this.got.prepare(); return false; }
    if (this.got) this.got.dispose(), (this.got = null), this.undim();
    const on = d?.st === 'decks' && k && this.act === 'late' && this.since > D.over;
    if (d?.st === 'decks' && k && this.act === 'late' && !on) (this.doom ??= new Doom(this.view, this.cake)).prepare();
    if (!on) { if (this.filming) (this.filming = false), this.doom?.stop(), this.undim(); return false; }
    const { game } = this;
    this.doom ??= new Doom(this.view, this.cake);
    this.filming = true;
    game.hud.setCinematic(true), document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.scene.children) if (o !== this.doom.root && o.visible) (o.visible = false), (this.dimmed ??= new Set()).add(o);
    const [color, much] = this.doom.film(k.lt > 1 ? Math.min(BOOM, this.since + SHORT) : Math.min(D.end, this.since), dt); // (and it holds there, while the screen goes off)
    (this.view.night.style.background = color), (this.view.night.style.opacity = much);
    game.filmed = true;
    return true;
  }
  // Won: rescue.js. (The music's stopped dead since she was charged: tell. It's back once her light's gone off, and gone again for what's behind you)
  party(dt) {
    const { game } = this;
    if (this.since > W.light && this.since < W.out) this.unhush();
    if (this.since > W.out - 1 && !this.hushed) this.hush(0.5);
    game.hud.setCinematic(true), document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.scene.children) if (o !== this.got.root && o !== this.view.L.root && o.visible) (o.visible = false), (this.dimmed ??= new Set()).add(o);
    const [color, much] = this.got.film(this.since, dt, this.view.L.clock.value);
    (this.view.night.style.background = color), (this.view.night.style.opacity = much);
    game.filmed = true;
    return true;
  }
  hush(slow = 0.03) {
    const s = this.game.sound;
    if (s?.musicDip) s.musicDip.gain.cancelScheduledValues(s.ctx.currentTime), s.musicDip.gain.setTargetAtTime(0.0001, s.ctx.currentTime, slow), (this.hushed = true);
  }
  undim() {
    for (const o of this.dimmed ?? []) o.visible = true;
    this.dimmed = null;
    (this.view.night.style.opacity = 0), (this.view.night.style.background = '#000');
  }
  // The man with the cart, and his cart: for doom.js to put where it likes
  extras(into) {
    const put = (id, high) => {
      const a = castModel(id);
      if (!a) return null;
      const o = cloneSkinned(a.scene ?? a);
      o.traverse((m) => { (m.userData = { ...m.userData, shared: true }), (m.frustumCulled = false); if (m.isMesh) m.material = this.keep(this.game.lambert({ map: m.material.map ?? null, color: m.material.color ?? 0xffffff, side: THREE.DoubleSide })); });
      const b = new THREE.Box3().setFromObject(o);
      const k = high / (b.max.y - b.min.y);
      const g = new THREE.Group();
      o.scale.setScalar(k), (o.position.y = -b.min.y * k), g.add(o), into.add(g);
      return { o: g, a, mixer: new THREE.AnimationMixer(o) };
    };
    const [cart, man] = [put('hotdogcart', 2.5), put('cartguy', 1.85)];
    let nod = null;
    if (man) { const c = man.a.clips.get('Idle') ?? [...man.a.clips.values()][0]; if (c) man.mixer.clipAction(c).play(); man.o.traverse((b) => { if (b.isBone && /head/i.test(b.name) && !nod) nod = b; }); }
    return { cart, man, nod };
  }
  reset() {
    (this.clock = undefined), (this.act = undefined), (this.from = null), this.unhush(), this.view.night.style.background = '#000';
    if (this.buzz) this.hum(0, false, 2);
  }
  dispose() {
    this.reset();
    this.doom?.dispose(), this.got?.dispose(), this.haul?.dispose();
    for (const o of this.own) o.dispose?.();
    this.root.removeFromParent();
  }
}
// top, top right, bottom right, bottom, bottom left, top left, middle
const SEG = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011'];
const [_p, _u, _v, _s, _c, _e, _q, _m] = [V(), V(), V(), V(), new THREE.Color(), new THREE.Euler(), new THREE.Quaternion(), new THREE.Matrix4()];
