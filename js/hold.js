// Your own off hand, hanging on, while the bride's magnet has everything else in the church (three.js; the Groom, Dec 25). It's in the room, not stuck on
// your screen: it has hold of the pew you're holding, wherever that is, and the pew's in front of whatever's behind it. For game.js:
//
//   after()   next to its updateWeapon: is it holding, and the same hand's put away out of your first-person model
//   view()    at the end of its syncCamera: you're on the end of that arm, so wherever you look, there's your hand on the pew; and off your feet,
//             you're level with it, over to one side
//
// Everybody's is a copy of a left arm with joints in its fingers: their own, if they've got one. The Groom and the Best Man have the Father of the Bride's
// (the same suit), in their own colour; the DJ has a bare one; the Bartender's is his right, the other way round.

import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { castMaterial } from './cast.js';
import { BRIDE as K, UP, WARD } from './level2.js';
import { PEW, STAND } from './pewplan.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = () => new THREE.Quaternion();
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v) => v * v * (3 - 2 * v);
const FINGERS = ['Index', 'Middle', 'Ring', 'Little'];
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
const REACH = V(-0.17, -0.27, -0.48); // from your eyes to your hand, once you've got hold (m; -z's where you're looking)
const BIG = 1.3;
const NOTHING = 0.0001;
const _m = new THREE.Matrix4();

