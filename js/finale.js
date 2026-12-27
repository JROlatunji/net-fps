// Level 3's last deck, as one big fight (the Groom, Dec 27: like the end of the Whisper, “but not as three stages but as one final big battle”, and “a straight up tactical fun
// fight against varied enemy types”, with none of the other fights' puzzles). The host's side; no three.js. decks.js says when, lords.js moves the three, decksview.js draws it.
// It never stops building: the crowd from the start; the Choir up on the ledges at the back, singing at you; the Watchers, drifting in with a beam that hurts; and the three, one after
// another, each a plain big fight now: no shell, no gaze to hand over, no Choir to kill in order. A Bearer every so often, and its knife's yours to use on anything. Then the magnet goes
// on the altar and takes a while to come on, while everything that's left comes up over the edges at once. Hide behind what's out there; the nooks are too narrow for the three.
// What happens is his ask, and the plan he said to build; every number is Claude's, NOT approved.
import { BEARER, CHASING, KINDS, KNEELER, RECOVERING, SINGER, WATCHER, WINDING, removeHotdog, spawnHotdog } from './horde.js';
import { ALTAR, DECKS, NOOKS, PERCHES, STANDS } from './deckplan.js';
import { rayWall } from './geo.js';

export const F = {
  crowd: { most: (n) => 1 + 0.9 * n, every: 3.5, pray: (n) => 2 + 1.4 * n, less: 1.6 }, // at once; s between a few more; knelt there when you come in; and fewer, for each of the three that's up
  sing: { from: 30, most: (n) => Math.min(4, 1 + Math.ceil(n / 2)), again: 18, every: [2.2, 3.2], wind: 0.7, rise: 1 }, // s in; how many at once; s till another; s between, and to draw breath; to get up
  watch: { from: 60, most: (n) => Math.min(3, 1 + Math.floor(n / 3)), again: 25, y: 1.15, speed: 1.6, turn: 0.95, range: 26, lock: 0.12, dps: 5, roam: [6, 9], keep: 7 }, // m up; m/s; rad/s; m; rad; health a second; s; m off you
  boss: { first: 70, again: 35, every: 60, after: 8, hp: 1.8 }, // s in till the first gets up (and when you've had to start again); s till the next; and s after you've killed all that are up, if that's sooner; times the health they'd have had
  bearer: { from: 15, every: 40 }, // s
  knife: { mult: 2.5 }, // times as hard, with it in your hand
  note: { v: 11, r: 0.6, life: 3, dmg: 6, mouth: 1.7 }, // m/s, m, s, health, m up it comes from
  volley: { every: 3.4, wind: 0.9, spread: 0.2, dmg: 10, keep: 11 }, // Ghrill's: s, s, rad between the three of them, each; m off you she likes to be
  stare: { lock: 1.6, burn: 5, range: 30, fade: 2 }, // Fûtlong's: s of looking at you before it burns; health a second; m; how fast it cools off you
  hold: { long: 20, near: 6, wave: (n) => 8 + 3 * n, every: 0.25, end: 4 }, // s for the magnet to come on; m from the altar somebody's got to be; how many come at once, s between each, and s from the end they stop
};
const AIMED = new Set(['light', 'heavy', 'camera', 'push', 'cork', 'pop']);
const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const beat = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });
const rand = (w, a, b) => a + (b - a) * w.rand();

// Can it see you? (eye to chest, and nothing solid in the way)
export function sees(x, y, z, p) {
  const [dx, dy, dz] = [p.m.x - x, p.m.y + 1.2 - y, p.m.z - z];
  const d = Math.hypot(dx, dy, dz);
  return d > 0.01 && rayWall(x, y, z, dx, dy, dz, d) >= d - 0.05;
}
// Inside anything solid out there (what's hidden behind, and the altar)
export function inside(x, y, z, pad = 0) {
  if (Math.abs(x - ALTAR.x) < ALTAR.w + pad && Math.abs(z - ALTAR.z) < ALTAR.d + pad && y < ALTAR.h) return true;
  return STANDS.some(([x0, x1, z0, z1, h]) => x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad && y < h);
}
// One of the three, kept out of what's solid and out of the nooks (they're too wide to get in)
export function keepOut(h, i) {
  const r = KINDS[h.kind[i]].radius + 0.3;
  for (const [x0, x1, z0, z1] of [...STANDS, ...NOOKS.map((o) => [o.x0, o.x1, o.z0, o.z1])]) {
    const [a, b, c, d] = [x0 - r, x1 + r, z0 - r, z1 + r];
    if (h.x[i] <= a || h.x[i] >= b || h.z[i] <= c || h.z[i] >= d) continue;
    const out = [[h.x[i] - a, a, 0], [b - h.x[i], b, 0], [h.z[i] - c, c, 1], [d - h.z[i], d, 1]].sort((p, q) => p[0] - q[0])[0];
    if (out[2]) h.z[i] = out[1];
    else h.x[i] = out[1];
  }
}

