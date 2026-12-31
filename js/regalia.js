// What everybody's got on for the last fight (the Groom, Dec 28: “remake the models the same way you did for Jamal the Groom”). The suit of plate is Jamal's, cut to each guest's own bones and in
// their own colours; on him it's a dinner jacket still, with lapels, a shirt front, a bow tie, tails and wings, and on everybody else what makes it theirs is the other agent's (signatures.js).
// Each piece has a bone of its own on top of theirs, so it can come flying in (ceremony.js), when theirs does and from where. Two or three things to draw each. NOT approved, but for Jamal's look.
import * as THREE from 'three';
import { CLOTH, CRYSTAL, DEEP, FOIL, Forge, GLOW, GOLD, PURPLE, RUBBER, SATIN, SHIRT, SILVER, TRIM, WEAVE, along, forged } from './forge.js';
import { PAINTS } from './ringpaint.js';
import { ARMS, gunOf } from './guns.js';
import { signature } from './signatures.js';
import { join, movers, under as below } from './whittle.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clean = (n) => n.replace(/\W/g, '');
// Each piece: its name, the bone it's on, where the middle of it is (off that bone), s in that it's on, and where it comes from: the other agent's times and ways. only: just Jamal's
const PIECES = [
  ...['L', 'R'].flatMap((e, k) => { const i = k ? -1 : 1; return [
    ['foot' + e, 'Foot' + e, [0, 0, 0.04], 2.48 + i * 0.07, [i * 0.6, -0.47, 0.52], i],
    ['shin' + e, 'Shin' + e, [0, -0.2, 0], 2.61 + i * 0.1, [i * 0.77, -0.76, -0.44], i],
    ['knee' + e, 'Shin' + e, [0, 0.02, 0.08], 2.8 + i * 0.1, [i * 0.77, -0.3, 0.6], i],
    ['thigh' + e, 'Thigh' + e, [0, -0.2, 0], 2.99 + i * 0.068, [i * 1.06, -0.1, 0.41], i],
    ['fore' + e, 'Forearm' + e, [0, 0, 0], 3.44 + i * 0.12, [i * 1.04, 0.36, 0.24], i],
    ['cap' + e, 'UpperArm' + e, [0, 0, 0], 3.9 + i * 0.08, [i * 1.28, 0.3, 0.41], i],
    ['wing' + e, 'Spine', [i * 0.2, 0.33, -0.03], 4.15 + i * 0.065, [i * 1.37, 1.12, -0.48], i, true],
  ]; }),
  ['waist', 'Hips', [0, 0.06, 0], 3.02, [0, -0.4, 0.45], 1],
  ['sash', 'Hips', [0, 0.0, 0.16], 3.02, [0, -0.4, 0.45], 1],
  ['tails', 'Hips', [0, 0.06, -0.14], 3.18, [0.3, 0.54, -0.66], 1, true],
  ['chest', 'Spine', [0, 0.17, 0], 3.68, [0, -0.59, 0.83], 1],
  ['back', 'Spine', [0, 0.17, -0.1], 3.72, [0, 0.3, -0.9], 1],
  ['collar', 'Spine', [0, 0.35, 0], 3.95, [0, 1, 0], 1],
  ['bow', 'Spine', [0, 0.3, 0.16], 4.32, [0, 1.12, 0.4], 1, true],
];
// (what hangs: another bone or two down each, to swing)
const HANGS = { sash1: ['sash', [0, -0.24, 0]], sash2: ['sash1', [0, -0.22, 0]], tailL: ['tails', [0.09, -0.18, 0]], tailR: ['tails', [-0.09, -0.18, 0]] };

