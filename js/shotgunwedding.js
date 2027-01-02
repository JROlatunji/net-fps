// What an Usher shoots you with, in level 3's last fight (the Groom, Jan 2: he was firing out of an empty hand): a double-barrelled shotgun, done up for the wedding. Black and pale blue like the rest of them, with a bow
// on it and ribbons off it. Only what you see: what it does, when, and where it comes out of is foes.js, as it was. So it's up to his shoulder while he aims, its mouths are where his bolts start (foes.js usher `from`),
// and he breaks it open behind something in the rest he always had. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { KIT, MAKE, SMOKE } from './cultists.js';
import { JOINTS } from './foeshapes.js';
import { BASE } from './implode.js';
import { CHEST, HIPS, Pose } from './troupe.js';

const { V, loft, light, strip, M } = KIT;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const soft = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));

// Stood on its butt: +y's down the barrels, +z's the top of it. Made BIG times the size, so that it bends at the hinge and not over a foot of it (troupe.js shares a bend out over 0.3 m)
const BIG = 5;
const HINGE = 0.4, LONG = 1.08, MID = 0.55; // m from the butt: where it breaks, how long it is, and where it's held from
function gun() {
  const g = new THREE.Group();
  // the stock, down from the breech to his shoulder, and the breech
  g.add(loft([V(0, 0, -0.1), V(0, 0.05, -0.1), V(0, 0.2, -0.055), V(0, 0.28, -0.02), V(0, 0.375, 0)], [[0.045, 0.1], [0.05, 0.1], [0.036, 0.055], [0.05, 0.055], [0.085, 0.07]], 6, M.dark));
  g.add(loft([V(0, -0.012, -0.1), V(0, 0.018, -0.1)], [[0.054, 0.108], [0.054, 0.108]], 6, M.ice));
  for (const s of [-1, 1]) {
    // a hammer; and a barrel, belled at the end, with a ring of light round the mouth of it
    g.add(loft([V(s * 0.05, 0.33, 0.05), V(s * 0.055, 0.29, 0.13)], [0.02, 0.012], 4, M.ice));
    g.add(loft([V(s * 0.056, 0.43, 0.01), V(s * 0.056, 0.95, 0.01), V(s * 0.062, LONG, 0.01)], [0.056, 0.05, 0.072], 7, M.dark));
    g.add(loft([V(s * 0.062, LONG - 0.025, 0.01), V(s * 0.062, LONG + 0.008, 0.01)], [0.08, 0.08], 7, M.ice));
    const f = light(1.5 * BIG);
    f.position.set(s * 0.062, LONG + 0.03, 0.01), g.add(f);
  }
  // the rib down the top, and the bit his other hand's on
  g.add(loft([V(0, 0.44, 0.062), V(0, 1.05, 0.062)], [[0.014, 0.012], [0.014, 0.012]], 4, M.ice));
  g.add(loft([V(0, 0.45, -0.05), V(0, 0.6, -0.065), V(0, 0.74, -0.045)], [[0.07, 0.04], [0.075, 0.045], [0.04, 0.02]], 6, M.dark));
  // and the bow: two loops, a knot, and two long ends
  for (const s of [-1, 1]) {
    g.add(loft([V(s * 0.02, 0.84, 0.09), V(s * 0.14, 0.86, 0.21), V(s * 0.27, 0.85, 0.2), V(s * 0.25, 0.83, 0.07), V(s * 0.02, 0.84, 0.08)], [[0.03, 0.02], [0.06, 0.022], [0.075, 0.024], [0.06, 0.022], [0.03, 0.02]], 4, M.ice));
    g.add(strip([[V(s * 0.06, 0.84, -0.03), V(0, 1, 0)], [V(s * 0.12, 0.83, -0.18), V(0, 1, 0.1)], [V(s * 0.09, 0.8, -0.32), V(0, 1, 0)], [V(s * 0.15, 0.77, -0.46), V(0, 1, 0.1)]], 0.07, M.veil));
  }
  g.add(loft([V(0, 0.785, 0.09), V(0, 0.895, 0.09)], [[0.05, 0.045], [0.05, 0.045]], 5, M.ice));
  return g;
}
const made = () => { const g = new THREE.Group(); const o = gun(); o.scale.setScalar(BIG), g.add(o); return g; };
// (and him with it, for when he goes: implode.js)
function armed() {
  const g = MAKE.usher(), o = gun();
  o.position.set(-0.3, 0.9, 0.32), o.rotation.set(0, 0, -0.65);
  g.add(o);
  return g;
}
Object.assign(MAKE, { shotgun: made, armed });
Object.assign(SMOKE, { shotgun: 1, armed: SMOKE.usher });
Object.assign(BASE, { shotgun: [0, HINGE * BIG, 0], armed: BASE.usher });
JOINTS.shotgun = [HINGE * BIG, 99];