// Ready, as the deck's laid out: who's knelt there, and when everything's due
export function layFinale(world, V, many, d) {
  Object.assign(V, { plain: true, worn: (d.worn ??= {}), sung: 0, notes: [], watch: new Map(), sing: new Map(), singIn: 0, watchIn: 0, bearerIn: F.bearer.from, bossIn: d.goes ? F.boss.again : F.boss.first, lastUp: -1, bossT: 0 });
  // (the cake knife, in your hand: anything you hit with it, it hurts more)
  world.horde.boost = (by, cause) => (V.knife?.by === by && AIMED.has(cause) ? F.knife.mult : 1);
  return Math.round(F.crowd.pray(many) * V.ease);
}

// Every tick of the fight. climb: decks.js's, up over the edge; wake: lords.js's
export function stepFinale(world, V, dt, many, up, { tell }, { climb, wake }) {
  const h = world.horde;
  const t = V.t;
  const still = V.over > 0;
  // (how tough the three are goes by how many of you there are once it's started: with no puzzle to get through, there's a lot more of each of them)
  if (!V.scaled) {
    V.scaled = true;
    for (const L of V.lords) {
      const i = L.dead ? -1 : slot(h, L.id);
      if (i < 0) continue;
      L.max = Math.round(KINDS[h.kind[i]].hp * (many * V.ease) ** 0.9 * F.boss.hp);
      // (what you'd done to it before you all went down, it's still got: you don't start it all again)
      L.hp = h.hp[i] = Math.max(1, Math.round(L.max * (V.worn[L.what] ?? 1)));
    }
  }
  for (const L of V.lords) if (L.up && !L.dead && L.max) V.worn[L.what] = Math.min(V.worn[L.what] ?? 1, L.hp / L.max);
  const lords = V.lords.filter((L) => !L.dead);
  const awake = lords.filter((L) => L.up).length;
  // the crowd: never-ending, fewer while the three are up
  let crowd = 0;
  let bearers = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i]) h.kind[i] === KNEELER ? crowd++ : h.kind[i] === BEARER && bearers++;
  const most = (F.crowd.most(many) - F.crowd.less * many * Math.max(0, awake - 0.5)) * V.ease;
  if ((V.next -= dt) <= 0 && !still) {
    V.next = F.crowd.every;
    for (let k = 0; k < Math.ceil(many / 2) && crowd < most; k++) if (climb(world, V, KNEELER, up) >= 0) crowd++;
  }
  // a Bearer, now and then, while nobody's got its knife
  if (!still && (V.bearerIn -= dt) <= 0) {
    V.bearerIn = F.bearer.every;
    if (!bearers && !V.knife && climb(world, V, BEARER, up) >= 0) (V.bearers = (V.bearers ?? 0) + 1), beat(world, 'bearer');
  }
  // the Choir, up on the ledges
  if (t > F.sing.from && !still && V.sing.size < F.sing.most(many) - awake && (V.singIn -= dt) <= 0) {
    if (perch(world, V)) {
      V.singIn = 1.2;
      if (!V.sangAt) (V.sangAt = t), tell('fb2'), tell('fb2b');
    }
  }
  // the Watchers
  if (t > F.watch.from && !still && V.watch.size < F.watch.most(many) - Math.min(1, awake) && (V.watchIn -= dt) <= 0) {
    if (drift(world, V, up)) {
      V.watchIn = 3;
      if (!V.watchedAt) (V.watchedAt = t), tell('fb3'), tell('fb3b');
    }
  }
  // and the three, one after another
  const left = lords.filter((L) => !L.up);
  if (left.length && !still) {
    V.bossIn -= dt;
    if (awake === 0 && V.lastUp >= 0) V.bossIn = Math.min(V.bossIn, F.boss.after);
    if (V.bossIn <= 0) {
      const L = left[Math.floor(world.rand() * left.length)];
      wake(world, V, L);
    }
  }
  stepSingers(world, V, dt, up);
  stepWatchers(world, V, dt, up);
  stepNotes(world, V, dt, up);
}
// (one of the three's got up, however it happened: the next isn't for a while)
export function finaleWoke(V, L, tell) {
  V.bossIn = F.boss.every;
  V.lastUp = V.t;
  tell(V.lords.filter((o) => o.up).length + V.lords.filter((o) => o.dead).length > 1 ? 'dk23' : 'fb4');
  if (L.what === 'starer') tell('fb8');
}