const cut = new Map();
// id: whose (guns.js ARMS, counted from 1)
function sew(mesh, id) {
  // (cut to fit the body it's going on, which bone's which and all: somebody can be in one body and be somebody else already)
  const body = id + ' ' + mesh.skeleton.bones.map((b) => b.name).join();
  if (cut.has(body)) return cut.get(body);
  const jamal = id === 1;
  const names = mesh.skeleton.bones.map((b) => clean(b.name));
  const J = (n) => V().setFromMatrixPosition(mesh.skeleton.boneInverses[names.indexOf(n)].clone().invert());
  const B = (n) => names.indexOf(n);
  // --- what's under it: black, close, and ribbed, with light in the joints
  const u = new Forge();
  const soft = (a, b, k) => [B(a), B(b), k];
  const Y = (n) => J(n).y;
  // (everything below's in Jamal's own measurements: how wide everybody else is, next to him, and how long in the body)
  const [hip, spine] = [0.93, 1.11];
  const w = Y('Head') < 1.54 ? 0.84 : 1;
  const squash = (y, was, tall = 1) => new THREE.Matrix4().makeTranslation(0, y, 0).multiply(new THREE.Matrix4().makeScale(w, tall, w)).multiply(new THREE.Matrix4().makeTranslation(0, -was, 0));
  const [TORSO, HIPS] = [squash(Y('Spine'), spine, (Y('Neck') - Y('Spine')) / 0.34), squash(Y('Hips'), hip)];
  const fit = (a, b, was) => along(a, b).multiply(new THREE.Matrix4().makeScale(w, a.distanceTo(b) / was, w));
  const trunk = (y0, y1, a, b, bone, sw = WEAVE) => u.on(bone, y1 < 1.15 ? HIPS : TORSO).loft([[y0, ...a, 0, 0, sw], [y1, ...b]], 8, sw, false);
  trunk(hip - 0.1, hip + 0.03, [0.13, 0.11], [0.155, 0.12], soft('Hips', 'Hips', 1)), trunk(hip + 0.03, spine + 0.03, [0.155, 0.12], [0.15, 0.115], soft('Hips', 'Spine', 0.5));
  trunk(spine + 0.03, spine + 0.2, [0.15, 0.115], [0.185, 0.14], B('Spine')), trunk(spine + 0.2, spine + 0.34, [0.185, 0.14], [0.165, 0.1], B('Spine'));
  trunk(spine + 0.34, 1.54, [0.075, 0.075], [0.06, 0.062], soft('Neck', 'Spine', 0.6));
  for (const e of ['L', 'R']) {
    const limb = (a, b, bone, list, n = 6) => { const [p, q] = [J(a), J(b)]; const long = p.distanceTo(q); u.on(B(bone), along(p, q).multiply(new THREE.Matrix4().makeScale(w, 1, w))).loft(list.map(([t, r, sw]) => [t * long, r, r, 0, 0, sw]), n, WEAVE); };
    limb('UpperArm' + e, 'Forearm' + e, 'UpperArm' + e, [[-0.12, 0.05], [0.1, 0.066], [0.86, 0.054, GLOW], [0.95, 0.05]]);
    limb('Forearm' + e, 'Hand' + e, 'Forearm' + e, [[-0.1, 0.05], [0.3, 0.056], [0.95, 0.044]]);
    limb('Thigh' + e, 'Shin' + e, 'Thigh' + e, [[-0.06, 0.08], [0.15, 0.094], [0.9, 0.068, GLOW], [0.97, 0.06]]);
    limb('Shin' + e, 'Foot' + e, 'Shin' + e, [[-0.04, 0.062], [0.3, 0.068], [0.95, 0.05]]);
    // the hand: a fist
    const h = J('Hand' + e);
    const f = J('Forearm' + e);
    u.on(B('Hand' + e), along(h, h.clone().add(h.clone().sub(f)))).block(-0.02, 0.085, [0.038, 0.046], [0.042, 0.05], RUBBER).block(0.03, 0.085, [0.012, 0.018, 0, 0.055], [0.012, 0.014, 0, 0.05], RUBBER);
    const t = J('Foot' + e);
    u.on(B('Foot' + e)).block(0, 0.1, [0.05, 0.11, t.x, 0.04], [0.045, 0.06, t.x, 0], RUBBER);
  }

  // --- and the armour
  const all = [...names];
  const bones = []; // [what it's called, what it hangs from, where it is]
  for (const [n, on, off, , , , only] of PIECES) if (jamal || !only) bones.push([n, on, J(on).add(V(...off))]), all.push(n);
  const spot = Object.fromEntries(bones.map((b) => [b[0], b[2]]));
  for (const [n, [on, off]] of Object.entries(HANGS)) if (spot[on]) (spot[n] = spot[on].clone().add(V(...off))), bones.push([n, on, spot[n]]), all.push(n);
  const P = (n) => all.indexOf(n);
  const f = new Forge();
  const mirror = (s, list) => list.map(([x, ...r]) => [x * s, ...r]);
  for (const [e, s] of [['L', 1], ['R', -1]]) {
    const t = J('Foot' + e);
    f.on(P('foot' + e), new THREE.Matrix4().makeTranslation(t.x * (1 - w), 0, t.z).multiply(new THREE.Matrix4().makeScale(w, w, w))).block(-0.002, 0.05, [0.066, 0.075, t.x, 0.0], [0.062, 0.07, t.x, 0], DEEP).block(-0.002, 0.075, [0.066, 0.06, t.x, 0.12], [0.05, 0.03, t.x, 0.09], PURPLE, SILVER)
      .block(-0.002, 0.045, [0.05, 0.03, t.x, 0.2], [0.035, 0.018, t.x, 0.18], GOLD).block(0.05, 0.15, [0.066, 0.066, t.x, 0], [0.074, 0.074, t.x, -0.004], SILVER);
    const [k, a] = [J('Shin' + e), J('Foot' + e)];
    // (the front of the shin's a keel, silver, on purple; and a gold cuff at the top)
    f.on(P('shin' + e), fit(a, k, 0.4215)).loft([[0.1, 0.066, 0.07], [0.22, 0.088, 0.09], [0.34, 0.088, 0.088, 0, 0, TRIM], [0.375, 0.092, 0.092]], 6, DEEP).blade([[0, 0.05, 0.075, 0.03, 0.012], [0, 0.2, 0.105, 0.042, 0.022], [0, 0.36, 0.1, 0.022, 0.02]], [1, 0, 0], SILVER);
    f.on(P('knee' + e), new THREE.Matrix4().makeTranslation(k.x, k.y + 0.015, k.z).multiply(new THREE.Matrix4().makeScale(w, w, w))).plate([[0, 0.115], [0.072, 0.03], [0.05, -0.065], [0, -0.1], [-0.05, -0.065], [-0.072, 0.03]], 0.055, 0.055, CRYSTAL, SILVER, 0.66);
    const h = J('Thigh' + e);
    f.on(P('thigh' + e), fit(k, h, 0.432)).loft([[0.1, 0.082, 0.082, 0, 0, SILVER], [0.125, 0.092, 0.094], [0.3, 0.108, 0.112, 0.008 * s, 0.004]], 6, DEEP)
      .on(P('thigh' + e), fit(k, h, 0.432).multiply(new THREE.Matrix4().makeRotationY(0.5 * s).setPosition(0.012 * s, 0, 0))).plate([[-0.055, 0.12], [0.055, 0.12], [0.085, 0.24], [0.06, 0.37], [-0.06, 0.37], [-0.085, 0.24]], 0.07, 0.05, PURPLE, SILVER, 0.76);
    // the arms: rings, like a stack of plates, silver, with a strip of light, and gold at the elbow
    const [wr, l] = [J('Hand' + e), J('Forearm' + e)];
    const long = 0.2515;
    f.on(P('fore' + e), fit(wr, l, long));
    for (let i = 0; i < 3; i++) f.loft([[-0.02 + i * 0.05, 0.057 + i * 0.007, 0.06 + i * 0.007], [0.018 + i * 0.05, 0.068 + i * 0.007, 0.071 + i * 0.007]], 6, i === 1 ? PURPLE : SILVER);
    f.loft([[0.125, 0.068, 0.07], [0.142, 0.068, 0.07]], 6, GLOW).loft([[0.142, 0.082, 0.085], [long - 0.02, 0.09, 0.093, 0, 0, TRIM], [long + 0.012, 0.094, 0.097]], 6, DEEP);
    f.blade([[0.03 * s, 0.1, 0.075, 0.02, 0.008], [0.05 * s, 0.2, 0.1, 0.036, 0.016], [0.1 * s, 0.32, 0.06, 0.001, 0.001]], [1, 0, 0.4], GOLD);
    // the cap of the shoulder: three lames going down it
    const [up, el] = [J('UpperArm' + e), J('Forearm' + e)];
    f.on(P('cap' + e), fit(up, el, 0.272));
    for (let i = 0; i < 3; i++) f.loft([[-0.07 + i * 0.062, 0.118 - i * 0.012, 0.118 - i * 0.012, 0, 0, i === 2 ? GOLD : PURPLE], [0.005 + i * 0.062, 0.128 - i * 0.012, 0.13 - i * 0.012]], 7, PURPLE);
    // and the wings: three blades each, one behind another, swept up and back past his ears; edged in silver
    if (!jamal) continue;
    f.on(P('wing' + e));
    const root = V(0.2 * s, spine + 0.3, -0.02);
    const fin = (pts, wide, sw) => f.blade(mirror(s, pts).map(([x, y, z, a, b]) => [root.x + x, root.y + y, root.z + z, a, b]), wide, sw, DEEP);
    fin([[0.0, -0.1, 0.05, 0.05, 0.03], [0.15, 0.03, 0.045, 0.14, 0.036], [0.27, 0.22, 0.01, 0.1, 0.026], [0.31, 0.44, -0.05, 0.001, 0.001]], [s, -0.55, 0.1], CRYSTAL);
    fin([[0.0, -0.04, -0.03, 0.05, 0.03], [0.12, 0.1, -0.04, 0.13, 0.034], [0.18, 0.28, -0.07, 0.08, 0.024], [0.17, 0.46, -0.12, 0.001, 0.001]], [s, -0.4, 0.1], PURPLE);
    fin([[0.02, -0.12, 0.09, 0.03, 0.02], [0.2, -0.07, 0.085, 0.075, 0.026], [0.36, 0.05, 0.05, 0.05, 0.02], [0.46, 0.2, 0, 0.001, 0.001]], [0.4 * s, -1, 0], SILVER);
    f.blade(mirror(s, [[0.02, -0.12, 0.1, 0.018, 0.018], [0.17, -0.01, 0.105, 0.024, 0.024], [0.29, 0.2, 0.06, 0.02, 0.018], [0.33, 0.47, -0.03, 0.001, 0.001]]).map(([x, y, z, a, b]) => [root.x + x, root.y + y, root.z + z, a, b]), [s, -0.55, 0.1], SILVER);
  }
  // the breastplate: his shirt front down the middle of it, and the lapels folded back over purple
  const c = spine + 0.17;
  f.on(P('chest'), TORSO).loft([[c - 0.17, 0.165, 0.13, 0, 0, SILVER], [c - 0.14, 0.18, 0.148], [c - 0.01, 0.212, 0.168], [c + 0.1, 0.222, 0.166], [c + 0.175, 0.17, 0.12]], 8, PURPLE);
  if (jamal) {
  f.quad([-0.045, c - 0.14, 0.158], [0.045, c - 0.14, 0.158], [0.085, c + 0.13, 0.176], [-0.085, c + 0.13, 0.176], SHIRT);
  f.quad([-0.045, c - 0.14, 0.158], [0.045, c - 0.14, 0.158], [0.03, c - 0.17, 0.135], [-0.03, c - 0.17, 0.135], SHIRT);
  for (const s of [-1, 1]) {
    // (each lapel: a long slab from the shoulder down to the middle, notched, and gold round the edge)
    const lap = [[0.035, -0.135], [0.12, 0.0], [0.158, 0.05], [0.128, 0.062], [0.168, 0.09], [0.15, 0.17], [0.09, 0.17], [0.08, 0.1]];
    f.on(P('chest'), new THREE.Matrix4().makeRotationY(0.16 * s).setPosition(0, c, 0)).plate(lap.map(([x, y]) => [x * s, y]), 0.142, 0.045, SATIN, TRIM, 0.86);
    f.on(P('chest')).box(0.15 * s, c - 0.075, 0.125, 0.06, 0.012, 0.05, GLOW).box(0.155 * s, c - 0.1, 0.12, 0.05, 0.012, 0.05, GLOW);
  }
  // (a flower in his buttonhole. He's getting married)
  f.on(P('chest'), new THREE.Matrix4().makeTranslation(0.118, c + 0.035, 0.196)).loft([[-0.02, 0.012, 0.01, 0, 0], [0.004, 0.026, 0.02, 0, 0], [0.022, 0.012, 0.01, 0, 0.01]], 5, SHIRT);
  } else {
    // (everybody else's: a plate down the front of it for what's theirs, pale at the edges, and a bar of light either side)
    f.on(P('chest'), TORSO.clone().multiply(new THREE.Matrix4().makeTranslation(0, c, 0))).plate([[-0.15, 0.12], [0.15, 0.12], [0.17, 0.03], [0.1, -0.09], [0, -0.15], [-0.1, -0.09], [-0.17, 0.03]], 0.13, 0.045, DEEP, SILVER, 0.84);
    for (const s of [-1, 1]) f.on(P('chest'), TORSO).box(0.15 * s, c - 0.09, 0.125, 0.06, 0.012, 0.05, GLOW);
  }
  f.on(P('back'), TORSO).block(c - 0.16, c + 0.17, [0.13, 0.045, 0, -0.13], [0.16, 0.05, 0, -0.12], DEEP).block(c - 0.12, c + 0.14, [0.035, 0.03, 0, -0.18], [0.05, 0.03, 0, -0.17], SILVER).box(0, c + 0.02, -0.205, 0.03, 0.16, 0.02, GLOW);
  for (const s of [-1, 1]) f.box(0.09 * s, c - 0.11, -0.19, 0.06, 0.1, 0.05, RUBBER).box(0.09 * s, c - 0.165, -0.19, 0.05, 0.012, 0.04, GLOW);
  f.on(P('collar'), TORSO).loft([[c + 0.155, 0.135, 0.12, 0, 0, GOLD], [c + 0.175, 0.13, 0.115, 0, 0, SILVER], [c + 0.2, 0.11, 0.1], [c + 0.255, 0.128, 0.118, 0, -0.01]], 8, SILVER, false);
  // the bow tie
  if (jamal) {
  f.on(P('bow'), new THREE.Matrix4().makeTranslation(0, c + 0.135, 0.186));
  for (const s of [-1, 1]) f.plate([[0.012, -0.016], [0.085, -0.045], [0.095, 0], [0.085, 0.045], [0.012, 0.016]].map(([x, y]) => [x * s, y]), 0, 0.03, FOIL, GOLD, 0.8);
  f.box(0, 0, 0.022, 0.034, 0.042, 0.036, GOLD).box(0, 0, 0.042, 0.016, 0.02, 0.01, GLOW);
  }
  // the cummerbund, and two gold rings, one through the other, to do it up
  const y = hip + 0.06;
  f.on(P('waist'), HIPS).loft([[y - 0.085, 0.165, 0.14, 0, 0, SILVER], [y - 0.06, 0.182, 0.15, 0, 0, SATIN], [y - 0.02, 0.186, 0.152, 0, 0, SATIN], [y + 0.02, 0.184, 0.15, 0, 0, SATIN], [y + 0.055, 0.176, 0.144, 0, 0, SILVER], [y + 0.075, 0.17, 0.138]], 8, SATIN, false);
  for (const s of [-1, 1]) {
    if (!jamal) { if (s > 0) f.on(P('waist'), HIPS.clone().multiply(new THREE.Matrix4().makeTranslation(0, y, 0))).plate([[-0.05, 0.035], [0.05, 0.035], [0.04, -0.03], [0, -0.05], [-0.04, -0.03]], 0.15, 0.04, GLOW, GOLD, 0.55), f.on(P('waist'), HIPS); f.block(y - 0.2, y - 0.07, [0.05, 0.022, 0.155 * s, 0.04], [0.06, 0.03, 0.165 * s, 0.03], PURPLE, CRYSTAL); continue; }
    const n = 8;
    const ring = (r, z) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0.026 * s + r * Math.cos(a), y + r * Math.sin(a), z + 0.012 * s * Math.cos(a)]; });
    const [o, i, o2] = [ring(0.05, 0.168), ring(0.032, 0.184), ring(0.05, 0.184)];
    for (let k = 0; k < n; k++) { const j = (k + 1) % n; f.quad(o2[k], o2[j], i[j], i[k], TRIM), f.quad(o[k], o[j], o2[j], o2[k], GOLD); }
    f.block(y - 0.2, y - 0.07, [0.05, 0.022, 0.155 * s, 0.04], [0.06, 0.03, 0.165 * s, 0.03], PURPLE, CRYSTAL);
  }
  // down the front, and his tails
  const strip = (list, name, x, z, sw) => { for (const [n, y0, y1, a, b] of list) f.on(P(n), HIPS).quad([x - a, y0, z], [x + a, y0, z], [x + b, y1, z], [x - b, y1, z], sw), void name; };
  const [q, front] = [0.93, 0.172];
  // (not on whoever's got a hood)
  if (id < 6 || id > 9) {
  strip([['sash', q - 0.24, q, 0.066, 0.07], ['sash1', q - 0.46, q - 0.24, 0.058, 0.066], ['sash2', q - 0.62, q - 0.46, 0.05, 0.058]], '', 0, front, CLOTH);
  f.on(P('sash2'), HIPS).tri([-0.05, q - 0.62, front], [0.05, q - 0.62, front], [0, q - 0.69, front], [0, 0], [1, 0], [0.5, 1], GOLD);
  }
  const r = 0.99;
  if (jamal)   for (const [n, s] of [['tailL', 1], ['tailR', -1]]) {
    const z = -0.152;
    f.on(P('tails')).quad([0.012 * s, r - 0.18, z - 0.01], [0.165 * s, r - 0.18, z + 0.02], [0.15 * s, r, z + 0.03], [0, r, z], DEEP);
    f.on(P(n)).quad([0.04 * s, r - 0.62, z - 0.03], [0.14 * s, r - 0.5, z - 0.02], [0.165 * s, r - 0.18, z + 0.02], [0.012 * s, r - 0.18, z - 0.01], DEEP).tri([0.04 * s, r - 0.62, z - 0.03], [0.14 * s, r - 0.5, z - 0.02], [0.08 * s, r - 0.72, z - 0.035], [0, 0], [1, 0], [0.5, 1], GOLD);
  }
  cut.set(body, { under: u.geometry(), over: f.geometry(), bones, slim: w });
  return cut.get(body);
}