// How it's held. Each: where the middle of it is, which way it points, which way the top of it faces, and how much his right and left hands are on it. Off his chest, as he's stood, but `aim`, which is off the ground he's on
const HOLD = {
  port: [V(0.02, 1.3, 0.34), V(0.62, 0.74, 0.12), V(0.3, -0.1, -0.95), 1, 1],
  over: [V(-0.3, 1.72, 0.02), V(-0.1, 0.62, -0.78), V(0, -0.78, -0.62), 1, 0], // (on his shoulder: his other arm's showing the Franks the way)
  knee: [V(0.06, 1.42, 0.36), V(0.72, 0.62, 0.3), V(-0.5, 0.75, -0.3), 1, 1],
  back: [V(0, 1.34, -0.24), V(0.6, 0.8, 0), V(0, 0, -1), 0, 0],
  loose: [V(-0.5, 1.2, 0.34), V(-0.5, 0.35, 0.79), V(0, 0.9, -0.4), 1, 0],
};
const WHICH = { duck: 'knee', hold: 'back', lob: 'back', reel: 'loose' };
const MOUTH = V(-0.25, 1.62, 0.97); // (foes.js: where his bolts come from, with him facing +z)
// where each hand goes on it, and an elbow's way out
const GRIP = [V(0, 0.25, -0.06), V(0, 0.62, -0.075)];
const SHELLS = V(0, HINGE + 0.03, 0.12);
// his arms, as foeshapes.js `down` has them: shoulder to elbow, and elbow to the palm of his hand
const ARMS = [-1, 1].map((s) => { const [a, b, c] = [V(s * 0.27, 1.62, 0), V(s * 0.42, 1.27, -0.02), V(s * 0.4, 0.93, 0.12)]; const low = c.sub(b); low.setLength(low.length() + 0.1); return { a, up: b.sub(a), low, pole: V(s * 0.75, -1, -0.15) }; });

const turned = (q, dir, top) => { _y.copy(dir).normalize(), _z.copy(top).addScaledVector(_y, -top.dot(_y)).normalize(), _x.crossVectors(_y, _z); return q.setFromRotationMatrix(_b.makeBasis(_x, _y, _z)); };

