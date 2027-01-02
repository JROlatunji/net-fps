// What the dinotanks' guns do, in the white room (the Groom, Jan 2: “animations and controls for the vehicles and their weapons”), after the three a Halo 3 Warthog comes with: a chaingun, which
// takes its two barrels in turn; a gauss cannon, one shot that goes straight through to where it's going, and rocks the tank; and rockets, six and then wait. Nobody's hurt by any of it: a
// rocket shoves whoever's near it, and the targets break, and stand up again. Everybody's machine draws everybody's shots for itself. All of it's Claude's, NOT approved.
import * as T from 'three';
import { ROOM, TARGETS, height } from './proving.js';

export const KINDS = {
  chain: { every: 1 / 15, speed: 170, spread: 0.014, kick: 0.3, hurts: 1, push: 0.25 },
  gauss: { every: 1.15, speed: 900, spread: 0, kick: 1, hurts: 9, push: 5, recoil: 2.6 },
  rocket: { every: 0.24, speed: 34, spread: 0.02, kick: 0.8, hurts: 9, push: 9, recoil: 0.5, clip: 6, load: 2.3, blast: 7 },
};
// by seat: T. rex, Triceratops, Brachiosaurus, Spinosaurus, Ankylosaurus, Stegosaurus, Dilophosaurus, Parasaurolophus
export const GUN = ['chain', 'gauss', 'rocket', 'chain', 'rocket', 'gauss', 'chain', 'rocket'];
const STAND = { w: 3, h: 3.6, hp: 5, back: 4 };
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const [_m, _p, _q, _s, _c, _v, Z] = [new T.Matrix4(), V(), new T.Quaternion(), V(), new T.Color(), V(), V(0, 0, 1)];

