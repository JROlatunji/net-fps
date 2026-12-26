// The bride's end (docs/level-2.md 5, “Her end”), as it looks: the Groom's own scene (Dec 26). She roars and tries to do it again; there's nothing plugged in, so it
// falters, and flux comes out of her everywhere instead, all over all of you, and Dr Quench in the face. Down she goes, her hand hits the floor, and the magnet rolls off
// it. He walks up and strokes her cheek, and she strokes him back. They're like that from then on. And then the magnet's yours: it floats over your hand, and it's what
// opens the way out. church.js runs this; bridecut.js END is when each bit of it is, SHOTS.fall films it, and bride.js has the rules.
import * as THREE from 'three';
import { BRIDE as K, GLASS, UP } from './level2.js';
import { END, waits } from './bridecut.js';
import { Squirt } from './squirt.js';
import { saucedSkin } from './ex-effects.js';
import { waddle } from './outandabout.js';

const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (k) => k * k * (3 - 2 * k);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const [_a, _b, _c] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const [_q, _p, _w] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion()];
const { x: HX, z: HZ } = K.home;
// Where he's stood while she's at it (he wants to see), and then by her cheek
export const HIS = { front: [HX + 0.4, HZ + 7.4], by: [HX + 1.55, HZ + 5.05] };
const LOW = 0.5; // m into the floor she lies, so her face is where he can get at it
const KNEEL = 0.5;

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
const bones = (root, names) => names.map((n) => root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n)));

export class HerEnd {
  constructor(church) {
    this.church = church;
    // (her chest's shut: her Death clip was made for when there was something in it to get out)
    this.doors = ['Door.L', 'Door.R'].map((n) => church.bone(n)).filter(Boolean).map((b) => [b, b.quaternion.clone(), b.position.clone()]);
    this.flux = new Squirt(church.root, { n: 900, lasts: END.empty - END.spray, spurts: 10, thick: 1.9, floor: UP + 0.04 });
    this.jets = Array.from({ length: 17 }, (_, k) => {
      const a = k * 2.4;
      const far = 5 + 5 * ((k * 0.618) % 1);
      return { from: [HX + 0.5 * Math.sin(a), UP + 1.6 + 3.6 * ((k * 0.414) % 1), HZ + 0.4 + 0.4 * Math.cos(a)], to: [HX + far * Math.sin(a), UP, HZ + far * Math.cos(a)], s: 0.9 + 0.5 * ((k * 0.3) % 1), wide: 3 };
    });
  }
  shut() {
    for (const [b, q, p] of this.doors) b.quaternion.copy(q), b.position.copy(p);
  }

  // Her. t: s into it (99: it's over); b: where she was when it started
  her(t, [x, z, yaw], time) {
    const { church } = this;
    const r = church.her.root;
    const k = soft(clamp(t / 0.8));
    r.position.set(x + (HX - x) * k, UP - LOW * soft(clamp((t - END.fall - 0.9) / 1.2)), z + (HZ - z) * k);
    r.rotation.y = yaw * (1 - k);
    // (the flux building up in her; and it's not stopping there)
    const swell = soft(clamp((t - END.dead) / (END.spray - END.dead))) * (1 - soft(clamp((t - END.spray - 0.4) / 3)));
    r.scale.set(1 + 0.16 * swell, 1 + 0.03 * swell, 1 + 0.16 * swell);
    if (t < END.raise) church.pose('Roar', 0.3 + t * 0.95);
    // (up goes the ring: harder, and harder; and nothing)
    else if (t < END.dead) church.pose('Feed', 0.24 * soft(clamp((t - END.raise) / 0.5)) + 0.02 * Math.sin(t * 47) * clamp((t - END.raise) / 2));
    else if (t < END.spray) church.pose('Stuck', 0.4 + (t - END.dead) * 0.6);
    else if (t < END.fall) church.pose('Roar', 1.1 + 0.35 * Math.sin((t - END.spray) * 5.2)), (r.rotation.y = 0.5 * Math.sin((t - END.spray) * 2.3)), (r.position.x += 0.07 * Math.sin(t * 53));
    else church.pose('Death', 0.9 + (t - END.fall));
    this.shut();
    // and she strokes him back, with the hand that hasn't had a ring on it
    if (t < END.back) return;
    r.updateWorldMatrix(true, true);
    this.arm ??= bones(r, ['Forearm.L', 'UpperArm.L', 'Hand.L']);
    const [fore, upper, hand] = this.arm;
    const s = 0.5 + 0.5 * Math.sin(time * 1.5);
    reach([fore, upper], hand, V(HIS.by[0] + 0.42, UP + 1.25 - 0.45 * s, HIS.by[1] - 0.12), soft(clamp((t - END.back) / 1.6)), V(1.2, 0.7, -0.9));
  }

