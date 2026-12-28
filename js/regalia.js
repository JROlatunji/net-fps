// What the Groom's got on for the last fight (the Groom, Dec 28: “destiny style armor” in the game's own look, and his transformation). Still in a dinner jacket, as ever: lapels, a shirt front with
// studs, a bow tie, a cummerbund, tails. Only now it's plate. Made to measure on his own bones, so it does whatever he does; each piece has a bone of its own on top of that, so it can
// come flying in from wherever it likes (ceremony.js). All of it's one thing to draw, and what's under it's another. It's Claude's design, NOT approved.
import * as THREE from 'three';
import { CLOTH, CRYSTAL, DEEP, FOIL, Forge, GLOW, GOLD, PURPLE, RUBBER, SATIN, SHIRT, SILVER, TRIM, WEAVE, along, forged } from './forge.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clean = (n) => n.replace(/\W/g, '');
// Each piece: its name, the bone it's on, where the middle of it is (off that bone), s in that it lands, and where it comes from
const PIECES = [
  ...['L', 'R'].flatMap((e, i) => { const s = i ? -1 : 1; return [
    ['foot' + e, 'Foot' + e, [0, 0, 0.04], 2.75 + 0.1 * i, [s * 0.5, -0.7, 0.5]],
    ['shin' + e, 'Shin' + e, [0, -0.2, 0], 2.95 + 0.1 * i, [s * 0.8, -0.2, 0.5]],
    ['knee' + e, 'Shin' + e, [0, 0.02, 0.08], 3.15 + 0.1 * i, [s * 0.4, 0.1, 1.1]],
    ['thigh' + e, 'Thigh' + e, [0, -0.2, 0], 3.2 + 0.1 * i, [s * 0.9, 0.1, 0.3]],
    ['fore' + e, 'Forearm' + e, [0, 0, 0], 3.7 + 0.12 * i, [s * 1.1, 0, 0.6]],
    ['cap' + e, 'UpperArm' + e, [0, 0, 0], 4 + 0.12 * i, [s * 1, 0.5, 0]],
    ['wing' + e, 'Spine', [s * 0.2, 0.33, -0.03], 4.35 + 0.12 * i, [s * 1.3, 0.9, -0.5]],
  ]; }),
  ['waist', 'Hips', [0, 0.06, 0], 3.35, [0, -0.5, 0.9]],
  ['sash', 'Hips', [0, 0.0, 0.16], 3.5, [0, -0.6, 0.9]],
  ['tails', 'Hips', [0, 0.06, -0.14], 3.55, [0, -0.3, -1.1]],
  ['chest', 'Spine', [0, 0.17, 0], 3.85, [0, 0, 1.3]],
  ['back', 'Spine', [0, 0.17, -0.1], 3.95, [0, 0.3, -1.3]],
  ['collar', 'Spine', [0, 0.35, 0], 4.2, [0, 1, 0]],
  ['bow', 'Spine', [0, 0.3, 0.16], 4.75, [0, 0.2, 1.4]],
];
export const LANDS = Object.fromEntries(PIECES.map(([n, , , t]) => [n, t]));
// (what hangs: another bone or two down each, to swing)
const HANGS = { sash1: ['sash', [0, -0.24, 0]], sash2: ['sash1', [0, -0.22, 0]], tailL: ['tails', [0.09, -0.18, 0]], tailR: ['tails', [-0.09, -0.18, 0]] };