// scene; kept: what'll be thrown away with it; flat, lambert: ways of making a material (hangar.js); near: everybody in a tank, to hit: () => [{ seat, p, r, hog }]; hear(name, level, rate, at)
export function tankGuns({ scene, kept, flat, lambert, target, near, hear }) {
  const pool = (geo, mat, n) => { const m = new T.InstancedMesh(kept(geo), mat, n); (m.frustumCulled = false), (m.count = 0), kept(m), scene.add(m); m.setColorAt(0, _c.set(0xffffff)); return m; };
  const streaks = pool(new T.BoxGeometry(1, 1, 1), flat({ color: 0xffffff }), 160), bits = pool(new T.BoxGeometry(1, 1, 1), lambert({ color: 0xffffff }), 260);
  const fire = pool(new T.IcosahedronGeometry(1, 0), flat({ color: 0xffffff }), 60); // (solid: light on light can't be seen in a white room)
  const shots = [], lines = [], beams = [], scraps = [], balls = [];
  const stands = TARGETS.map(([x, z], i) => {
    const m = new T.Mesh(target.shape, target.look);
    const g = new T.Group();
    g.add(m), g.position.set(x, height(x, z), z), g.rotation.y = Math.PI + Math.sin(i * 7) * 0.3, scene.add(g);
    return { g, m, hp: STAND.hp, t: 0, flinch: 0, at: V(x, height(x, z) + STAND.h / 2, z) };
  });
  const scrap = (p, n, color, out, size = 0.3) => { for (let i = 0; i < n; i++) if (scraps.length < 250) scraps.push({ p: p.clone(), v: V(Math.random() - 0.5, Math.random() * 0.9 + 0.1, Math.random() - 0.5).multiplyScalar(out * (0.5 + Math.random())), s: size * (0.5 + Math.random()), t: 0, life: 0.6 + Math.random() * 0.7, color, turn: Math.random() * 9 }); };
  const ball = (p, r, life, color) => balls.push({ p: p.clone(), r, life, t: 0, color });
  let struck = 0;

  function smash(o, by) {
    if (o.hp <= 0) return;
    (o.hp = 0), (o.t = 0), (o.g.visible = false);
    scrap(o.at, 22, 0xffffff, 9, 0.55), scrap(o.at, 8, 0xe2355c, 8, 0.4);
    hear('boxBreak', 0.9, 0.7, o.at);
    if (by) struck = 2;
  }
  function bang(p, kind, mine, from) {
    const K = KINDS[kind];
    if (K.blast) {
      ball(p, 3.6, 0.4, 0xff7a1c);
      for (let i = 0; i < 5; i++) ball(_v.set(Math.random() - 0.5, Math.random() * 0.7, Math.random() - 0.5).multiplyScalar(4.5).add(p), 1.2 + Math.random() * 1.3, 0.3 + Math.random() * 0.3, i % 2 ? 0xffc53d : 0xe2452c);
      scrap(p, 14, 0xffa53a, 11, 0.35), scrap(p, 14, 0x4a4f5e, 7, 0.6);
      hear('grenade', 1, 0.8, p);
      for (const o of stands) if (o.hp > 0 && o.at.distanceTo(p) < K.blast) smash(o, mine);
      for (const t of near()) { const d = _v.copy(t.p).sub(p).setY(0).length(); if (d < K.blast + 2 && t.hog) t.hog.kick((_v.x / (d + 0.5)) * K.push * (1 - d / 10), K.push * (1 - d / 10) * 0.9, (_v.z / (d + 0.5)) * K.push * (1 - d / 10), p); }
    } else if (kind === 'gauss') ball(p, 1.6, 0.24, 0x2f9bff), scrap(p, 12, 0x2f9bff, 10, 0.28), hear('clang', 0.6, 0.6, p);
    else ball(p, 0.45, 0.08, 0xffa52e), scrap(p, 2, 0x7d8698, 5, 0.18);
    if (kind === 'gauss') beams.push({ a: from.clone(), b: p.clone(), t: 0 });
  }
  // from: where the end of the barrel is; way: which way; mine: it's yours (so you're told when it lands)
  function shoot(kind, seat, from, way, mine) {
    const K = KINDS[kind], d = way.clone();
    d.x += (Math.random() - 0.5) * K.spread * 2, d.y += (Math.random() - 0.5) * K.spread * 2, d.z += (Math.random() - 0.5) * K.spread * 2;
    d.normalize();
    shots.push({ kind, seat, mine, p: from.clone(), v: d.multiplyScalar(K.speed), t: 0, from: from.clone() });
    ball(from, kind === 'chain' ? 0.55 : 1.1, 0.06, kind === 'gauss' ? 0x2f9bff : 0xffa52e);
    if (kind === 'chain') hear('clunk', 0.3, 1.5, from), hear('grenade', 0.2, 2.6, from);
    else if (kind === 'gauss') hear('thunder', 0.8, 1.9, from), hear('grenade', 0.5, 1.7, from);
    else hear('throw', 0.9, 0.6, from), hear('squirt', 0.5, 0.5, from);
  }
  // as far as a shot gets this frame: what it's run into first
  function fly(s, far) {
    const steps = Math.max(1, Math.ceil(far / 0.9)), dir = _v.copy(s.v).normalize().clone();
    for (let i = 0; i < steps; i++) {
      s.p.addScaledVector(dir, far / steps);
      const { x, y, z } = s.p;
      if (x < ROOM.x0 || x > ROOM.x1 || z < ROOM.z0 || z > ROOM.z1 || y > ROOM.high || y < height(x, z)) return 'wall';
      for (const o of stands) if (o.hp > 0 && Math.abs(x - o.at.x) < STAND.w / 2 + 0.3 && Math.abs(z - o.at.z) < 0.8 && Math.abs(y - o.at.y) < STAND.h / 2) return o;
      for (const t of near()) if (t.seat !== s.seat && Math.hypot(x - t.p.x, z - t.p.z) < t.r && y < t.p.y + t.tall && y > t.p.y) return t;
    }
    return null;
  }
  const set = (m, i, p, q, s, color) => { m.setMatrixAt(i, _m.compose(p, q, s)), m.setColorAt(i, _c.set(color)); };
  return {
    shoot, stands, scrap,
    // (since you last asked: 1 you hit something, 2 you broke it)
    landed: () => { const s = struck; struck = 0; return s; },
    step(dt) {
      for (let i = shots.length - 1; i >= 0; i--) {
        const s = shots[i], K = KINDS[s.kind], was = s.p.clone();
        (s.t += dt);
        // (a rocket: slow off the rail, and then not)
        if (s.kind === 'rocket') s.v.setLength(Math.min(78, 34 + s.t * 95)), scrap(s.p, 1, 0x8d95a6, 1, 0.55);
        const hit = fly(s, s.v.length() * dt);
        lines.push({ a: was, b: s.p.clone(), kind: s.kind });
        if (!hit && s.t < 4) continue;
        shots.splice(i, 1);
        if (!hit) continue;
        if (hit.hp > 0) { (hit.hp -= K.hurts), (hit.flinch = 1); if (s.mine) struck = Math.max(struck, 1); hear('clang', 0.25, 1.6, s.p); if (hit.hp <= 0) (hit.hp = 1), smash(hit, s.mine); }
        else if (hit.hog) { const d = _v.copy(s.v).normalize(); hit.hog.kick(d.x * K.push, 0.25 * K.push, d.z * K.push, s.p); }
        if (hit.p && s.mine) struck = Math.max(struck, 1);
        bang(s.p, s.kind, s.mine, s.from);
      }
      // --- what there is to see of them ---
      let n = 0;
      for (const { a, b, kind } of lines.splice(0)) {
        const far = a.distanceTo(b);
        if (n >= 160 || far < 0.01) continue;
        const [thick, color, long] = kind === 'chain' ? [0.2, 0xff8a1c, Math.min(far, 4)] : kind === 'gauss' ? [0.3, 0x1f8dff, far] : [0.5, 0x3a3f4e, 2];
        _q.setFromUnitVectors(Z, _v.copy(b).sub(a).normalize()), _p.copy(b).addScaledVector(_v, -long / 2);
        set(streaks, n++, _p, _q, _s.set(thick, thick, long), color);
      }
      for (let i = beams.length - 1; i >= 0; i--) {
        const o = beams[i], far = o.a.distanceTo(o.b), k = 1 - (o.t += dt) / 0.28;
        if (k <= 0 || far < 0.1) { beams.splice(i, 1); continue; }
        _q.setFromUnitVectors(Z, _v.copy(o.b).sub(o.a).normalize()), _p.copy(o.a).addScaledVector(_v, far / 2);
        if (n < 160) set(streaks, n++, _p, _q, _s.set(0.34 * k, 0.34 * k, far), k > 0.6 ? 0x9adcff : 0x1f8dff);
      }
      streaks.count = n;
      n = 0;
      for (let i = scraps.length - 1; i >= 0; i--) {
        const o = scraps[i];
        if ((o.t += dt) > o.life) { scraps.splice(i, 1); continue; }
        (o.v.y -= 16 * dt), o.p.addScaledVector(o.v, dt);
        const low = height(o.p.x, o.p.z) + 0.1;
        if (o.p.y < low) (o.p.y = low), (o.v.y *= -0.4), (o.v.x *= 0.7), (o.v.z *= 0.7);
        _q.setFromAxisAngle(_v.set(Math.sin(o.turn), 1, Math.cos(o.turn)).normalize(), o.turn + o.t * 9);
        set(bits, n++, o.p, _q, _s.setScalar(o.s * (1 - o.t / o.life)), o.color);
      }
      bits.count = n;
      n = 0;
      for (let i = balls.length - 1; i >= 0; i--) {
        const o = balls[i];
        if ((o.t += dt) > o.life) { balls.splice(i, 1); continue; }
        if (n < 60) set(fire, n++, o.p, _q.identity(), _s.setScalar(o.r * Math.sin(Math.PI * (0.25 + 0.75 * o.t / o.life))), o.color);
      }
      fire.count = n;
      for (const m of [streaks, bits, fire]) (m.instanceMatrix.needsUpdate = true), (m.instanceColor.needsUpdate = true);
      for (const o of stands) {
        if (o.hp <= 0 && (o.t += dt) > STAND.back) (o.hp = STAND.hp), (o.g.visible = true), (o.t = 0), (o.up = 0);
        if (!o.g.visible) continue;
        (o.up = Math.min(1, (o.up ?? 1) + dt * 3)), (o.flinch = Math.max(0, o.flinch - dt * 4));
        o.m.rotation.x = -Math.PI / 2 * (1 - o.up) ** 2 + 0.16 * o.flinch * Math.sin(o.flinch * 20);
      }
    },
    // somebody's driven into one
    run(p, r) { for (const o of stands) if (o.hp > 0 && Math.hypot(o.at.x - p.x, o.at.z - p.z) < r + 1) smash(o, true); },
  };
}