  update(act, T, time, dt) {
    const { church } = this;
    const on = act === 'fall';
    const t = on ? T : ['loot', 'go'].includes(act) ? 99 : -1;
    this.himself(t, time, dt);
    if (t < 0 && this.wet) this.dry();
    // everywhere, and in his face; and all of you (wherever anybody is)
    if (on && t >= END.spray - 0.1 && t < END.empty + 2) {
      const { game } = church;
      const from = [HX, UP + 3.6, HZ + 0.8];
      const at = [...game.remote.values()].map((o) => o.group.position).map((p) => ({ from, to: [p.x, p.y + 1.4, p.z], s: 1, wide: 3 }));
      const him = { from: [HX + 0.1, UP + 3.2, HZ + 0.9], to: [HIS.front[0], UP + 1.72, HIS.front[1]], s: 0.62, wide: 0.7 };
      this.flux.update(t - END.spray, [him, ...this.jets, him, ...at, him], game.camera.position);
    } else this.flux.update(-1, []);
    // the magnet: it tries, and it can't; and off it comes, and rolls away from her
    if (!on || !church.ring) return;
    const ring = church.ring.root;
    const off = T >= END.ring;
    const trying = T > END.raise && T < END.dead;
    church.worn?.root.traverse((o) => o.name === 'Field' && (o.visible = T < END.raise || (trying && Math.sin(T * T * 5) > -0.2 + 1.1 * clamp((T - END.raise) / (END.dead - END.raise)))));
    if (church.worn) church.worn.root.visible = !off;
    ring.visible = off;
    ring.traverse((o) => o.name === 'Field' && (o.visible = false));
    if (!off) return void (this.from = null);
    this.from ??= church.bone('RingSocket').getWorldPosition(V(0, 0, 0));
    const f = this.from;
    const s = T - END.ring;
    const k = clamp(s / END.roll);
    const u = 1 - (1 - k) ** 2;
    // (off the end of her finger, a wobble, and round in a bit of a curve)
    ring.position.set(f.x + (K.loot[0] - f.x) * u + 0.9 * Math.sin(Math.PI * u), UP + 0.9 + Math.max(0, f.y - UP - 0.9) * Math.max(0, 1 - s * 3), f.z + (K.loot[1] - f.z) * u);
    ring.scale.setScalar(5);
    ring.rotation.set((Math.PI / 2) * soft(clamp((s - END.roll + 0.5) / 0.6)) * 0, 0.6 + 0.4 * u, -7 * u);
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
      // (looking up at her; and it knocks him back on his heels)
      r.position.set(HIS.front[0], UP, HIS.front[1] + (spray ? 0.12 + 0.05 * Math.sin(time * 37) : 0));
      r.rotation.set(spray ? -0.2 : 0, Math.PI, 0);
      return;
    }
    const k = clamp((t - END.walk) / (END.kneel - END.walk));
    if (k < 1) return void go(HIS.front, HIS.by, k);
    // down on his knees beside her, his hand on her cheek
    const low = soft(clamp((t - END.kneel) / 0.7));
    r.position.set(HIS.by[0], UP - KNEEL * low, HIS.by[1]);
    r.rotation.set(0, -Math.PI / 2 - 0.25, 0);
    this.limbs ??= bones(r, ['Shin.L', 'Shin.R', 'Spine', 'Head', 'Forearm.R', 'UpperArm.R', 'Hand.R']);
    const [sl, sr, spine, head, fore, upper, hand] = this.limbs;
    for (const b of [sl, sr]) b.rotateX(1.5 * low);
    spine.rotateX(0.16 * low), head.rotateX(0.12 * low), head.rotateZ(0.16 * low);
    r.updateWorldMatrix(true, true);
    const s = 0.5 + 0.5 * Math.sin(time * 1.9);
    church.bone('Head').getWorldPosition(this.cheek ??= V(0, 0, 0));
    reach([fore, upper], hand, _c.set(this.cheek.x + 0.42, this.cheek.y + 0.12 - 0.3 * s, this.cheek.z + 0.1).clone(), soft(clamp((t - END.kneel - 0.4) / 0.9)), V(0.4, -1, 0.5));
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

  // Whoever's picked it up: it floats over their other hand, for everybody to see (the Groom, Dec 26). After everybody's been posed. br: as it was sent
  carry(br, act) {
    const { church } = this;
    const { game } = church;
    const ring = church.ring?.root;
    if (!ring || !br?.mh || !['go', 'launch'].includes(act)) return void (this.held = false);
    const t = game.time;
    ring.visible = true;
    ring.traverse((o) => o.name === 'Field' && (o.visible = true));
    const pull = waits(br.dr);
    const mine = br.mh === game.net?.myId && !game.obs && !game.watch;
    if (mine) {
      if (act === 'launch') return void (ring.visible = false);
      // (your own: up in front of you, off to that side)
      const cam = game.camera;
      _a.set(-1.15 * Math.min(1, cam.aspect / 1.5), 0.1 + 0.03 * Math.sin(t * 2.2), -1.45 - 0.3 * pull).applyQuaternion(cam.quaternion).add(cam.position);
      ring.position.copy(_a);
      ring.scale.setScalar(2.6);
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
    const shake = 0.03 * pull * Math.sin(t * 61);
    ring.position.x += shake, (ring.position.y -= shake);
    ring.rotation.set(0.3 * Math.sin(t * 1.3), t * (1.2 + 9 * pull), 0.25 * Math.cos(t * 1.1));
    ring.updateMatrixWorld(true);
  }
}
