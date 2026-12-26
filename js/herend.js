// The bride's end (docs/level-2.md 5, “Her end”), as it looks: the Groom's own scene (Dec 26). She roars and tries to do it again: it charges up just as it does before it
// quenches (quench.js), and there's nothing plugged in, so it peters out, and flux comes out of her instead, every drop of it, at Dr Quench's face. Over she
// goes, flat on her back, arms out, and the magnet rolls off her finger. He lies down beside her with his hand on her cheek, and she puts her other arm round him. They're like
// that from then on. And then the magnet's yours: it floats over your hand, and it's what opens the way out. church.js runs this; bridecut.js END is when each bit of it is,
// SHOTS.fall films it, and bride.js has the rules.
import * as THREE from 'three';
import { BRIDE as K, GLASS, UP } from './level2.js';
import { END, chargeAt, waits } from './bridecut.js';
import { Squirt } from './squirt.js';
import { saucedSkin } from './ex-effects.js';
import { waddle } from './outandabout.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (k) => k * k * (3 - 2 * k);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [_a, _b, _c, _d] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const [_q, _p, _w] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const { x: HX, z: HZ } = K.home;
// Where he's stood while she's at it (he wants to see), then where he walks round her, and by her
export const HIS = { front: [HX + 0.4, HZ + 7.4], round: [HX + 3.4, HZ + 1.6], by: [HX + 1.32, HZ - 2.95] };
const FLAT = { back: 2.1, low: 1.8 }; // m: how far back she goes, and how far down (SitUp's on a slab)
const RY = V(0, 1, 0);

// An arm, [forearm, upper arm] and the hand on the end of it: the hand to `to` (or as near as it goes), its elbow bent towards `out`; k, how far of the way there
const aim = (joint, child, at) => {
  joint.updateWorldMatrix(true, true);
  joint.getWorldPosition(_a);
  child.getWorldPosition(_b).sub(_a).normalize();
  _q.setFromUnitVectors(_b, _c.copy(at).sub(_a).normalize());
  joint.parent.getWorldQuaternion(_p);
  joint.getWorldQuaternion(_w).premultiply(_q);
  joint.quaternion.copy(_p.invert().multiply(_w));
  joint.updateWorldMatrix(false, true);
};
export function reach([fore, upper], hand, to, k, out) {
  if (k <= 0 || !fore || !upper || !hand) return;
  const was = [fore.quaternion.clone(), upper.quaternion.clone()];
  upper.updateWorldMatrix(true, true);
  const [s, e, h] = [upper, fore, hand].map((o) => o.getWorldPosition(V(0, 0, 0)));
  const [a, b] = [s.distanceTo(e), e.distanceTo(h)];
  const line = to.clone().sub(s);
  const d = Math.max(Math.abs(a - b) + 0.01, Math.min(a + b - 0.01, line.length()));
  line.normalize();
  const along = (a * a - b * b + d * d) / (2 * d);
  const side = out.clone().addScaledVector(line, -out.dot(line)).normalize();
  const elbow = s.clone().addScaledVector(line, along).addScaledVector(side, Math.sqrt(Math.max(0, a * a - along * along)));
  aim(upper, fore, elbow);
  aim(fore, hand, s.clone().addScaledVector(line, d));
  if (k < 1) [fore, upper].forEach((j, n) => j.quaternion.slerpQuaternions(was[n], j.quaternion.clone(), k));
}
// A joint, turned the way it'd be if she were stood up straight, and then by q; k, how far of the way there
const lay = (b, rest, q, k) => {
  b.parent.getWorldQuaternion(_p);
  b.quaternion.slerp(_p.invert().multiply(_w.copy(q).multiply(rest)), k);
  b.updateWorldMatrix(false, true);
};
const bones = (root, names) => names.map((n) => root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n)));

export class HerEnd {
  constructor(church) {
    this.church = church;
    // (her chest's shut: her Death clip was made for when there was something in it to get out)
    this.doors = ['Door.L', 'Door.R'].map((n) => church.bone(n)).filter(Boolean).map((b) => [b, b.quaternion.clone(), b.position.clone()]);
    this.flux = new Squirt(church.root, { n: 900, lasts: END.empty - END.spray, spurts: 10, thick: 1.9, floor: UP + 0.04 });
  }
  shut() {
    for (const [b, q, p] of this.doors) b.quaternion.copy(q), b.position.copy(p);
  }

