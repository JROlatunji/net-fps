// The cult, on what you jump to on level 3 (the Groom, Dec 27: they can get at you after all, but they come third: it's the station that's trying to kill you). One or two at a time climb
// up over the edge of a ledge that's big enough, and come for whoever's on it. They rear up first; jump, and they've missed. It hurts a bit and shoves you, and after two goes they've had
// enough. Hit them, or knock them off. They can't leave their ledge, so you can always just go. All of the numbers are Claude's, NOT approved. No three.js: leapslook.js draws them.
import { CHASING, CHOIR, CLIMBING, CULTIST, FRANK, KINDS, RECOVERING, STAGGERED, WINDING, removeHotdog, spawnHotdog } from './horde.js';
import { facing } from './answers.js';
import { leaps } from './leaps.js';

const FIRST = 1.6; // s you've had on a ledge, before the first one's over the edge of it
const EVERY = [11, 17]; // s between them, on any one ledge
const CLIMB = 1; // s to get up over the edge
const LOW = 2.6; // m down it starts
const ROUND = 4; // m from a checkpoint they keep off
const LET = 2.5; // s they leave you alone, after you've been pulled back
const GOES = 2; // at you, and then it's off
const MOST = 6;
const MANY = { some: 2, most: 10, every: 0.5, off: 2.2 }; // when somebody's let them out (letout.js): that many at once, and one more for each of you there, up to that; s between them; m from you they come up
const SHOVE = 2.6; // m/s
const FALL = { from: [9, 17], g: 14, daze: [0.9, 3], turns: 1, bite: 0.4 }; // Franks, coming down with you (ringed.js): m up; s they take to get up; how many of them have a go at once, and one more for every two of you; and how hard, next to the cult
const NOTE = { v: 10, r: 0.6, life: 1.7, mouth: 1.75, push: 0.3, rest: [1.3, 2.4] }; // what one of the Choir sings at you: m/s, m, s, m up it comes from; how much of that you get; s till it does it again
const G = 18;
const rand = (w, a, b) => a + (b - a) * w.rand();

let made = null;
// Where they can be: the bigger ledges, out in the open, and where on the edge of each there's a way up
export function perches() {
  if (made) return made;
  const J = leaps();
  const solid = (x, y, z) => J.B.some((b) => x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1 && z > b.z0 && z < b.z1);
  made = [];
  for (const b of J.B) {
    const [w, d] = [b.x1 - b.x0, b.z1 - b.z0];
    if (!['lit', 'black', 'floor'].includes(b.m) || b.y1 - b.y0 >= 4 || Math.max(w, d) < 5.5 || Math.min(w, d) < 1.7) continue;
    if (b.z0 > -10 && b.x0 < 20) continue; // (the airlock)
    if (b.y1 < -80 || (b.x0 > 220 && b.x1 < 243)) continue; // (the room at the bottom; the way into the garden, and the room behind a wrong portal)
    const ups = [];
    for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 0.08; k < 0.95; k += 0.07) {
      const x = nx ? (nx > 0 ? b.x1 : b.x0) : b.x0 + w * k;
      const z = nz ? (nz > 0 ? b.z1 : b.z0) : b.z0 + d * k;
      if ([0.6, -0.3, -1.2, -LOW].every((y) => !solid(x + nx * 0.5, b.y1 + y, z + nz * 0.5))) ups.push({ x, z, nx, nz });
    }
    if (ups.length) made.push({ x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1, y: b.y1, ups });
  }
  return made;
}
const on = (o, m, e = 0.5) => // (your feet can be a bit past the edge of it: there's no hiding out there)
  m.x > o.x0 - e && m.x < o.x1 + e && m.z > o.z0 - e && m.z < o.z1 + e && m.y > o.y - 0.6 && m.y < o.y + 4;

// One of the rends has gone: whoever's on the ledge outside it's got company sooner
export function stirred(V, at) {
  perches().forEach((o, k) => { if (Math.hypot(Math.max(o.x0 - at[0], 0, at[0] - o.x1), Math.max(o.z0 - at[2], 0, at[2] - o.z1)) < 3 && Math.abs(o.y - at[1]) < 2) (V.nests ??= {})[k] = { cool: 2.4 }; });
}

