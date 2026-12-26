// How the rats in the wedding's bar get about (the Groom, Dec 26: “leap over the tables and also leap at players en mass, and swarm along the
// walls and ceilings”). Rules, with no three.js: horde.js stepHorde asks, for each rat, while there's a scent (level 2's bar). swarm.js says
// where they come from.
//
//   hop     straight at you, and over any table in between, instead of round it
//   pounce  one goes, and everybody near enough goes with it
//   scurry  along the ceiling, or a wall, till they're near you; and then they throw themselves off it
//   hang    one that lands on you hangs on, slows you down and bites (what the model's Pin is for). Hit it and it's off. But you can't hit anything
//           with the concoction in your hands, so somebody else has to; and with enough of them on whoever's carrying it, they're on the floor
//           under them till somebody does (the Groom, Dec 26: “make cooperation essential to completing the level”)

import { CHEM, UP } from './level2.js';
import { clearLine, solidAt } from './geo.js';
import { alone } from './walls.js';
import { CHASING, HOLDING, LEAPING, RAT, WINDING } from './horde.js';

// All Claude's numbers, NOT approved
export const RUN = {
  up: 8.8, air: 0.78, tall: [10.4, 0.94], ahead: 1.2, over: [2.9, 3.5, 4.2], // the hop: m/s up; s in the air; m off a table they take it from; and how far they'll come down
  // the pounce: m off you; s between one lot and the next at the same one of you; s the rest have to join in; how many, by how many you've poured;
  // s crouched, at least and at most; m/s up; s in the air
  near: 1.7, far: 7, every: 2.4, join: 0.35, most: [0, 5, 8, 13], crouch: [0.28, 0.5], jump: 4.8, time: 0.46,
  bite: 2, lead: 0.7, dmg: 1, // what one does to you from the floor; what one does to you landing on you, however it got there
  ceiling: CHEM.top - 0.42, wall: [UP + 0.7, CHEM.top - 0.7], in: 0.2, // how high they run (under the cloth), and m out from the wall
  run: 8, speed: 8, off: 5.5, // m/s on the floor (the model's notes); and up there; m from you, at most, they come off a wall
};
// Hanging on. wave: s in which only so many (grip, by how many you've poured) get hold of the same one of you, however many land; most: on one of
// you; under: this many on whoever's carrying it, and they're under them, till there are only `up`; slow: how fast you go with 0, 1, 2… on you; bite: s between
// one's bites; stay: s one stays on somebody who hasn't got it, once somebody else has
export const HANG = { wave: 1.6, grip: [0, 2, 3, 3], most: 5, alone: 2, under: 4, up: 1, slow: [1, 0.74, 0.58, 0.47, 0.4, 0.34], bite: 0.9, dmg: 2, stay: 1.2 };
// And in the thick of them you're wading (the Groom, Dec 26: “there has to be a slowdown of movement”). near: m; each: how much slower, for every one
// that near, up to `most` of them; least: never slower than this, for all of it; ease: how quickly it comes on, and wears off (a second)
export const WADE = { near: 1.7, each: 0.06, most: 5, least: 0.25, ease: [14, 3.5] };
export const ON = 4; // (h.cling from here up: on somebody. ON + where on them + 4 × who, in the order of their ids: game.js draws it there)
const GRAVITY = 22; // (horde.js)

// How far off somebody is, to a rat that's after the drink: whoever's got it is never far; and while it's on the stand, whoever isn't by it is
export const drawn = (ctx, p, d) => (p.id === ctx.carrier ? Math.min(d, ctx.scent) : ctx.bait && d > ctx.scent && Math.hypot(p.x - CHEM.stand.x, p.z - CHEM.stand.z) > ctx.bait ? d + 40 : d);

export const fly = (h, i, x, z, time, up) => {
  // (and never out through a wall)
  x = Math.min(CHEM.x1 - 0.5, Math.max(CHEM.x0 + 0.5, x));
  z = Math.min(CHEM.z1 - 0.5, Math.max(CHEM.z0 + 0.5, z));
  h.state[i] = LEAPING;
  h.t[i] = time;
  h.kx[i] = (x - h.x[i]) / time;
  h.kz[i] = (z - h.z[i]) / time;
  h.vy[i] = up;
  h.aux[i] = 0;
};

// However it's been shoved about, it stays in the bar (its shoulders too)
export const pen = (h, i) => {
  if (h.z[i] < CHEM.z1 && h.z[i] > CHEM.z0) h.x[i] = Math.min(CHEM.x1 - 0.25, Math.max(CHEM.x0 + 0.25, h.x[i]));
};

