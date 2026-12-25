// Your own off hand, hanging on, while the bride's magnet has everything else in the church (three.js; the Groom, Dec 25). For game.js: before() and
// after(), either side of its own updateWeapon. Whichever hand you're looking at, whoever you are:
//
//   most guests   their own left hand and sleeve, out of their own first-person model: whatever's in it is put away, and it goes where this says
//   Groom, Best Man, Bartender   only have a right arm, so it's that one's twin, the other way round
//   DJ            the old hands, like his right one
//
// It comes up open, shuts on the rail, and holds. Once it's blowing, your arm's pulled out straight, it shakes, and every so often your fingers slip along
// the rail and grab it again. The rail's the top of the pew, or the post, whichever you've got.

import * as THREE from 'three';
import { UP } from './level2.js';
import { pewBy } from './pews.js';
import { Bits } from './office.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castMaterial } from './cast.js';
import { suitSleeve } from './models.js';
import { equipment } from './props.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => v * v * (3 - 2 * v);
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'];
const [_a, _b, _c, _p] = [V(), V(), V(), V()];
const [_q, _r, _s] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const [_m, _n] = [new THREE.Matrix4(), new THREE.Matrix4()];
// Where whatever moves with a joint is, on the whole, in that joint's own terms: which way a sleeve goes, or where a fist is. (They're all made differently)
function heart(root, name) {
  const at = V();
  let n = 0;
  root.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const j = o.skeleton.bones.findIndex((b) => b.name === name);
    const { position, skinIndex, skinWeight } = o.geometry.attributes;
    if (j < 0) return;
    const to = _m.copy(o.skeleton.boneInverses[j]).multiply(o.bindMatrix).clone();
    for (let i = 0; i < position.count; i++) for (let k = 0; k < 4; k++) {
      if (skinIndex.getComponent(i, k) !== j || skinWeight.getComponent(i, k) < 0.5) continue;
      at.add(_a.fromBufferAttribute(position, i).applyMatrix4(to));
      n++;
    }
  });
  return n ? at.divideScalar(n) : null;
}

// Where your knuckles are, which way your fingers point, and which way they go from the first to the little one: in front of your eyes (m, -z ahead)
const GRIPS = {
  pew: { at: V(-0.225, -0.085, -0.56), f: V(0.14, 0.5, -0.85), lat: V(-0.96, -0.02, -0.26), arm: V(-0.3, -0.72, 0.62) },
  post: { at: V(-0.21, -0.02, -0.54), f: V(0.62, 0.2, -0.76), lat: V(-0.08, -0.98, -0.16), arm: V(-0.45, -0.55, 0.7) },
};
const frame = (f, lat, to) => {
  // (square: along the fingers, across them, and out of the back or the palm)
  _a.copy(f).normalize();
  _b.copy(lat).addScaledVector(_a, -lat.dot(_a)).normalize();
  _c.crossVectors(_a, _b);
  return to.makeBasis(_b, _a, _c.clone());
};

