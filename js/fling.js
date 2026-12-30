// What the bride does with her magnet when she isn't using it on you (the Groom, Dec 25): she picks things up with it and throws them. Rules, with
// no three.js: order.js says when, js/levitate.js draws it, scripts/test-fling.mjs checks it.
//
// Something heavy off the floor goes up in the air with the magnet's field lines all round it, and follows one of you about. Then the lines go
// white and it stops following: that's where it's going, and you've got till then to be somewhere else. Three ways:
//   throw  straight at where you were. (Later on, at where you'd have got to: so don't just keep running)
//   drop   it hangs over your head, and she lets go of it
//   back   a throw, but the lines are still on it: a second on the floor, and it goes home to the ring, through whoever's in between
// While she's got something up she stands where she is, so that's the time to get round behind her. Whatever's in the way gets hit: guests too.
//
// The state, c.mag: id, the next one's number; shot, s since she let go of one; list, what's up: { id, n: which of HEAPS, mode, ph: which of
// PH, t: s into that, hold: s it follows you, to: who, x, y, z: where it is (once it's locked, where it set off from), bx, bz: where it's going, hit: who it's got }

import { BRIDE as K, BELLY, GLASS, UP, WARD, inFrom } from './level2.js';
import { damageHotdog } from './horde.js';

// All Claude's numbers, NOT approved. (Four of a thing: by how hard it's got, hardOf in bride.js)
export const FLING = {
  up: 1.1, track: [1.7, 1.4, 1.2, 1], lock: [1, 0.9, 0.8, 0.75], gap: [0.7, 0.7, 0.55, 0.45], // s going up; following; locked; and between one of a lot and the next
  most: [1, 2, 4, 5], more: [0, 1, 2, 3], // how many in a lot, and how many more for every four of you. (Twice as many, after the second cable: the Groom's, Dec 25)
  hang: 4.4, over: 5.2, // m up it hangs: by her; over your head
  speed: 23, r: 1.9, body: 1.4, dmg: 30, // m/s; m from where it lands, and from it on its way; what it does to you
  fall: 0.45, lead: 0.6, // s a dropped one takes; how much of where you're going she allows for (from the third cable)
  stuck: 1.1, back: 17, // s on the floor, and m/s home
};
const F = FLING;
export const MODES = ['throw', 'drop', 'pew', 'back']; // (there's no pew any more: she sweeps them, sweeps.js. Its number stays its own)
export const PH = ['up', 'track', 'lock', 'fly', 'stuck', 'back'];
const [X0, X1] = [WARD.x[0][0], WARD.x[1][1]];
// What there is to throw, and where it is till she does: [kind, x, z]. The big power supply's first, because that's what they're talking about
export const HEAPS = [
  ['supply', inFrom(0, 0.95), -267.8], ['urn', inFrom(1, 0.95), -267.8], ['dewar', inFrom(0, 0.95), -270.2], ['supplySmall', inFrom(1, 0.95), -270.2],
  ['candles', inFrom(0, 0.95), -272.3], ['pipes', inFrom(1, 0.95), -272.3], ['supplySmall', inFrom(0, 0.95), -276.6], ['dewar', inFrom(1, 0.95), -276.6],
];
const cage = (v, a, b) => Math.max(a, Math.min(b, v));
// Where the ring is, near enough, for one that's going home to it
export const handAt = (b) => [b.x - 2 * Math.cos(b.yaw) + 1.8 * Math.sin(b.yaw), UP + 7.4, b.z + 2 * Math.sin(b.yaw) + 1.8 * Math.cos(b.yaw)];
// s it takes to get there
export const flyTime = (o) => (o.mode === 'drop' ? F.fall : Math.max(0.35, Math.hypot(o.bx - o.x, o.bz - o.z) / F.speed));
export const homeTime = (o, h) => Math.max(0.4, Math.hypot(h[0] - o.bx, h[2] - o.bz) / F.back);
const LOW = 0.9; // (its middle, on the floor)
// Where it is, t into ph; h: handAt
export function flungAt(o, ph, t, h) {
  if (ph === 'stuck') return [o.bx, UP + LOW, o.bz];
  if (ph === 'back') {
    const k = Math.min(1, t / homeTime(o, h));
    return [o.bx + (h[0] - o.bx) * k, UP + LOW + 0.2 + (h[1] - UP - LOW - 0.2) * k ** 4, o.bz + (h[2] - o.bz) * k];
  }
  if (ph !== 'fly') return [o.x, o.y, o.z];
  const k = Math.min(1, t / flyTime(o));
  if (o.mode === 'drop') return [o.bx, o.y + (UP + LOW - o.y) * k * k, o.bz];
  return [o.x + (o.bx - o.x) * k, o.y + (UP + LOW - o.y) * k, o.z + (o.bz - o.z) * k];
}

const canHit = (p) => !p.c.down && !p.inside && p.m.z > BELLY.near;
export const newFling = () => ({ list: [], id: 1, shot: 9 });

