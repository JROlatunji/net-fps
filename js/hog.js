// How a dinotank drives (the Groom, Jan 2: “be heavily inspired by the warthog from halo 3”). As the Warthog does: the stick's only the throttle, and it steers itself round to wherever you're
// looking; the back wheels turn a little too; the handbrake lets go of them, so the back end comes round; it's on four soft springs, it slides, it flies, and it can go over (and gets itself up).
// No three.js scene, no clock: step(dt, { throttle, look, brake }). Weights and distances are in metres and seconds. The numbers are Claude's, by feel, NOT approved.
import { Quaternion, Vector3 } from 'three';
import { PROVING } from './proving.js';

export const HOG = {
  top: 31, back: 12, go: 13, stop: 24, coast: 3.2, // m/s, m/s and m/s²
  spring: 30, damp: 6.5, reach: 0.9, grip: 0.98, slide: 0.16, // (slide: how much of the grip the back's got left with the handbrake on)
  steer: [0.66, 0.24], follow: 2.1, rear: -0.34, fall: 15,
};
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const Y = V(0, 1, 0);
const [r, n, f, l, vw, F, tq, a, up, fw, dq] = [V(), V(), V(), V(), V(), V(), V(), V(), V(), V(), new Quaternion()];
const MID = 1.15; // (how high the middle of its weight is)

export class Hog {
  // size: how wide, how high, how long
  // course: what it's driving on (proving.js PROVING, harbour-course.js HARBOUR): height(x, z, y), shove(x, z, y, radius), bounds
  constructor({ x: w, y: tall, z: long }, x = 0, z = 0, course = PROVING) {
    Object.assign(this, { w, tall, long, course });
    (this.hw = Math.max(1.35, w * 0.4)), (this.hl = clamp(long * 0.27, 2.1, 2.9));
    this.p = V(), this.v = V(), this.q = new Quaternion(), this.spin = V();
    const [b, h, d] = [w, 2.6, Math.min(long, 7.5)];
    this.I = V((h * h + d * d) / 12, (b * b + d * d) / 12, (b * b + h * h) / 12);
    this.roof = [-1, 1].flatMap((s) => [-1, 1].map((e) => V(s * w * 0.36, tall * 0.62 - MID, e * 2.2)));
    this.put(x, z);
  }
  put(x, z, yaw = 0) {
    this.p.set(x, this.course.height(x, z) + MID, z), this.v.set(0, 0, 0), this.spin.set(0, 0, 0), this.q.setFromAxisAngle(Y, yaw);
    Object.assign(this, { steer: 0, speed: 0, side: 0, down: 4, over: 0, rise: 0, drift: 0, hit: 0, air: 0 });
    return this;
  }
  get heading() { fw.set(0, 0, 1).applyQuaternion(this.q); return Math.atan2(fw.x, fw.z); }
  // where its feet are
  foot(out) { return out.copy(this.p).addScaledVector(up.set(0, 1, 0).applyQuaternion(this.q), -MID); }
  kick(x, y, z, at) {
    F.set(x, y, z), this.v.add(F);
    if (at) a.copy(at).sub(this.p).cross(F).applyQuaternion(dq.copy(this.q).invert()).divide(this.I).multiplyScalar(0.35).applyQuaternion(this.q), this.spin.add(a);
  }