  // Her. t: s into it (99: it's over); b: where she was when it started
  her(t, [x, z, yaw], time) {
    const { church } = this;
    const r = church.her.root;
    const k = soft(clamp(t / 0.8));
    // (over backwards: slowly, and then all at once; and a bit of a bounce)
    const s = t - END.fall;
    const over = clamp(s / 1.15) ** 2.2;
    const bounce = s > 1.15 ? 0.22 * Math.abs(Math.sin((s - 1.15) * 7)) * Math.exp(-(s - 1.15) * 5) : 0;
    r.position.set(x + (HX - x) * k, UP - FLAT.low * over + bounce, z + (HZ - z) * k - FLAT.back * over);
    r.rotation.set(0, yaw * (1 - k), 0);
    // (the flux building up in her; and it's not stopping there)
    const swell = soft(clamp((t - END.dead) / (END.spray - END.dead))) * (1 - soft(clamp((t - END.spray - 0.4) / 3)));
    r.scale.set(1 + 0.16 * swell, 1 + 0.03 * swell, 1 + 0.16 * swell);
    if (t < END.raise) church.pose('Roar', 0.3 + t * 0.95);
    // (up goes the ring, as it does when it quenches; and she's shaking it, and it won't)
    else if (t < END.full) church.pose('RingSlam', 0.3 * soft(clamp((t - END.raise) / 0.5)) + 0.3 * clamp((t - END.raise) / (END.full - END.raise)) + 0.012 * Math.sin(t * 47) * chargeAt(t));
    else if (t < END.dead) church.pose('RingSlam', 0.6 - 0.05 * Math.abs(Math.sin((t - END.full) * 9)));
    else if (t < END.spray) church.pose('Stuck', 0.4 + (t - END.dead) * 0.6);
    else if (t < END.fall) church.pose('Roar', 1.1 + 0.35 * Math.sin((t - END.spray) * 5.2)), (r.rotation.y = 0.5 * Math.sin((t - END.spray) * 2.3)), (r.position.x += 0.07 * Math.sin(t * 53));
    else this.back(t, s, over, time);
    this.shut();
  }
  // On her back (or on the way), her arms out wide, and her face turned to him
  back(t, s, over, time) {
    const { church } = this;
    const r = church.her.root;
    const all = (this.joints ??= church.her.a.skeleton.bones.map((b) => r.getObjectByName(b.name)).filter(Boolean));
    church.pose('Roar', 1.1);
    const was = all.map((b) => [b.quaternion.clone(), b.position.clone()]);
    church.pose('SitUp', 0);
    all.forEach((b, n) => b.quaternion.copy(was[n][0].slerp(b.quaternion, over)) && b.position.copy(was[n][1].lerp(b.position, over)));
    const { bones: rig, boneInverses } = church.her.a.skeleton;
    this.rest ??= Object.fromEntries(['Spine', 'Chest', 'Neck', 'Head'].map((n) => [n, new THREE.Quaternion().setFromRotationMatrix(boneInverses[rig.findIndex((b) => b.name === n)].clone().invert())]));
    r.updateWorldMatrix(true, true);
    const flat = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2);
    for (const [n, up] of [['Spine', 0], ['Chest', 0.06], ['Neck', 0.02]]) lay(church.bone(n), this.rest[n], _q.setFromAxisAngle(V(1, 0, 0), up).multiply(flat).clone(), over);
    // (when he gets there, she turns to look at him)
    const to = soft(clamp((t - END.lie + 0.9) / 1.3));
    const turn = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -1.15 * to + 0.35 * (1 - to));
    lay(church.bone('Head'), this.rest.Head, turn.multiply(_q.setFromAxisAngle(V(1, 0, 0), 0.12)).multiply(flat).clone(), over);
    // her arms: up in the air as she goes, and down after the rest of her
    this.arms ??= [['R', -1], ['L', 1]].map(([n, side]) => [side, ...bones(r, ['Forearm.' + n, 'UpperArm.' + n, 'Hand.' + n])]);
    const { z } = r.position;
    for (const [side, fore, upper, hand] of this.arms) {
      const down = clamp((s - 0.75 - (side < 0 ? 0.25 : 0)) / 0.75) ** 2;
      const at = V(HX + side * (2.2 + 2.1 * down), UP + 0.3 + 3.6 * (1 - down), z - 1.9 - (side < 0 ? 1.5 : 0.7) * down);
      const round = side > 0 ? soft(clamp((t - END.back) / 1.8)) : 0;
      // (and round him: up his back, and down it again)
      if (round) at.lerp(V(HIS.by[0] + 0.62, UP + 1.22, HIS.by[1] - 1.75), round), (at.y += 1.1 * Math.sin(Math.PI * round));
      reach([fore, upper], hand, at, clamp(s / 0.6), V(side * round, -0.5 + 0.8 * round, 1 - 1.5 * round));
      // (her hand on the back of his head, stroking his hair)
      if (round) aim(hand, church.bone('FingersB.L'), _d.lerpVectors(church.bone('FingersB.L').getWorldPosition(_d), V(HIS.by[0] + 0.02, UP + 1.12, HIS.by[1] - 1.28 + 0.16 * Math.sin(time * 1.4)), round).clone());
    }
  }

  update(act, T, time, dt) {
    const { church } = this;
    const on = act === 'fall';
    const t = on ? T : ['loot', 'go'].includes(act) ? 99 : -1;
    this.himself(t, time, dt);
    if (t < 0 && this.wet) this.dry();
    // in his face, all of it
    if (on && t >= END.spray - 0.1 && t < END.empty + 2) {
      const { game } = church;
      const him = { from: [HX + 0.1, UP + 3.2, HZ + 0.9], to: [HIS.front[0], UP + 1.72, HIS.front[1]], s: 0.62, wide: 0.7 };
      this.flux.update(t - END.spray, [him], game.camera.position);
    } else this.flux.update(-1, []);
    // the magnet: it tries, and it can't; and off it comes, and rolls away from her
    if (!on || !church.ring) return;
    const ring = church.ring.root;
    const off = T >= END.ring;
    const trying = T > END.raise && T < END.dead;
    const charge = chargeAt(T);
    church.worn?.root.traverse((o) => o.name === 'Field' && (o.visible = T < END.raise || (trying && (T < END.full || charge > 0.35))));
    if (church.worn) church.worn.root.visible = !off;
    ring.visible = off;
    ring.traverse((o) => o.name === 'Field' && (o.visible = false));
    if (!off) return void (this.from = null);
    this.from ??= church.bone('RingSocket').getWorldPosition(V(0, 0, 0));
    const f = this.from;
    const s = T - END.ring;
    const k = clamp(s / END.roll);
    const u = soft(k); // (it only just comes off)
    // (off the end of her finger, a wobble, and round in a bit of a curve)
    ring.position.set(f.x + (K.loot[0] - f.x) * u - 0.6 * Math.sin(Math.PI * u), UP + 0.9 + Math.max(0, f.y - UP - 0.9) * Math.max(0, 1 - s * 3), f.z + (K.loot[1] - f.z) * u);
    ring.scale.setScalar(5);
    ring.rotation.set(0, 1.35 + 0.2 * u, -17 * u);
  }

  // Dr Quench: come to see what she's up to; and he gets it full in the face; and he couldn't be happier
  himself(t, time, dt) {
    const { church } = this;
    const f = church.him;
    if (!f || t < 0) return void (this.was = null);
    this.was ??= t < 1 ? [f.root.position.x, f.root.position.z] : HIS.by;
    const r = f.root;
    r.visible = true;
    church.throat.constant = 1e5;
    const spray = t >= END.spray && t < END.empty;
    const clip = spray ? 'Welcome' : t < END.spray ? 'Despair' : 'Idle';
    if (church.hisClip !== clip) {
      f.mixer.stopAllAction();
      f.mixer.clipAction(f.a.clips.get(clip)).reset().play();
      church.hisClip = clip;
    }
    f.mixer.update(dt);
    if (t >= END.spray + 0.7 && !this.wet) this.soak();
    r.scale.setScalar(1.15);
    r.rotation.order = 'YXZ';
    const go = ([ax, az], [bx, bz], k) => {
      r.position.set(ax + (bx - ax) * k, UP, az + (bz - az) * k);
      r.rotation.set(0, Math.atan2(bx - ax, bz - az), 0);
      if (k > 0 && k < 1) waddle(r, time * 13);
    };
    if (t < END.near) return void (go(this.was, HIS.front, soft(clamp((t - 0.3) / (END.near - 0.3)))));
    if (t < END.walk) {
      // (looking up at her; and it knocks him back on his heels; and he watches her go over)
      r.position.set(HIS.front[0], UP, HIS.front[1] + (spray ? 0.12 + 0.05 * Math.sin(time * 37) : 0));
      r.rotation.set(spray ? -0.2 : 0, Math.PI, 0);
      return;
    }
    // round her, and to her
    const k = (t - END.walk) / (END.lie - END.walk);
    if (k < 0.55) return void go(HIS.front, HIS.round, k / 0.55);
    const beside = [HIS.by[0] + 0.25, HIS.by[1] + 0.7];
    if (k < 1) return void go(HIS.round, beside, (k - 0.55) / 0.45);
    // down on his side next to her, face to face, up on one elbow; and his other hand on her cheek
    const low = soft(clamp((t - END.lie) / 1.1));
    this.side ??= new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0.92, 0.39), V(0, 0.39, -0.92), V(-1, 0, 0)));
    r.quaternion.setFromAxisAngle(RY, -Math.PI / 2 - 0.3 * (1 - low)).slerp(this.side, low);
    r.position.set(beside[0] + (HIS.by[0] - beside[0]) * low, UP + 0.45 * low, beside[1] + (HIS.by[1] + 0.55 - beside[1]) * low);
    this.limbs ??= bones(r, ['Shin.L', 'Shin.R', 'Thigh.L', 'Spine', 'Head', 'Forearm.L', 'UpperArm.L', 'Hand.L', 'Forearm.R', 'UpperArm.R', 'Hand.R']);
    const [sl, sr, tl, spine, head, fore, upper, hand, fore2, upper2, hand2] = this.limbs;
    sl.rotateX(0.7 * low), sr.rotateX(0.35 * low), tl.rotateX(-0.35 * low);
    spine.rotateZ(0.22 * low), head.rotateZ(0.2 * low);
    r.updateWorldMatrix(true, true);
    const s = 0.5 + 0.5 * Math.sin(time * 1.9);
    const c = church.bone('Head').getWorldPosition(this.cheek ??= V(0, 0, 0));
    // (up her jaw, and back)
    reach([fore, upper], hand, V(c.x + 0.4, c.y + 0.12, c.z + 0.2 - 0.14 * s), soft(clamp((t - END.lie - 0.8) / 0.8)), V(0.3, 1, 0.6));
    head.getWorldPosition(_a);
    reach([fore2, upper2], hand2, V(_a.x + 0.12, _a.y - 0.12, _a.z - 0.12), low, V(0.2, -1, -0.4));
  }
  // Flux, all over him (and off again, if there's another go at it)
  soak() {
    this.wet = [];
    this.church.him.root.traverse((o) => {
      for (const m of o.isSkinnedMesh ? [o.material].flat() : []) if (m.map) this.wet.push([m, m.map, m.emissiveMap]), (m.map = saucedSkin(m.map, 'quench', 'flux')), m.emissiveMap && (m.emissiveMap = m.map);
    });
  }
  dry() {
    for (const [m, map, glow] of this.wet) (m.map = map), (m.emissiveMap = glow);
    this.wet = null;
  }

  // Whoever's picked it up: it floats over their other hand, for everybody to see (the Groom, Dec 26), till it's in its cradle on the rocket (rocketbay.js). After everybody's been posed. br: as it was sent
  carry(br, act) {
    const { church } = this;
    const { game } = church;
    const ring = church.ring?.root;
    if (!ring || !br?.mh || act !== 'go') return void (this.held = false);
    const t = game.time;
    ring.visible = true;
    ring.traverse((o) => o.name === 'Field' && (o.visible = true));
    const pull = waits(br.dr);
    const mine = br.mh === game.net?.myId && !game.obs && !game.watch;
    if (mine) {
      // (your own: over your palm. palm.js)
      ring.position.copy(game.palm.over);
      ring.scale.setScalar(1.45);
      ring.visible = game.palm.k > 0.3;
    } else {
      const av = game.remote.get(br.mh);
      if (!av?.model || !av.group.visible) return void (ring.visible = false);
      // (their hand up, and it's over that)
      const [fore, upper, hand] = bones(av.model, ['Forearm.L', 'UpperArm.L', 'Hand.L']);
      const face = av.group.rotation.y;
      const p = av.group.position;
      const out = (side, up, on) => V(p.x + Math.cos(face) * side - Math.sin(face) * on, p.y + up, p.z - Math.sin(face) * side - Math.cos(face) * on);
      if (hand) av.model.updateWorldMatrix(true, true), reach([fore, upper], hand, out(-0.5, 1.2 + 0.2 * pull, 0.42), 1, V(0, -1, 0)), hand.getWorldPosition(_a);
      else _a.copy(out(-0.45, 1.1, 0.45));
      ring.position.set(_a.x, _a.y + 0.95 + 0.06 * Math.sin(t * 2.2), _a.z);
      ring.scale.setScalar(4);
    }
    const shake = (mine ? 0.006 : 0.03) * pull * Math.sin(t * 61);
    ring.position.x += shake, (ring.position.y -= shake);
    ring.rotation.set(0.3 * Math.sin(t * 1.3), t * (1.2 + 9 * pull), 0.25 * Math.cos(t * 1.1));
    // (yours: side on to you, near enough, so you can see what you've got; and its lines aren't all over it till it's pulling)
    if (mine) ring.quaternion.copy(game.camera.quaternion).multiply(_q.setFromEuler(new THREE.Euler(0.12 * Math.sin(t * 1.3), 0.55 + 0.45 * Math.sin(t * 0.9), t * (0.25 + 5 * pull)))), ring.traverse((o) => o.name === 'Field' && (o.visible = pull > 0));
    ring.updateMatrixWorld(true);
  }
}