// Square: along the fingers, across them (first to little), and out of the back of a left hand
const frame = (f, lat) => {
  const a = f.clone().normalize();
  const b = lat.clone().addScaledVector(a, -lat.dot(a)).normalize();
  return new THREE.Matrix4().makeBasis(b, a, V().crossVectors(a, b));
};
// What moves with a joint, in that joint's own terms: its middle, and its furthest bit from the joint
function made(root, name) {
  const [mid, far] = [V(), V()];
  const p = V();
  let n = 0;
  root.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    const j = o.skeleton.bones.findIndex((b) => b.name === name);
    const { position, skinIndex, skinWeight } = o.geometry.attributes;
    if (j < 0) return;
    const to = _m.copy(o.skeleton.boneInverses[j]).multiply(o.bindMatrix).clone();
    for (let i = 0; i < position.count; i++) for (let k = 0; k < 4; k++) {
      if (skinIndex.getComponent(i, k) !== j || skinWeight.getComponent(i, k) < 0.5) continue;
      mid.add(p.fromBufferAttribute(position, i).applyMatrix4(to));
      if (p.length() > far.length()) far.copy(p);
      n++;
    }
  });
  return n ? { mid: mid.divideScalar(n), far } : null;
}
// The Father's hand, as brown as the Groom's: only the skin in the picture
function browner(map) {
  const { width: w, height: h } = map.image;
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(map.image, 0, 0);
  const d = g.getImageData(0, 0, w, h);
  for (let i = 0; i < d.data.length; i += 4) {
    const [r, a, b] = [d.data[i], d.data[i + 1], d.data[i + 2]];
    if (r < 90 || r - b < 28 || r < a || a < b) continue;
    d.data[i] = r * 0.84, d.data[i + 1] = a * 0.72, d.data[i + 2] = b * 0.63;
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  Object.assign(t, { flipY: map.flipY, colorSpace: map.colorSpace, wrapS: map.wrapS, wrapT: map.wrapT, magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false });
  return t;
}

export class Hold {
  constructor(game) {
    this.game = game;
    this.k = 0; // 0 away, 1 there
    this.pull = 0; // and how hard it's blowing
    this.t = 0;
    this.kept = [];
    this.arms = new Map();
    this.root = new THREE.Group();
    this.root.visible = false;
    game.scene.add(this.root);
  }
  own(role) {
    const g = this.game;
    return { ex: g.exView, maid: g.maidView, crasher: g.crasherView, ring: g.ringView, flower: g.flowerView, manager: g.managerView, photo: g.photoView, caterer: g.catererView, mother: g.motherView }[role];
  }
  armOf(role) {
    const g = this.game;
    const formal = !role || role === 'groom' || role === 'bestman';
    const [key, from, right] = formal ? ['groom', g.managerView] : role === 'dj' ? ['flower', g.flowerView] : role === 'bartender' ? ['bartender', g.bartenderView, true] : [role, this.own(role)];
    if (!from) return null;
    if (this.arms.has(key)) return this.arms.get(key);
    const root = cloneSkinned(from.a.scene);
    root.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      const was = o.material;
      o.material = castMaterial(was, (m) => {
        const map = formal && m.map ? browner(m.map) : m.map;
        return g.lambert({ ...m, map, emissive: 0x4a443e, emissiveMap: map });
      });
      o.frustumCulled = false;
      if (was.name === 'Rage' || o.name === 'Rage' || o.parent?.name === 'Rage') o.visible = false; // (the Mother's other sleeves)
    });
    const mixer = new THREE.AnimationMixer(root);
    mixer.clipAction(from.a.clips.get('Idle')).play();
    mixer.update(0);
    const s = right ? '_R' : '_L';
    const bone = (n) => root.getObjectByName(n);
    // (only the one arm, and nothing in its hand)
    for (const n of [right ? 'Wrist_L' : 'Wrist_R', 'Basket', 'Board', 'Camera', 'Mustard', 'Wine', 'Pour']) bone(n)?.scale.setScalar(NOTHING);
    const flip = new THREE.Group();
    flip.scale.set(right ? -BIG : BIG, BIG, BIG);
    flip.add(root);
    this.root.add(flip);
    const arm = {
      flip, root, side: right ? -1 : 1, wrist: bone('Wrist' + s), sleeve: bone('Sleeve' + s), is: made(root, 'Sleeve' + s), thumb: ['Thumb', 'ThumbTip'].map((n) => bone(n + s)).filter(Boolean),
      fingers: FINGERS.map((n) => ['', 'Mid', 'Tip'].map((m) => bone(n + m + s)).filter(Boolean)),
    };
    arm.rest = [arm.wrist, arm.sleeve, ...arm.thumb, ...arm.fingers.flat()].filter(Boolean).map((b) => [b, b.position.clone(), b.quaternion.clone(), b.scale.clone()]);
    this.arms.set(key, arm);
    return arm;
  }

  // (everything back where the hands' own animation left it: it only sets what it's moved)
  before() {
    for (const [b, s] of this.kept) b.scale.copy(s);
    this.kept.length = 0;
  }
  // on: they're holding on; blown: and it's got them off their feet
  after(c, on, blown, dt) {
    this.k = clamp(this.k + (on ? dt / 0.36 : -dt / 0.24));
    this.pull += ((on && blown ? 1 : 0) - this.pull) * Math.min(1, dt * 5);
    this.t = this.k ? this.t + dt : 0;
    this.role = c.role;
    this.on = on;
    if (!this.k) return void (this.grab = null);
    // (it's one hand: not in two places)
    const own = this.own(c.role);
    for (const n of own ? ['Wrist_L', 'Basket'] : []) {
      const b = own.root.getObjectByName(n);
      if (b) this.kept.push([b, b.scale.clone()]), b.scale.setScalar(NOTHING);
    }
  }

  // What there is to get hold of near your hand: along the top of the back of a pew, as it's drawn; or up the corner of a post
  // { at, f: which way your fingers go over it, lat: along it, first finger to little one }
  find(pos, yaw) {
    const look = V(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = V(-look.z, 0, look.x);
    const near = V(pos.x, 0, pos.z).addScaledVector(look, -REACH.z).addScaledVector(right, REACH.x);
    const you = V(pos.x, 0, pos.z);
    const C = this.game.scenery.bride?.congregation;
    let best = null;
    STAND.box.forEach((b, k) => {
      const o = STAND.on[k] && C?.at[k];
      if (!b || o?.x === undefined || Math.hypot(pos.x - clamp(pos.x, b.min.x, b.max.x), pos.z - clamp(pos.z, b.min.z, b.max.z)) > K.vortex.grip + 0.35) return;
      const yawed = o.yaw + C.crooked(k);
      const [s, c] = [Math.sin(yawed), Math.cos(yawed)];
      const [along, back] = [V(c, 0, -s), V(s, 0, c)];
      const mid = V(o.x, 0, o.z).addScaledVector(back, 0.28);
      // (between whoever else has got hold of it)
      const want = near.clone().sub(mid).dot(along);
      const a = [-1.95, -0.75, 0.75, 1.95].reduce((p, q) => (Math.abs(q - want) < Math.abs(p - want) ? q : p)) + clamp(want, -0.12, 0.12);
      const at = mid.clone().addScaledVector(along, a);
      const r = at.distanceTo(you);
      if (best && r > best.r) return;
      const over = back.clone().multiplyScalar(back.dot(look) + 0.35 * back.dot(right) >= 0 ? 1 : -1);
      // (your knuckles at the far edge of it: it's 20 cm deep)
      best = { r, at: at.addScaledVector(over, -0.012).setY(UP + o.y + PEW.h + 0.062), f: over.clone().setY(-0.06), lat: V(over.z, 0, -over.x) };
    });
    if (best) return best;
    // a post: your palm on the front of it, and your fingers round the corner
    const west = pos.x < (X0 + X1) / 2;
    const z = K.posts.reduce((a, q) => (Math.abs(q - pos.z) < Math.abs(a - pos.z) ? q : a));
    const f = V(0, 0, west ? 1 : -1);
    // (or that'd be coming back at you? Then flat across this side of it)
    if (f.dot(look) < 0) return { at: V(west ? X0 + 0.36 : X1 - 0.36, UP + 1.32, z + f.z * 0.385), f: V(west ? -1 : 1, 0.1, 0), lat: V(0, -1, 0) };
    return { at: V(west ? X0 + 0.585 : X1 - 0.585, UP + 1.32, z + f.z * 0.27), f, lat: V(0, -1, 0) };
  }

  view(camera, pos, yaw, motion) {
    this.root.visible = this.k > 0;
    if (!this.k) return;
    if (this.on || !this.grab) this.grab = this.find(pos, yaw);
    const G = this.grab;
    const [t, w, m] = [this.t, this.pull, 0.35 + 0.65 * motion];
    // you, on the end of it
    const to = V(REACH.x, REACH.y + 0.1 * w + 0.03 * w * Math.sin(t * 5.3), REACH.z - 0.03 * w).applyAxisAngle(V(0, 1, 0), yaw);
    const eye = G.at.clone().sub(to);
    eye.x = clamp(eye.x, X0 + 0.35, X1 - 0.35);
    eye.z = clamp(eye.z, K.z0 + 0.4, K.z1 - 0.4);
    camera.position.lerp(eye, ease(clamp(this.k / 0.8)));
    camera.position.y += 0.02 * m * w * Math.sin(t * 8);
    camera.rotation.z += (0.1 + 0.05 * Math.sin(t * 3.7) + 0.012 * Math.sin(t * 17)) * m * w;
    camera.rotation.x += 0.015 * m * w * Math.sin(t * 9 + 1);
    camera.updateMatrixWorld(true);
    const arm = this.armOf(this.role);
    for (const o of this.arms.values()) o.flip.visible = o === arm;
    if (arm) this.pose(arm, G, camera);
  }

  // (G.open: they're not shut on anything, and it's palm.js that's asking)
  // Knuckles at G.at, fingers along G.f and shut over the edge, and the arm back to your shoulder. (In the room; a right hand's done in the mirror)
  pose(arm, G, camera) {
    const [t, w] = [this.t, this.pull];
    const come = ease(clamp(this.k / 0.75));
    // (every couple of seconds it slips, and it grabs again)
    const u = (t % 2.7) / 2.7;
    const slip = w * ease(clamp((u - 0.62) / 0.22)) * (1 - ease(clamp((u - 0.88) / 0.07)));
    const shut = ease(clamp((this.k - 0.66) / 0.34)) * (1 - 0.45 * slip);
    const { flip, side } = arm;
    for (const [b, p, q, s] of arm.rest) b.position.copy(p), b.quaternion.copy(q), b.scale.copy(s);
    // (from down by your side)
    const from = V(-0.26, -0.45, -0.32).applyMatrix4(camera.matrixWorld);
    const lat = G.lat.clone();
    const f = G.f.clone().normalize();
    const at = G.at.clone().addScaledVector(lat, 0.05 * slip);
    at.y += 0.13 * Math.sin(Math.PI * come) * (1 - 0.4 * come) + 0.012 * (1 - shut);
    at.addScaledVector(lat, 0.0015 * w * Math.sin(t * 41));
    at.lerpVectors(from, at, come);
    const shoulder = (G.elbow ?? V(-0.24, -0.4, 0.1)).clone().applyMatrix4(camera.matrixWorld);
    // into its own space, where it's the size it was made
    flip.updateMatrixWorld(true);
    const inv = flip.matrixWorld.clone().invert();
    const [goal, elbow] = [at.applyMatrix4(inv), shoulder.applyMatrix4(inv)];
    if (side < 0) f.x *= -1, lat.x *= -1;
    arm.root.updateMatrixWorld(true);
    const where = (b) => V().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv);
    const turn = (b, q) => {
      const p = parentQ(b, flip);
      b.quaternion.premultiply(p).premultiply(q).premultiply(p.invert());
      b.updateMatrixWorld(true);
    };
    const wrist = where(arm.wrist);
    const [i, mid, l] = [0, 1, 3].map((n) => where(arm.fingers[n][0]));
    const now = frame(mid.clone().sub(wrist), l.clone().sub(i));
    // (the wrist cocked up a bit: the arm comes from below)
    const palm = V().crossVectors(lat, f).normalize().multiplyScalar(side);
    const spin = Q().setFromRotationMatrix(frame(f, lat).multiply(now.transpose()));
    const knuckles = i.add(l).multiplyScalar(0.5).sub(wrist).applyQuaternion(spin);
    turn(arm.wrist, spin);
    arm.wrist.position.copy(arm.wrist.parent.worldToLocal(goal.clone().sub(knuckles).applyMatrix4(flip.matrixWorld)));
    arm.wrist.updateMatrixWorld(true);
    const F = f;
    // fingers: along the top, and down the far side
    const axis = V().crossVectors(F, palm).normalize();
    arm.fingers.forEach((chain, n) => {
      const bends = G.open ? G.open[n].slice(0, chain.length - 1) : chain.length > 2 ? [0.06, 0.75] : [0.12];
      bends.forEach((a, k) => {
        const is = where(chain[k + 1]).sub(where(chain[k])).normalize();
        const bend = G.open ? a + (k ? G.open[n][0] : 0) : a * shut - 0.25 * (1 - shut) + 0.06 * n * shut;
        const want = F.clone().multiplyScalar(Math.cos(bend)).addScaledVector(palm, Math.sin(bend)).addScaledVector(lat, (G.open ? 0.17 : 0.07 * (1 - 0.6 * shut)) * (n - 1.5)).normalize();
        turn(chain[k], Q().setFromUnitVectors(is, want));
      });
      turn(chain.at(-1), Q().setFromAxisAngle(axis, G.open ? G.open[n][2] : (chain.length > 2 ? 0.85 : 1.15) * shut));
    });
    // the thumb, down this side of it
    if (arm.thumb.length > 1) {
      const is = where(arm.thumb[1]).sub(where(arm.thumb[0])).normalize();
      const want = F.clone().multiplyScalar(0.55).addScaledVector(lat, -0.8).addScaledVector(palm, 0.08 + 0.1 * shut).normalize();
      turn(arm.thumb[0], Q().setFromUnitVectors(is, want));
    }
    // and the rest of the arm, all the way back to you: pulled out as long as it has to be
    if (arm.sleeve && arm.is) {
      const at0 = where(arm.sleeve);
      const is = arm.is.mid.clone().applyMatrix4(arm.sleeve.matrixWorld).applyMatrix4(inv).sub(at0).normalize();
      const want = elbow.sub(at0);
      const long = want.length();
      const end = arm.is.far.clone().applyMatrix4(arm.sleeve.matrixWorld).applyMatrix4(inv).sub(at0).length();
      turn(arm.sleeve, Q().setFromUnitVectors(is, want.normalize()));
      const a = ['x', 'y', 'z'].reduce((p, q) => (Math.abs(arm.is.mid[q]) > Math.abs(arm.is.mid[p]) ? q : p));
      arm.sleeve.scale[a] *= clamp(long / end, 1, 2.2);
      arm.sleeve.updateMatrixWorld(true);
    }
  }
}
// Which way a joint's parent is turned, inside `flip` (which may be a mirror: so by going up the tree, not from the world)
function parentQ(b, flip) {
  const q = Q();
  for (let p = b.parent; p && p !== flip; p = p.parent) q.premultiply(p.quaternion);
  return q;
}