// Which way whoever it's after is going, m/s, from where they were a moment ago
function going(h, to) {
  const all = (h.tracks ??= new Map());
  const o = all.get(to.id);
  const dt = o ? h.clock - o.at : 9;
  if (o && dt >= 0 && dt < 0.08) return o;
  const v = dt > 0 && dt < 0.5 ? [(to.x - o.x) / dt, (to.z - o.z) / dt] : [0, 0];
  const n = { at: h.clock, x: to.x, z: to.z, v: Math.hypot(...v) < 12 ? v : [0, 0] };
  all.set(to.id, n);
  return n;
}
// (nearly where they'll be: turn, or stop, and it misses)
const meet = (h, to, time) => going(h, to).v.map((v, k) => (k ? to.z : to.x) + v * time * RUN.lead);

// Not up into the ceiling: half in it, and horde.js collide would put it out the nearest side, which is outside
export const duck = (h, i) => {
  const most = CHEM.top - 0.95;
  if (h.y[i] > most) (h.y[i] = most), (h.vy[i] = Math.min(0, h.vy[i]));
};

// A table right in front of it? Over it goes. (dx, dz: which way it's going)
export function hop(h, i, dx, dz) {
  if (h.y[i] > UP + 0.3 || !solidAt(h.x[i] + dx * RUN.ahead, UP + 0.7, h.z[i] + dz * RUN.ahead)) return false;
  for (const far of RUN.over) {
    const [x, z] = [h.x[i] + dx * far, h.z[i] + dz * far];
    if (x < CHEM.x0 + 0.5 || x > CHEM.x1 - 0.5 || z < CHEM.z0 + 0.5 || z > CHEM.z1 - 0.5) return false;
    if (solidAt(x, UP + 0.7, z)) continue;
    if (!clearLine(h.x[i], UP + 1.9, h.z[i], x, UP + 1.9, z)) return false; // (a wall)
    // (stacked: a bigger jump. walls.js)
    const high = solidAt(h.x[i] + dx * RUN.ahead, UP + 1.6, h.z[i] + dz * RUN.ahead);
    fly(h, i, x, z, high ? RUN.tall[1] : RUN.air, high ? RUN.tall[0] : RUN.up);
    return true;
  }
  return false;
}

// At whoever it's after, with everybody else who's near enough. to: them; best: m off. True if it's crouching to go
export function pounce(h, i, to, best, poured) {
  going(h, to);
  if (best < RUN.near || best > RUN.far || Math.abs(to.y - h.y[i]) > 1.6) return false;
  const all = (h.pounces ??= new Map());
  let go = all.get(to.id);
  if (!go || h.clock - go.at > RUN.every || h.clock < go.at) {
    // (not till there's a few of them)
    let near = 0;
    for (let j = 0; j < h.used; j++) if (h.on[j] && h.kind[j] === h.kind[i] && h.state[j] === CHASING && !h.cling[j] && Math.hypot(h.x[j] - to.x, h.z[j] - to.z) < RUN.far) near++;
    if (near < 3) return false;
    all.set(to.id, (go = { at: h.clock, n: 0 }));
  }
  if (h.clock - go.at > RUN.join || go.n >= RUN.most[Math.min(3, poured)]) return false;
  if (!clearLine(h.x[i], h.y[i] + 1.9, h.z[i], to.x, to.y + 1.9, to.z)) return false;
  go.n++;
  h.state[i] = WINDING;
  h.t[i] = RUN.crouch[0] + (RUN.crouch[1] - RUN.crouch[0]) * (h.wob[i] % 1);
  h.aux[i] = 1;
  return true;
}
// It's crouched long enough
export function spring(h, i, to, best) {
  const over = solidAt((h.x[i] + to.x) / 2, UP + 0.7, (h.z[i] + to.z) / 2); // (a table in between)
  const high = over && solidAt((h.x[i] + to.x) / 2, UP + 1.6, (h.z[i] + to.z) / 2); // (stacked: walls.js)
  const time = high ? RUN.tall[1] : over ? RUN.air : RUN.time;
  const [x, z] = meet(h, to, time);
  const k = Math.min(1, (RUN.far + 1) / (Math.hypot(x - h.x[i], z - h.z[i]) || 1));
  fly(h, i, h.x[i] + (x - h.x[i]) * k, h.z[i] + (z - h.z[i]) * k, time, high ? RUN.tall[0] : over ? RUN.up : RUN.jump);
}