  step(dt, { throttle = 0, look = null, brake = false } = {}) {
    const { p, v, q, spin, I } = this;
    const { height, shove, bounds } = this.course;
    up.set(0, 1, 0).applyQuaternion(q), fw.set(0, 0, 1).applyQuaternion(q);
    const going = v.dot(fw), fast = clamp(Math.abs(going) / HOG.top, 0, 1);
    // round to where you're looking
    const most = (HOG.steer[0] + (HOG.steer[1] - HOG.steer[0]) * Math.sqrt(fast)) * (brake ? 1.5 : 1);
    const want = look === null ? 0 : clamp(wrap(look - Math.atan2(fw.x, fw.z)) * HOG.follow, -most, most) * (going < -0.5 || (throttle < 0 && going < 0.5) ? -1 : 1);
    this.steer += clamp(want - this.steer, -4.5 * dt, 4.5 * dt);
    F.set(0, -HOG.fall, 0), tq.set(0, 0, 0);
    let down = 0;
    const was = v.y;
    for (let i = 0; i < 4; i++) {
      const front = i < 2;
      r.set((i % 2 ? 1 : -1) * this.hw, 0.75 - MID, (front ? 1 : -1) * this.hl).applyQuaternion(q);
      const [x, y, z] = [p.x + r.x, p.y + r.y, p.z + r.z];
      const h = height(x, z, y), deep = h + HOG.reach - y;
      if (deep <= 0 || up.y < 0.1) continue;
      n.set(height(x - 0.4, z, y) - height(x + 0.4, z, y), 0.8, height(x, z - 0.4, y) - height(x, z + 0.4, y)).normalize();
      r.y -= y - h; // (to where it touches)
      vw.copy(spin).cross(r).add(v);
      const N = clamp(HOG.spring * deep + Math.max(0, deep - 0.55) * 160 - HOG.damp * vw.dot(n), 0, 90);
      if (N <= 0) continue;
      down++;
      f.copy(fw).applyAxisAngle(up, this.steer * (front ? 1 : HOG.rear)).addScaledVector(n, -f.dot(n)).normalize();
      l.crossVectors(n, f);
      const [vf, vs] = [vw.dot(f), vw.dot(l)];
      const loose = brake && !front, hold = HOG.grip * N * (loose ? HOG.slide : 1);
      let along = 0;
      if (brake) along = front ? 0 : -clamp(vf * 6, -hold, hold) * 0.8;
      else if (throttle > 0.05) along = vf < -1 ? HOG.stop / 4 : (throttle * HOG.go * (1 - clamp(vf / HOG.top, 0, 1) ** 3)) / 4;
      else if (throttle < -0.05) along = vf > 1 ? -HOG.stop / 4 : (throttle * HOG.go * 0.75 * (1 - clamp(-vf / HOG.back, 0, 1) ** 3)) / 4;
      else along = (-clamp(vf, -1, 1) * HOG.coast) / 4;
      const across = clamp(-vs * 3.4, -hold, hold);
      a.set(0, 0, 0).addScaledVector(n, N).addScaledVector(f, clamp(along, -HOG.grip * N * 1.3, HOG.grip * N * 1.3)).addScaledVector(l, across);
      F.add(a), tq.add(r.cross(a));
    }
    // its back, if it's over
    for (const c of this.roof) {
      r.copy(c).applyQuaternion(q);
      const [x, y, z] = [p.x + r.x, p.y + r.y, p.z + r.z], deep = height(x, z, y) - y;
      if (deep <= 0) continue;
      vw.copy(spin).cross(r).add(v);
      a.set(-vw.x * 1.6, clamp(70 * deep - 7 * vw.y, 0, 120), -vw.z * 1.6);
      F.add(a), tq.add(r.cross(a));
    }
    // (it would rather be the right way up; and when it isn't, it waits a moment, and throws itself over)
    a.crossVectors(up, Y), tq.addScaledVector(a, down > 1 ? 9 : 2.2);
    this.over = up.y < 0.4 && v.length() < 4 ? this.over + dt : Math.max(0, this.over - dt * 4);
    if (this.over > 1.1 && !this.rise) (this.rise = 1.1), (v.y += 9);
    if (this.rise) { if (a.lengthSq() < 0.02 && up.y < 0) a.copy(fw); tq.addScaledVector(a.normalize(), up.y < 0.85 ? 34 : 0), (this.rise = Math.max(0, this.rise - dt)); if (!this.rise) this.over = 0; }
    v.addScaledVector(F, dt);
    tq.applyQuaternion(dq.copy(q).invert()).divide(I).applyQuaternion(q);
    // (it stops rocking sooner than it stops going round)
    const round = (spin.addScaledVector(tq, dt), spin.dot(up) * Math.exp(-dt * (!down ? 0.4 : brake ? 0.7 : 1.8)));
    spin.addScaledVector(up, -spin.dot(up)).multiplyScalar(Math.exp(-dt * (this.rise ? 2.5 : down ? 2.4 : 0.5))).addScaledVector(up, round);
    if (spin.length() > 7) spin.setLength(7);
    p.addScaledVector(v, dt);
    const turn = spin.length() * dt;
    if (turn > 1e-7) q.premultiply(dq.setFromAxisAngle(a.copy(spin).normalize(), turn)).normalize();
    // the sides of things
    this.hit = 0;
    const out = shove(p.x, p.z, p.y - MID + 0.2, this.hw + 0.9);
    if (out) this.bump(...out);
    // (and its nose and its tail, which swing it round as well)
    fw.set(0, 0, 1).applyQuaternion(q);
    for (const e of [0.34, -0.34]) {
      const [ax, az] = [fw.x * e * this.long, fw.z * e * this.long], o = shove(p.x + ax, p.z + az, p.y - MID + 0.2, this.hw + 0.2);
      if (o) this.bump(...o), (spin.y += clamp((az * o[0] - ax * o[1]) * 0.35, -0.5, 0.5));
    }
    const m = this.hw + 1.6;
    if (p.x < bounds.x0 + m) this.bump(bounds.x0 + m - p.x, 0);
    if (p.x > bounds.x1 - m) this.bump(bounds.x1 - m - p.x, 0);
    if (p.z < bounds.z0 + m) this.bump(0, bounds.z0 + m - p.z);
    if (p.z > bounds.z1 - m) this.bump(0, bounds.z1 - m - p.z);
    const low = height(p.x, p.z, p.y) + 0.3;
    if (p.y < low) (p.y = low), (v.y = Math.max(0, v.y));
    // what it looks like it's doing
    const before = this.speed, edge = this.side;
    fw.set(0, 0, 1).applyQuaternion(q);
    this.speed = v.dot(fw), this.side = v.x * fw.z - v.z * fw.x;
    (this.push = (this.speed - before) / dt), (this.pull = (this.side - edge) / dt + spin.y * this.speed);
    this.air = down ? 0 : this.air + dt;
    if (down && this.down === 0) this.land = Math.max(0, -was);
    this.down = down, this.drift = down ? Math.abs(this.side) : 0;
  }
  bump(x, z) {
    const d = Math.hypot(x, z);
    if (!d) return;
    const [nx, nz] = [x / d, z / d];
    (this.p.x += x), (this.p.z += z);
    const into = this.v.x * nx + this.v.z * nz;
    if (into < 0) (this.v.x -= nx * into * 1.3), (this.v.z -= nz * into * 1.3), (this.hit = Math.max(this.hit, -into));
  }
}
