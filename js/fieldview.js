// The magnet's field, let loose in the bride's church (three.js), for church.js: the rings that go out along the floor from her fist, and the lines from
// one wall to the other with a gap in them. Rules: field.js. All of it's fed from the ring on her hand.

import * as THREE from 'three';
import { UP } from './level2.js';
import { MOVES } from './bride.js';
import { PULSE, WALL, ringIn, ringR, unpackField, wallAt, wallIn } from './field.js';
import { CHURCH } from './pewplan.js';
import { Lines, glow } from './fieldlines.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const soft = (v) => v * v * (3 - 2 * v);
const [_a, _b, _c] = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
const MOST = 4; // rings out at once
const STRAND = 7; // pieces of one line of the wall, floor to top
const { x0: X0, x1: X1 } = CHURCH;

export class FieldView {
  constructor(church) {
    this.church = church;
    this.game = church.game;
    const { root } = church;
    const one = (geo, mat) => {
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.frustumCulled = false;
      root.add(m);
      return m;
    };
    this.lines = new Lines(root, this.game, 1700);
    this.rings = Array.from({ length: MOST }, () => ({
      band: one(new THREE.RingGeometry(0.955, 1, 96).rotateX(-Math.PI / 2), glow(0.55, 0xb040ff)),
      side: one(new THREE.CylinderGeometry(1, 1, 1, 96, 1, true).translate(0, 0.5, 0), glow(0.3, 0xa838ff)),
    }));
    // the wall: a sheet between one gap and the next, what it's stood on, and the floor in front of the gaps, lit up
    this.sheets = Array.from({ length: 4 }, () => one(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), glow(0.16, 0xa030ff)));
    this.feet = Array.from({ length: 4 }, () => one(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), glow(0.6, 0xc060ff)));
    const c = Object.assign(document.createElement('canvas'), { width: 4, height: 64 });
    const g = c.getContext('2d');
    const fade = g.createLinearGradient(0, 0, 0, 64);
    fade.addColorStop(0, 'rgba(255,255,255,0)'), fade.addColorStop(1, 'rgba(255,255,255,1)');
    g.fillStyle = fade;
    g.fillRect(0, 0, 4, 64);
    this.lanes = Array.from({ length: 2 }, () => one(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5), Object.assign(glow(0.75, 0x5affc0), { map: new THREE.CanvasTexture(c) })));
    this.hand = V(0, 0, 0);
    this.F = null;
    this.jolt = 0;
  }
  event(e) {
    if (e.k === 'pulse' || e.k === 'fizzle') this.jolt = 1;
  }

  follow(br, dt) {
    const F = unpackField(br);
    const last = this.F;
    const run = (now, then, held = false) => (then && !held && Math.abs(then.t + dt - now.t) < 0.3 ? then.t + dt : now.t);
    for (const o of F.rings) o.t = run(o, last?.rings.find((q) => q.x === o.x && q.z === o.z && Math.abs(q.t + dt - o.t) < 0.3));
    if (F.wall) F.wall.t = run(F.wall, last?.wall, F.wall.hold);
    this.F = F;
  }

  update(br, act, time, dt) {
    this.follow(br ?? {}, dt);
    const { F } = this;
    this.jolt = Math.max(0, this.jolt - dt * 2.5);
    const ring = this.church.bone?.('RingSocket');
    if (ring) ring.getWorldPosition(this.hand);
    this.lines.begin();
    this.rings.forEach((m, n) => {
      const o = F.rings[n];
      m.band.visible = m.side.visible = Boolean(o);
      if (o) this.pulse(m, o, time, n);
    });
    // her fist on the floor, or the ring up in her hand, about to: a knot of it, tighter and tighter
    const move = MOVES[br?.b?.[3]];
    if (act && move === 'pulse' && br.b[4] < 0.9) this.knot(0.5 + 0.9 * clamp(br.b[4] / 0.87), time, clamp((br.b[4] - 0.5) / 0.35));
    else if (this.jolt > 0) this.knot(1.2 + 1.6 * (1 - this.jolt), time, this.jolt);
    this.wall(F.wall, time);
    this.lines.end();
    // is it coming at you?
    const me = this.game.pos;
    if (this.game.obs || !me) return;
    const low = ringIn(F, me);
    if (low && low.s < 1.7) this.church.alarm.add(low.s, [low.from[0], UP + 0.4, low.from[1]], { now: low.s < 0.45, word: 'Jump!' });
    const w = wallIn(F, me);
    if (w && !w.in && w.s < 5) this.church.alarm.add(w.s, [w.x, UP + 1, me.z], { now: w.s < 0.9, word: 'Get to the gap!', go: true });
  }

  // The field of one magnet: loops, out of the ring and in again
  knot(size, time, white) {
    for (let i = 0; i < 9; i++) {
      const spin = (i / 9) * Math.PI * 2 + time * 3;
      const r = size * (i % 2 ? 1 : 0.65);
      const at = (t, to) => {
        const out = 0.2 + r * Math.sin(t) ** 1.4;
        return to.copy(this.hand).add(_c.set(out * Math.cos(spin), Math.cos(t) * r * 1.3, out * Math.sin(spin)));
      };
      for (let j = 0; j < 10; j++) this.lines.link(at((j / 10) * Math.PI, _a), at(((j + 1) / 10) * Math.PI, _b), 1.5, Lines.shade(0.5 + 0.5 * Math.sin(j - time * 20 + i), white * 0.8));
    }
  }

  // One going out along the floor: loop after loop after loop, all the way round, about as high as your knees
  pulse(m, o, time, n) {
    const R = ringR(o);
    const fade = clamp((PULSE.far - R) / 8);
    m.band.position.set(o.x, UP + 0.05, o.z);
    m.band.scale.setScalar(R + 0.1);
    m.band.scale.y = 1;
    m.band.material.opacity = 0.55 * fade;
    m.side.position.set(o.x, UP, o.z);
    m.side.scale.set(R, 0.42 + 0.06 * Math.sin(time * 14 + n), R);
    m.side.material.opacity = (0.26 + 0.1 * Math.sin(time * 21)) * fade;
    const step = 1.35 / R;
    const many = Math.floor((Math.PI * 2) / step);
    let left = 90;
    for (let i = 0; i < many && left > 0; i++) {
      const a = i * ((Math.PI * 2) / many) + time * 0.25;
      const [x, z] = [o.x + Math.sin(a) * R, o.z + Math.cos(a) * R];
      if (x < X0 || x > X1 || z < CHURCH.z0 || z > CHURCH.z1) continue;
      left--;
      const wide = step * 0.62;
      const at = (t, to) => {
        const q = a + (t - 0.5) * wide * 1.7;
        const lift = Math.sin(Math.PI * t);
        const out = R + 0.14 * lift + 0.05 * Math.sin(time * 18 + i * 2);
        return to.set(o.x + Math.sin(q) * out, UP + 0.04 + (0.5 + 0.08 * Math.sin(time * 11 + i)) * lift, o.z + Math.cos(q) * out);
      };
      for (let j = 0; j < 6; j++) this.lines.link(at(j / 6, _a), at((j + 1) / 6, _b), 1.5 * fade, Lines.shade(0.5 + 0.5 * Math.sin(i * 1.7 + j - time * 18), 0.25));
    }
  }

  // And the wall: from the floor to well over your head, everywhere there isn't a gap
  wall(o, time) {
    const a = o ? wallAt(o) : null;
    const on = Boolean(a) && a.ph !== 'done';
    const cuts = on ? [...a.gaps].sort((p, q) => p - q) : [];
    const spans = [];
    let x = X0;
    for (const g of cuts) spans.push([x, g - o.wide / 2]), (x = g + o.wide / 2);
    if (on) spans.push([x, X1]);
    const up = !on ? 0 : a.ph === 'up' ? soft(a.k) : a.ph === 'turn' ? 0.35 + 0.65 * soft(clamp(a.k * 1.6)) : 1;
    const high = WALL.high * up;
    const lit = on && a.ph !== 'go' ? 0.6 + 0.4 * Math.sin(time * 16) : 1;
    this.sheets.forEach((m, n) => {
      const s = spans[n];
      m.visible = this.feet[n].visible = Boolean(s) && s[1] - s[0] > 0.05;
      if (!m.visible) return;
      m.position.set((s[0] + s[1]) / 2, UP, a.z);
      m.scale.set(s[1] - s[0], high, 1);
      m.material.opacity = 0.15 * lit;
      this.feet[n].position.set((s[0] + s[1]) / 2, UP + 0.06, a.z);
      this.feet[n].scale.set(s[1] - s[0], 1, 0.5 + 0.2 * Math.sin(time * 13 + n));
    });
    this.lanes.forEach((m, n) => {
      const g = cuts[n];
      m.visible = g !== undefined;
      if (!m.visible) return;
      // (the way through, lit up on the floor in front of it)
      m.position.set(g, UP + 0.055, a.z);
      m.rotation.y = a.dir > 0 ? Math.PI : 0;
      m.scale.set(o.wide - 0.4, 1, 9);
      m.material.opacity = 0.5 * up;
    });
    if (!on) return;
    for (const [p, q] of spans) {
      if (q - p < 0.05) continue;
      const many = Math.max(1, Math.round((q - p) / 0.62));
      for (let i = 0; i <= many; i++) {
        const sx = p + ((q - p) * i) / many;
        const edge = (i === 0 && p > X0) || (i === many && q < X1);
        // (they lean the way they're going, and shiver)
        const at = (t, to) => to.set(sx + (edge ? 0 : 0.22 * Math.sin(t * 6 + time * 5 + sx)), UP + high * t, a.z + a.dir * (0.9 * Math.sin(Math.PI * t) + (edge ? 0 : 0.18 * Math.sin(time * 9 + sx * 3 + t * 8))));
        for (let j = 0; j < STRAND; j++) this.lines.link(at(j / STRAND, _a), at((j + 1) / STRAND, _b), edge ? 3 : 1.35, Lines.shade(0.5 + 0.5 * Math.sin(j * 1.1 - time * 16 + sx * 2), edge ? 0.85 : 0.1));
      }
      // across the top, from one end to the other
      for (let j = 0; j < 8; j++) {
        const at = (t, to) => to.set(p + (q - p) * t, UP + high + 0.35 * Math.sin(Math.PI * t) + 0.08 * Math.sin(time * 10 + t * 9), a.z);
        this.lines.link(at(j / 8, _a), at((j + 1) / 8, _b), 2, Lines.shade(0.5 + 0.5 * Math.sin(j - time * 12), 0.3));
      }
      // and up to her hand, that's holding it
      for (let i = 0; i < 2; i++) {
        const tx = p + (q - p) * (0.3 + 0.4 * i);
        const at = (t, to) => to.set(tx, UP + high, a.z).lerp(this.hand, t).add(_c.set(0, 1.6 * Math.sin(Math.PI * t) + 0.2 * Math.sin(t * 9 + time * 7 + i), 0));
        for (let j = 0; j < 12; j++) this.lines.link(at(j / 12, _a), at((j + 1) / 12, _b), 1.1, Lines.shade(0.5 + 0.5 * Math.sin(j + time * 15 + i)));
      }
    }
  }
}
