// Franks, in what's left of their spacesuits (docs/level-3-gunfight.md): the ones the cult got hold of in the opening. It's the Frank off level 1's street (cast.js), with a suit cut out of his own shape, let out a bit, and split down
// the front; a pack; and a helmet with a lamp on it, that comes off, and goes back on the wrong way round. frankclips.js is how they carry on. foesview.js puts them where they are. The look's Claude's, NOT approved.
import * as THREE from 'three';
import { CastCrowd, bakeClip, castModel, frameAt, groundSpeed } from './cast.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const LOOPS = { go: 'Rush', back: 'Blind', grope: 'Grope', panic: 'Panic', tug: 'Tug', stuck: 'Stuck' };
const LOOPED = new Set(['Rush', 'Blind', 'Grope', 'Panic', 'Tug', 'Stuck', 'Idle']);

// The suit: every bit of him that's one of these joints', stood off from it
function suit(src) {
  const g = src.geometry.index ? src.geometry.toNonIndexed() : src.geometry.clone();
  const names = src.skeleton.bones.map((b) => b.name);
  const A = g.attributes;
  const [white, dark] = [[], []];
  const [a, b, c, n] = [V(), V(), V(), V()];
  const of = (i) => { let w = 0; let j = 0; for (let k = 0; k < 4; k++) if (A.skinWeight.getComponent(i, k) > w) (w = A.skinWeight.getComponent(i, k)), (j = A.skinIndex.getComponent(i, k)); return names[j]; };
  const box = new THREE.Box3().setFromBufferAttribute(A.position);
  const mid = (box.min.z + box.max.z) / 2;
  for (let i = 0; i < A.position.count; i += 3) {
    const who = of(i);
    a.fromBufferAttribute(A.position, i), b.fromBufferAttribute(A.position, i + 1), c.fromBufferAttribute(A.position, i + 2);
    const at = n.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    const limb = /Arm|arm|Thigh|Shin|Foot/.test(who);
    // (round his back and his sides, and open all down the front: that's where he came out)
    const body = /Spine|Hips/.test(who) && at.y < 1.42 && (at.z < mid + 0.02 || abs(at.x) > 0.3);
    if (limb) (/Foot/.test(who) ? dark : white).push([i, 0.032]);
    else if (body) white.push([i, 0.05]);
  }
  const cut = (list) => {
    const out = new THREE.BufferGeometry();
    const p = [];
    const q = { normal: [], skinIndex: [], skinWeight: [] };
    for (const [i, far] of list) for (let k = i; k < i + 3; k++) {
      p.push(A.position.getX(k) + A.normal.getX(k) * far, A.position.getY(k) + A.normal.getY(k) * far, A.position.getZ(k) + A.normal.getZ(k) * far);
      q.normal.push(A.normal.getX(k), A.normal.getY(k), A.normal.getZ(k));
      for (const s of ['skinIndex', 'skinWeight']) for (let m = 0; m < 4; m++) q[s].push(A[s].getComponent(k, m));
    }
    out.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), out.setAttribute('normal', new THREE.Float32BufferAttribute(q.normal, 3));
    out.setAttribute('skinIndex', new THREE.Float32BufferAttribute(q.skinIndex, 4)), out.setAttribute('skinWeight', new THREE.Float32BufferAttribute(q.skinWeight, 4));
    out.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2));
    return out;
  };
  const mesh = (list, color) => ({ geometry: cut(list), material: new THREE.MeshLambertMaterial({ color, name: 'suit' }) });
  return [mesh(white, 0xdfe4ea), mesh(dark, 0x59636e)].filter((m) => m.geometry.attributes.position.count);
}
const { abs } = Math;