// The working of one tank's guns: how long till the next, which barrel, how far back each has been knocked, and how fast they're going round
export class Trigger {
  constructor(seat) { Object.assign(this, { kind: GUN[seat], wait: 0, side: 0, left: KINDS[GUN[seat]].clip ?? 0, back: [0, 0], spin: 0, turn: 0 }); }
  // on: the trigger's held. Gives which barrel's gone off, or nothing
  step(dt, on) {
    const K = KINDS[this.kind];
    (this.wait -= dt), (this.back = this.back.map((v) => v * Math.exp(-dt * (this.kind === 'gauss' ? 5 : 14))));
    (this.spin += ((on ? 1 : 0) - this.spin) * Math.min(1, dt * (on ? 9 : 2.2))), (this.turn += this.spin * dt * 26);
    if (!on || this.wait > 0) return null;
    if (K.clip && this.left <= 0) this.left = K.clip;
    (this.wait = K.clip && --this.left <= 0 ? K.load : Math.max(this.wait + K.every, K.every * 0.5)), (this.side ^= 1), (this.back[this.side] = K.kick);
    return this.side;
  }
  get loading() { const K = KINDS[this.kind]; return K.clip && this.left <= 0 ? Math.max(0, this.wait / K.load) : this.kind === 'gauss' ? Math.max(0, this.wait / K.every) : 0; }
}