// She's dropped the lot: she's been hit, or she wants her hand for something else
export function dropAll(w, c) {
  const { list } = c.mag;
  for (const o of list) {
    const [x, y, z] = flungAt(o, PH[o.ph], o.t, handAt(c.b));
    w.events.push({ k: 'flung', n: o.n, x, y, z, soft: 1 });
  }
  list.length = 0;
}

// A lot of them. to: who she can see
export function pickUp(w, c, hard, mode, to) {
  const m = c.mag;
  const free = HEAPS.map((_, n) => n).filter((n) => !m.list.some((o) => o.n === n));
  const order = to.map((p) => [w.rand(), p]).sort((a, b) => a[0] - b[0]).map((a) => a[1]);
  const many = mode === 'back' ? Math.min(3, F.most[hard] - 1) : F.most[hard] + F.more[hard] * (to.length >> 2);
  // (the very first's the big power supply)
  if (m.id > 1) free.sort(() => w.rand() - 0.5);
  // (not more than anybody could get out of the way of, with only one or two of you)
  free.slice(0, Math.max(1, to.length < 3 ? Math.min(many, to.length + 2) : many)).forEach((n, k) => {
    const [, x, z] = HEAPS[n];
    const p = order[k % order.length];
    m.list.push({ id: m.id++, n, mode, ph: 0, t: -0.15 * k, hold: F.track[hard] + F.gap[hard] * k, to: p.id, x, y: UP + LOW, z, bx: p.m.x, bz: p.m.z, hit: new Set() });
    w.events.push({ k: 'levitate', to: p.id, x, y: UP + 1, z });
  });
}

function strike(w, o, x, y, z, r, dmg, floor = 0) {
  for (const p of w.players.values()) {
    if (!canHit(p) || o.hit.has(p.id)) continue;
    const [dx, dz] = [p.m.x - x, p.m.z - z];
    const on = Math.hypot(dx, p.m.y + 0.9 - y, dz) < r;
    if (!on && !(floor && Math.hypot(dx, dz) < floor && p.m.y < UP + 2)) continue;
    o.hit.add(p.id);
    if (!w.hurt(p, dmg, x, z, true) || p.c.down) continue;
    // (and off your feet)
    const [vx, vz] = [dx / (Math.hypot(dx, dz) || 1), dz / (Math.hypot(dx, dz) || 1)];
    Object.assign(p.m, { vx: vx * 7, vz: vz * 7, vy: 4, g: 0 });
  }
  const h = w.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const [dx, dz] = [h.x[i] - x, h.z[i] - z];
    const on = Math.hypot(dx, h.y[i] + 0.9 - y, dz) < r || Math.hypot(dx, dz) < floor;
    if (on && !o.hit.has('h' + h.id[i])) o.hit.add('h' + h.id[i]), damageHotdog(h, i, 120, x, z, 1, 5, w.events, null, 'boom', w.time);
  }
}

// One tick of it. Says if she's busy with it (she stands still, with her hand up). wait: they're still being told what to do about it
export function stepFling(w, c, dt, hard, wait) {
  const m = c.mag;
  const { b } = c;
  const seen = [...w.players.values()].filter(canHit);
  m.shot += dt;
  if (!m.list.length) {
    if (m.shot >= 0.6) return false;
    b.act = 'hurl';
    b.t = m.shot;
    return true;
  }
  if (b.act !== 'lift') Object.assign(b, { act: 'lift', t: 0 });
  b.t += dt;
  const hand = handAt(b);
  const go = (o, ph) => ((o.ph = PH.indexOf(ph)), (o.t = 0));
  for (const o of [...m.list]) {
    o.t += dt;
    let ph = PH[o.ph];
    const who = w.players.get(o.to);
    if (ph === 'up' || ph === 'track') {
      // (them gone, or down, or eaten? Somebody else, then)
      const p = who && canHit(who) ? who : seen[Math.floor(w.rand() * seen.length)];
      if (!p) continue;
      o.to = p.id;
      const [, x0, z0] = HEAPS[o.n];
      const want = o.mode === 'drop' ? [p.m.x, UP + F.over, p.m.z] : [x0 + (GLASS - x0) * 0.22, UP + F.hang + 0.5 * (o.n % 3), z0 + 1.5];
      // (up first; and then as quick as you can run, and a bit)
      const lift = Math.max(0, Math.min(1, o.t / F.up));
      const v = (ph === 'up' ? 3 * lift : 10) * dt;
      for (const [a, k] of [['x', 0], ['z', 2]]) if (ph !== 'up' || o.mode !== 'drop') o[a] += cage(want[k] - o[a], -v, v);
      if (ph === 'up') o.y = UP + LOW + (want[1] - UP - LOW) * lift * lift * (3 - 2 * lift);
      Object.assign(o, { bx: p.m.x, bz: p.m.z });
      if (ph === 'up' && o.t >= F.up) go(o, 'track');
      else if (ph === 'track' && o.t >= o.hold && !(wait && o.t < 14)) {
        // there. A drop goes where it is; a throw, where you are, or where you'd be
        if (o.mode === 'drop') Object.assign(o, { bx: o.x, bz: o.z });
        else if (hard >= 2) {
          const t = (F.lock[hard] + flyTime(o)) * F.lead;
          o.bx = cage(p.m.x + (p.m.vx || 0) * t, X0 + 0.7, X1 - 0.7);
          o.bz = cage(p.m.z + (p.m.vz || 0) * t, K.z0 + 1.5, K.z1 - 0.8);
        }
        go(o, 'lock');
        w.events.push({ k: 'maglock', p: p.id, x: o.x, y: o.y, z: o.z });
      }
      continue;
    }
    if (ph === 'lock') {
      if (o.t < F.lock[hard]) continue;
      go(o, 'fly');
      ph = 'fly';
      m.shot = 0;
      w.events.push({ k: 'fling', x: o.x, y: o.y, z: o.z, drop: o.mode === 'drop' ? 1 : 0 });
    }
    const [x, y, z] = flungAt(o, ph, o.t, hand);
    if (ph === 'fly') {
      const done = o.t >= flyTime(o);
      strike(w, o, x, y, z, F.body, F.dmg, done ? F.r : 0);
      if (!done) continue;
      w.events.push({ k: 'flung', n: o.n, x, y, z, stuck: o.mode === 'back' ? 1 : 0 });
      if (o.mode === 'back') go(o, 'stuck'), o.hit.clear();
      else m.list.splice(m.list.indexOf(o), 1);
    } else if (ph === 'stuck' && o.t >= F.stuck) go(o, 'back'), w.events.push({ k: 'fling', x, y, z, drop: 0 });
    else if (ph === 'back') {
      strike(w, o, x, y, z, F.body, F.dmg);
      if (o.t >= homeTime(o, hand)) m.list.splice(m.list.indexOf(o), 1), w.events.push({ k: 'flung', n: o.n, x, y, z, soft: 1 });
    }
  }
  return true;
}
// Who she's looking at while she does it, for bride.js to turn her to
export function eyeing(w, c) {
  const o = c.mag.list.find((q) => q.ph < 4) ?? c.mag.list[0];
  return o ? [o.bx, o.bz] : null;
}