// Every tick, on the host. bite(p, dmg, from): true if it landed
export function stepCreepers(world, V, dt, all, bite) {
  const J = leaps();
  const { horde: h } = world;
  V.nests ??= {}, (V.crew ??= new Map());
  const live = all.filter((p) => !(p.lv?.out > 0) && !(p.lv?.den > 0) && !p.c.down && !(p.c.cloak > 0));
  for (const p of all) if (p.lv) p.lv.let = p.lv.out > 0 ? LET : Math.max(0, (p.lv.let ?? 0) - dt);
  // more of them?
  perches().forEach((o, k) => {
    const here = live.filter((p) => on(o, p.m));
    const n = V.nests[k];
    if (!here.length) return;
    if (!n) return void (V.nests[k] = { cool: FIRST });
    const raid = V.raid && !(V.raid.hold > 0) && V.raid.gone === undefined && facing((o.x0 + o.x1) / 2, o.y, (o.z0 + o.z1) / 2) ? V.raid : null;
    if (raid && n.cool > MANY.every) n.cool = MANY.every;
    const now = [...V.crew.values()].filter((c) => c.o === o).length;
    if (raid?.who === 'franks') return; // (they come from over your heads: rain)
    if ((n.cool -= dt) > 0 || (raid ? raid.left <= 0 || now >= Math.min(MANY.most, (raid.big ? 1 : MANY.some) + here.length) : V.crew.size >= MOST || now >= (here.length > 2 ? 2 : 1))) return;
    const ups = o.ups.filter((u) => here.every((p) => { const d = Math.hypot(p.m.x - u.x, p.m.z - u.z); return d > (raid ? MANY.off : 3.2); }) && here.some((p) => Math.hypot(p.m.x - u.x, p.m.z - u.z) < 13) && (raid || !J.RAILS.some((r) => Math.abs(r[1] - o.y) < 1 && Math.hypot(r[0] - u.x, r[2] - u.z) < ROUND)));
    if (!ups.length) return void (n.cool = raid ? 0.3 : 1.5);
    const u = ups[Math.floor(world.rand() * ups.length)];
    const i = spawnHotdog(h, raid?.who === 'choir' ? CHOIR : CULTIST, { kind: 'walk', x: u.x + u.nx * 0.12, z: u.z + u.nz * 0.12, y: o.y - LOW, yaw: Math.atan2(u.nx, u.nz), spread: 0 }, true, world.rand);
    n.cool = raid ? MANY.every : rand(world, ...EVERY);
    if (i < 0) return;
    if (raid) raid.left--;
    (h.state[i] = CLIMBING), (h.t[i] = CLIMB);
    V.crew.set(h.id[i], { o, u, goes: 0, idle: 0, off: false, raid: Boolean(raid) });
    world.events.push({ k: 'leap', what: 'creep', x: Math.round(u.x * 10) / 10, y: o.y, z: Math.round(u.z * 10) / 10 });
  });
  if (V.raid?.who === 'franks' && V.raid.gone === undefined && !(V.raid.hold > 0) && V.raid.left > 0) rain(world, V);
  const seen = new Set();
  let busy = 0; // (Franks having a go)
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === FRANK && h.state[i] === WINDING) busy++;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || (h.kind[i] !== CULTIST && h.kind[i] !== CHOIR && h.kind[i] !== FRANK)) continue;
    const c = V.crew.get(h.id[i]);
    if (!c) { removeHotdog(h, i); continue; }
    seen.add(h.id[i]);
    const { o } = c;
    const K = KINDS[h.kind[i]];
    // (on its way down)
    if (c.down !== undefined) {
      (c.down += FALL.g * dt), (h.y[i] -= c.down * dt), (h.yaw[i] += c.spin * dt), (h.state[i] = STAGGERED), (h.t[i] = 1);
      if (h.y[i] <= o.y) (h.y[i] = o.y), (c.down = undefined), (h.t[i] = rand(world, ...FALL.daze)), world.events.push({ k: 'leap', what: 'landed', x: Math.round(h.x[i] * 10) / 10, y: o.y, z: Math.round(h.z[i] * 10) / 10 });
      continue;
    }
    if (h.frozen[i] > 0) { h.frozen[i] = Math.max(0, h.frozen[i] - dt); continue; }
    // knocked back; and off the edge, if that's where it was going
    (h.x[i] += h.kx[i] * dt), (h.z[i] += h.kz[i] * dt);
    const slow = Math.exp(-8 * dt);
    (h.kx[i] *= slow), (h.kz[i] *= slow);
    const edge = h.x[i] < o.x0 - 0.15 || h.x[i] > o.x1 + 0.15 || h.z[i] < o.z0 - 0.15 || h.z[i] > o.z1 + 0.15;
    if (c.fall === undefined && h.state[i] !== CLIMBING && edge) (c.fall = 0), (h.state[i] = STAGGERED);
    if (c.fall !== undefined) {
      (c.fall += dt), (h.y[i] -= G * c.fall * dt), (h.yaw[i] += 5 * dt), (h.t[i] = 1);
      // (and it goes the way they all do, before it's out of sight: implode.js)
      if (c.fall > (h.kind[i] === FRANK ? 2 : 0.7)) h.kind[i] !== FRANK && world.events.push({ k: 'leap', what: 'lost', id: h.id[i], x: Math.round(h.x[i] * 10) / 10, y: Math.round(h.y[i] * 10) / 10, z: Math.round(h.z[i] * 10) / 10 }), removeHotdog(h, i);
      continue;
    }
    h.t[i] -= dt;
    if (h.state[i] === CLIMBING) {
      // (up over the edge; or down over it again, once it's had enough)
      const k = Math.max(0, h.t[i]) / CLIMB;
      h.y[i] = o.y - LOW * (c.off ? 1 - k : k);
      if (h.t[i] > 0) continue;
      if (c.off) { removeHotdog(h, i); continue; }
      (h.state[i] = CHASING), (h.y[i] = o.y), (h.x[i] -= c.u.nx * 0.45), (h.z[i] -= c.u.nz * 0.45);
      continue;
    }
    if (h.state[i] === STAGGERED || h.state[i] === RECOVERING) { if (h.t[i] <= 0) h.state[i] = CHASING; continue; }
    const near = live.filter((p) => on(o, p.m) && !(p.lv?.let > 0)).map((p) => ({ p, d: Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]) })).sort((a, b) => a.d - b.d)[0];
    if (h.state[i] === WINDING) {
      if (h.t[i] > 0) continue;
      if (h.kind[i] === CHOIR) { (h.state[i] = RECOVERING), (h.t[i] = rand(world, ...NOTE.rest)), near && sing(world, V, h, i, near.p.m); continue; }
      (h.state[i] = RECOVERING), (h.t[i] = 1.3), c.goes++;
      for (const p of live) {
        const [x, z] = [p.m.x - h.x[i], p.m.z - h.z[i]];
        const d = Math.hypot(x, z);
        // (in front of it, and with your feet on the ground)
        if (d > K.reach + 0.45 || p.m.y > o.y + 0.7 || p.m.y < o.y - 0.5 || (d > 0.5 && (x * -Math.sin(h.yaw[i]) + z * -Math.cos(h.yaw[i])) / d < 0.4)) continue;
        if (!bite(p, K.dmg * (h.kind[i] === FRANK ? FALL.bite : 1), { x: h.x[i], z: h.z[i] })) continue;
        (p.m.vx += (x / (d || 1)) * SHOVE), (p.m.vz += (z / (d || 1)) * SHOVE), (p.m.g = 0);
      }
      continue;
    }
    // had enough, or there's nobody here: over the edge again, wherever that's nearest
    c.idle = near ? 0 : c.idle + dt;
    if (c.raid ? !V.raid || V.raid.off : c.goes >= GOES || c.idle > 3) c.off = true;
    let to = near ? { x: near.p.m.x, z: near.p.m.z } : null;
    if (c.off) {
      const u = o.ups.reduce((a, b) => (Math.hypot(b.x - h.x[i], b.z - h.z[i]) < Math.hypot(a.x - h.x[i], a.z - h.z[i]) ? b : a));
      if (Math.hypot(u.x - h.x[i], u.z - h.z[i]) < 0.55) { (c.u = u), (h.state[i] = CLIMBING), (h.t[i] = CLIMB), (h.x[i] = u.x + u.nx * 0.12), (h.z[i] = u.z + u.nz * 0.12), (h.yaw[i] = Math.atan2(u.nx, u.nz)); continue; }
      to = u;
    } else if (near && near.d < K.reach + (h.kind[i] === FRANK ? 0.3 : 0)) {
      if (h.kind[i] === FRANK && busy >= FALL.turns + Math.floor(live.length / 2)) { h.yaw[i] = Math.atan2(-(to.x - h.x[i]), -(to.z - h.z[i])); continue; } // (it waits its turn)
      busy++;
      (h.state[i] = WINDING), (h.t[i] = K.windup), (h.yaw[i] = Math.atan2(-(to.x - h.x[i]), -(to.z - h.z[i])));
      world.events.push({ k: 'leap', what: 'rear', x: Math.round(h.x[i] * 10) / 10, y: o.y, z: Math.round(h.z[i] * 10) / 10 });
      continue;
    }
    if (!to) continue;
    const [x, z] = [to.x - h.x[i], to.z - h.z[i]];
    const d = Math.hypot(x, z) || 1;
    const e = c.off ? 0 : 0.35;
    const go = Math.min(d, K.run * dt);
    h.x[i] = Math.max(o.x0 + e, Math.min(o.x1 - e, h.x[i] + (x / d) * go));
    h.z[i] = Math.max(o.z0 + e, Math.min(o.z1 - e, h.z[i] + (z / d) * go));
    h.yaw[i] = Math.atan2(-x, -z);
    // (Franks don't stand inside each other)
    if (h.kind[i] === FRANK) for (let j = 0; j < h.used; j++) {
      if (j === i || !h.on[j] || h.kind[j] !== FRANK) continue;
      const [ax, az] = [h.x[i] - h.x[j], h.z[i] - h.z[j]];
      const a = Math.hypot(ax, az);
      if (a > 0.01 && a < 0.75) (h.x[i] = Math.max(o.x0 + e, Math.min(o.x1 - e, h.x[i] + (ax / a) * 2 * dt))), (h.z[i] = Math.max(o.z0 + e, Math.min(o.z1 - e, h.z[i] + (az / a) * 2 * dt)));
    }
  }
  for (const id of V.crew.keys()) if (!seen.has(id)) V.crew.delete(id);
  // what's been sung, on its way: it goes for where you were, so you can get out of it
  if (!V.notes?.length) return;
  for (const b of V.notes) {
    b.t -= dt;
    for (let k = 0; k < 3; k++) b.p[k] += b.v[k] * dt;
    for (const p of live) {
      if (b.t <= 0 || p.lv?.let > 0 || Math.hypot(b.p[0] - p.m.x, (b.p[1] - p.m.y - 0.9) * 0.7, b.p[2] - p.m.z) >= NOTE.r) continue;
      b.t = 0;
      if (bite(p, KINDS[CHOIR].dmg, { x: b.p[0], z: b.p[2] })) (p.m.vx += b.v[0] * NOTE.push), (p.m.vz += b.v[2] * NOTE.push);
      world.events.push({ k: 'leap', p: p.id, what: 'hit', b: b.id });
    }
  }
  V.notes = V.notes.filter((b) => b.t > 0);
}

