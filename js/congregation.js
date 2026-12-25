// The pews in the bride's church, whoever's sat in them, and the organ's pipes (three.js), for church.js: going up in the air and coming down somewhere
// else; swept across the floor on their backs, guests and all; hopping over whatever's coming. Rules: pews.js, sweeps.js. (The ones in the wedding, and
// what she does to them on her way up the aisle, are still church.js's: these are from then on)

import * as THREE from 'three';
import { BRIDE as K, UP } from './level2.js';
import { AIR, RISE, guestOf, landsAt, liftsAt, paceOf, poseOf, seatOf, unpackPews } from './pews.js';
import { PEW, PEWS, halfOf, planOf } from './pewplan.js';
import { PIPES, SWEEP, legsIn, pipesAt, soft, sweepAt, swept } from './sweeps.js';
import { INTERN, PEER, PSYCHO, RAT, ROBOT } from './horde.js';
import { Lines, WHITE, glow } from './fieldlines.js';
import { Bits } from './office.js';
import { trimmings } from './weddingbar.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const [_a, _b, _c] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const _q = new THREE.Quaternion();
const _r = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = V(1, 1, 1);
const _m = new THREE.Matrix4();
const _k = new THREE.Color();
const FLAT = new THREE.Quaternion();
const SPARKS = 80;
// How each kind of them sits on one: m up; m forward of the middle; how big. (Nobody that tall gets to stand at the front)
const SITS = { [INTERN]: [0.34, 0.05, 1], [PSYCHO]: [0.34, 0.05, 1], [RAT]: [0.52, 0, 1], [PEER]: [-0.6, 0.12, 0.85], [ROBOT]: [0.12, 0.1, 0.75] };
const MOUTH = K.vortex.mouth;
// (nobody would put twenty of them down dead straight)
const crooked = (k, lay) => 0.09 * Math.sin(k * 5.3 + lay * 2.1);

