// Where level 3's last fight is, drawn (docs/level-3-gunfight.md; tiers.js has what's solid): the three tiers, the Gallery, the Boom and the wreckage, out of the same station as the rest of it; the experimental module, with the
// clock on it and the plug; the hill; and the cake, coming down over the top of all of it. And, if you're too slow, where it lands. decksview.js has it. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castModel } from './cast.js';
import { BLOCKS, BOOM, COVER_GATES, CRATES, FLIGHTS, GALLERY, HILL, ISLES, POSTS, LOW, MODULE, PLUG, RAILS, RIFTS, SCREENS, SMASHED, STEPS, TALL, TIERS, VEILS, WRECKS, Z } from './tiers.js';
import { T as RULES } from './gunfight.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const mix = (a, b, k) => a + (b - a) * k;
const some = (n, k = 1) => (((Math.sin(n * 127.1 + k * 311.7) * 43758.5453) % 1) + 1) % 1;
const VIOLET = 0xb65cff;
const FIRE = 0xff7a20;
const floorOf = (z) => TIERS.findLast((t) => z >= t[2])[4];
const YORK = V(0, -900, 0); // (a long way off: nobody'll see it from up there)

// What never moves. box, beam, can, tone: decksview.js still()'s, and list what they put things on
export function tiersLook(view, { box, beam, can, tone: plain, list }) {
  // (brighter than the rest of the station: you've got to be able to see what's a step and what's behind it, with all that going on)
  const tone = (k, kind = 0) => plain(k * 1.75, kind);
  const { L } = view;
  const S = 4;
  TIERS.forEach(([x0, x1, z0, z1, y], n) => {
    for (let x = x0; x < x1 - 0.1; x += S) for (let z = z0; z < z1 - 0.1; z += S) { const id = x * 31 + z * 17 + n; box(x, Math.min(x1, x + S), y - 0.5, y - 0.012 * Math.floor(3 * some(id, 1)), Z(Math.min(z1, z + S)), Z(z), tone(0.8 + 0.5 * some(id, 2), 4)); }
    box(x0 + 0.2, x1 - 0.2, n ? -1 : -1.2, y - 0.5, Z(z1) + 0.2, Z(z0) - 0.15, tone(0.55));
    // the front of it: like icing round the side of a cake, only it's pipes and plates. And a pale line along the top, so you can see it's a step
    if (n) {
      for (let x = x0; x < x1 - 0.1; x += 2) { if (FLIGHTS.some(([a, b, m]) => m === n - 1 && x + 2 > a && x < b)) continue; const id = x * 13 + n; box(x + 0.05, x + 1.95, y - 1.9, y - 0.22, Z(z0) - 0.02, Z(z0) + 0.06 + 0.1 * some(id, 1), tone(0.45 + 0.35 * some(id, 2))); if (some(id, 3) > 0.6) beam([x + 1, y - 1.9, Z(z0) + 0.2], [x + 1, y - 0.3, Z(z0) + 0.2], 0.12, tone(0.9)); }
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
  CRATES.slice(SMASHED).forEach((c) => crate(c, LOW)), BLOCKS.forEach((c) => crate(c, TALL));
  view.crates = CRATES.slice(0, SMASHED).map((c) => { const from = list.length; crate(c, LOW); return list.splice(from); });
  // the Gallery: a module, laid along the side, with its windows gone
  const G = GALLERY;
  const wall = (x0, x1, z0, z1, y0 = 0, y1 = G.high, k = 0.75) => { for (let z = z0; z < z1 - 0.01; z += 2.6) box(x0, x1, y0, y1, Z(Math.min(z1, z + 2.6)), Z(z), tone(k * (0.85 + 0.3 * some(z * 3 + x0, 4)))); };
  wall(G.x0 - G.w, G.x0, G.z0, G.z1, -1), box(G.x0 - G.w, G.x1 + G.w, -1, G.high, Z(G.z1 + G.w), Z(G.z1), tone(0.7));
  box(G.x0 - G.w, G.front[0], 0, G.high, Z(G.z0 + G.w), Z(G.z0), tone(0.8)), box(G.front[1], G.x1 + G.w, 0, G.high, Z(G.z0 + G.w), Z(G.z0), tone(0.8)), box(G.front[0], G.front[1], 2.8, G.high, Z(G.z0 + G.w), Z(G.z0), tone(0.7));
  let from = G.z0;
  for (const [a, b, y] of G.doors) { wall(G.x1, G.x1 + G.w, from, a), box(G.x1, G.x1 + G.w, y + 2.7, G.high, Z(b), Z(a), tone(0.7)); for (const z of [a, b]) box(G.x1 - 0.06, G.x1 + G.w + 0.06, y, y + 2.8, Z(z) - 0.1, Z(z) + 0.1, tone(1.5)); box(G.x1 - 0.06, G.x1 + G.w + 0.06, y + 2.65, y + 2.8, Z(b), Z(a), tone(1.5)); from = b; }
  wall(G.x1, G.x1 + G.w, from, G.z1);
  for (const x of G.front) box(x - 0.1, x + 0.1, 0, 2.9, Z(G.z0) - 0.45, Z(G.z0) + 0.06, tone(1.5));
  box(G.front[0], G.front[1], 2.75, 2.9, Z(G.z0) - 0.45, Z(G.z0) + 0.06, tone(1.5)), box(G.x0 - G.w, G.x1 + G.w, G.high, G.high + 0.4, Z(G.z1 + G.w), Z(G.z0), tone(0.65));
  box(G.x0, G.x1, -0.5, 0, Z(24), Z(G.z0), tone(0.7, 4)), box(G.x0, -22, 1.5, 2, Z(G.z1), Z(29), tone(0.8, 4));
  for (let k = 0; k < STEPS; k++) { const y = (2 * (k + 1)) / STEPS; const z = 24 + (5 * k) / STEPS; box(G.x0, G.x1, y - 0.2, y, Z(z + 0.5), Z(z), tone(k % 2 ? 0.8 : 1, 4)), box(G.x0, G.x1, y - 0.05, y + 0.006, Z(z + 0.07), Z(z), tone(1.5)); }
  crate([G.x0, G.x0 + 2.4, 20.8, 22], LOW);
  for (let z = G.z0 + 2; z < G.z1; z += 4) can([G.x0 + 0.35, 4.9, Z(z)], [G.x1 - 0.2, 4.9, Z(z)], 0.14, 0.5);
  can([G.x0 + 0.3, 4.6, Z(G.z0 + 0.6)], [G.x0 + 0.3, 4.6, Z(G.z1 - 0.3)], 0.2, 0.6);
  for (const [z, y] of [[15, 3.6], [22, 3.6], [29, 4.4], [35, 4.4]]) view.lamp(V((G.x0 + G.x1) / 2, y, Z(z)), L.look.inner, 8, 0.75);
  // the Boom: what's left of a long arm
  for (const [z0, z1, y] of BOOM.bits) {
    for (let z = z0; z < z1 - 0.1; z += 3) box(BOOM.x0, BOOM.x1, y - 0.35, y - 0.01 * Math.floor(3 * some(z)), Z(Math.min(z1, z + 3)), Z(z), tone(0.8 + 0.4 * some(z, 2), 4));
    for (const x of [BOOM.x0, BOOM.x1]) box(x - 0.08, x + 0.08, y - 0.3, y + 0.02, Z(z1), Z(z0), tone(1.6)), beam([x, y - 1.7, Z(z0 + 0.6)], [x, y - 1.7, Z(z1 - 0.6)], 0.2, tone(0.6));
    for (let z = z0 + 0.6; z < z1 - 1; z += 2.2) for (const x of [BOOM.x0, BOOM.x1]) beam([x, y - 0.3, Z(z)], [x, y - 1.7, Z(z + 1.1)], 0.12, tone(0.5)), beam([x, y - 1.7, Z(z + 1.1)], [x, y - 0.3, Z(z + 2.2)], 0.12, tone(0.5));
    // (where it's snapped)
    for (const z of [z0, z1]) { box(BOOM.x0, BOOM.x1, y - 0.12, y + 0.02, Z(z) - 0.12, Z(z) + 0.12, tone(1.8)); for (let k = 0; k < 6; k++) { const x = BOOM.x0 + 0.3 + 0.58 * k; beam([x, y - 0.4, Z(z)], [x + some(k, 3) - 0.5, y - 0.6 - some(k, 4), Z(z + (z === z0 ? -1 : 1) * (0.3 + 1.1 * some(k + z, 5)))], 0.1, tone(0.8)); } view.lamp(V((BOOM.x0 + BOOM.x1) / 2, y + 0.6, Z(z)), 0xffa040, 5, 1.1).burn = z * 7; }
  }
  for (const [x0, x1, z0, z1, y] of BOOM.ways) box(x0, x1, y - 0.3, y, Z(z1), Z(z0), tone(0.95, 4)), box(x0, x1, y - 0.12, y + 0.015, Z(z0) - 0.06, Z(z0) + 0.06, tone(1.5)), box(x0, x1, y - 0.12, y + 0.015, Z(z1) - 0.06, Z(z1) + 0.06, tone(1.5)), beam([x0, y - 0.4, Z((z0 + z1) / 2)], [x1, y - 1.5, Z((z0 + z1) / 2)], 0.25, tone(0.5));
  // (what's left of its side: and that's what's between him and you)
  for (const [x0, x1, z0, z1, y] of SCREENS) { for (let z = z0; z < z1 - 0.1; z += 1.65) box(x0, x1, y, y + TALL - 0.35 * some(z, 7), Z(Math.min(z1, z + 1.6)), Z(z), tone(0.6 + 0.4 * some(z, 8), 4)); for (const h of [0.1, 1.3, TALL - 0.4]) box(x0 - 0.05, x1 + 0.05, y + h, y + h + 0.1, Z(z1), Z(z0), tone(1.5)); }
  for (const [x0, x1, z0, z1, y] of RAILS) {
    const long = x1 - x0 > z1 - z0;
    const n = Math.max(1, Math.round((long ? x1 - x0 : z1 - z0) / 1.6));
    box(x0, x1, y + LOW - 0.12, y + LOW, Z(z1), Z(z0), tone(1.5)), box(x0 + 0.03, x1 - 0.03, y + 0.15, y + LOW - 0.35, Z(z1) + 0.03, Z(z0) - 0.03, tone(0.6, 4));
    for (let k = 0; k <= n; k++) { const [x, z] = long ? [mix(x0, x1, k / n), (z0 + z1) / 2] : [(x0 + x1) / 2, mix(z0, z1, k / n)]; box(x - 0.07, x + 0.07, y, y + LOW, Z(z) - 0.07, Z(z) + 0.07, tone(1.1)); }
  }
  // (what's coming out of the tears down the sides lights up the doorways: only while they're open)
  view.holeLamps = POSTS.map(({ stand: [x, y, z], yaw }) => view.lamp(V(x - 2.2 * Math.sin(yaw), y + 1.9, z - 2.2 * Math.cos(yaw)), 0x7fd6ff, 13));
  // What's floating off either side: whole pieces of the station, torn off. Lit along the edges, so you can see where you're coming down; and a strip of light on the near one, on the way
  for (const [i, { e, y, box: [x0, x1, z0, z1], wall, low, step, spots }] of ISLES.entries()) {
    for (let x = x0; x < x1 - 0.1; x += 2.5) for (let z = z0; z < z1 - 0.1; z += 2.5) box(x, x + 2.5, y - 0.4, y - 0.01 * Math.floor(3 * some(x + z)), Z(z + 2.5), Z(z), tone(0.75 + 0.4 * some(x * 3 + z, 2), 4));
    for (const [a, b, c, d] of [[x0 - 0.1, x0 + 0.1, z0, z1], [x1 - 0.1, x1 + 0.1, z0, z1], [x0, x1, z0 - 0.1, z0 + 0.1], [x0, x1, z1 - 0.1, z1 + 0.1]]) box(a, b, y - 0.35, y + 0.03, Z(d), Z(c), tone(1.8));
    for (let z = wall[2]; z < wall[3] - 0.1; z += 1.3) box(wall[0], wall[1], y, y + TALL - 0.3 * some(z + i, 7), Z(Math.min(wall[3], z + 1.26)), Z(z), tone(0.65 + 0.35 * some(z, 8), 4));
    for (const h of [0.1, 1.3]) box(wall[0] - 0.05, wall[1] + 0.05, y + h, y + h + 0.1, Z(wall[3]), Z(wall[2]), tone(1.4));
    for (const [a, b, c, d] of [...low, step]) box(a, b, y, y + LOW - 0.1, Z(d), Z(c), tone(0.6)), box(a - 0.05, b + 0.05, y + LOW - 0.1, y + LOW, Z(d) - 0.05, Z(c) + 0.05, tone(1.4));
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
  // the module: tall, and round, with a flat front to it, and that's where it goes in
  const M = MODULE;
  const end = Z(60);
  can([0, -26, end - 12], [0, 14.5, end - 12], 9.6, 1), can([-28, 3, end - 13], [28, 3, end - 13], 3.6, 0.8), can([-9.2, 13.4, end - 3], [9.2, 13.4, end - 3], 1.2, 0.9);
  for (let x = M.x0; x < M.x1 - 0.1; x += 3) for (let y = 3; y < M.high - 0.1; y += 3) if (!(Math.abs(x + 1.5) < 3 && y > 7)) box(x + 0.04, x + 2.96, y + 0.04, y + 2.96, Z(M.z0) - 0.6, Z(M.z0) - 0.06 * some(x * 3 + y, 5), tone(0.7 + 0.45 * some(x + y * 5, 6)));
  box(M.x0, M.x1, 0, M.high, Z(M.z1), Z(M.z0) - 0.3, tone(0.4));
  for (const x of [M.x0, M.x1]) box(x - 0.3, x + 0.3, 3, M.high + 0.4, Z(M.z0) - 0.5, Z(M.z0) + 0.25, tone(1.3));
  box(M.x0, M.x1, M.high, M.high + 0.5, Z(M.z0) - 0.7, Z(M.z0) + 0.3, tone(1.3));
  // what it's all stood on; and solar wings, a long way out
  can([-34, -8, Z(12)], [34, -8, Z(12)], 5.5, 0.8), can([-26, -7, Z(36)], [26, -7, Z(36)], 5, 0.75), can([0, -8, Z(-6)], [0, -8, Z(62)], 4.8, 0.7);
  for (const e of [-1, 1]) for (const z of [8, 34, 56]) {
    beam([e * 20, -9, Z(z)], [e * 72, 4, Z(z)], 0.5, tone(0.7));
    list.push([new THREE.Matrix4().compose(V(e * 90, 8 + 5 * some(z, 8), Z(z)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.9, 0, e * 0.22)), V(36, 9, 0.12)), tone(1, 2)]);
  }
  // light: along the edges of each tier, and up the sides of the steps
  for (const [x0, x1, z0, z1, y] of TIERS) for (const x of [x0 + 1, x1 - 1]) for (const z of [z0 + 2, (z0 + z1) / 2, z1 - 2]) if (!(x < -20 && y === 0 && z > 10)) view.lamp(V(x, y + 1.4, Z(z)), L.look.neon, 11, 1.6).burn = x + z * 3;
  for (const [z, y] of [[4, 0], [12, 0], [19, 1], [26, 2], [34, 2], [40, 3], [48, 4], [55, 4]]) for (const e of [-1, 1]) view.lamp(V(e * 5, y + 3.4, Z(z)), 0x6f9fd8, 13, 0.85);
  for (const [x, y, z] of RIFTS) view.lamp(V(x, y + 1.3, z), 0x5fc8ff, 6, 1.4).burn = x * 5;
}
// And the cult's candles: up both sides of the Aisle, all the way
export function tiersCandles() {
  const at = [];
  for (let z = 1.5; z < 59; z += 1.5) for (const e of [-1, 1]) {
    const id = z * 3 + e;
    if (some(id, 9) < 0.18 || (z > 18.6 && z < 24) || (z > 38.6 && z < 44)) continue;
    at.push([e * (3.5 + 0.35 * some(id, 21)), floorOf(z), Z(z + 0.6 * some(id, 22)), 0.15 + 0.42 * some(id, 24)]);
  }
  for (const [x, y, z] of RIFTS) for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283; at.push([x + Math.sin(a) * 2.1, y, z + Math.cos(a) * 1.5, 0.18 + 0.3 * some(k + x, 3)]); }
  return at.filter(([x, , z]) => ![...CRATES, ...BLOCKS].some(([a, b, c, d]) => x > a - 0.2 && x < b + 0.2 && z < Z(c) + 0.2 && z > Z(d) - 0.2));
}

export class TiersView {
  // mesh: decksview.js still()'s: a list of blocks, as one thing
  constructor(view, mesh) {
    Object.assign(this, { view, game: view.game, own: [], t: 0, sparks: [] });
    this.root = new THREE.Group();
    view.root.add(this.root);
    this.crates = view.crates.map((l) => mesh(l));
    this.face(), this.ring(), this.rifts(), this.veils();
    if (view.cake) this.cake = view.cake;
    this.embers();
    this.hot = [[-9, 13, Z(6)], [9, 15, Z(26)], [-6, 17, Z(46)], [6, 15, Z(56)]].map(([x, y, z]) => Object.assign(view.lamp(V(x, y, z), 0xff8a3a, 26, 1.4), { k: 0 }));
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
    board.position.set(0, 10.2, Z(MODULE.z0) + 0.32);
    const frame = new THREE.Mesh(this.view.L.cube, this.keep(this.game.lambert({ color: 0x39424d })));
    frame.scale.set(8.1, 3.3, 0.4), frame.position.set(0, 10.2, Z(MODULE.z0) + 0.05);
    this.root.add(frame, board);
    // where it goes in: a socket, with four quarters of light round it
    const at = (this.at = V(PLUG.x, PLUG.y + 1.25, Z(MODULE.z0) + 0.3));
    const dark = this.keep(this.game.lambert({ color: 0x2a323c }));
    const cup = new THREE.Mesh(this.keep(new THREE.CylinderGeometry(0.62, 0.8, 0.5, 12, 1, true).rotateX(Math.PI / 2)), dark);
    const back = new THREE.Mesh(this.keep(new THREE.CircleGeometry(0.62, 12)), this.keep(new THREE.MeshBasicMaterial({ color: 0x12061f, fog: false })));
    cup.position.copy(at), back.position.copy(at).setZ(at.z - 0.1), (dark.side = THREE.DoubleSide);
    this.root.add(cup, back);
    this.arcs = [0, 1, 2, 3].map((n) => { const m = new THREE.Mesh(this.keep(new THREE.RingGeometry(1.02 + 0.34 * n, 1.2 + 0.34 * n, 28)), this.keep(new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }))); m.position.copy(at).setZ(at.z + 0.02 * n), (m.renderOrder = 3); this.root.add(m); return m; });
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
      const k = 1.25 / Math.max(size.x, size.y, size.z);
      o.scale.multiplyScalar(k), o.position.sub(box.getCenter(V()).multiplyScalar(k)), this.magnet.add(o);
    }
    this.magnet.position.copy(at).setZ(at.z + 0.35), (this.magnet.visible = false), this.root.add(this.magnet);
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
  // Where they come out: a tear, stood up, with nothing in it
  rifts() {
    const g = this.keep(new THREE.CircleGeometry(1, 20));
    this.tears = RIFTS.map(([x, y, z]) => {
      const u = { time: this.view.L.clock, open: { value: 0.35 } };
      const m = new THREE.Mesh(g, this.keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, vertexShader: 'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time, open; varying vec2 p;
        void main() {
          float a = atan(p.y, p.x), r = length(p);
          float e = .82 + .1 * sin(a * 7. + time * 2.) + .06 * sin(a * 13. - time * 3.1);
          if (r > e) discard;
          float rim = smoothstep(e - .22, e, r);
          rim = floor(rim * 4.) / 4.;
          gl_FragColor = vec4(vec3(.18, .62, .9) * rim * (.6 + open) + vec3(1.) * step(.99, rim) * open * .6, 1.);
        }` })));
      m.position.set(x, y + 1.35, z), m.lookAt(x * 0.6, y + 1.35, z + 6);
      this.root.add(m);
      return Object.assign(m, { u, hot: 0 });
    });
    // (and the Gallery's doors, when there's a Chaperone in there: or you'd never know)
    this.posts = POSTS.map(({ stand: [x, y] }, n) => ({ n, k: 0, spill: x < 0 ? this.spill(GALLERY.doors[y ? 1 : 0]) : null }));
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
      const u = { time: this.view.L.clock, gone: { value: 0 }, eye: { value: V(0, 0, 0) }, base: { value: y }, high: { value: high } };
      const m = new THREE.Mesh(g, this.keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `uniform float time, gone, base, high; uniform vec3 eye; varying vec3 p;
        void main() {
          float s = p.x + p.z, h = (p.y - base) / high;
          float fold = .5 + .5 * sin(s * 2.6 + sin(s * .9 + time * .5) * 1.6 + h * 1.4);
          float lace = step(.86, sin(s * 9.) * sin(p.y * 9. + sin(s * 2.) * .7));
          float near = 1. - smoothstep(1.5, 9., distance(p, eye));
          float hem = 1. - smoothstep(.0, .035, abs(h - .02));
          float k = (.07 + .2 * fold * fold + .16 * lace * (1. - h) + .5 * hem) * (1. - h * h) + near * (.03 + .2 * fold);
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
  // The light out of a doorway: across the deck in front of it, and up the doorway itself
  spill([a, b, up]) {
    const [x, near, far] = [GALLERY.x1 + GALLERY.w, up + 0.04, 8];
    const g = this.keep(new THREE.BufferGeometry());
    const quad = (p) => [p[0], p[1], p[2], p[0], p[2], p[3]].flat();
    // (the last number of each: how bright it is there)
    const on = quad([[x, near, Z(a), 1], [x + far, near, Z(a - 2.6), 0], [x + far, near, Z(b + 2.6), 0], [x, near, Z(b), 1]]);
    const in_ = quad([[x - 0.1, up, Z(a), 0.75], [x - 0.1, up, Z(b), 0.75], [x - 0.1, up + 2.65, Z(b), 0.3], [x - 0.1, up + 2.65, Z(a), 0.3]]);
    const all = [...on, ...in_];
    g.setAttribute('position', new THREE.Float32BufferAttribute(all.filter((_, i) => i % 4 < 3), 3)), g.setAttribute('lit', new THREE.Float32BufferAttribute(all.filter((_, i) => i % 4 === 3), 1));
    const m = new THREE.Mesh(g, this.keep(new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute float lit; varying float v; void main() { v = lit; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float k; varying float v; void main() { gl_FragColor = vec4(vec3(.3, .72, 1.) * floor(v * v * 8. + .5) / 8. * k, 1.); }' })));
    (m.renderOrder = 2), this.root.add(m);
    return m;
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
    this.crates.forEach((m, i) => (m.visible = gateOn(COVER_GATES[i])));
    for (const m of this.sheets) { const on = gateOn(m.gate); (m.t = on ? 0 : m.t + dt), (m.u.gone.value = Math.min(1, m.t / 1.1)), (m.visible = m.t < 1.1), m.u.eye.value.copy(game.camera.position); }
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
    to(this.u, 'k', this.k, 9), to(this.u, 'on', hill && k.in ? 1 : 0), to(this.u, 'back', hill && k.bk ? 1 : 0, 10), to(this.u, 'show', hill || waiting ? 1 : won ? Math.max(0, 1 - this.since) : 0.12, 3);
    this.arcs.forEach((m, n) => { const u = clamp(this.k * 4 - n); const beat = hill && !k.bk ? 0.12 * Math.sin(time * (6 + 10 * this.k)) : 0; m.material.opacity = (waiting ? 0.35 + 0.35 * Math.sin(time * 5 - n * 0.9) : 0.1) + 0.75 * (u >= 1 ? 1 : u * (0.6 + 0.4 * Math.sin(time * 18))) + beat, m.material.color.set(hill && k.bk && u > 0 && u < 1 ? FIRE : VIOLET); });
    const plugged = hill || won;
    this.magnet.visible = plugged;
    if (plugged) (this.magnet.rotation.z += dt * (0.6 + 7 * this.k)), this.magnet.scale.setScalar(1 + 0.35 * this.k + 0.03 * Math.sin(time * 30) * this.k);
    this.lines.forEach((m, n) => { m.visible = plugged; if (plugged) (m.rotation.z = time * (0.3 + 0.5 * this.k) * (n % 2 ? 1 : -1)), m.scale.setScalar((0.5 + 1.5 * this.k) * (0.8 + 0.3 * ((time * 0.7 + n / 9) % 1))), (m.material.opacity = (0.2 + 0.6 * this.k) * (1 - ((time * 0.7 + n / 9) % 1))); });
    (this.halo.visible = true), this.halo.position.copy(this.at).setZ(this.at.z + 0.9), this.halo.scale.setScalar(waiting ? 5 + 1.6 * Math.sin(time * 5) : 3.4 + 9 * this.k ** 1.5), (this.halo.material.opacity = 0.75);
    (this.lamp.k = 0.7 + 1.8 * this.k + 0.2 * Math.sin(time * 9) * this.k), (this.lamp.r = 14 + 16 * this.k);
    // everything that isn't tied down, on its way to it
    if (hill && k.in && !k.bk && Math.random() < dt * (6 + 40 * this.k)) this.spark(V((Math.random() - 0.5) * 26, 4 + Math.random() * 6, Z(40 + 16 * Math.random())), V(0, 1, 0), 1.6, 0.05 + 0.06 * Math.random(), Math.random() < 0.5 ? VIOLET : 0xd8c8ff, this.at);
    for (const m of this.tears) (m.hot = Math.max(0, m.hot - dt * 0.8)), (m.u.open.value = 0.25 + 1.1 * m.hot), m.scale.set(0.95 + 0.5 * m.hot, 1.25 + 0.3 * m.hot, 1);
    for (const o of this.posts) {
      o.k += ((((k.ho ?? 0) >> o.n) & 1) - o.k) * (1 - Math.exp(-6 * dt));
      const l = this.view.holeLamps?.[o.n];
      if (l) l.k = o.k * (2 + 0.5 * Math.sin(time * 5 + o.n));
      if (o.spill) (o.spill.visible = o.k > 0.03), (o.spill.material.uniforms.k.value = o.k * (0.6 + 0.12 * Math.sin(time * 5)));
    }
    this.fall(act, dt, time);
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
  fall(act, dt, time) {
    const { cake } = this;
    const u = clamp(1 - this.clock / RULES.clock);
    const won = act === 'clear';
    const late = act === 'late';
    let p;
    let size = 68;
    if (late) { const s = this.since; p = V(0, mix(40, 15, s / 1.5), mix(Z(78), Z(-60), s / 1.5)); }
    else if (won) {
      // (it stops dead. It sways, a bit; it's a very big cake)
      const s = soft(this.since / 1.1);
      this.from ??= cake?.position.clone() ?? V(0, 60, Z(120));
      p = this.from.clone().lerp(V(0, 27, Z(50)), s), p.y += 0.35 * Math.sin(this.since * 1.4) * s, (size = mix(68, 42, s));
    } else (this.from = null), (p = V(mix(70, 0, soft(u)), mix(150, 41, u ** 0.8), mix(Z(400), Z(82), u ** 0.7)));
    const fire = won ? Math.max(0, 1 - this.since / 1.2) : clamp((u - 0.1) / 0.75);
    if (cake) (cake.visible = !(late && this.since > 1.5)), cake.position.copy(p), cake.rotation.set(0.24 + 0.12 * Math.sin(time * (0.4 + 2 * u)) * (won ? 0.2 : 1), time * (won ? 0.05 : 0.3), 0.18 * (won ? 0.3 : 1)), cake.scale.setScalar(size);
    this.flames.forEach((s, i) => { s.visible = fire > 0.02 && cake?.visible !== false; const a = i * 2.4 + time * 0.8; s.position.set(p.x + Math.sin(a) * 15, p.y - 9 + 14 * ((time * 0.9 + some(i)) % 1), p.z + Math.cos(a) * 12 - 6), s.scale.set((8 + 5 * some(i)) * (0.35 + fire), (13 + 8 * some(i, 2) + 3 * Math.sin(time * 17 + i * 3)) * (0.35 + fire), 1), s.material.color.set(i % 2 ? 0xff4a10 : 0xffa030), (s.material.opacity = Math.min(1, 1.5 * fire) * (1 - 0.8 * ((time * 0.9 + some(i)) % 1))); });
    if (fire > 0.15 && !won && Math.random() < dt * 34 * fire) this.spark(_u.copy(p).add(_p.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 20)), V((Math.random() - 0.5) * 6, 5 + 8 * Math.random(), -10 - 16 * Math.random()), 2, 0.6 + 0.8 * Math.random(), Math.random() < 0.6 ? FIRE : 0xffd9a0);
    // (and the light of it, on everything: from blue to orange)
    const glow = won ? 0.35 * Math.max(0, 1 - this.since / 3) + 0.25 : fire ** 1.4;
    for (const [i, l] of this.hot.entries()) l.k = 1.9 * glow * (0.95 + 0.1 * Math.sin(time * 13 + i * 2));
    (this.bright.k = 1.6 * fire), this.bright.p.copy(p).setY(Math.max(8, p.y - 8));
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
    if (e.what === 'rift') { const m = this.tears.reduce((a, b) => (Math.hypot(b.position.x - e.x, b.position.z - e.z) < Math.hypot(a.position.x - e.x, a.position.z - e.z) ? b : a)); if (Math.hypot(m.position.x - e.x, m.position.z - e.z) < 3) m.hot = 1; }
    if (e.what === 'smash') { const [x0, x1, z0, z1] = CRATES[e.n]; for (let i = 0; i < 5; i++) view.foes?.crumble(V(mix(x0, x1, i / 4), 0.8, Z((z0 + z1) / 2)), [0x8fa3b5, 0x4e5d6c, 0xdfeaf2, 0x2c3640], 9, 7, 0.34); }
    if (e.what === 'unseal') {
      const y = 2 * e.n;
      const z = Z(e.n ? 43.8 : 23.8);
      for (let i = 0; i < 9; i++) view.foes?.crumble(V((i - 4) * 4, y + 2 + 2 * some(i), z), [0x9fe0ff, 0xffffff, 0x4aa6d8], 9, 5, 0.12);
      view.hear('shieldBreak', 1.5, 0, 0.55, { x: 0, z }), view.hear('bell', 0.9, 0.1, 1.5, { x: 0, z }), view.hear('sdRumble', 0.6, 0, 1.5, { x: 0, z }), (game.shake = Math.max(game.shake ?? 0, 0.4));
      return true;
    }
    if (e.what === 'plug') { view.hear('clang', 1.3, 0, 0.5, PLUG), view.hear('ready', 1.2, 0.15, 0.4, PLUG), view.hear('thunder', 1, 0.35, 0.6), (game.shake = Math.max(game.shake ?? 0, 0.5)); return true; }
    if (e.what === 'charged') {
      // (and that's it: the music stops, dead. Silence, and a cake)
      const s = game.sound;
      if (s?.musicDip) s.musicDip.gain.cancelScheduledValues(s.ctx.currentTime), s.musicDip.gain.setTargetAtTime(0.0001, s.ctx.currentTime, 0.03), (this.hushed = true);
      view.hear('thunder', 1.4, 0, 0.45), view.hear('sdRumble', 1.2, 0.1, 0.4), view.hear('sdLand', 1.3, 1.1, 0.3), (game.shake = Math.max(game.shake ?? 0, 1));
      return true;
    }
    if (e.what === 'late') { view.hear('flood', 1.4, 0, 0.4), view.hear('sdRumble', 1.4, 0, 0.6), view.hear('burn', 1.2, 0.2, 0.5), (game.shake = 1); return true; }
    if (e.what === 'leg') { if (e.n === 4) view.hear('ready', 0.8, 0.4, 0.5); return true; }
    return false;
  }
  unhush() {
    const s = this.game.sound;
    if (this.hushed && s?.musicDip) s.musicDip.gain.cancelScheduledValues(s.ctx.currentTime), s.musicDip.gain.setTargetAtTime(1, s.ctx.currentTime, 0.4);
    this.hushed = false;
  }

  // --- Too late: where it comes down. The street off level 1, or the only bit of it that matters: a cart, and the man who has it ---
  york() {
    const g = (this.city = new THREE.Group());
    g.position.copy(YORK);
    this.root.add(g);
    const lam = (color, o = {}) => this.keep(this.game.lambert({ color, ...o }));
    const block = (color, x, y, z, w, h, d) => { const m = new THREE.Mesh(this.view.L.cube, lam(color)); m.position.set(x, y, z), m.scale.set(w, h, d), g.add(m); return m; };
    block(0x3a3b42, 0, -0.25, 0, 30, 0.5, 30), block(0x8d8a84, 0, -0.1, -6, 30, 0.5, 7), block(0xd9b23a, 0, 0.01, 3.4, 30, 0.02, 0.16), block(0xd9b23a, 0, 0.01, 3.9, 30, 0.02, 0.16);
    // (brownstones, with a light on here and there)
    [[-10, 0x6b3b2c, 9], [-2.6, 0x7a5a42, 12], [4.8, 0x59443c, 10], [12, 0x74412f, 13]].forEach(([x, c, h], n) => { block(c, x, h / 2, -12, 7.2, h, 5); for (let i = 0; i < 3; i++) for (let y = 1.6; y < h - 1; y += 2.3) { const on = some(n * 7 + i * 3 + y, 3) > 0.55; const w = new THREE.Mesh(this.view.L.cube, this.keep(new THREE.MeshBasicMaterial({ color: on ? 0xffd68a : 0x1b2230, fog: false }))); w.position.set(x - 2.1 + i * 2.1, y, -9.46), w.scale.set(1, 1.3, 0.1), g.add(w); } });
    const sky = new THREE.Mesh(this.keep(new THREE.SphereGeometry(60, 16, 10)), this.keep(new THREE.MeshBasicMaterial({ color: 0x141c33, side: THREE.BackSide, fog: false })));
    g.add(sky), (this.sky = sky.material);
    const put = (id, x, z, yaw, high) => {
      const a = castModel(id);
      if (!a) return null;
      const o = cloneSkinned(a.scene ?? a);
      o.traverse((m) => { if (!m.isMesh) return; m.frustumCulled = false; m.material = this.keep(this.game.lambert({ map: m.material.map ?? null, color: m.material.color ?? 0xffffff, side: THREE.DoubleSide })); });
      const b = new THREE.Box3().setFromObject(o);
      const k = high / (b.max.y - b.min.y);
      o.scale.setScalar(k), o.position.set(x, -b.min.y * k + 0.15, z), (o.rotation.y = yaw), g.add(o);
      return { o, a, mixer: new THREE.AnimationMixer(o) };
    };
    this.cart = put('hotdogcart', 0.9, -4.4, 0.2, 2.5);
    this.man = put('cartguy', -1.1, -3.7, 0.35, 1.85);
    if (this.man) { const c = this.man.a.clips.get('Idle') ?? [...this.man.a.clips.values()][0]; if (c) this.man.mixer.clipAction(c).play(); this.man.o.traverse((b) => { if (b.isBone && /head/i.test(b.name) && !this.nod) this.nod = b; }); }
    this.shade = new THREE.Mesh(this.keep(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2)), this.keep(new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.6, depthWrite: false, fog: false })));
    this.shade.position.set(0, 0.17, -3.6), g.add(this.shade);
    this.lights = [new THREE.PointLight(0xffc27a, 60, 30, 1.6), new THREE.PointLight(0xff6a1e, 0, 60, 1.2)];
    this.lights[0].position.set(4, 5, 2), this.lights[1].position.set(0, 14, 2), g.add(...this.lights);
    g.traverse((o) => (o.userData.moves = true));
  }
  // True while it's got the camera
  film(d, dt) {
    const k = d?.dk;
    const on = d?.st === 'decks' && k && this.act === 'late' && this.since > 1.5;
    if (!on) { if (this.city) this.city.visible = false; if (this.filming) (this.filming = false), this.unhush(); return false; }
    const { game } = this;
    if (!this.city) this.york();
    this.city.visible = true, (this.filming = true);
    const s = this.since - 1.5; // (3 s of it)
    game.hud.setCinematic(true), document.body.classList.add('filming');
    game.weapon.visible = false;
    for (const o of game.remote.values()) o.group.visible = false;
    const cam = game.camera;
    cam.up.set(0, 1, 0);
    const near = soft((s - 1.15) / 0.5);
    cam.position.set(YORK.x + mix(-2.9, -1.5, near), YORK.y + mix(1.5, 0.95, near), YORK.z + mix(2.2, -1.5, near));
    cam.lookAt(YORK.x + mix(0, -1.05, near), YORK.y + mix(1.25, 1.75, near), YORK.z - 3.8);
    const fov = cam.aspect < 1.2 ? 72 : 50;
    if (Math.abs(cam.fov - fov) > 0.05) (cam.fov = fov), cam.updateProjectionMatrix();
    // a shadow. It's getting bigger. He looks at it; and then he looks up
    this.man?.mixer.update(dt);
    if (this.nod) this.nod.rotateX(s < 1.05 ? 0.5 * soft((s - 0.35) / 0.3) : 0.5 - 1.15 * soft((s - 1.05) / 0.35));
    this.shade.scale.setScalar(0.4 + 7 * clamp(s / 2.7) ** 2), (this.shade.material.opacity = 0.35 + 0.45 * clamp(s / 2));
    this.lights[1].intensity = 900 * clamp((s - 0.6) / 2) ** 2, this.sky.color.set(0x141c33).lerp(_c.set(0xb04a1c), clamp((s - 0.4) / 2.2) ** 2);
    const drop = clamp((s - 1.9) / 0.85);
    if (this.cake) (this.cake.visible = s > 1.85), this.cake.position.set(YORK.x, YORK.y + mix(60, 1.5, drop ** 1.5), YORK.z - 3.6), this.cake.scale.setScalar(5.5), this.cake.rotation.set(0.1, s, 0.06);
    for (const f of this.flames) f.visible = false;
    if (drop >= 1 && !this.hit) (this.hit = true), this.view.hear('sdCrash', 1.6, 0, 0.6), this.view.hear('splat', 1.8, 0, 0.45), this.view.hear('bomberBurst', 1.4, 0, 0.5);
    if (s < 0.3) this.hit = false;
    this.view.night.style.opacity = drop >= 1 ? 1 : 0, (this.view.night.style.background = drop >= 1 ? '#fff4e6' : '#000');
    game.filmed = true;
    return true;
  }
  reset() {
    (this.clock = undefined), (this.act = undefined), (this.from = null), this.unhush(), this.view.night.style.background = '#000';
    if (this.buzz) this.hum(0, false, 2);
  }
  dispose() {
    this.reset();
    for (const o of this.own) o.dispose?.();
    this.root.removeFromParent();
  }
}
// top, top right, bottom right, bottom, bottom left, top left, middle
const SEG = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011'];
const [_p, _u, _s, _c, _e, _q, _m] = [V(), V(), V(), new THREE.Color(), new THREE.Euler(), new THREE.Quaternion(), new THREE.Matrix4()];