// (what they were holding, or wearing on their back: gone)
const HELD = /^(Bottle|Speech|Cheque|Flail|Tray|Grenade|Bag|Mixer|Camera|Flash|Speaker|Lead|Cable|Coil|Tip|Basket|Bouquet|Mug|Balloon)$/;
const shapes = new Map(); // (each one's signature: worked out once)
// Onto a figure of one of them (CastFigure; it can have a spacesuit on: spacesuit.js). Gives back what moves it: { pieces, under, over, own, material, move(t, how much it's blowing about) }
export function dress(figure, game, who) {
  const id = gunOf(who);
  let mesh = null;
  figure.root.traverse((o) => o.isSkinnedMesh && !o.userData.suit && o.name !== 'Rage' && (mesh ??= o));
  if (!id || !mesh?.skeleton.bones.some((b) => clean(b.name) === 'ThighL')) return null;
  const { under, over, bones, slim } = sew(mesh, id);
  const { skeleton } = mesh;
  const names = skeleton.bones.map((b) => clean(b.name));
  const list = [...skeleton.bones];
  const inverses = [...skeleton.boneInverses];
  const at = new Map();
  const pieces = [];
  // (square with the figure, whichever way the bone it's on points)
  const square = (i, p, b) => (_m.copy(skeleton.boneInverses[i]).multiply(_n.makeTranslation(p)).decompose(b.position, b.quaternion, b.scale), skeleton.bones[i].add(b), b);
  const piece = (b, delay, drift, side) => pieces.push({ o: b, p: b.position.clone(), q: b.quaternion.clone(), s: b.scale.clone(), delay, drift: V(...drift), side });
  const hung = {};
  for (const [n, on, p] of bones) {
    const b = new THREE.Bone();
    const i = names.indexOf(on);
    if (i >= 0) square(i, p, b);
    else at.get(on).b.add(b), b.position.copy(p).sub(at.get(on).p);
    at.set(n, { b, p });
    list.push(b), inverses.push(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    const of = PIECES.find((q) => q[0] === n);
    if (of) piece(b, of[3], of[4], of[5]);
    else hung[n] = [b, b.quaternion.clone()];
  }
  const material = forged(game, id === 1 ? undefined : ARMS[id - 1].colours, PAINTS[who]?.armour);
  const add = (g, sk, bind) => {
    const m = new THREE.SkinnedMesh(g, material);
    (m.userData.suit = true), (m.userData.shared = true), (m.frustumCulled = false);
    mesh.parent.add(m);
    m.position.copy(mesh.position), m.quaternion.copy(mesh.quaternion), m.scale.copy(mesh.scale);
    m.bind(sk, bind);
    return m;
  };
  const kit = { id, slim, under: add(under, skeleton, mesh.bindMatrix), over: add(over, new THREE.Skeleton(list, inverses), mesh.bindMatrix), pieces, material, chest: at.get('chest').b, moving: [], held: skeleton.bones.filter((b) => HELD.test(clean(b.name))) };
  if (id > 1) {
    const J = (n) => V().setFromMatrixPosition(_m.copy(skeleton.boneInverses[names.indexOf(n)]).invert());
    const tops = [];
    const bit = (on, off, delay, drift, side = 1) => {
      const b = new THREE.Group();
      const o = off.map((v, i) => (slim < 1 && on === 'Spine' ? v * [0.85, 0.93, 1][i] : v));
      square(names.indexOf(on), J(on).add(V(...o)), b);
      // (theirs mirrors a shoulder by turning it inside out: the piece itself stays the right way round)
      const g = new THREE.Group();
      b.add(g), tops.push(b), piece(b, delay, drift, side);
      if (slim < 1 && (on === 'Spine' || on === 'Hips')) g.scale.x = 0.86;
      return g.add(new THREE.Group()), g.children[0];
    };
    const belt = new THREE.Group(), crest = new THREE.Group();
    belt.position.y = -0.02, at.get('waist').b.add(belt), crest.position.set(0, 0.0, 0.186 * slim), crest.scale.setScalar(slim), at.get('chest').b.add(crest), tops.push(belt, crest);
    kit.moving = signature(id, { bit, belt, crest });
    if (!shapes.has(id)) {
      const m = movers(tops, [0, 0.21, 0.5, 0.9, 1.7], (t) => kit.moving.forEach((fn) => fn(t, t)));
      const all = below(tops);
      shapes.set(id, { which: all.map((o) => m.has(o)), geometry: join(tops, all.filter((o) => m.has(o))).geometry });
    }
    const { which, geometry } = shapes.get(id);
    const nodes = [...tops, ...below(tops).filter((_, n) => which[n])];
    kit.own = add(geometry, new THREE.Skeleton(nodes, nodes.map(() => new THREE.Matrix4())), new THREE.Matrix4());
  }
  kit.show = (on) => { for (const m of [kit.under, kit.over, kit.own]) if (m) m.visible = on; };
  // Every frame: whatever hangs or turns on it. k: how much it's blowing about
  kit.move = (t, k = 0) => {
    for (const fn of kit.moving) fn(t, k);
    const turn = (n, x, z) => { const o = hung[n]; if (o) o[0].quaternion.copy(o[1]).multiply(_q.setFromEuler(_e.set(x, 0, z))); };
    turn('sash1', -0.08 - 0.3 * k + 0.071 * Math.sin(t * 6), 0.11 * Math.sin(t * 4) * k), turn('sash2', -0.08 - 0.2 * k + 0.1 * Math.sin(t * 6 - 1), 0.13 * Math.sin(t * 4 - 1) * k);
    turn('tailL', 0.11 + 0.55 * k + 0.069 * Math.sin(4 * t), 0.05), turn('tailR', 0.11 + 0.55 * k + 0.069 * Math.sin(4 * t + 0.8), -0.05);
  };
  kit.bare = () => { for (const b of kit.held) b.scale.setScalar(0.0001); };
  return kit;
}
const [_m, _n] = [new THREE.Matrix4(), new THREE.Matrix4()];
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