export class Hold {
  constructor(game) {
    this.game = game;
    this.k = 0; // 0 away, 1 there
    this.pull = 0; // and how hard it's blowing
    this.t = 0;
    this.kept = [];
    this.rigs = new Map();
    this.root = new THREE.Group();
    this.root.visible = false;
    game.weapon.add(this.root);
    const mat = game.lambert({ vertexColors: true, emissive: 0x2a1c18 });
    // what you've got hold of: the end of a pew, and one of the posts up the walls
    const pew = new Bits();
    pew.box(-1.5, 0.16, -0.03, 0.03, -0.035, 0.035, '#9a6640').box(-1.5, 0.16, -0.2, -0.03, -0.014, 0.014, '#6a3d24').box(0.16, 0.25, -0.5, 0.055, -0.055, 0.055, '#7a4a2c').box(0.15, 0.26, 0.055, 0.085, -0.065, 0.065, '#9a6640');
    const post = new Bits();
    post.box(-0.034, 0.034, -1.2, 1.2, -0.034, 0.034, '#5a5660').box(-0.05, 0.05, 0.2, 0.25, -0.05, 0.05, '#7a7684').box(-0.05, 0.05, -0.4, -0.35, -0.05, 0.05, '#7a7684');
    this.rails = { pew: pew.mesh(mat), post: post.mesh(mat) };
    this.root.add(this.rails.pew, this.rails.post);
    this.layers();
  }
  layers() {
    this.root.traverse((o) => o.layers.mask = this.game.sleeve.layers.mask);
  }
  // Whose left hand that is: { root, wrist, fingers, side: 1 a left hand, -1 a right one the other way round, spare: what's in it }
  rigOf(role) {
    const g = this.game;
    const own = { ex: g.exView, maid: g.maidView, crasher: g.crasherView, ring: g.ringView, flower: g.flowerView, manager: g.managerView, photo: g.photoView, caterer: g.catererView, mother: g.motherView }[role];
    const key = own ? role : role === 'bartender' && g.bartenderView ? 'bartender' : (role === 'groom' || role === 'bestman' || !role) && g.fp ? 'groom' : 'dj';
    if (this.rigs.has(key)) return this.rigs.get(key);
    let rig;
    const parts = (root, side) => {
      const s = side > 0 ? '_L' : '_R';
      const bone = (n) => root.getObjectByName(n + s);
      return { root, side, wrist: bone('Wrist'), fingers: FINGERS.map((n) => ['', 'Mid', 'Tip'].map((m) => bone(n + m)).filter(Boolean)), thumb: ['', 'Tip'].map((m) => bone('Thumb' + m)).filter(Boolean), sleeve: bone('Sleeve'), along: heart(root, 'Sleeve' + s) };
    };
    if (own) rig = { ...parts(own.root, 1), own: true, spare: ['Mustard', 'Basket'].map((n) => own.root.getObjectByName(n)).filter(Boolean) };
    else if (key === 'dj') {
      // (his other hand, and a sleeve)
      const root = new THREE.Group();
      const hand = new THREE.Mesh(equipment('empty'), g.bottle.material);
      const arm = new THREE.Mesh(suitSleeve(), g.bottle.material);
      arm.scale.set(0.8, 0.8, 0.5);
      root.add(hand, arm);
      rig = { root, side: -1, block: { hand, arm } };
    } else {
      // (its twin: a copy of the right arm, with nothing in its hand, and only the arm kept)
      const from = key === 'groom' ? g.fp : g.bartenderView;
      const root = cloneSkinned(from.a.scene);
      root.traverse((o) => {
        if (!o.isSkinnedMesh) return;
        const lit = key === 'groom' ? {} : { emissive: 0x907655 };
        o.material = castMaterial(o.material, (m) => g.lambert({ ...m, ...lit, ...(lit.emissive ? { emissiveMap: m.map } : {}) }));
        o.frustumCulled = false;
      });
      // (in the pose its owner stands about in)
      const mixer = new THREE.AnimationMixer(root);
      mixer.clipAction(from.a.clips.get('Idle')).play();
      mixer.update(0);
      for (const n of key === 'groom' ? ['Bottle', 'UpperArm'] : ['Wine', 'Pour']) root.getObjectByName(n)?.scale.setScalar(0.0001);
      rig = key === 'groom' ? { root, side: -1, fist: ['BottleHand', 'Sleeve', 'BottleBase', 'BottleCork'].map((n) => [root.getObjectByName(n), heart(root, n) ?? V()]) } : parts(root, -1);
    }
    if (!rig.own) {
      rig.flip = new THREE.Group();
      rig.flip.scale.x = -1;
      rig.flip.add(rig.root);
      this.root.add(rig.flip);
      this.layers();
      // (just as it came, to start from every time)
      if (!rig.block) rig.rest = this.bones(rig).map((b) => [b, b.position.clone(), b.quaternion.clone()]);
    }
    this.rigs.set(key, rig);
    return rig;
  }
  bones(rig) {
    return rig.fist ? [rig.root] : [rig.wrist, rig.sleeve, ...rig.thumb, ...rig.fingers.flat()].filter(Boolean);
  }

