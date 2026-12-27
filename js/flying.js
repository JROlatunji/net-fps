// Everybody on level 3's jumps, off the ground (the Groom, Dec 27: “Do players have jetpack animations?”): what they do with themselves when they jump, push, float and fall, on top of
// whatever they're holding; and what comes out of the pack. How it looks is Claude's, NOT approved.
import * as THREE from 'three';
import { NOISE, SNAP } from './devoted.js';
import { CLOCK, SOOT, jetOf } from './jetstream.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clean = (n) => n.replace(/[^A-Za-z]/g, '').replace(/^mixamorig/, '');
const X = V(1, 0, 0);
const Z = V(0, 0, 1);
const clamp = (v) => Math.max(0, Math.min(1, v));
const flames = new Map(); // (one lot for each colour)
// a flame: open at the top, a point at the bottom, 1 m long. Theirs on the outside, and nearly white down the middle, with the bright knots a rocket's has
function flame(uni, color) {
  if (flames.has(color)) return flames.get(color);
  const geo = flames.values().next().value?.geo ?? new THREE.CylinderGeometry(1, 0.12, 1, 8, 5, true).translate(0, -0.5, 0);
  const mat = (hot) => new THREE.ShaderMaterial({ uniforms: { res: uni.res, time: CLOCK, hue: { value: new THREE.Color(color) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: hot ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `uniform vec2 res; uniform float time; varying vec3 vL; void main() { vec3 p = position; float d = -p.y; p.xz *= 1. + .25 * sin(d * 9. - time * 40.) * d + .5 * d * (1. - d); p.x += .5 * d * d * sin(time * 23. + d * 5.); vL = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); ${SNAP} }`,
    fragmentShader: `uniform float time; uniform vec3 hue; varying vec3 vL; ${NOISE} void main() { float d = -vL.y; float q = n3(vec3(vL.x * 2., d * 3. - time * 16., vL.z * 2.)); float a = (1. - d) * ${hot ? '1.5' : '1.25'} - q * ${hot ? '.5' : '.9'} * (.3 + d); ${hot ? 'a *= .55 + .6 * pow(abs(cos(d * 11.)), 3.);' : ''} if (a < .12) discard; a = floor(a * 5.) / 5.; gl_FragColor = ${hot ? 'vec4(mix(hue, vec3(1.), .7) * (.3 + a), 1.)' : 'vec4(mix(hue * .55, mix(hue, vec3(1.), .05) * 1.15, a), min(.92, .4 + a))'}; }` });
  flames.set(color, { geo, out: mat(false), core: mat(true) });
  return flames.get(color);
}

// av: one of the others (game.js remote), just put into a suit; suit: what suitUp gave back, with where the jets are; stream: everybody's smoke (jetstream.js)
export class Flyer {
  constructor(av, suit, uni, stream) {
    Object.assign(this, { av, stream, haul: 0, k: 0, push: 0, since: 9, fall: 0, float: 0, ahead: 0, side: 0, tip: 0, land: 0, cough: 0, left: 1, t: 0, v: V(0, 0, 0), a: V(0, 0, 0), was: new Map() });
    const F = (this.F = av.figure);
    this.bones = {};
    F.root.traverse((o) => { if (o.isBone) this.bones[clean(o.name)] ??= o; });
    this.color = new THREE.Color(jetOf(av.char));
    this.color2 = new THREE.Color(jetOf(av.char, 1)); // (the other jet's: jetstream.js JET2)
    this.jets = suit.jets.map((j, i) => {
      const { geo, out, core } = flame(uni, jetOf(av.char, i));
      const g = new THREE.Group();
      for (const [m, w] of [[out, 1], [core, 0.34]]) { const o = new THREE.Mesh(geo, m); o.scale.set(w, w === 1 ? 1 : 0.7, w), (o.userData.shared = o.userData.suit = true), (o.frustumCulled = false), (o.renderOrder = 4); g.add(o); }
      g.visible = false;
      j.add(g);
      return Object.assign(g, { trail: {} });
    });
    // (after each step of whatever clip it's on; and put back before the next one, or it'd wind them up)
    const [step, walk] = [F.update, F.locomote];
    F.update = (dt) => { for (const [b, q] of this.was) b.quaternion.copy(q); this.was.clear(); if (this.hips) this.bones.Hips.position.copy(this.hips), (this.hips = null); step.call(F, dt); this.pose(); };
    F.locomote = (v, back) => walk.call(F, this.k > 0.3 ? 0 : v, back);
  }
  // m: how they are (leapsrun.js); left: in their jets, 0 to 1; eye: where you're looking from. Every frame
  update(m, dt, time, left = 1, eye = null) {
    const to = (a, b, r) => a + (b - a) * (1 - Math.exp(-r * dt));
    const p = this.av.group.position;
    // how they're going, and what's pushing them, from which way they face: x to their right, z ahead
    if (this.p && dt) {
      _v.copy(p).sub(this.p).divideScalar(dt);
      if (_v.lengthSq() > 3600) _v.set(0, 0, 0); // (put somewhere else)
      _a.copy(this.v), this.v.lerp(_v, 1 - Math.exp(-10 * dt)), _a.sub(this.v).divideScalar(-dt), this.a.lerp(_a, 1 - Math.exp(-7 * dt));
    }
    (this.p ??= V(0, 0, 0)).copy(p);
    const { v, a } = this;
    const yaw = this.av.group.rotation.y;
    const [sin, cos] = [Math.sin(yaw), Math.cos(yaw)];
    const [ax, az] = [a.x * cos - a.z * sin, -a.x * sin - a.z * cos];
    this.t = time;
    if (m.ju && !this.ju && !m.g && left > 0) (this.push = 1), (this.since = 0);
    this.ju = m.ju;
    this.since += dt;
    if (m.g && this.g === 0 && v.y < -2) this.land = clamp(0.25 - v.y / 16), (this.landed = true);
    this.g = m.g ? 1 : 0;
    this.k = to(this.k, m.lp && !m.g ? 1 : 0, m.g ? 14 : 9);
    this.push *= Math.exp(-3.4 * dt);
    this.land *= Math.exp(-5.5 * dt);
    this.float = to(this.float, m.fl ? 1 : 0, 8);
    this.fall = to(this.fall, !m.g && !m.fl && v.y < -9 ? 1 : 0, 5);
    this.ahead = to(this.ahead, Math.max(-0.6, Math.min(1, (-v.x * sin - v.z * cos) / 8)), 5);
    // (over to the side they're going, and a bit too far, and back)
    const side = Math.max(-1, Math.min(1, (v.x * cos - v.z * sin) / 7));
    for (let n = 0, h = Math.min(dt, 0.1) / 4; n < 4; n++) (this.tip += ((side - this.side) * 70 - this.tip * 9) * h), (this.side += this.tip * h);
    // under a third left, they cough: when you hear it (jets.js)
    const cough = m.fl && left < 0.34 && Math.sin(time * 31) + Math.sin(time * 47.3) > 0.2 + left * 4.5;
    this.cough = to(this.cough, cough ? 1 : 0, 30);
    const on = m.g ? 0 : Math.max((m.fl ? 0.8 : m.bu ? 0.4 : 0) * (cough ? 0.3 : 1), this.push > 0.12 ? this.push * 1.6 : 0);
    this.lit = on;
    for (const [i, g] of this.jets.entries()) {
      g.visible = on > 0.05;
      const w = 0.095 * (0.8 + 0.45 * on);
      g.scale.set(w, on * (1.05 + 0.12 * Math.sin(time * 50 + i * 2)), w);
      // (they swing round to push them the way they're going, and spread out for a kick)
      g.rotation.set(Math.max(-0.45, Math.min(0.45, az * 0.035)), 0, Math.max(-0.4, Math.min(0.4, ax * 0.035)) + (i ? 1 : -1) * 0.22 * this.push);
    }
    if (dt) this.smoke(on, left, dt, cough, eye);
    this.left = left;
  }
  smoke(on, left, dt, cough, eye) {
    const { stream: S, av, color, color2 } = this;
    const p = av.group.position;
    if (!S || av.body.visible === false || (eye && !S.near(p, eye))) return void this.jets.forEach((g) => (g.trail = {}));
    if (this.landed) S.ring(_at.copy(p).setY(p.y + 0.1), color, 8, 2.6, 0.16, -0.25, color2);
    this.landed = false;
    if (on < 0.05 && !this.smoking) return;
    this.smoking = on > 0.05;
    const dry = left <= 0.001 && this.left > 0.001 && !this.g;
    for (const [i, g] of this.jets.entries()) {
      g.getWorldPosition(_at);
      _out.set(0, -1, 0).applyQuaternion(g.getWorldQuaternion(_q));
      S.trail(g.trail, _at, _out, cough ? SOOT : i ? color2 : color, on, dt);
      if (dry) S.ring(_at, SOOT, 4, 0.7, 0.2, 0.8);
    }
    if (this.since <= dt) S.ring(_at.copy(p).setY(p.y + 0.5), color, 12, 3.4, 0.22, 2.2, color2);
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
    const { k, float, fall, ahead, side, since, t, cough, land } = this;
    if (k < 0.02 && land < 0.03) return;
    this.F.root.updateWorldMatrix(true, true);
    if (k >= 0.02) {
      const sway = Math.sin(t * 2.6);
      const shake = float * 0.018 * Math.sin(t * 61) + cough * 0.09 * Math.sin(t * 43);
      const run = Math.sin(t * 9);
      // a push: tucked up for a moment, and then shot out straight, toes down and arms back, till it's spent
      const tuck = Math.exp(-(((since - 0.05) / 0.07) ** 2));
      const shot = clamp((since - 0.08) / 0.1) * Math.exp(-2.6 * Math.max(0, since - 0.25));
      // up: one knee up. Floating: laid over the way they're going, legs trailing. Falling: running on nothing
      const up = clamp(1 - float - fall - tuck - shot);
      this.turn('Hips', X, k * (0.12 * up + float * (0.06 + 0.55 * ahead) + 0.3 * tuck + shot * (0.35 * ahead - 0.12) - 0.15 * fall + shake));
      this.turn('Hips', Z, k * (0.42 * side * (1 - 0.5 * fall) + float * 0.05 * sway + shake * 0.6));
      this.turn('Neck', X, -k * (float * (0.03 + 0.4 * ahead) + 0.25 * shot));
      this.turn('Neck', Z, -0.25 * k * side); // (they keep their head level)
      for (const [e, s] of [['L', 1], ['R', -1]]) {
        const trail = float * (1 - 0.6 * shot);
        this.turn('Thigh' + e, X, k * (up * (s > 0 ? -0.75 : 0.25) + trail * (0.16 + 0.3 * ahead + 0.14 * s + 0.09 * Math.sin(t * 3.1 + s)) - 1.1 * tuck + 0.12 * shot + fall * 0.8 * run * s));
        this.turn('Thigh' + e, Z, k * float * 0.22 * side); // (and their legs swing out after them)
        this.turn('Shin' + e, X, k * (up * (s > 0 ? 1 : 0.5) + trail * (0.55 - 0.22 * s + 0.12 * Math.sin(t * 3.7 + s * 2)) + 1.6 * tuck + 0.08 * shot + fall * (0.7 - 0.6 * run * s)));
        this.turn('Foot' + e, X, k * (0.45 * float + 0.75 * shot));
        // (whatever they're doing with their arms, they carry on)
        if (this.F.move) continue;
        const out = Math.sign(this.bones['UpperArm' + e] ? this.F.root.worldToLocal(this.bones['UpperArm' + e].getWorldPosition(_v)).x : s) || s;
        this.turn('UpperArm' + e, Z, out * k * (0.35 * up + float * (0.5 + 0.1 * Math.sin(t * 2.9 + s) + 0.35 * out * side) + 0.3 * tuck + 0.28 * shot + 0.5 * cough + fall * (1.5 + 0.5 * Math.sin(t * 11 + s))));
        this.turn('UpperArm' + e, X, k * 0.45 * shot);
        this.turn('Forearm' + e, X, -k * (0.25 * float * (1 - shot) + 0.4 * fall + 0.5 * tuck));
      }
    }
    // down: their knees give, and their feet stay where they are
    const hips = this.bones.Hips;
    if (land < 0.03 || !hips || !this.bones.FootL || !this.bones.FootR) return;
    const low = () => Math.min(this.bones.FootL.getWorldPosition(_v).y, this.bones.FootR.getWorldPosition(_v).y);
    const was = low();
    this.turn('Hips', X, 0.3 * land);
    for (const e of ['L', 'R']) this.turn('Thigh' + e, X, -1.15 * land), this.turn('Shin' + e, X, 1.6 * land), this.turn('Foot' + e, X, -0.75 * land);
    const drop = low() - was;
    this.hips = hips.position.clone();
    hips.parent.worldToLocal(hips.getWorldPosition(_v).setY(_v.y - drop)), hips.position.copy(_v);
  }
}
const [_a, _at, _out] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const [_p, _q, _r, _v] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Quaternion(), V(0, 0, 0)];