// One of them, every frame, once he's been put how he's stood (o.now) and before he's drawn. at: where he is in the world; T: a Troupe of them; k: how quickly he gets from one way of holding it to another
export function carry(T, at, o, rig, { do: what, t, time, led, pitch }, k, more) {
  const P = o.now;
  const G = (o.gun ??= { p: V(), q: new THREE.Quaternion(), on: [1, 1], pose: new Pose(T.J), fresh: true });
  const aim = what === 'aim' || what === 'fire';
  const H = HOLD[WHICH[what] ?? (led && what === 'go' ? 'over' : 'port')];
  // his chest: where it's got to
  _c.makeTranslation(P.at.x, P.at.y, P.at.z);
  for (const b of [HIPS, CHEST]) { const [p] = rig.bones[b]; _c.multiply(_m.makeTranslation(p.x, p.y, p.z)).multiply(_m.compose(ZERO, P.q[b], _s.setScalar(P.s[b]))).multiply(_m.makeTranslation(-p.x, -p.y, -p.z)); }
  if (aim) {
    // (up to his shoulder, at whoever it is. It turns about a bit behind the mouths of it, so that's still where they are)
    const a = clamp(pitch, -0.7, 0.7);
    _d.set(0, Math.sin(a), Math.cos(a)), turned(_q, _d, UP);
    _p.copy(MOUTH).addScaledVector(FRONT, -0.25).addScaledVector(_d, 0.25 - (LONG - MID));
  } else {
    turned(_q, H[1], H[2]).premultiply(_r.setFromRotationMatrix(_b.extractRotation(_c)));
    _p.copy(H[0]).applyMatrix4(_c);
  }
  const e = G.fresh ? 1 : k;
  G.fresh = false;
  G.p.lerp(_p, e), G.q.slerp(_q, e);
  // (broken open over his knee, two in, and shut again: all in the first second of it)
  const open = what === 'duck' ? soft((t - 0.15) / 0.14) * (1 - soft((t - 0.85) / 0.1)) : 0;
  const load = what === 'duck' ? soft((t - 0.3) / 0.12) * (1 - soft((t - 0.72) / 0.1)) : 0;
  const since = time - (o.shot ?? -9);
  const kick = since >= 0 && since < 0.16 ? (1 - since / 0.16) ** 2 : 0;
  const gp = _p.copy(G.p), gq = _q.copy(G.q);
  if (kick) gp.addScaledVector(_d.set(0, 1, 0).applyQuaternion(gq), -0.1 * kick), gq.multiply(_r.setFromAxisAngle(SIDE, 0.16 * kick));
  _g.compose(gp, gq, ONE).multiply(_m.makeTranslation(0, -MID, 0));
  G.pose.clear().turn(CHEST, -0.85 * open);
  T.put(_w.multiplyMatrices(at, _g).scale(_s.setScalar(1 / BIG)), G.pose, { ...more, eye: kick ? 0.4 + 1.6 * kick : what === 'aim' ? 0.22 * clamp(t / 0.5) : 0 });
  // his hands: to it, wherever it is
  const on = aim ? BOTH : H.slice(3);
  _c.invert();
  ARMS.forEach((A, n) => {
    G.on[n] += (on[n] - G.on[n]) * e;
    if (G.on[n] < 0.02 || !rig.arms[n]) return;
    const hand = _h.copy(GRIP[n]);
    if (n && open) hand.y -= HINGE, hand.applyAxisAngle(SIDE, -0.85 * open), (hand.y += HINGE);
    if (!n && load) hand.lerp(SHELLS, load), (hand.z += 0.05 * load * Math.sin(t * 30));
    hand.applyMatrix4(_g).applyMatrix4(_c).sub(A.a);
    const [l1, l2] = [A.up.length(), A.low.length()];
    const d = clamp(hand.length(), Math.abs(l1 - l2) + 0.02, l1 + l2 - 0.005);
    _d.copy(hand).normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const bent = _v.copy(A.pole).addScaledVector(_d, -A.pole.dot(_d)).normalize();
    const elbow = bent.multiplyScalar(Math.sqrt(Math.max(0, l1 * l1 - along * along))).addScaledVector(_d, along);
    const [up, low] = rig.arms[n];
    _q1.setFromUnitVectors(_x.copy(A.up).normalize(), _y.copy(elbow).normalize());
    _q2.setFromUnitVectors(_x.copy(A.low).normalize(), _y.copy(_d).multiplyScalar(d).sub(elbow).normalize()).premultiply(_r.copy(_q1).invert());
    P.q[up].slerp(_q1, G.on[n]), P.q[low].slerp(_q2, G.on[n]);
  });
}
const [ZERO, ONE, UP, FRONT, SIDE, BOTH] = [V(), V(1, 1, 1), V(0, 1, 0), V(0, 0, 1), V(1, 0, 0), [1, 1]];
const [_x, _y, _z, _p, _d, _h, _v, _s] = Array.from({ length: 8 }, () => V());
const [_q, _r, _q1, _q2] = Array.from({ length: 4 }, () => new THREE.Quaternion());
const [_b, _c, _m, _g, _w] = Array.from({ length: 5 }, () => new THREE.Matrix4());