// --- The Choir, on the ledges ---
function perch(world, V) {
  const h = world.horde;
  // (the ledge with fewest on it; somewhere on it that isn't on top of another)
  const on = PERCHES.map((o, n) => [n, [...V.sing.values()].filter((s) => s.n === n).length]).sort((a, b) => a[1] - b[1]);
  const [n] = on[0];
  const o = PERCHES[n];
  // (near the side of it that faces the deck, so they can see you, and you can get at them)
  const x = o.x0 < 0 ? o.x1 - 0.9 : o.x0 + 0.9;
  const z = o.z0 + 0.8 + 1.4 * (on[0][1] % 2);
  const i = spawnHotdog(h, SINGER, { kind: 'walk', x, y: o.top - 2.4, z, yaw: 0, spread: 0 }, true, world.rand);
  if (i < 0) return false;
  h.state[i] = RECOVERING;
  V.sing.set(h.id[i], { n, rise: F.sing.rise, t: rand(world, ...F.sing.every), wind: 0 });
  beat(world, 'perch', { id: h.id[i], x: r1(x), z: r1(z) });
  return true;
}
function stepSingers(world, V, dt, up) {
  const h = world.horde;
  for (const [id, s] of V.sing) {
    const i = slot(h, id);
    if (i < 0) { V.sing.delete(id), (V.singIn = Math.max(V.singIn, F.sing.again)); continue; }
    const o = PERCHES[s.n];
    h.frozen[i] = 0, (h.kx[i] = h.kz[i] = 0);
    if (s.rise > 0) {
      s.rise -= dt;
      h.y[i] = o.top - 2.4 * Math.max(0, s.rise / F.sing.rise);
      continue;
    }
    h.y[i] = o.top;
    if (V.over > 0) { h.state[i] = CHASING; continue; }
    const eye = [h.x[i], h.y[i] + F.note.mouth, h.z[i]];
    const p = nearestSeen(up, ...eye);
    if (p) h.yaw[i] += wrap(Math.atan2(-(p.m.x - h.x[i]), -(p.m.z - h.z[i])) - h.yaw[i]) * Math.min(1, dt * 5);
    if (s.wind > 0) {
      h.state[i] = WINDING;
      if ((s.wind -= dt) > 0) continue;
      if (p) note(world, V, eye, p, F.note.dmg, 0, id);
      (s.t = rand(world, ...F.sing.every)), (h.state[i] = RECOVERING);
      continue;
    }
    h.state[i] = CHASING;
    if ((s.t -= dt) <= 0 && p) (s.wind = F.sing.wind), beat(world, 'draw', { id });
  }
}