// Franks, out of the sky, all over the platform
function rain(world, V) {
  const { horde: h } = world;
  const o = perches().find((q) => facing((q.x0 + q.x1) / 2, q.y, (q.z0 + q.z1) / 2));
  for (let n = 0; V.raid.left > 0; n++) {
    V.raid.left--;
    const [x, z] = [rand(world, o.x0 + 0.6, o.x1 - 0.6), rand(world, o.z0 + 0.6, o.z1 - 0.6)];
    const i = spawnHotdog(h, FRANK, { kind: 'walk', x, z, y: o.y + rand(world, ...FALL.from), yaw: rand(world, -3, 3), spread: 0 }, true, world.rand);
    if (i < 0) continue;
    V.crew.set(h.id[i], { o, u: o.ups[0], goes: 0, idle: 0, off: false, raid: true, down: 3, spin: rand(world, -5, 5) });
  }
}

// One of the Choir, at somebody. (hymns.js draws it, the same as the three over the tiny hole)
function sing(world, V, h, i, m) {
  const p = [h.x[i], h.y[i] + NOTE.mouth, h.z[i]];
  const v = [m.x - p[0], m.y + 0.9 - p[1], m.z - p[2]];
  const l = Math.hypot(...v) || 1;
  const b = { p, v: v.map((q) => (q / l) * NOTE.v), t: NOTE.life, id: (V.sung = (V.sung ?? 0) + 1) };
  (V.notes ??= []).push(b);
  const two = (q) => Math.round(q * 100) / 100;
  world.events.push({ k: 'leap', what: 'bolt', b: b.id, g: -1, n: -1, s: 0, l: NOTE.life, from: p.map(two), v: b.v.map(two) });
}
