// Everybody on level 3's jumps, off the ground (the Groom, Dec 27: “Do players have jetpack animations?”): what they do with themselves when they jump, push, float and fall, on top of
// whatever they're holding; and what comes out of the pack. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clean = (n) => n.replace(/[^A-Za-z]/g, '').replace(/^mixamorig/, '');
const X = V(1, 0, 0);
const Z = V(0, 0, 1);
const clamp = (v) => Math.max(0, Math.min(1, v));
let shared = null;
// a flame: open at the top, a point at the bottom, 1 m long
function flame(uni) {
  if (shared) return shared;
  const geo = new THREE.CylinderGeometry(1, 0.12, 1, 8, 5, true).translate(0, -0.5, 0);
  const mat = (hot) => new THREE.ShaderMaterial({ uniforms: { res: uni.res, time: uni.time }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `uniform vec2 res; uniform float time; varying vec3 vL; void main() { vec3 p = position; float d = -p.y; p.xz *= 1. + .25 * sin(d * 9. - time * 40.) * d; p.x += .5 * d * d * sin(time * 23. + d * 5.); vL = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); ${SNAP} }`,
    fragmentShader: `uniform float time; varying vec3 vL; ${NOISE} void main() { float d = -vL.y; float q = n3(vec3(vL.x * 2., d * 3. - time * 16., vL.z * 2.)); float a = (1. - d) * ${hot ? '1.5' : '1.1'} - q * ${hot ? '.5' : '.9'} * (.3 + d); if (a < .12) discard; a = floor(a * 5.) / 5.; gl_FragColor = vec4(${hot ? 'vec3(1., .97, .9) * (.4 + a)' : 'mix(vec3(.05,.3,.95), vec3(.35,.85,1.), a) * (.25 + a)'}, 1.); }` });
  return (shared = { geo, out: mat(false), core: mat(true) });
}