  // (everything back where the hands' own animation left it: it only sets what it's moved)
  before() {
    for (const [b, p, q, s] of this.kept) b.position.copy(p), b.quaternion.copy(q), b.scale.copy(s);
    this.kept.length = 0;
  }
  // on: they're holding on; blown: and it's got them off their feet
  after(c, on, blown, dt) {
    this.k = Math.max(0, Math.min(1, this.k + (on ? dt / 0.34 : -dt / 0.22)));
    this.pull += ((on && blown ? 1 : 0) - this.pull) * Math.min(1, dt * 5);
    this.t += dt;
    this.root.visible = this.k > 0;
    if (!this.k) return void (this.t = 0);
    const { pos } = this.game;
    if (on) this.what = pos.y > UP + 1.5 || pewBy(pos, 1.3) ? 'pew' : 'post';
    const rig = this.rigOf(c.role ?? 'groom');
    for (const r of this.rigs.values()) if (r.flip) r.flip.visible = r === rig;
    const G = GRIPS[this.what ?? 'pew'];
    const [t, w] = [this.t, this.pull];
    const come = ease(clamp(this.k / 0.75));
    // (every couple of seconds it slips, and it grabs again)
    const u = (t % 2.7) / 2.7;
    const slip = w * ease(clamp((u - 0.62) / 0.22)) * (1 - ease(clamp((u - 0.88) / 0.07)));
    const shut = ease(clamp((this.k - 0.7) / 0.3)) * (1 - 0.42 * slip);
    const shake = 0.0022 + 0.0045 * w;
    const f = _p.copy(G.f).clone();
    const lat = G.lat.clone();
    const at = G.at.clone();
    at.x += Math.sin(t * 31) * shake + 0.02 * w;
    at.y += Math.sin(t * 37 + 1) * shake + 0.035 * w - 0.4 * (1 - come);
    at.z += -0.05 * w - 0.05 * (1 - come);
    const rail = this.rails[this.what ?? 'pew'];
    for (const n of Object.keys(this.rails)) this.rails[n].visible = this.rails[n] === rail;
    // the rail, lying across the fingers, on the palm side of the knuckles
    frame(f, lat, _m);
    const palm = _c.crossVectors(lat, f).normalize().clone();
    rail.position.copy(at).addScaledVector(palm, 0.042).addScaledVector(_a.copy(f).normalize(), -0.004);
    if (this.what === 'post') rail.quaternion.setFromUnitVectors(_b.set(0, 1, 0), _c.copy(lat).negate().normalize());
    else rail.quaternion.setFromRotationMatrix(_n.makeBasis(_a.copy(lat).negate().normalize(), _b.set(0, 1, 0).addScaledVector(_a, -_a.y).normalize().clone(), _c.crossVectors(_a, _b).clone()));
    at.addScaledVector(_a.copy(lat).normalize(), 0.045 * slip); // (along it)
    this.pose(rig, at, f, lat, G.arm.clone(), come, shut);
    if (rig.spare?.length) for (const b of rig.spare) this.keep(b), b.scale.multiplyScalar(Math.max(0.0001, 1 - 2.5 * this.k));
  }
  keep(b) {
    this.kept.push([b, b.position.clone(), b.quaternion.clone(), b.scale.clone()]);
  }