export class Congregation {
  constructor(church) {
    this.church = church;
    this.game = church.game;
    const { root } = church;
    const many = (geo, mat, n) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.frustumCulled = false;
      m.visible = false;
      root.add(m);
      return m;
    };
    // a pew, with its middle on the floor at 0, 0, 0, facing her (-z), as they were at the wedding; and iron on the ends, or she couldn't
    const b = new Bits();
    const T = trimmings(b, new Bits());
    const h = PEW.long / 2;
    b.box(-h, h, 0.44, 0.52, -0.38, 0.2, '#7a4a2c').box(-h, h, 0.5, PEW.h, 0.22, 0.32, '#6a3d24').box(-h, h, PEW.h - 0.06, PEW.h + 0.03, 0.18, 0.38, '#8a5a36').box(-h, h, 0.1, 0.18, 0.2, 0.28, '#4a2a18');
    for (const x of [-h, h]) b.box(x - 0.06, x + 0.06, 0, PEW.h, -0.42, 0.36, '#5a3320').box(x - 0.09, x + 0.09, PEW.h, PEW.h + 0.1, -0.1, 0.38, '#8a5a36').box(x - 0.08, x + 0.08, 0, 0.1, -0.46, 0.4, '#6a6670').box(x - 0.075, x + 0.075, 0.3, 0.36, -0.44, 0.38, '#6a6670');
    for (const s of [-1, 1]) T.bow(s * (h + 0.1), 0.92, 0, 0.36, (s * Math.PI) / 2);
    T.flowers(h - 0.05, PEW.h + 0.08, 0.14, 1.3);
    this.pews = many(b.mesh(church.paint).geometry, church.paint, PEWS);
    // one of the organ's, on its side
    const o = new Bits();
    o.add(new THREE.CylinderGeometry(PIPES.r, PIPES.r, PIPES.long, 10).rotateZ(Math.PI / 2), '#b8a874').add(new THREE.CylinderGeometry(PIPES.r, 0.06, 0.6, 10).rotateZ(-Math.PI / 2).translate(PIPES.long / 2 + 0.3, 0, 0), '#8a7d52');
    for (const x of [-3.4, -1.1, 1.2, 3.5]) o.add(new THREE.CylinderGeometry(PIPES.r + 0.025, PIPES.r + 0.025, 0.12, 10).rotateZ(Math.PI / 2).translate(x, 0, 0), '#e2d49a');
    o.box(PIPES.long / 2 - 0.9, PIPES.long / 2 - 0.5, PIPES.r - 0.06, PIPES.r + 0.02, -0.16, 0.16, '#17130e');
    this.pipes = many(o.mesh(church.paint).geometry, church.paint, 9);
    // where one's about to come down, filling up till it does
    this.rims = many(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3a5a, transparent: true, opacity: 0.22, depthWrite: false, fog: false }), PEWS);
    this.fills = many(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3a5a, transparent: true, opacity: 0.42, depthWrite: false, fog: false }), PEWS);
    // which way it's coming: arrows across the floor
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const g = c.getContext('2d');
    g.strokeStyle = '#fff';
    g.lineWidth = 9;
    g.beginPath();
    g.moveTo(18, 8), g.lineTo(44, 32), g.lineTo(18, 56);
    g.stroke();
    this.arrows = new THREE.CanvasTexture(c);
    this.arrows.wrapS = this.arrows.wrapT = THREE.RepeatWrapping;
    this.arrows.magFilter = THREE.NearestFilter;
    this.way = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: this.arrows, color: 0xc060ff, transparent: true, opacity: 0.4, depthWrite: false, fog: false }));
    this.way.visible = false;
    this.way.renderOrder = 1;
    root.add(this.way);
    this.lines = new Lines(root, this.game, 900);
    this.sparks = many(new THREE.BoxGeometry(0.05, 0.05, 0.4), glow(1), SPARKS);
    for (let i = 0; i < SPARKS; i++) this.sparks.setColorAt(i, WHITE);
    this.bits = Array.from({ length: SPARKS }, () => ({ t: 9, p: V(0, -99, 0), v: V(0, 0, 0) }));
    this.bit = 0;
    this.hand = V(0, 0, 0);
    this.at = Array.from({ length: PEWS }, () => ({}));
    this.hang = new Float32Array(PEWS * 3); // how far each of them's off its seat, with the magnet on (0 to 1)
    this.torn = []; // and who's lost their grip: { who, x, y, z, t, long, n }
    this.P = null;
    this.was = null; // how they were sat before this
  }

  spark(x, y, z, vx, vy, vz) {
    const o = this.bits[this.bit++ % SPARKS];
    o.t = 0;
    o.p.set(x, y, z);
    o.v.set(vx, vy, vz);
  }
  event(e) {
    if (e.k === 'pewland') for (let n = 0; n < 7; n++) this.spark(e.x + (Math.random() * 4 - 2), UP + 0.1, e.z, Math.random() * 6 - 3, 2 + 3 * Math.random(), Math.random() * 6 - 3);
    if (e.k === 'pipecrash') for (let n = 0; n < 24; n++) this.spark(Math.random() * 27, UP + 0.4, e.z, Math.random() * 6 - 3, 2 + 5 * Math.random(), -3 - 5 * Math.random());
  }

  // (the host's clock, kept to between its snapshots)
  follow(br, dt) {
    const P = unpackPews(br);
    const last = this.P;
    const run = (now, then, held = false) => (then && !held && Math.abs(then.t + dt - now.t) < 0.3 ? then.t + dt : now.t);
    if (last && last.lay !== P.lay) this.was = last;
    P.t = run(P, last?.lay === P.lay ? { t: last.t + dt * (paceOf(P.lay) - 1) } : null);
    if (P.sweep) P.sweep.t = run(P.sweep, last?.sweep?.side === P.sweep.side ? last.sweep : null, P.sweep.hold), last?.sweep && (P.sweep.z = last.sweep.z + (P.sweep.z - last.sweep.z) * Math.min(1, dt * 15));
    if (P.pipes) P.pipes.t = run(P.pipes, last?.pipes, P.pipes.hold);
    for (const q of P.rise) q.t = run(q, last?.rise.find((r) => r.k === q.k && r.j === q.j));
    this.P = P;
  }

  update(br, act, time, dt) {
    const on = Boolean(br?.pw) && br.pw[0] > 0 && act !== 'launch';
    const seats = this.P?.seats;
    const lay = this.P?.lay;
    if (br?.pw) this.follow(br, dt);
    else this.P = null;
    this.pulled(br, act, lay === this.P?.lay ? seats : null, dt);
    this.on = on;
    for (const m of [this.pews, this.pipes, this.rims, this.fills]) m.visible = on;
    this.lines.begin();
    this.way.visible = false;
    this.fly(dt);
    if (!on) return this.lines.end();
    const { P } = this;
    const ring = this.church.bone?.('RingSocket');
    if (ring) ring.getWorldPosition(this.hand);
    let [marks, tied] = [0, []];
    for (let k = 0; k < PEWS; k++) {
      const o = poseOf(P, k, this.at[k]);
      this.put(k, o, P);
      if (o.fly && P.t > liftsAt(k) + 0.25) {
        // where it's going to land
        const [x, z, turn] = planOf(P.lay)[k];
        const [hx, hz] = halfOf(turn);
        const u = clamp((P.t - liftsAt(k)) / (landsAt(k) - liftsAt(k)));
        const s = (hx + AIR.r) * 2, d = (hz + AIR.r) * 2;
        this.rims.setMatrixAt(marks, _m.compose(_a.set(x, UP + 0.05, z), FLAT, _s.set(s, 1, d)));
        this.fills.setMatrixAt(marks++, _m.compose(_a.set(x, UP + 0.06, z), FLAT, _s.set(s * u, 1, d * u)));
        if (P.t < landsAt(k) - 0.35) tied.push([k, 1]);
      } else if (swept(P, k)) tied.push([k, 1]);
    }
    this.rims.count = this.fills.count = marks;
    for (const m of [this.pews, this.rims, this.fills]) m.instanceMatrix.needsUpdate = true;
    tied.forEach(([k, strong]) => this.tie(this.at[k], strong, time, k));
    this.sweeping(P, time, dt);
    this.rolling(P, time, dt);
    this.lines.end();
    // is it coming at you?
    const me = this.game.pos;
    const low = !this.game.obs && me && legsIn(P, me);
    if (low && low.s < 1.7) this.church.alarm.add(low.s, [low.from[0], UP + 0.4, low.from[1]], { now: low.s < 0.5, word: 'Jump!' });
  }

  crooked(k) {
    return crooked(k, this.P?.lay ?? 0);
  }
  // The magnet's on: how hard it's pulling, who's still got hold, and who hasn't
  pulled(br, act, was, dt) {
    const on = act === 'vortex' && this.P;
    this.pull = on ? clamp(br.t / Math.max(0.1, br.t + br.bl)) : 0;
    for (let q = 0; q < PEWS * 3; q++) {
      // (each when it can't stand it any more; and all of them by the time it blows)
      const mine = on && this.pull > 0.28 + 0.5 * ((q * 0.618) % 1);
      this.hang[q] = clamp(this.hang[q] + (mine ? dt / 0.45 : -dt / 0.5));
      if (!on || !was) continue;
      const [k, j] = [Math.floor(q / 3), q % 3];
      if (!(was[k] & (1 << j)) || this.P.seats[k] & (1 << j) || this.P.rise.some((r) => r.k === k && r.j === j)) continue;
      const who = guestOf(this.P.lay, this.P.hard, k, j);
      if (!who || this.at[k].x === undefined) continue;
      const [x, y, z] = seatOf(this.at[k], j, 1.3, 0);
      this.torn.push({ who, x, y: UP + y, z, t: 0, long: 0.9 + Math.hypot(x - MOUTH[0], z - MOUTH[2]) / 17, n: q });
    }
    for (const o of this.torn) o.t += dt;
    this.torn = this.torn.filter((o) => o.t < o.long);
  }
  // One that's lost its grip, on its way into her mouth: over and over, round and round, and down in one
  tornAt(o, time) {
    const u = o.t / o.long;
    const e = u ** 1.7;
    const wide = 1.9 * Math.sin(Math.PI * Math.min(1, u * 1.05)) * (1 - 0.4 * u);
    const a = o.n + 9 * u * u;
    const sits = o.who.kind === INTERN || o.who.kind === PSYCHO;
    return { kind: o.who.kind, x: o.x + (MOUTH[0] - o.x) * e + Math.cos(a) * wide, y: o.y + (MOUTH[1] - o.y) * e + 1.5 * Math.sin(Math.PI * u) + Math.sin(a) * wide * 0.6, z: o.z + (MOUTH[2] - o.z) * e, yaw: o.n + 7 * u, lean: -6 * u, roll: 3 * u * Math.sin(o.n), clip: sits ? 'cling' : 'idle', t: time * 2 + o.n, fit: 0, size: (SITS[o.who.kind]?.[2] ?? 1) * (1 - 0.62 * clamp((u - 0.6) / 0.4)) };
  }
  // One that's still got hold of its pew. e: how far off its seat it is. Hands on the top of it, feet at her
  hanging(o, j, who, e, time, n) {
    const top = seatOf(o, j, PEW.h + 0.05, -0.28);
    const [hx, hy, hz] = [top[0], UP + top[1] + 0.1 * soft(clamp((e - 0.35) / 0.65)), top[2]];
    const [dx, dy, dz] = [hx - MOUTH[0], hy - MOUTH[1], hz - MOUTH[2]];
    const flat = Math.hypot(dx, dz) || 1;
    const out = soft(clamp((e - 0.35) / 0.65)); // (first it grabs; and then it's off its feet)
    const wave = out * Math.sin(time * (8 + (n % 5)) + n);
    const lean = 0.15 + out * (Math.PI / 2 - Math.atan2(dy, flat) + 0.07) + 0.07 * wave;
    const yaw = Math.atan2(-dx, -dz) + 0.1 * out * Math.sin(time * 3.1 + n * 2);
    // (from its feet to its hands: up, and as far over as it's leaning, the way it's facing)
    const long = (1.2 + 1.02 * out) * (who.kind === ROBOT ? 1.15 : 1);
    const ahead = Math.sin(lean) * long;
    const sits = who.kind === INTERN || who.kind === PSYCHO;
    return { kind: who.kind, x: hx + Math.sin(yaw) * ahead, y: hy - Math.cos(lean) * long, z: hz + Math.cos(yaw) * ahead, yaw, lean, roll: 0.16 * wave, clip: sits ? (out > 0.4 ? 'cling' : 'grab') : 'idle', t: time * 1.3 + n * 0.37, fit: 0, size: SITS[who.kind]?.[2] ?? 1 };
  }

  // Is it stretched out right through where you're looking from, while you're hanging on next to it? (Then you'd see nothing else)
  through(e) {
    if (!(this.game.hold?.k > 0)) return false;
    const { x, y, z } = this.game.camera.position;
    const up = [-Math.sin(e.yaw) * Math.sin(e.lean), Math.cos(e.lean), -Math.cos(e.yaw) * Math.sin(e.lean)]; // (its feet to its head)
    const a = Math.max(0, Math.min(2.2, (x - e.x) * up[0] + (y - e.y) * up[1] + (z - e.z) * up[2]));
    return Math.hypot(x - e.x - up[0] * a, y - e.y - up[1] * a, z - e.z - up[2] * a) < 0.75;
  }

  put(k, o, P) {
    _q.setFromEuler(_e.set(o.tip, o.yaw + (o.fly ? 0 : crooked(k, P.lay)), o.roll, 'YXZ'));
    // (tipped over, it's lying on the floor, not through it)
    _a.set(0, 0.36 * Math.sin(o.tip), -0.575 * Math.sin(o.tip)).applyQuaternion(_r.setFromEuler(_e.set(0, o.yaw, 0)));
    _a.add(_b.set(o.x, UP + o.y, o.z));
    let size = 1;
    // (the first time: off the heap she left them in, on her way up the aisle)
    const wreck = P.lay === 1 && k >= 10 && o.fly ? this.church.pews[k - 10]?.m : null;
    if (wreck) {
      const e = soft(clamp((P.t - liftsAt(k)) / 0.7));
      _a.lerp(wreck.position, 1 - e);
      _q.slerp(wreck.quaternion, 1 - e);
      size = 0.8 + 0.2 * e;
    }
    this.pews.setMatrixAt(k, _m.compose(_a, _q, _s.setScalar(size)));
    _s.setScalar(1);
  }

  // From one of them to the ring on her hand
  tie(o, strong, time, k) {
    for (let i = 0; i < strong; i++) {
      const bow = 0.8 + 0.4 * i;
      // (up and over: not across the floor in front of what it's got)
      const over = Math.max(0.6, 5.2 - Math.max(o.y, this.hand.y - UP));
      const at = (t, to) => to.set(o.x, UP + o.y + 0.6, o.z).lerp(this.hand, t).add(_c.set(Math.sin(t * 7 + time * 3 + k + i * 3) * bow * Math.sin(Math.PI * t), (over + Math.cos(t * 5 + time * 2 + k) * bow * 0.6) * Math.sin(Math.PI * t) ** 0.7, 0));
      for (let j = 0; j < 12; j++) this.lines.link(at(j / 12, _a), at((j + 1) / 12, _b), 0.8 + 0.4 * strong, Lines.shade(0.5 + 0.5 * Math.sin(j * 1.2 - time * 15 + k)));
    }
  }

  // The floor it's coming across, and which way. (x0 to x1, z0 to z1; turn: rad)
  arrowsOver(x, z, w, d, turn, time, speed, dim) {
    const { way } = this;
    way.visible = w > 0.5 && d > 0.5;
    if (!way.visible) return;
    way.position.set(x, UP + 0.045, z);
    way.rotation.y = turn;
    way.scale.set(w, 1, d);
    this.arrows.repeat.set(Math.max(1, Math.round(w / 2.2)), Math.max(1, Math.round(d / 2.2)));
    this.arrows.offset.x = -((time * speed) / 2.2) % 1;
    way.material.opacity = dim;
  }
  sweeping(P, time, dt) {
    if (!P.sweep) return;
    const a = sweepAt(P.sweep);
    const ends = [P.sweep.z - SWEEP.half, P.sweep.z + SWEEP.half];
    const [mid, deep] = [(ends[0] + ends[1]) / 2, ends[1] - ends[0]];
    if (a.ph === 'line' || a.ph === 'go' || a.ph === 'turn') {
      const dir = a.ph === 'turn' ? -a.dir : a.dir;
      const far = dir > 0 ? 27.6 : -0.6;
      this.arrowsOver((a.x + far) / 2, mid, Math.abs(far - a.x), deep, dir > 0 ? 0 : Math.PI, time, 3, a.ph === 'go' ? 0.3 : 0.2 + 0.3 * Math.sin(time * 12) ** 2);
    }
    if (a.ph !== 'go') return;
    for (let n = 0; n < Math.round(dt * 220); n++) this.spark(a.x - a.dir * 0.6, UP + 0.05, ends[0] + 0.6 + Math.random() * (deep - 1.2), -a.dir * (2 + 5 * Math.random()), 1 + 3 * Math.random(), Math.random() * 2 - 1);
  }
  rolling(P, time, dt) {
    const G = P.pipes;
    let n = 0;
    if (G) {
      for (let row = 0; row < G.rows; row++) {
        const a = pipesAt(G, row);
        if (a.ph === 'gone' || (a.ph === 'up' && a.k <= 0)) continue;
        PIPES.x.forEach((x, i) => {
          // (off the wall they stood against, over her, and down)
          const u = a.ph === 'up' ? a.k : 1;
          const e = soft(clamp(u * 1.1));
          const px = 13.5 + (x - 13.5) * (0.55 + 0.45 * e);
          const y = a.ph === 'up' ? 4.4 * (1 - e) + 5.2 * Math.sin(Math.PI * Math.min(1, u)) + PIPES.r : PIPES.r;
          const pz = a.ph === 'up' ? K.z0 + 0.6 + (a.z - K.z0 - 0.6) * e : a.z;
          _q.setFromEuler(_e.set(a.ph === 'up' ? u * 2 : (a.z - PIPES.z0) / PIPES.r, 0, (1 - e) * (Math.PI / 2)));
          this.pipes.setMatrixAt(n++, _m.compose(_a.set(px, UP + y, pz), _q, _s.set(1, 1, 1)));
          if (a.ph === 'up') this.tie({ x: px, y: y - 0.6, z: pz }, 1, time, i + row * 3);
        });
      }
      const front = Math.max(PIPES.z0, ...Array.from({ length: G.rows }, (_, q) => pipesAt(G, q)).filter((a) => a.ph === 'go').map((a) => a.z));
      this.arrowsOver(13.5, (front + PIPES.z1) / 2, PIPES.z1 - front, 28, -Math.PI / 2, time, 3, G.t < PIPES.up ? 0.2 + 0.3 * Math.sin(time * 12) ** 2 : 0.26);
      if (G.t > PIPES.up) for (let q = 0; q < Math.round(dt * 60); q++) this.spark(Math.random() * 27, UP + 0.05, front - 0.3, Math.random() * 2 - 1, 1 + 2 * Math.random(), -3 * Math.random());
    }
    this.pipes.count = n;
    this.pipes.instanceMatrix.needsUpdate = n > 0;
  }

  fly(dt) {
    let any = false;
    this.bits.forEach((o, i) => {
      o.t += dt;
      const k = o.t < 0.5;
      any ||= k;
      if (k) (o.v.y -= 14 * dt), o.p.addScaledVector(o.v, dt), o.p.y < UP + 0.03 && ((o.p.y = UP + 0.03), (o.v.y *= -0.4));
      _q.setFromUnitVectors(_a.set(0, 0, 1), _b.copy(o.v).normalize());
      this.sparks.setMatrixAt(i, _m.compose(o.p, _q, _s.setScalar(k ? 1 - o.t * 2 : 0)));
      if (k) this.sparks.setColorAt(i, _k.setHSL(0.1 - 0.06 * o.t, 1, 0.65));
    });
    _s.setScalar(1);
    this.sparks.visible = any;
    if (any) this.sparks.instanceMatrix.needsUpdate = this.sparks.instanceColor.needsUpdate = true;
  }

  // Everybody sat down, for game.js to draw with the horde
  sat(time) {
    const { P } = this;
    const out = [];
    if (!this.on || !P) return out;
    for (const o of this.torn) out.push(this.tornAt(o, time));
    for (let k = 0; k < PEWS; k++) {
      const o = this.at[k];
      if (o.x === undefined) continue;
      // (they change places up in the air, while nobody's looking)
      const early = o.fly && P.t < (liftsAt(k) + landsAt(k)) / 2;
      const Q = early ? (this.was ?? { lay: 0, hard: 0, seats: [] }) : P;
      if (early && !Q.lay && k >= 10) continue; // (nobody sat on after she'd been through them)
      for (let j = 0; j < 3; j++) {
        const up = early ? null : P.rise.find((r) => r.k === k && r.j === j);
        if (!up && !((early && !Q.lay ? 7 : Q.seats[k]) & (1 << j))) continue;
        const who = guestOf(Q.lay || 1, Q.hard, k, j);
        if (!who) continue;
        const off = early || o.fly || up ? 0 : this.hang[k * 3 + j];
        if (off > 0.02) {
          const e = this.hanging(o, j, who, off, time, k * 3 + j);
          if (!this.through(e)) out.push(e);
          continue;
        }
        const [y, on, size] = SITS[who.kind] ?? SITS[INTERN];
        const t = up ? clamp(up.t / RISE) : 0;
        const [px, py, pz] = seatOf(o, j, y + 0.45 * soft(clamp(t * 2 - 1)), on + 0.2 * t);
        const sits = who.kind === INTERN || who.kind === PSYCHO;
        const e = { kind: who.kind, x: px, y: UP + py, z: pz, yaw: o.yaw, clip: sits ? 'sit' : 'idle', t: time + k * 0.7 + j * 1.3, fit: who.fit, lean: -o.tip, roll: -o.roll, size };
        // (it's heard something: round comes its head, and up it gets)
        if (up && sits) Object.assign(e, { clip: 'look', t: t * 0.95, loop: false });
        if (up && t > 0.5) e.glow = 0.25;
        out.push(e);
      }
    }
    return out;
  }
}