let cut = null;
function sew(mesh) {
  if (cut) return cut;
  const names = mesh.skeleton.bones.map((b) => clean(b.name));
  const J = (n) => V().setFromMatrixPosition(mesh.skeleton.boneInverses[names.indexOf(n)].clone().invert());
  const B = (n) => names.indexOf(n);
  // --- what's under it: black, close, and ribbed, with light in the joints
  const u = new Forge();
  const soft = (a, b, k) => [B(a), B(b), k];
  const Y = (n) => J(n).y;
  const [hip, spine] = [Y('Hips'), Y('Spine')];
  const trunk = (y0, y1, a, b, bone, sw = WEAVE) => u.on(bone).loft([[y0, ...a, 0, 0, sw], [y1, ...b]], 8, sw, false);
  trunk(hip - 0.1, hip + 0.03, [0.13, 0.11], [0.155, 0.12], soft('Hips', 'Hips', 1)), trunk(hip + 0.03, spine + 0.03, [0.155, 0.12], [0.15, 0.115], soft('Hips', 'Spine', 0.5));
  trunk(spine + 0.03, spine + 0.2, [0.15, 0.115], [0.185, 0.14], B('Spine')), trunk(spine + 0.2, spine + 0.34, [0.185, 0.14], [0.165, 0.1], B('Spine'));
  trunk(spine + 0.34, Y('Neck') + 0.09, [0.075, 0.075], [0.06, 0.062], soft('Neck', 'Spine', 0.6));
  for (const e of ['L', 'R']) {
    const limb = (a, b, bone, list, n = 6) => { const [p, q] = [J(a), J(b)]; const long = p.distanceTo(q); u.on(B(bone), along(p, q)).loft(list.map(([t, r, sw]) => [t * long, r, r, 0, 0, sw]), n, WEAVE); };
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
  for (const [n, on, off] of PIECES) bones.push([n, on, J(on).add(V(...off))]), all.push(n);
  const spot = Object.fromEntries(bones.map((b) => [b[0], b[2]]));
  for (const [n, [on, off]] of Object.entries(HANGS)) (spot[n] = spot[on].clone().add(V(...off))), bones.push([n, on, spot[n]]), all.push(n);
  const P = (n) => all.indexOf(n);
  const f = new Forge();
  const mirror = (s, list) => list.map(([x, ...r]) => [x * s, ...r]);
  for (const [e, s] of [['L', 1], ['R', -1]]) {
    const t = J('Foot' + e);
    f.on(P('foot' + e)).block(-0.002, 0.05, [0.066, 0.075, t.x, 0.0], [0.062, 0.07, t.x, 0], DEEP).block(-0.002, 0.075, [0.066, 0.06, t.x, 0.12], [0.05, 0.03, t.x, 0.09], PURPLE, SILVER)
      .block(-0.002, 0.045, [0.05, 0.03, t.x, 0.2], [0.035, 0.018, t.x, 0.18], GOLD).block(0.05, 0.15, [0.066, 0.066, t.x, 0], [0.074, 0.074, t.x, -0.004], SILVER);
    const [k, a] = [J('Shin' + e), J('Foot' + e)];
    // (the front of the shin's a keel, silver, on purple; and a gold cuff at the top)
    f.on(P('shin' + e), along(a, k)).loft([[0.1, 0.066, 0.07], [0.22, 0.088, 0.09], [0.34, 0.088, 0.088, 0, 0, TRIM], [0.375, 0.092, 0.092]], 6, DEEP).blade([[0, 0.05, 0.075, 0.03, 0.012], [0, 0.2, 0.105, 0.042, 0.022], [0, 0.36, 0.1, 0.022, 0.02]], [1, 0, 0], SILVER);
    f.on(P('knee' + e), new THREE.Matrix4().makeTranslation(k.x, k.y + 0.015, k.z)).plate([[0, 0.115], [0.072, 0.03], [0.05, -0.065], [0, -0.1], [-0.05, -0.065], [-0.072, 0.03]], 0.055, 0.055, CRYSTAL, SILVER, 0.66);
    const h = J('Thigh' + e);
    f.on(P('thigh' + e), along(k, h)).loft([[0.1, 0.082, 0.082, 0, 0, SILVER], [0.125, 0.092, 0.094], [0.3, 0.108, 0.112, 0.008 * s, 0.004]], 6, DEEP)
      .on(P('thigh' + e), along(k, h).multiply(new THREE.Matrix4().makeRotationY(0.5 * s).setPosition(0.012 * s, 0, 0))).plate([[-0.055, 0.12], [0.055, 0.12], [0.085, 0.24], [0.06, 0.37], [-0.06, 0.37], [-0.085, 0.24]], 0.07, 0.05, PURPLE, SILVER, 0.76);
    // the arms: rings, like a stack of plates, silver, with a strip of light, and gold at the elbow
    const [w, l] = [J('Hand' + e), J('Forearm' + e)];
    const long = l.distanceTo(w);
    f.on(P('fore' + e), along(w, l));
    for (let i = 0; i < 3; i++) f.loft([[-0.02 + i * 0.05, 0.057 + i * 0.007, 0.06 + i * 0.007], [0.018 + i * 0.05, 0.068 + i * 0.007, 0.071 + i * 0.007]], 6, i === 1 ? PURPLE : SILVER);
    f.loft([[0.125, 0.068, 0.07], [0.142, 0.068, 0.07]], 6, GLOW).loft([[0.142, 0.082, 0.085], [long - 0.02, 0.09, 0.093, 0, 0, TRIM], [long + 0.012, 0.094, 0.097]], 6, DEEP);
    f.blade([[0.03 * s, 0.1, 0.075, 0.02, 0.008], [0.05 * s, 0.2, 0.1, 0.036, 0.016], [0.1 * s, 0.32, 0.06, 0.001, 0.001]], [1, 0, 0.4], GOLD);
    // the cap of the shoulder: three lames going down it
    const [up, el] = [J('UpperArm' + e), J('Forearm' + e)];
    f.on(P('cap' + e), along(up, el));
    for (let i = 0; i < 3; i++) f.loft([[-0.07 + i * 0.062, 0.118 - i * 0.012, 0.118 - i * 0.012, 0, 0, i === 2 ? GOLD : PURPLE], [0.005 + i * 0.062, 0.128 - i * 0.012, 0.13 - i * 0.012]], 7, PURPLE);
    // and the wings: three blades each, one behind another, swept up and back past his ears; edged in silver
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
  f.on(P('chest')).loft([[c - 0.17, 0.165, 0.13, 0, 0, SILVER], [c - 0.14, 0.18, 0.148], [c - 0.01, 0.212, 0.168], [c + 0.1, 0.222, 0.166], [c + 0.175, 0.17, 0.12]], 8, PURPLE);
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
  f.on(P('back')).block(c - 0.16, c + 0.17, [0.13, 0.045, 0, -0.13], [0.16, 0.05, 0, -0.12], DEEP).block(c - 0.12, c + 0.14, [0.035, 0.03, 0, -0.18], [0.05, 0.03, 0, -0.17], SILVER).box(0, c + 0.02, -0.205, 0.03, 0.16, 0.02, GLOW);
  for (const s of [-1, 1]) f.box(0.09 * s, c - 0.11, -0.19, 0.06, 0.1, 0.05, RUBBER).box(0.09 * s, c - 0.165, -0.19, 0.05, 0.012, 0.04, GLOW);
  f.on(P('collar')).loft([[c + 0.155, 0.135, 0.12, 0, 0, GOLD], [c + 0.175, 0.13, 0.115, 0, 0, SILVER], [c + 0.2, 0.11, 0.1], [c + 0.255, 0.128, 0.118, 0, -0.01]], 8, SILVER, false);
  // the bow tie
  f.on(P('bow'), new THREE.Matrix4().makeTranslation(0, c + 0.135, 0.186));
  for (const s of [-1, 1]) f.plate([[0.012, -0.016], [0.085, -0.045], [0.095, 0], [0.085, 0.045], [0.012, 0.016]].map(([x, y]) => [x * s, y]), 0, 0.03, FOIL, GOLD, 0.8);
  f.box(0, 0, 0.022, 0.034, 0.042, 0.036, GOLD).box(0, 0, 0.042, 0.016, 0.02, 0.01, GLOW);
  // the cummerbund, and two gold rings, one through the other, to do it up
  const y = hip + 0.06;
  f.on(P('waist')).loft([[y - 0.085, 0.165, 0.14, 0, 0, SILVER], [y - 0.06, 0.182, 0.15, 0, 0, SATIN], [y - 0.02, 0.186, 0.152, 0, 0, SATIN], [y + 0.02, 0.184, 0.15, 0, 0, SATIN], [y + 0.055, 0.176, 0.144, 0, 0, SILVER], [y + 0.075, 0.17, 0.138]], 8, SATIN, false);
  for (const s of [-1, 1]) {
    const n = 8;
    const ring = (r, z) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0.026 * s + r * Math.cos(a), y + r * Math.sin(a), z + 0.012 * s * Math.cos(a)]; });
    const [o, i, o2] = [ring(0.05, 0.168), ring(0.032, 0.184), ring(0.05, 0.184)];
    for (let k = 0; k < n; k++) { const j = (k + 1) % n; f.quad(o2[k], o2[j], i[j], i[k], TRIM), f.quad(o[k], o[j], o2[j], o2[k], GOLD); }
    f.block(y - 0.2, y - 0.07, [0.05, 0.022, 0.155 * s, 0.04], [0.06, 0.03, 0.165 * s, 0.03], PURPLE, CRYSTAL);
  }
  // down the front, and his tails
  const strip = (list, name, x, z, sw) => { for (const [n, y0, y1, a, b] of list) f.on(P(n)).quad([x - a, y0, z], [x + a, y0, z], [x + b, y1, z], [x - b, y1, z], sw), void name; };
  const q = spot.sash.y;
  strip([['sash', q - 0.24, q, 0.066, 0.07], ['sash1', q - 0.46, q - 0.24, 0.058, 0.066], ['sash2', q - 0.62, q - 0.46, 0.05, 0.058]], '', 0, spot.sash.z + 0.012, CLOTH);
  f.on(P('sash2')).tri([-0.05, q - 0.62, spot.sash.z + 0.012], [0.05, q - 0.62, spot.sash.z + 0.012], [0, q - 0.69, spot.sash.z + 0.012], [0, 0], [1, 0], [0.5, 1], GOLD);
  const r = spot.tails.y;
  for (const [n, s] of [['tailL', 1], ['tailR', -1]]) {
    const z = spot.tails.z - 0.012;
    f.on(P('tails')).quad([0.012 * s, r - 0.18, z - 0.01], [0.165 * s, r - 0.18, z + 0.02], [0.15 * s, r, z + 0.03], [0, r, z], DEEP);
    f.on(P(n)).quad([0.04 * s, r - 0.62, z - 0.03], [0.14 * s, r - 0.5, z - 0.02], [0.165 * s, r - 0.18, z + 0.02], [0.012 * s, r - 0.18, z - 0.01], DEEP).tri([0.04 * s, r - 0.62, z - 0.03], [0.14 * s, r - 0.5, z - 0.02], [0.08 * s, r - 0.72, z - 0.035], [0, 0], [1, 0], [0.5, 1], GOLD);
  }
  return (cut = { under: u.geometry(), over: f.geometry(), bones });
}