// Along the ceiling (cling 1) or a wall (2 west, 3 east), and off it
export function scurry(h, i, to, best, dt) {
  const on = h.cling[i];
  h.state[i] = CHASING;
  h.t[i] -= dt;
  let off = h.t[i] <= 0;
  const lane = h.wob[i] % 1;
  if (to) {
    going(h, to);
    const [dx, dz] = [to.x - h.x[i], to.z - h.z[i]];
    let want;
    if (on === 1) {
      const a = Math.sin(h.clock * 3 + h.wob[i]) * 0.5; // (all over the place)
      const [ux, uz] = [dx / (best || 1), dz / (best || 1)];
      const [vx, vz] = [ux * Math.cos(a) - uz * Math.sin(a), ux * Math.sin(a) + uz * Math.cos(a)];
      const s = Math.min(RUN.speed, best * 4) * dt;
      h.x[i] += vx * s;
      h.z[i] += vz * s;
      want = Math.atan2(-vx, -vz);
      off ||= best < 1 + lane * 2.5;
    } else {
      h.z[i] += Math.sign(dz) * Math.min(RUN.speed, Math.abs(dz) * 5) * dt;
      want = dz > 0 ? Math.PI : 0;
      off ||= best < 2 + lane * (RUN.off - 2) || Math.abs(dz) < 0.4 + lane * 1.2;
    }
    h.yaw[i] += Math.atan2(Math.sin(want - h.yaw[i]), Math.cos(want - h.yaw[i])) * Math.min(1, dt * 10);
  }
  const y = on === 1 ? RUN.ceiling : RUN.wall[0] + (RUN.wall[1] - RUN.wall[0]) * lane + 0.2 * Math.sin(h.clock * 4 + h.wob[i]);
  h.y[i] += Math.max(-4 * dt, Math.min(4 * dt, y - h.y[i]));
  h.x[i] = on === 1 ? Math.min(CHEM.x1 - 0.5, Math.max(CHEM.x0 + 0.5, h.x[i])) : on === 2 ? CHEM.x0 + RUN.in : CHEM.x1 - RUN.in;
  h.z[i] = Math.min(CHEM.z1 - 0.5, Math.max(CHEM.z0 + 0.5, h.z[i]));
  if (!off) return;
  // off it, at them; as far as it can get before it's on the floor
  h.cling[i] = 0;
  if (on > 1) h.x[i] = on === 2 ? CHEM.x0 + 0.5 : CHEM.x1 - 0.5;
  const up = on === 1 ? 0 : 2.5;
  const time = (up + Math.sqrt(up * up + 2 * GRAVITY * Math.max(0.1, h.y[i] - UP))) / GRAVITY;
  const [x, z] = to ? meet(h, to, time) : [h.x[i], h.z[i]];
  const k = Math.min(1, (on === 1 ? 4 : RUN.off + 1) / (Math.hypot(x - h.x[i], z - h.z[i]) || 1));
  fly(h, i, h.x[i] + (x - h.x[i]) * k, h.z[i] + (z - h.z[i]) * k, time, up);
}