// For everyone's screens: [id, which of HEAPS, mode, ph, t, x, y, z, bx, bz, who, s it'll be locked for]
export const packFling = (c, hard) => {
  const r = (v) => Math.round(v * 100) / 100;
  return (c.mag?.list ?? []).map((o) => [o.id, o.n, MODES.indexOf(o.mode), o.ph, r(o.t), r(o.x), r(o.y), r(o.z), r(o.bx), r(o.bz), o.to, F.lock[hard]]);
};
export const unpackFling = ([id, n, mode, ph, t, x, y, z, bx, bz, to, shut]) => ({ id, n, kind: HEAPS[n][0], mode: MODES[mode], ph: PH[ph], t, x, y, z, bx, bz, to, shut });

// --- The bots ------------------------------------------------------------------------------
// Is it coming at p? Somewhere to be instead: [x, y, z]. (They see most of them, and not straight away)
export function dodge(c, p) {
  for (const o of c.mag?.list ?? []) {
    const ph = PH[o.ph];
    if (ph === 'up' || ph === 'track' || (ph === 'lock' && o.t < 0.3)) continue;
    if (!p.guest && (o.id * 7 + p.id.charCodeAt(p.id.length - 1) * 3) % 10 < 3) continue;
    const { x, z } = p.m;
    if (o.mode === 'drop') {
      // (out from under it, whichever way's nearest; not into the wall)
      const r = Math.hypot(x - o.bx, z - o.bz);
      if (r > F.r + 0.7) continue;
      const s = Math.abs(x - o.bx) > 0.3 ? Math.sign(x - o.bx) : x < GLASS ? 1 : -1;
      return [o.bx + (o.bx + s * 3 < X0 + 0.5 || o.bx + s * 3 > X1 - 0.5 ? -s : s) * (F.r + 1.2), UP, z];
    }
    const [ax, az] = ph === 'stuck' || ph === 'back' ? [handAt(c.b)[0], handAt(c.b)[2]] : [o.x, o.z];
    const [dx, dz] = [o.bx - ax, o.bz - az];
    const l = Math.hypot(dx, dz) || 1;
    const [u, v] = [((x - ax) * dx + (z - az) * dz) / l, ((x - ax) * dz - (z - az) * dx) / l]; // (how far along it, and to which side)
    const home = ph === 'stuck' || ph === 'back';
    if (home ? Math.abs(v) > 2 || u < 1 || u > l + 1 : Math.hypot(x - o.bx, z - o.bz) > F.r + 0.7) continue;
    let s = v < 0 ? -1 : 1;
    const to = (q) => [x + (q * 3.5 * dz) / l, UP, z - (q * 3.5 * dx) / l];
    const [tx, , tz] = to(s);
    if (tx < X0 + 0.5 || tx > X1 - 0.5 || tz > K.z1 - 0.6) s = -s;
    return to(s);
  }
  return null;
}