  // Put its knuckles at `at`, pointing along f, and shut its fingers. (All in front of your eyes: this.root's space)
  pose(rig, at, f, lat, arm_, come, shut) {
    if (rig.block) {
      const { hand, arm } = rig.block;
      hand.position.set(-at.x, at.y + 0.012, at.z + 0.04);
      hand.rotation.set(-0.35, 0.2, -0.5);
      arm.position.copy(hand.position).add(_a.set(0.03, -0.07, 0.08));
      arm.quaternion.setFromUnitVectors(_b.set(0, 0, 1), _a.set(0.35, -0.75, 0.75).normalize());
      return;
    }
    // (a right hand the other way round: so everything it's after is, too)
    if (rig.side < 0) (at.x *= -1), (f.x *= -1), (lat.x *= -1), (arm_.x *= -1);
    const root = rig.own ? this.root.parent : rig.flip;
    if (rig.rest) for (const [b, p, q] of rig.rest) b.position.copy(p), b.quaternion.copy(q);
    else for (const b of this.bones(rig)) this.keep(b);
    root.updateWorldMatrix(true, false);
    rig.root.updateMatrixWorld(true);
    const inv = _m.copy(root.matrixWorld).invert().clone();
    const where = (b) => V().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv);
    const spin = new THREE.Quaternion();
    const turnTo = (f0, lat0) => spin.setFromRotationMatrix(frame(f, lat, new THREE.Matrix4()).multiply(frame(f0, lat0, new THREE.Matrix4()).transpose()));
    if (rig.fist) {
      // the Groom's: a fist already, round a bottle. So round the rail, the way the bottle was
      const [hand, sleeve, base, cork] = rig.fist.map(([b, h]) => h.clone().applyMatrix4(b.matrixWorld).applyMatrix4(inv));
      f.copy(arm_).negate();
      turnTo(hand.clone().sub(sleeve), base.clone().sub(cork));
      const r = rig.root;
      r.quaternion.premultiply(spin);
      r.position.sub(hand).applyQuaternion(spin).add(at).add(_a.set(0, 0.036, 0.03)); // (up where you can see it)
      return;
    }
    const [i, m, l] = [rig.fingers[0][0], rig.fingers[1][0], rig.fingers[3][0]].map(where);
    const wrist = where(rig.wrist);
    turnTo(m.clone().sub(wrist), l.clone().sub(i));
    // the wrist, and everything on it
    const knuckles = i.add(l).multiplyScalar(0.5);
    const to = at.clone().sub(knuckles.sub(wrist).applyQuaternion(spin));
    const turn = (b, q) => {
      // (q: in this space; said in its parent's)
      b.parent.getWorldQuaternion(_q).premultiply(root.getWorldQuaternion(_r).invert());
      b.quaternion.premultiply(_q).premultiply(q).premultiply(_q.invert());
      b.updateMatrixWorld(true);
    };
    const own = rig.wrist.quaternion.clone();
    turn(rig.wrist, spin);
    rig.wrist.quaternion.slerpQuaternions(own, rig.wrist.quaternion.clone(), come);
    const spot = wrist.lerp(to, come).applyMatrix4(root.matrixWorld);
    rig.wrist.position.copy(rig.wrist.parent.worldToLocal(spot));
    rig.wrist.updateMatrixWorld(true);
    // the arm it's on the end of
    if (rig.sleeve && rig.along) {
      const is = rig.along.clone().applyMatrix4(rig.sleeve.matrixWorld).applyMatrix4(inv).sub(where(rig.wrist)).normalize();
      turn(rig.sleeve, new THREE.Quaternion().slerp(_r.setFromUnitVectors(is, arm_.normalize()).clone(), come));
    }
    // and the fingers, round it
    const F = f.clone().normalize();
    const palm = new THREE.Vector3().crossVectors(lat, f).normalize().multiplyScalar(rig.side);
    const axis = new THREE.Vector3().crossVectors(F, palm).normalize();
    rig.fingers.forEach((chain, n) => {
      const bends = chain.length > 2 ? [0.75, 1.75] : [1.05];
      bends.forEach((a, k) => {
        const [b, next] = [chain[k], chain[k + 1]];
        const is = where(next).sub(where(b)).normalize();
        const bend = a * shut + 0.1 * n * shut * 0.4 - 0.12 * (1 - shut);
        const want = F.clone().multiplyScalar(Math.cos(bend)).addScaledVector(palm, Math.sin(bend));
        turn(b, _s.identity().slerp(_r.setFromUnitVectors(is, want).clone(), come).clone());
      });
      turn(chain.at(-1), new THREE.Quaternion().setFromAxisAngle(axis, 0.75 * shut));
    });
    // (and the thumb, the other way: up from underneath)
    if (rig.thumb.length > 1) {
      const is = where(rig.thumb[1]).sub(where(rig.thumb[0])).normalize();
      const want = palm.clone().multiplyScalar(0.8).addScaledVector(F, 0.35 - 0.3 * shut).addScaledVector(lat, -0.55 + 0.25 * shut).normalize();
      turn(rig.thumb[0], new THREE.Quaternion().slerp(_r.setFromUnitVectors(is, want).clone(), come));
    }
  }
}
// What it does to your view, once it's got you off your feet: up, over to one side, and out towards her. b: her [x, z]
export function flutter(camera, pos, b, k, t, motion) {
  if (k < 0.01) return;
  const [dx, dz] = [b[0] - pos.x, b[1] - pos.z];
  const l = Math.hypot(dx, dz) || 1;
  const m = k * (0.35 + 0.65 * motion);
  camera.position.x += (dx / l) * 0.28 * m + 0.03 * m * Math.sin(t * 7);
  camera.position.z += (dz / l) * 0.28 * m;
  camera.position.y += (0.16 + 0.07 * Math.sin(t * 5.3)) * m;
  camera.rotation.z += (0.13 + 0.07 * Math.sin(t * 3.7) + 0.02 * Math.sin(t * 17)) * m;
  camera.rotation.x += 0.02 * m * Math.sin(t * 9 + 1);
}