// av: one of the others (game.js remote), just put into a suit; suit: what suitUp gave back, with where the jets are
export class Flyer {
  constructor(av, suit, uni) {
    Object.assign(this, { av, haul: 0, k: 0, push: 0, fall: 0, float: 0, lean: 0, t: 0, was: new Map() });
    const F = (this.F = av.figure);
    this.bones = {};
    F.root.traverse((o) => { if (o.isBone) this.bones[clean(o.name)] ??= o; });
    const { geo, out, core } = flame(uni);
    this.jets = suit.jets.map((j) => {
      const g = new THREE.Group();
      for (const [m, w] of [[out, 1], [core, 0.5]]) { const o = new THREE.Mesh(geo, m); o.scale.set(w, w === 1 ? 1 : 0.55, w), (o.userData.shared = o.userData.suit = true), (o.frustumCulled = false), (o.renderOrder = 4); g.add(o); }
      g.visible = false;
      j.add(g);
      return g;
    });
    // (after each step of whatever clip it's on; and put back before the next one, or it'd wind them up)
    const [step, walk] = [F.update, F.locomote];
    F.update = (dt) => { for (const [b, q] of this.was) b.quaternion.copy(q); this.was.clear(); step.call(F, dt); this.pose(); };
    F.locomote = (v, back) => walk.call(F, this.k > 0.3 ? 0 : v, back);
  }
  // m: how they are (leapsrun.js); dt: s. Every frame
  update(m, dt, time) {
    const to = (a, b, r) => a + (b - a) * (1 - Math.exp(-r * dt));
    const y = this.av.group.position.y;
    const vy = this.y === undefined || !dt ? 0 : (y - this.y) / dt;
    this.y = y;
    this.vy = to(this.vy ?? 0, Math.max(-40, Math.min(20, vy)), 10);
    if (m.ju && !this.ju && !m.g) this.push = 1;
    this.ju = m.ju;
    this.t = time;
    this.k = to(this.k, m.lp && !m.g ? 1 : 0, m.g ? 14 : 9);
    this.push *= Math.exp(-3.4 * dt);
    this.float = to(this.float, m.fl ? 1 : 0, 8);
    this.fall = to(this.fall, !m.g && !m.fl && this.vy < -9 ? 1 : 0, 5);
    this.lean = to(this.lean, clamp((this.av.speed ?? 0) / 9) * (this.av.back > 0.5 ? -0.5 : 1), 5);
    const on = m.g ? 0 : Math.max(m.fl ? 0.7 : m.bu ? 0.4 : 0, this.push > 0.12 ? this.push * 1.5 : 0);
    this.lit = on;
    for (const [i, g] of this.jets.entries()) {
      g.visible = on > 0.05;
      const w = 0.085 * (0.8 + 0.4 * on);
      g.scale.set(w, on * (1.05 + 0.2 * Math.sin(time * 50 + i * 2)), w);
    }
  }
  // turned about one of the figure's own axes, whichever way the bone's lying
  turn(name, axis, a) {
    const b = this.bones[name];
    if (!b || Math.abs(a) < 0.004) return;
    if (!this.was.has(b)) this.was.set(b, b.quaternion.clone());
    b.parent.getWorldQuaternion(_p);
    this.F.root.getWorldQuaternion(_r);
    _p.premultiply(_r.invert()); // (from the figure to what it hangs off)
    _q.setFromAxisAngle(axis, a);
    b.quaternion.premultiply(_p).premultiply(_q).premultiply(_p.invert());
  }
  // the magnet's got them by the chest (hauled.js): bent back round it, with their head, arms and legs left behind
  dragged(k, t) {
    this.F.root.updateWorldMatrix(true, true);
    this.turn('Neck', X, -0.45 * k);
    for (const [e, s] of [['L', 1], ['R', -1]]) {
      const flap = Math.sin(t * 27 + s * 1.3);
      this.turn('Thigh' + e, X, k * (0.35 + 0.16 * s + 0.12 * flap));
      this.turn('Shin' + e, X, k * (0.6 - 0.2 * s + 0.2 * flap));
      this.turn('Foot' + e, X, 0.5 * k);
      const arm = this.bones['UpperArm' + e];
      const side = Math.sign(arm ? this.F.root.worldToLocal(arm.getWorldPosition(_v)).x : s) || s;
      this.turn('UpperArm' + e, Z, side * k * (0.7 + 0.15 * flap));
      this.turn('UpperArm' + e, X, k * (0.9 + 0.15 * flap));
    }
  }
  pose() {
    if (this.haul > 0.02) return this.dragged(this.haul, this.t);
    const { k, push, float, fall, lean, t } = this;
    if (k < 0.02) return;
    this.F.root.updateWorldMatrix(true, true);
    const sway = Math.sin(t * 2.6);
    // up: one knee up. A push: both of them, tucked. Floating: laid forward, legs trailing. Falling: running on nothing
    const run = Math.sin(t * 9);
    const up = clamp(1 - float - fall - push);
    this.turn('Hips', X, k * (0.12 * up + float * (0.12 + 0.42 * lean) - 0.25 * push - 0.15 * fall));
    this.turn('Hips', Z, k * float * 0.08 * sway);
    this.turn('Neck', X, -k * float * (0.05 + 0.3 * lean));
    for (const [e, s] of [['L', 1], ['R', -1]]) {
      this.turn('Thigh' + e, X, k * (up * (s > 0 ? -0.75 : 0.25) + float * (0.3 + 0.12 * s + 0.1 * Math.sin(t * 3.1 + s)) - 0.9 * push + fall * 0.8 * run * s));
      this.turn('Shin' + e, X, k * (up * (s > 0 ? 1 : 0.5) + float * (0.6 - 0.2 * s + 0.12 * Math.sin(t * 3.7 + s * 2)) + 1.3 * push + fall * (0.7 - 0.6 * run * s)));
      this.turn('Foot' + e, X, k * 0.45 * float);
      // (whatever they're doing with their arms, they carry on)
      if (this.F.move) continue;
      const side = Math.sign(this.bones['UpperArm' + e] ? this.F.root.worldToLocal(this.bones['UpperArm' + e].getWorldPosition(_v)).x : s) || s;
      this.turn('UpperArm' + e, Z, side * k * (0.35 * up + float * (0.5 + 0.1 * Math.sin(t * 2.9 + s)) + 0.3 * push + fall * (1.5 + 0.5 * Math.sin(t * 11 + s))));
      this.turn('Forearm' + e, X, -k * (0.25 * float + 0.4 * fall));
    }
  }
}
const [_p, _q, _r, _v] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), V(0, 0, 0)];