// --- The Watchers ---
function drift(world, V, up) {
  const h = world.horde;
  const o = DECKS[V.n];
  const e = world.rand() < 0.5 ? -1 : 1;
  const z = rand(world, o.z0 + 6, o.z1 - 8);
  const x = e < 0 ? o.x0 - 4 : o.x1 + 4;
  const i = spawnHotdog(h, WATCHER, { kind: 'walk', x, y: F.watch.y, z, yaw: e < 0 ? -Math.PI / 2 : Math.PI / 2, spread: 0 }, true, world.rand);
  if (i < 0) return false;
  h.state[i] = CHASING;
  const w = { to: spot(world, V, up), roam: rand(world, ...F.watch.roam), aim: h.yaw[i], tilt: 0, lock: 0, on: null, sore: 0 };
  V.watch.set(h.id[i], w);
  beat(world, 'watcher', { id: h.id[i], x: r1(x), z: r1(z) });
  return true;
}
// Somewhere on the deck to hang about over: not on top of any of you, and not inside anything
function spot(world, V, up) {
  const o = DECKS[V.n];
  let best = null;
  for (let k = 0; k < 8; k++) {
    const [x, z] = [rand(world, o.x0 + 3, o.x1 - 3), rand(world, o.z0 + 4, o.z1 - 6)];
    if (inside(x, 1, z, 1)) continue;
    const near = Math.min(99, ...up.map((p) => Math.hypot(p.m.x - x, p.m.z - z)));
    const score = Math.abs(near - F.watch.keep - 3);
    if (!best || score < best.score) best = { x, z, score };
  }
  return best ?? { x: 0, z: (o.z0 + o.z1) / 2 };
}
function stepWatchers(world, V, dt, up) {
  const h = world.horde;
  for (const [id, w] of V.watch) {
    const i = slot(h, id);
    if (i < 0) { V.watch.delete(id), (V.watchIn = Math.max(V.watchIn, F.watch.again)); continue; }
    h.frozen[i] = 0, (h.kx[i] = h.kz[i] = 0);
    // (drifting, and bobbing; off somewhere else every so often)
    if ((w.roam -= dt) <= 0) (w.to = spot(world, V, up)), (w.roam = rand(world, ...F.watch.roam));
    const [dx, dz] = [w.to.x - h.x[i], w.to.z - h.z[i]];
    const d = Math.hypot(dx, dz);
    if (d > 0.2) (h.x[i] += (dx / d) * Math.min(d, F.watch.speed * dt)), (h.z[i] += (dz / d) * Math.min(d, F.watch.speed * dt));
    h.y[i] = F.watch.y + 0.18 * Math.sin(world.time * 1.3 + id);
    if (V.over > 0) { (w.lock = 0), (w.on = null), (h.state[i] = CHASING); continue; }
    // its beam: it swings round after whoever it can see, and burns them once it's on them
    const eye = [h.x[i], h.y[i] + 0.85, h.z[i]];
    const p = nearestSeen(up, ...eye, F.watch.range);
    w.on = p?.id ?? null;
    if (!p) { (w.lock = 0), (h.state[i] = CHASING); continue; }
    const yaw = Math.atan2(-(p.m.x - eye[0]), -(p.m.z - eye[2]));
    const tilt = Math.atan2(p.m.y + 1.1 - eye[1], Math.hypot(p.m.x - eye[0], p.m.z - eye[2]));
    const turn = F.watch.turn * dt;
    w.aim += Math.max(-turn, Math.min(turn, wrap(yaw - w.aim)));
    w.tilt += Math.max(-turn, Math.min(turn, tilt - w.tilt));
    h.yaw[i] = w.aim;
    const on = Math.abs(wrap(yaw - w.aim)) < F.watch.lock && Math.abs(tilt - w.tilt) < F.watch.lock * 1.5;
    h.state[i] = on ? WINDING : CHASING;
    if (on && !w.lock) beat(world, 'beam', { id, p: p.id });
    w.lock = on ? 1 : 0;
    if (on) burn(world, p, F.watch.dps * dt, eye, w);
  }
}
// (a bit at a time, but you're only told every so often)
export function burn(world, p, dmg, eye, o) {
  o.sore = (o.sore ?? 0) + dmg;
  if (o.sore < 3) return;
  const n = Math.floor(o.sore);
  o.sore -= n;
  world.hurt(p, n, eye[0], eye[2], true);
}