// It's landed on somebody: does it get hold of them? players: horde.js's
export function grabOn(h, i, p, players, poured) {
  if (typeof p.grab !== 'function' || p.safe) return false;
  const who = players.map((o) => o.id).sort().indexOf(p.id);
  const all = (h.grabs ??= new Map()); // who → { at, n: when the first of this lot did, and how many have }
  const lot = all.get(p.id);
  // (only two or three of you? Not so many at once: there's hardly anybody to get them off)
  const few = Math.max(0, 4 - players.length);
  const now = lot && h.clock - lot.at < HANG.wave * (few > 1 ? 1.6 : players.length < 7 ? 1.3 : 1) && h.clock >= lot.at ? lot : { at: h.clock, n: 0 };
  if (now.n >= Math.max(1, HANG.grip[Math.min(3, poured)] - few)) return false;
  const taken = [];
  for (let j = 0; j < h.used; j++) if (h.on[j] && h.cling[j] >= ON && (h.cling[j] - ON) >> 2 === who) taken.push(h.cling[j]);
  if (taken.length >= (h.alone?.has(p.id) ? HANG.alone : HANG.most)) return false; // (shut in by themselves: nobody could get them off)
  // (where there's least on them already: 0 left, 1 right, 2 on their back, 3 round their legs. The first ones where they'll see them)
  const at = [0, 1, 2, 3].map((s) => [taken.filter((c) => ((c - ON) & 3) === s).length, s]).sort((a, b) => a[0] - b[0])[0][1];
  now.n++;
  all.set(p.id, now);
  h.cling[i] = ON + at + 4 * who;
  h.state[i] = HOLDING;
  h.t[i] = HANG.bite;
  h.aux[i] = 0; // (s since it's been anybody's but the carrier)
  h.kx[i] = h.kz[i] = h.vy[i] = 0;
  return true;
}
const SPOT = [[-0.34, 0.55, 0.04], [0.34, 0.6, 0.02], [0.02, 0.8, 0.3], [0.05, 0.05, -0.3]]; // right, up, back, of them (game.js too)
export const spotOn = (cling, x, y, z, yaw) => {
  const [r, up, back] = SPOT[(cling - ON) & 3];
  return [x + Math.cos(yaw) * r + Math.sin(yaw) * back, y + up, z - Math.sin(yaw) * r + Math.cos(yaw) * back];
};
// Off them, and onto the floor
export function letGo(h, i, p) {
  h.cling[i] = 0;
  h.aux[i] = 0;
  h.y[i] = Math.max(UP, h.y[i] - 0.4);
  if (p) (h.x[i] = p.x + Math.sin(p.yaw) * 0.8), (h.z[i] = p.z + Math.cos(p.yaw) * 0.8);
  if (h.state[i] === HOLDING) h.state[i] = CHASING;
}
// Rats hanging on to anybody who's in front of you, nearest first: what the Photographer or the Florist hits, who'd shoot over somebody on the floor under
// them (combat.js fireCork). yaw: which way they're looking; reach: m
export function onMates(h, m, yaw, reach) {
  const out = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] !== RAT || !(h.cling[i] >= ON) || Math.abs(h.y[i] - m.y) > 2) continue;
    const [dx, dz] = [h.x[i] - m.x, h.z[i] - m.z];
    const d = Math.hypot(dx, dz);
    if (d < 0.7 || d > reach) continue; // (nearer than that, they're on you: they'd have to shoot themselves)
    const along = -Math.sin(yaw) * dx - Math.cos(yaw) * dz;
    if (along > 0 && Math.sqrt(Math.max(0, d * d - along * along)) < 0.8) out.push([d, i]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}
// Still hanging on
export function hang(h, i, ctx) {
  const { players, carrier, dt } = ctx;
  const p = players.find((o) => o.id === players.map((q) => q.id).sort()[(h.cling[i] - ON) >> 2]);
  // (it's the drink it's after: they've thrown it, and it's off after whoever's got it now)
  h.aux[i] = carrier && p && carrier !== p.id ? h.aux[i] + dt : 0;
  // (or somebody's put a shield round them: sim.js target)
  if (!p || p.down || p.safe || h.aux[i] > HANG.stay || h.state[i] !== HOLDING) return letGo(h, i, p);
  [h.x[i], h.y[i], h.z[i]] = spotOn(h.cling[i], p.x, p.y, p.z, p.yaw);
  h.yaw[i] = p.yaw + [Math.PI / 2, -Math.PI / 2, 0, Math.PI][(h.cling[i] - ON) & 3]; // (facing them)
  if ((h.t[i] -= dt) > 0) return;
  h.t[i] = HANG.bite;
  p.hurt(HANG.dmg, h.x[i], h.z[i], RAT);
}
// How many each of you has on you; and whoever's got the concoction, with too many: under them. (chem.js, every tick)
export function weigh(w, carrier, dt) {
  const h = w.horde;
  h.alone = new Set([...w.players.values()].filter((p) => alone(w, p)).map((p) => p.id));
  const ids = [...w.players.keys()].sort();
  const n = new Array(ids.length).fill(0);
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === RAT && h.cling[i] >= ON) n[(h.cling[i] - ON) >> 2]++;
  ids.forEach((id, k) => {
    const p = w.players.get(id);
    p.hung = p.c.down ? 0 : n[k];
    let near = 0;
    if (!p.c.down) for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === RAT && !h.cling[i] && Math.abs(h.y[i] - p.m.y) < 1.2 && Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < WADE.near) near++;
    const drag = Math.max(WADE.least, HANG.slow[Math.min(p.hung, HANG.slow.length - 1)] * (1 - WADE.each * Math.min(WADE.most, near)));
    p.drag = p.c.shield > 0 || p.c.rage > 0 ? 1 : (p.drag ?? 1) + (drag - (p.drag ?? 1)) * Math.min(1, dt * WADE.ease[drag < (p.drag ?? 1) ? 0 : 1]);
    const was = p.under;
    p.under = id === carrier && !p.c.down && p.hung >= (was ? HANG.up + 1 : HANG.under);
    if (p.under) p.c.kd = Math.max(p.c.kd, 0.12); // (down, and going nowhere)
    else if (was) p.c.kd = 0;
    if (p.under !== Boolean(was)) w.events.push({ k: p.under ? 'under' : 'offthem', p: id, x: p.m.x, y: p.m.y, z: p.m.z });
  });
}