export class SpaceFranks {
  constructor(game, root, max = 90) {
    const a = castModel('frank');
    if (!a) return;
    this.ok = true;
    this.max = max;
    this.crowd = new CastCrowd({ ...a, meshes: [...a.meshes, ...suit(a.meshes[0])] }, max, (o) => game.lambert(o), root);
    this.clips = Object.fromEntries([...Object.values(LOOPS), 'Trip', 'Claw', 'Idle', 'Walk'].map((n) => [n, bakeClip(a, n)]));
    this.pace = groundSpeed(this.clips.Rush, ['Foot.L', 'Foot.R']) || 3;
    const joints = this.clips.Idle.joints;
    this.head = joints.get('Head');
    this.spine = joints.get('Spine');
    // (his head's top is where the helmet's worked out from)
    const box = new THREE.Box3().setFromBufferAttribute(a.meshes[0].geometry.attributes.position);
    this.top = box.max.y;
    const make = (geo, material, order = 0) => { const m = new THREE.InstancedMesh(geo, material, max); (m.frustumCulled = false), (m.count = 0), (m.renderOrder = order), root.add(m); return m; };
    const white = game.lambert({ color: 0xe9edf2 });
    const dark = game.lambert({ color: 0x3a4450 });
    this.R = 0.37;
    this.cap = [
      make(new THREE.SphereGeometry(this.R, 10, 7), new THREE.MeshBasicMaterial({ color: 0x9fd4ee, transparent: true, opacity: 0.2, depthWrite: false, fog: false }), 3),
      make(new THREE.CylinderGeometry(0.36, 0.39, 0.09, 10, 1, true, Math.PI * 0.42, Math.PI * 1.16).translate(0, -0.22, 0), white),
      make(new THREE.SphereGeometry(this.R + 0.015, 10, 7, Math.PI * 1.08, Math.PI * 0.84), white), // (the back of it, so you can tell which way round it is)
      make(new THREE.BoxGeometry(0.15, 0.09, 0.13).translate(0, this.R + 0.03, 0.05), dark),
    ];
    // a crack across it
    const crack = new THREE.BufferGeometry().setFromPoints([[-0.2, 0.18, 0.27], [-0.06, 0.1, 0.36], [-0.1, 0, 0.37], [0.05, -0.05, 0.37], [0.03, -0.17, 0.33]].flatMap((p, i, l) => (i ? [V(...l[i - 1]), V(...p)] : [])));
    this.lines = new THREE.LineBasicMaterial({ color: 0xffffff, fog: false });
    this.crackGeo = crack;
    this.pack = make(new THREE.BoxGeometry(0.46, 0.52, 0.2), white);
    this.loose = []; // helmets that have come off: { p, v, q, w, t }
    this.lamps = [];
  }
  begin() {
    (this.n = 0), (this.caps = 0), (this.lamps.length = 0);
  }
  // One of them. o: { x, y, z, yaw, do, t, v, back (it's on the wrong way round), hat, flash, tint, id }
  put(o) {
    if (!this.ok || this.n >= this.max) return;
    const i = this.n++;
    let name = o.do === 'trip' ? 'Trip' : ['wind', 'hit'].includes(o.do) ? 'Claw' : o.do === 'go' && o.back ? 'Blind' : LOOPS[o.do] ?? 'Rush';
    if (name === 'Rush' && o.v < 0.4) name = 'Idle';
    const b = this.clips[name];
    const rate = name === 'Rush' ? Math.min(1.8, Math.max(0.6, o.v / this.pace)) : 1;
    o.at = (o.at ?? o.id * 3) + (o.dt ?? 0) * rate;
    const t = LOOPED.has(name) ? o.at : name === 'Claw' ? (o.do === 'hit' ? 0.45 + o.t : o.t) : o.t;
    _q.setFromAxisAngle(Y, o.yaw + Math.PI);
    if (o.do === 'out') _s.setScalar(Math.min(1, 0.3 + o.t * 1.6)); else _s.setScalar(1);
    _m.compose(_p.set(o.x, o.y + (o.lift ?? 0), o.z), _q, _s);
    this.crowd.set(i, _m, b, frameAt(b, t, LOOPED.has(name)), o.flash ?? 0, o.tint);
    const at = (j) => _j.fromArray(this.crowd.data, (i * this.crowd.J + j) * 16);
    this.pack.setMatrixAt(i, _k.copy(at(this.spine)).multiply(_t.makeTranslation(0, 1.02, -0.36)));
    if (!o.hat) return;
    const c = this.caps++;
    _k.copy(at(this.head)).multiply(_t.makeTranslation(0, this.top - 0.24, 0.02));
    if (o.back) _k.multiply(_t.makeRotationY(Math.PI));
    for (const m of this.cap) m.setMatrixAt(c, _k);
    this.lamps.push(_p.set(0, this.R + 0.05, 0.14).applyMatrix4(_k).clone());
  }
  // Off it comes. (And up to the magnet, if it's that that had it)
  off(x, y, z, to = null) {
    const a = Math.random() * 6.28;
    this.loose.push({ p: V(x, y + 1.6, z), v: to ? V(0, 2.5, 0) : V(Math.sin(a) * 2.4, 4.6, Math.cos(a) * 2.4), q: new THREE.Quaternion(), w: V(Math.random() * 9 - 4, Math.random() * 9 - 4, 3), t: 0, to, floor: y + 0.32 });
    if (this.loose.length > 24) this.loose.shift();
  }
  end(dt) {
    if (!this.ok) return;
    for (const o of this.loose) {
      o.t += dt;
      if (o.to) { const d = _p.copy(o.to).sub(o.p); const l = d.length(); if (l > 0.5) o.v.addScaledVector(d.divideScalar(l), 60 * dt), o.v.multiplyScalar(Math.exp(-1.6 * dt)); else o.v.set(0, 0, 0), o.w.set(0, 0, 0); }
      else { o.v.y -= 9 * dt; if (o.p.y < o.floor && o.v.y < 0) (o.v.y = -o.v.y * 0.5), (o.v.x *= 0.7), (o.v.z *= 0.7), o.w.multiplyScalar(0.7); }
      o.p.addScaledVector(o.v, dt), (o.p.y = o.to ? o.p.y : Math.max(o.floor - 0.02, o.p.y));
      o.q.premultiply(_q.setFromEuler(_e.set(o.w.x * dt, o.w.y * dt, o.w.z * dt)));
      if (this.caps >= this.max) continue;
      const c = this.caps++;
      _k.compose(o.p, o.q, _s.setScalar(1));
      for (const m of this.cap) m.setMatrixAt(c, _k);
    }
    this.loose = this.loose.filter((o) => o.t < (o.to ? 60 : 9));
    this.crowd.finish(this.n);
    (this.pack.count = this.n), (this.pack.instanceMatrix.needsUpdate = true);
    for (const m of this.cap) (m.count = this.caps), (m.instanceMatrix.needsUpdate = true);
  }
  dispose() {
    if (!this.ok) return;
    for (const m of [...this.crowd.meshes, ...this.cap, this.pack]) m.removeFromParent(), m.dispose();
    this.crowd.texture?.dispose(), this.crackGeo.dispose(), this.lines.dispose();
  }
}
const Y = V(0, 1, 0);
const [_p, _s, _q, _e] = [V(), V(), new THREE.Quaternion(), new THREE.Euler()];
const [_m, _j, _k, _t] = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()];