// --- What's sung at you: the Choir's, and Ghrill's ---
export function note(world, V, from, p, dmg, off = 0, by = 0) {
  const to = [p.m.x - from[0], p.m.y + 1 - from[1], p.m.z - from[2]];
  const l = Math.hypot(...to) || 1;
  const [c, s] = [Math.cos(off), Math.sin(off)];
  const v = [((to[0] * c - to[2] * s) / l) * F.note.v, (to[1] / l) * F.note.v, ((to[0] * s + to[2] * c) / l) * F.note.v];
  const b = { id: (V.sung = (V.sung ?? 0) + 1), p: [...from], v, t: F.note.life, dmg };
  V.notes.push(b);
  beat(world, 'note', { b: b.id, by, from: from.map(r2), v: v.map(r2) });
}
// Ghrill's: three at once, at whoever she can see
export function volley(world, V, from, p) {
  for (const off of [-F.volley.spread, 0, F.volley.spread]) note(world, V, from, p, F.volley.dmg, off);
}
function stepNotes(world, V, dt, up) {
  for (const b of V.notes) {
    const was = [...b.p];
    for (let k = 0; k < 3; k++) b.p[k] += b.v[k] * dt;
    b.t -= dt;
    // (it breaks on what's in the way, or on the deck)
    const step = Math.hypot(b.v[0], b.v[1], b.v[2]) * dt;
    if (b.p[1] < 0.1 || rayWall(...was, ...b.v, step) < step) { (b.t = 0), beat(world, 'broke', { b: b.id, x: r1(b.p[0]), y: r1(Math.max(0.1, b.p[1])), z: r1(b.p[2]) }); continue; }
    for (const p of up) {
      if (b.t <= 0 || Math.hypot(b.p[0] - p.m.x, (b.p[1] - p.m.y - 0.9) * 0.7, b.p[2] - p.m.z) >= F.note.r) continue;
      b.t = 0;
      if (world.hurt(p, b.dmg, b.p[0], b.p[2], true)) (p.m.vx += b.v[0] * 0.25), (p.m.vz += b.v[2] * 0.25);
      beat(world, 'sang', { b: b.id, p: p.id });
    }
  }
  V.notes = V.notes.filter((b) => b.t > 0);
}

// --- Once the magnet's on the altar: it takes a while, and they all come at once ---
export function startHold(world, V) {
  Object.assign(V, { act: 'hold', t: 0, charge: 0, wave: F.hold.wave(Math.max(1, world.players.size)), waveIn: 0.6 });
}
// true once it's on
export function stepHold(world, V, dt, up, { tell }, climb) {
  // (it only goes on charging while one of you's there to keep them off it)
  const near = up.some((p) => Math.hypot(Math.max(0, Math.abs(p.m.x - ALTAR.x) - ALTAR.w), Math.max(0, Math.abs(p.m.z - ALTAR.z) - ALTAR.d)) < F.hold.near);
  if (near) V.charge = Math.min(F.hold.long, V.charge + dt);
  if (V.t > 0.8) tell('fb5'), tell('fb5b');
  if (V.t > 3.5) tell('fb6');
  if (V.charge > F.hold.long - 6) tell('fb7');
  if (V.wave > 0 && V.charge < F.hold.long - F.hold.end && (V.waveIn -= dt) <= 0) {
    V.waveIn = F.hold.every;
    if (climb(world, V, V.wave % 9 === 4 ? BEARER : KNEELER, up) >= 0) V.wave--;
  }
  stepSingers(world, V, dt, up), stepWatchers(world, V, dt, up), stepNotes(world, V, dt, up);
  return V.charge >= F.hold.long;
}

// Everything that isn't the crowd: gone (the magnet's on, or it's all over)
export function clearFinale(world, V) {
  if (!V.plain) return;
  const h = world.horde;
  for (const id of [...V.sing.keys(), ...V.watch.keys()]) { const i = slot(h, id); if (i >= 0) removeHotdog(h, i); }
  V.sing.clear(), V.watch.clear(), (V.notes.length = 0);
}

const slot = (h, id) => { for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return i; return -1; };
function nearestSeen(up, x, y, z, range = 40) {
  let best = null;
  for (const p of up) {
    const d = Math.hypot(p.m.x - x, p.m.z - z);
    if (d > range || (best && d > best.d) || !sees(x, y, z, p)) continue;
    best = { p, d };
  }
  return best?.p ?? null;
}

// For the snapshot: the notes in the air; each Watcher's [id, who it's on, aim, tilt, burning]; and how far the magnet's got
export const packFinale = (V) => (V.plain ? {
  nt: V.notes.map((b) => [b.id, r1(b.p[0]), r1(b.p[1]), r1(b.p[2])]),
  wa: [...V.watch].map(([id, w]) => [id, w.on ?? 0, r2(w.aim), r2(w.tilt), w.lock]),
  pl: 1,
  ...(V.act === 'hold' ? { hd: r2(V.charge / F.hold.long) } : {}),
} : {});