// Onto a figure of his (CastFigure; it can have a spacesuit on: spacesuit.js). Gives back what moves it: { show(k), pieces, hang(time, how much), all }
export function dress(figure, game) {
  let mesh = null;
  figure.root.traverse((o) => o.isSkinnedMesh && !o.userData.suit && (mesh ??= o));
  if (!mesh?.skeleton.bones.some((b) => clean(b.name) === 'ThighL')) return null;
  const { under, over, bones } = sew(mesh);
  const { skeleton } = mesh;
  const names = skeleton.bones.map((b) => clean(b.name));
  const list = [...skeleton.bones];
  const inverses = [...skeleton.boneInverses];
  const at = new Map();
  const pieces = {};
  for (const [n, on, p] of bones) {
    const b = new THREE.Bone();
    b.name = 'Piece' + n;
    const i = names.indexOf(on);
    if (i >= 0) { skeleton.bones[i].add(b), new THREE.Matrix4().copy(skeleton.boneInverses[i]).multiply(new THREE.Matrix4().makeTranslation(p)).decompose(b.position, b.quaternion, b.scale); } else { at.get(on).b.add(b), b.position.copy(p).sub(at.get(on).p); }
    at.set(n, { b, p });
    list.push(b), inverses.push(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
    pieces[n] = { bone: b, p: b.position.clone(), q: b.quaternion.clone(), s: b.scale.clone() };
  }
  const material = forged(game);
  const add = (g, sk) => {
    const m = new THREE.SkinnedMesh(g, material);
    (m.userData.suit = true), (m.userData.shared = true), (m.frustumCulled = false);
    mesh.parent.add(m);
    m.position.copy(mesh.position), m.quaternion.copy(mesh.quaternion), m.scale.copy(mesh.scale);
    m.bind(sk, mesh.bindMatrix);
    return m;
  };
  const kit = { under: add(under, skeleton), over: add(over, new THREE.Skeleton(list, inverses)), pieces, material };
  // (with the cloth: how it hangs. k: how much it's blowing about)
  kit.hang = (time, k = 0.2, back = 0) => {
    const turn = (n, x, z) => { const o = pieces[n]; o.bone.quaternion.copy(o.q).multiply(_q.setFromEuler(_e.set(x, 0, z))); };
    turn('sash1', -0.1 - back * 0.5 + 0.35 * k * Math.sin(time * 5), 0.25 * k * Math.sin(time * 4.1)), turn('sash2', -0.1 - back * 0.5 + 0.5 * k * Math.sin(time * 5 - 1), 0.3 * k * Math.sin(time * 4.1 - 1));
    turn('tailL', 0.12 + back + 0.4 * k * Math.sin(time * 4.4), 0.1 * k), turn('tailR', 0.12 + back + 0.4 * k * Math.sin(time * 4.4 + 0.8), -0.1 * k);
  };
  return kit;
}
export const DRIFT = Object.fromEntries(PIECES.map(([n, , , , d]) => [n, d]));
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
