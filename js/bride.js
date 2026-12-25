// Level 2's church: the bride (docs/level-2.md 5 and 6), as rules with no three.js: director.js runs it, js/church.js draws it, and
// js/bridecut.js has the timing of the scenes.
//
//   show    the wedding (a scene; once)
//   feed    she holds the ring up, and it drags guests into her mouth, a kind at a time. Remember which: hit their buttons, at the back,
//           and there's a concoction. She has the same again, till you've got it
//   ready, held, fly   chem.js stepFlask, as in the bar. But the ring can't leave it alone: it turns her to face whoever's got it, wherever
//           they go, and drags them in. So it has to go to somebody behind her, who gets it into her back before the ring finds it again
//   hurt    that's a cord gone. A breather; then she's hungry for something else
//   open    all four: she's on her knees with her chest open. Pull the magnet's power supply out of her, all of you
//   fall    her end (a scene) · loot: get the magnet · go: get to the rocket · launch: (a scene) and that's level 2
//
// The state, w.dir.c, is chem.js's (act, t, fuse, by, to, at, poured, need), and:
//   recipe  the kinds she's eating, a bit each (GUESTS); lit: the buttons that are; meal: s into this helping (or since the last)
//   b       her: { x, z, yaw, act, t, cd }; loose: s till the ring finds the drink; on: who it's found
//   pull    how far out the power supply is (0 to 1); got: 1 the magnet, 2 the power supply

import { BRIDE as K, CHEM, GLASS, PAD, UP, WARD, byGlass, inFrom } from './level2.js';
import { solidAt } from './geo.js';
import { BREAKER, INTERN, PEER, PSYCHO, RAT, ROBOT, damageHotdog, inCone, spawnHotdog } from './horde.js';
import { mayCatch, noFlask, presses, stepFlask, wearOff } from './chem.js';
import { looking, sides } from './ward.js';
import { END, LAUNCH, LAUNCH_SAYS, NOISES, SAYS, SHOW } from './bridecut.js';

const up = (p) => !p.c.down;
export const FLASK = ['ready', 'held', 'fly'];
export const WATCHING = new Set(['show', 'fall', 'launch']); // scenes: everybody's held still, and nothing can hurt them
// Who there is to eat, in the order of their buttons (level2.js BRIDE.buttons: a bit each)
export const GUESTS = [INTERN, PSYCHO, RAT, BREAKER, PEER, ROBOT];
const count = (bits) => GUESTS.filter((_, n) => bits & (1 << n)).length;
export const menu = (bits) => GUESTS.map((_, n) => n).filter((n) => bits & (1 << n));
export const helping = (n) => K.first + n * K.bite + 0.8; // s one helping of n takes

// How far round her somebody at m is: 1 right in front, -1 right behind. (She faces +Z at yaw 0, as her model does)
export const round = (b, m) => {
  const [dx, dz] = [m.x - b.x, m.z - b.z];
  return (dx * Math.sin(b.yaw) + dz * Math.cos(b.yaw)) / (Math.hypot(dx, dz) || 1);
};
const facingHer = (b, m, r, wide) => {
  const [dx, dz] = [b.x - m.x, b.z - m.z];
  const l = Math.hypot(dx, dz);
  return l < r && (l < 1.5 || Math.acos(Math.max(-1, Math.min(1, (-dx * Math.sin(m.yaw) - dz * Math.cos(m.yaw)) / l))) - Math.atan2(1.5, l) < wide);
};
// Behind her, near enough, and looking at her? Then that's where it's going
export const backAt = (b, m, wide = 0.45) => (round(b, m) < K.behind && facingHer(b, m, K.reach, wide) ? { id: 'back', x: b.x - Math.sin(b.yaw) * 0.8, y: UP + 3.1, z: b.z - Math.cos(b.yaw) * 0.8 } : null);
export const frontAt = (b, m) => round(b, m) >= K.behind && facingHer(b, m, 14, 0.1);

const ROOM = {
  key: 'church', stand: K.stand, x0: WARD.x[0][0], bands: K.bands, says: 'far2', fuse: (c) => K.fuse[Math.min(3, c.poured)] + (c.few ? 1.5 : 0),
  goal: (c) => [c.b.x, UP, c.b.z + 5], finish: (c, m, bot) => backAt(c.b, m, bot ? 9 : undefined), far: (m, c) => frontAt(c.b, m),
  // the ring swings it round her, if she's in the way of it: how far, and which way
  bend: (c, a, z) => {
    const [dx, dz] = [z.x - a.x, z.z - a.z];
    const l = Math.hypot(dx, dz) || 1;
    const along = ((c.b.x - a.x) * dx + (c.b.z - a.z) * dz) / l;
    if (z.id === 'back' || along < 0.5 || along > l - 0.5) return null;
    const off = ((c.b.x - a.x) * dz - (c.b.z - a.z) * dx) / l; // (+: she's to the right of it)
    const far = 3.1 - Math.abs(off);
    if (far <= 0) return null;
    const s = off > 0 ? -1 : 1;
    return [(s * far * dz) / l, (-s * far * dx) / l];
  },
};

export function enterBride(w, d) {
  d.q = null;
  sides(w);
  for (const p of w.players.values()) (p.mut = false), (p.skip = false), (p.c.vial = 0);
  const first = !d.told.has('wedding');
  // (all died? Whatever's off her stays off)
  const poured = Math.min(3, d.cut ?? 0);
  d.c = {
    room: ROOM, act: first ? 'show' : 'hurt', t: 0, mix: 0, on: [], fuse: 0, by: null, to: null, k: 0, long: 1, at: null, got: 0, poured, need: 4, was: {}, holdT: {},
    aid: {}, next: 3, recipe: 0, lit: 0, hitAt: {}, swung: {}, sure: 0, meal: 0, loose: 0, sees: null, pull: 0, back: 0,
    b: { x: K.home.x, z: K.home.z, yaw: 0, act: 'idle', t: 0, cd: 3 },
  };
}

const change = (c, act) => Object.assign(c, { act, t: 0 });
const kill = (w) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
};
const place = (p, x, z, yaw = 0) => Object.assign(p.m, { x, y: UP, z, yaw, vx: 0, vy: 0, vz: 0, px: 0, pz: 0 });
// Something new to eat, and not just what she had last time
function hungry(w, c) {
  const n = K.eats[Math.min(3, c.poured)];
  const was = c.recipe;
  do c.recipe = GUESTS.map((_, i) => [w.rand(), i]).sort((a, b) => a[0] - b[0]).slice(0, n).reduce((a, [, i]) => a | (1 << i), 0); while (c.recipe === was);
}
function feed(c) {
  Object.assign(c, { lit: 0, sure: 0, meal: 0, asked: 0 });
  change(c, 'feed');
}

export function stepBride(w, d, dt, on) {
  const { tell, call, talking } = on;
  const c = d.c;
  const { b } = c;
  const all = [...w.players.values()];
  const was = c.t;
  c.few = all.length < 3; // (only the two of you: a bit longer to get round her)
  sides(w);
  c.t += dt;
  presses(w, c);
  for (const p of all) p.m.px = p.m.pz = 0;
  Object.assign(w.gates, { chemOut: 0, chemIn: 0, lockB: 1, between: 0, hallIn: 1, pews: c.act === 'show' && c.t < SHOW.run ? 1 : 0, apse: ['loot', 'go', 'launch'].includes(c.act) ? 0 : 1 });
  const at = (list, fn) => list.forEach(([t, id]) => was < t && c.t >= t && fn(id));
  const noise = (what, x = b.x, z = b.z) => w.events.push({ k: 'wedding', what, x, y: UP + 3, z });

  if (c.act === 'show') {
    // (either side of the doors, out of her way, looking up the aisle)
    all.forEach((p) => {
      const n = all.filter((o) => o.side === p.side).indexOf(p);
      place(p, byGlass(p.side, 5.2 + (n % 4) * 1.5), K.z1 - 3.4 - (n >> 2) * 1.2);
    });
    at(SAYS, (id) => call(w, id));
    at(NOISES, (what) => noise(what, GLASS, what === 'organ' ? K.altar : c.t < SHOW.run ? K.z1 : K.altar));
    const people = all.filter((p) => !p.bot);
    c.skips = people.filter((p) => p.skip).length;
    if (c.t < SHOW.end && !(people.length && c.skips >= people.length && c.t > 1)) return;
    d.told.add('wedding');
    Object.assign(b, { x: K.home.x, z: K.home.z, yaw: 0, act: 'idle', t: 0, cd: 3 });
    hungry(w, c);
    feed(c);
    w.events.push({ k: 'title', text: 'The Bride' });
    if (c.t < 1) for (const id of ['late1', 'late2']) tell(w, id);
    return;
  }
  // (nobody's left behind)
  all.forEach((p, n) => p.m.z > K.z1 - 0.3 && place(p, byGlass(p.side, 4 + (n % 4) * 0.9), K.z1 - 1.8, p.m.yaw));
  w.pickups.forEach((k, n) => {
    if (k.z > K.z1) return;
    c.aid[n] = k.used ? (c.aid[n] ?? 0) + dt : 0;
    if (c.aid[n] > K.aidEvery) k.used = false;
  });

  if (c.act === 'hurt') {
    // she's reeling, and everything the magnet had hold of has dropped
    if (b.act !== 'hit') idle(w, c, dt);
    else if ((b.t += dt) > 1.6) Object.assign(b, { act: 'idle', t: 0, cd: 2 });
    if (c.t < 4.5) return;
    hungry(w, c);
    return feed(c);
  }
  if (c.act === 'feed') return stepFeed(w, d, c, dt, all, on);
  if (FLASK.includes(c.act)) return stepCarry(w, d, c, dt, all, on);

  if (c.act === 'open') {
    b.t += dt;
    guests(w, c, dt, 0.4);
    // everybody who's got hold of it
    const hands = all.filter((p) => up(p) && p.press && Math.hypot(p.m.x - b.x, p.m.z - b.z) < K.tugs);
    c.hands = hands.length;
    c.pull = Math.max(0, Math.min(1, c.pull + (hands.length ? (dt * hands.length) / (K.tug * Math.max(1, all.length * 0.6)) : -dt * 0.12)));
    if (c.pull < 1) return;
    c.got |= 2;
    c.from = [b.x, b.z];
    kill(w);
    d.lines.length = 0;
    for (const p of all) p.mut = false;
    change(c, 'fall');
    w.events.push({ k: 'loot', n: 1, p: hands[0].id, x: b.x, y: UP + 2.6, z: b.z });
    return;
  }
  if (c.act === 'fall') {
    // (out of the shot, and out of the way)
    all.forEach((p, n) => place(p, GLASS + (n % 2 ? 1 : -1) * (5 + (n >> 1) * 1), -264.3, 0));
    at([[END.field, 'quench'], [END.walk, 'steps'], [END.wall, 'wall']], (what) => noise(what, GLASS, K.altar));
    at([[1.7, 'gone1'], [3.6, 'gone2'], [END.wall + 1.2, 'gone3']], (id) => call(w, id));
    if (c.t < END.end) return;
    Object.assign(b, { x: GLASS, z: K.altar - 1, yaw: Math.PI });
    return change(c, 'loot');
  }
  if (c.act === 'loot') {
    if (c.t > 0.3) tell(w, 'loot1');
    const p = all.find((o) => up(o) && Math.hypot(o.m.x - K.loot[0], o.m.z - K.loot[1]) < K.take && (o.press || (o.bot && c.t > 15)));
    if (!p) return;
    c.got = 3;
    w.events.push({ k: 'loot', n: 0, p: p.id, x: K.loot[0], y: UP + 0.6, z: K.loot[1] });
    d.lines.length = 0;
    call(w, 'go1');
    return change(c, 'go');
  }
  if (c.act === 'go') {
    const people = all.some((p) => !p.bot) ? all.filter((p) => !p.bot) : all;
    const [inn, of] = [people.filter((p) => aboard(p.m)).length, people.length];
    Object.assign(c, { in: inn, of });
    c.wait = inn ? (c.wait ?? 0) + dt : 0;
    if (inn && inn < of && c.wait > 10) tell(w, 'go2');
    if (inn < of && c.wait < PAD.wait) return;
    noise('bay', PAD.x, PAD.z);
    return change(c, 'launch');
  }
  if (c.act === 'launch') {
    all.forEach((p, n) => place(p, PAD.x - 1.5 + (n % 4), PAD.z - 1.4 + (n >> 2) * 0.9));
    at(LAUNCH_SAYS, (id) => call(w, id));
    at([[LAUNCH.light, 'light'], [LAUNCH.up, 'liftoff']], (what) => noise(what, PAD.x, PAD.z));
    if (c.t > LAUNCH.end) on.over();
  }
}
export const aboard = (m) => m.x > PAD.bay.x0 - 0.2 && m.x < PAD.bay.x1 + 0.2 && m.z < PAD.bay.z1 - 0.4;

// --- What did she eat? ----------------------------------------------------------------------
function stepFeed(w, d, c, dt, all, { call, tell, talking }) {
  const { b } = c;
  const n = K.eats[Math.min(3, c.poured)];
  const long = helping(n);
  guests(w, c, dt, 1);
  const was = c.meal;
  c.meal += dt;
  // (hungry again: the very same)
  if (c.meal > long + K.again) c.meal = 0;
  if (c.meal < long) {
    // the ring's up, and it's pulling everything that isn't nailed down, you included, the more of her cords are gone
    if (b.act !== 'feed') Object.assign(b, { act: 'feed', t: 0 }), w.events.push({ k: 'wedding', what: 'pull', x: b.x, y: UP + 6, z: b.z });
    b.t += dt;
    turnTo(b, 0, dt);
    menu(c.recipe).forEach((g, k) => was < K.first + k * K.bite && c.meal >= K.first + k * K.bite && w.events.push({ k: 'wedding', what: 'munch', n: g, x: b.x, y: UP + 6, z: b.z }));
    tow(c, all, K.pull[Math.min(3, c.poured)], 40);
  } else {
    if (b.act === 'feed') Object.assign(b, { act: 'idle', t: 0, cd: 1.2 });
    her(w, d, c, dt, call);
  }
  if (c.poured === 0) for (const id of ['late1', 'late2', 'feed1', 'feed2', 'inside1']) tell(w, id);
  else tell(w, 'feed' + (c.poured + 2));

  // the buttons: anybody, any of them. Hit a lit one and it goes out
  for (const p of all) {
    if (!up(p)) continue;
    let fit = !p.bot && p.c.act && c.swung[p.id] !== p.c.swings ? looking(p.m, K.buttons) : 0;
    if (fit && inCone(w.horde, p.m.x, p.m.y, p.m.z, p.m.yaw, 1.8, 0.9, 1).length) fit = 0;
    if (fit) c.swung[p.id] = p.c.swings;
    else if (p.bot && c.meal > K.first && w.time > (c.bots ?? 0)) {
      const want = botButton(c, p, all);
      if (want && Math.hypot(want.x - p.m.x, want.z - p.m.z) < 1.6) (fit = want.fit), (c.bots = w.time + 0.7);
    }
    if (!fit || w.time - (c.hitAt[fit] ?? -9) < 0.6) continue;
    c.hitAt[fit] = w.time;
    c.lit ^= fit;
    c.sure = 0;
    const o = K.buttons.find((q) => q.fit === fit);
    w.events.push({ k: 'press', x: o.x, y: UP, z: o.z });
  }
  if (count(c.lit) < n || (c.sure += dt) < 0.8) return;
  if (c.lit === c.recipe) {
    change(c, 'ready');
    Object.assign(c, { at: [K.stand.x, UP + 0.98, K.stand.z], holdT: {}, sees: null, loose: 0 });
    if (b.act === 'feed') Object.assign(b, { act: 'idle', t: 0, cd: 1 });
    w.events.push({ k: 'right', x: K.stand.x, y: UP + 1, z: K.stand.z }, { k: 'brewed', x: K.stand.x, y: UP + 1, z: K.stand.z });
    d.lines = d.lines.filter((l) => !/^(feed|late)/.test(l.id));
    return call(w, d.told.has('made1') ? 'made2' : (d.told.add('made1'), 'made1'));
  }
  // not those: it goes off in the font
  w.events.push({ k: 'chemboom', x: K.stand.x, y: UP + 1, z: K.stand.z, why: 'bad' }, { k: 'wrong', x: K.stand.x, y: UP, z: K.stand.z });
  for (const p of all) if (up(p) && Math.hypot(p.m.x - K.stand.x, p.m.z - K.stand.z) < 11) w.hurt(p, K.bad, K.stand.x, K.stand.z, true);
  Object.assign(c, { lit: 0, sure: 0, meal: Math.max(c.meal, long + K.again - 2) }); // (and here she goes again)
  call(w, 'bad1');
}
// A bot works them out for itself if there's nobody real to; or if you've been at it a good long while, it helps, one at a time
function botButton(c, p, all) {
  const people = all.some((o) => !o.bot);
  if (people && c.t < 45) return null;
  const left = menu(c.recipe & ~c.lit);
  const wrong = menu(c.lit & ~c.recipe);
  const bots = all.filter((o) => o.bot && up(o));
  const n = (wrong.length ? wrong : left)[bots.indexOf(p)];
  return n === undefined ? null : K.buttons[n];
}

// The ring's pull on everybody within r of her. (Whatever's solid stops it: stepPlayer)
function tow(c, who, v, r) {
  if (!v) return;
  for (const p of who) {
    const [dx, dz] = [c.b.x - p.m.x, c.b.z - p.m.z];
    const l = Math.hypot(dx, dz);
    if (!up(p) || l > r || l < 2.6) continue;
    Object.assign(p.m, { px: (dx / l) * v, pz: (dz / l) * v });
  }
}

// --- It's made: get it into her back --------------------------------------------------------------
function stepCarry(w, d, c, dt, all, { call, tell }) {
  const { b } = c;
  guests(w, c, dt, 1);
  const holder = c.act === 'held' ? w.players.get(c.by) : null;
  if (!holder) her(w, d, c, dt, call, c.act === 'fly');
  else {
    // it's changed hands? The ring loses it, for a moment
    if (c.sees !== c.by) (c.loose = c.sees ? K.lost[Math.min(3, c.poured)] : 0.5), (c.sees = c.by);
    b.cd -= dt;
    if ((c.loose -= dt) > 0) {
      if (b.act !== 'lost') Object.assign(b, { act: 'lost', t: 0 });
      b.t += dt;
    } else {
      const [dx, dz] = [holder.m.x - b.x, holder.m.z - b.z];
      const r = Math.hypot(dx, dz);
      const want = Math.atan2(dx, dz);
      turnTo(b, want, dt);
      const swinging = attack(w, d, c, dt, call);
      if (!swinging) {
        if (b.act !== 'drag') Object.assign(b, { act: 'drag', t: 0 });
        b.t += dt;
        if (r > 3.6) step(b, K.haul, dt, dx / r, dz / r);
        if (b.cd <= 0 && r < K.sweep.r - 0.2) swing(b);
      }
      tow(c, [holder], K.tow, 22);
      if (c.poured === 0) tell(w, 'drag1'), tell(w, 'drag2');
    }
  }
  const again = () => {
    noFlask(w);
    Object.assign(c, { by: null, to: null, mark: null, at: null, holdT: {}, sees: null });
    wearOff(w, () => {});
  };
  stepFlask(w, d, c, dt, {
    call,
    // dropped it: she'll have the same again, and so will you
    next: () => (again(), feed(c)),
    poured: () => {
      again();
      const n = c.poured++;
      d.cut = c.poured;
      kill(w);
      d.lines = d.lines.filter((l) => !/^(drag|made|feed)/.test(l.id));
      w.events.push({ k: 'cableoff', n, x: b.x - Math.sin(b.yaw), y: UP + 4.6, z: b.z - Math.cos(b.yaw), left: c.need - c.poured });
      if (c.poured >= c.need) {
        Object.assign(b, { act: 'kneel', t: 0, yaw: b.yaw });
        for (const p of all) p.mut = false;
        change(c, 'open');
        return call(w, 'chest1');
      }
      Object.assign(b, { act: 'hit', t: 0 });
      change(c, 'hurt');
      call(w, 'cut' + c.poured);
    },
  });
}

// --- Her -----------------------------------------------------------------------------------
const ahead = (b, a, r) => [b.x + Math.sin(b.yaw) * a - Math.cos(b.yaw) * r, b.z + Math.cos(b.yaw) * a + Math.sin(b.yaw) * r];
export const slamAt = (b) => ahead(b, 3, 1.5);
const off = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const turnTo = (b, want, dt, rate = K.turn) => {
  const o = off(want, b.yaw);
  b.yaw += Math.max(-rate * dt, Math.min(rate * dt, o));
  return o;
};
function step(b, v, dt, dx, dz) {
  const [x, z] = [b.x + dx * v * dt, b.z + dz * v * dt];
  if (Math.hypot(x - K.home.x, z - K.home.z) > K.leash) return false;
  b.x = x;
  b.z = z;
  return true;
}
const swing = (b) => (b.last = b.last === 'slam' ? 'sweep' : 'slam', Object.assign(b, { act: b.last, t: 0 }));
// Halfway through hitting somebody? The rest of it
function attack(w, d, c, dt, call) {
  const { b } = c;
  if (b.act !== 'sweep' && b.act !== 'slam') return false;
  const was = b.t;
  b.t += dt;
  const hit = (x, z, r, dmg, ok = () => true) => {
    for (const p of w.players.values()) if (up(p) && p.m.y < UP + 2.5 && Math.hypot(p.m.x - x, p.m.z - z) < r && ok(p)) w.hurt(p, dmg, x, z, true);
  };
  if (b.act === 'sweep' && was < 0.8 && b.t >= 0.8) {
    w.events.push({ k: 'bridesweep', x: b.x, y: UP + 1, z: b.z });
    hit(b.x, b.z, K.sweep.r, K.sweep.dmg, (p) => round(b, p.m) > 0.1);
  }
  if (b.act === 'slam' && was < 0.87 && b.t >= 0.87) {
    const [x, z] = slamAt(b);
    w.events.push({ k: 'brideslam', x, y: UP, z });
    hit(x, z, K.slam.r, K.slam.dmg);
  }
  if (b.t > (b.act === 'sweep' ? 1.6 : 2.2)) Object.assign(b, { act: 'idle', t: 0, cd: K.rest(c.poured) });
  return true;
}
function idle(w, c, dt) {
  c.b.t += dt;
  c.b.act = 'idle';
}
// By herself: whoever's nearest, as far as her cords let her go
function her(w, d, c, dt, call, only = false) {
  const { b } = c;
  if (attack(w, d, c, dt, call)) return;
  b.t += dt;
  b.cd -= dt;
  if (only) return void (b.act = 'lost'); // (it's in the air: she's no idea)
  let who = null;
  let near = K.sees;
  for (const p of w.players.values()) {
    const r = Math.hypot(p.m.x - b.x, p.m.z - b.z);
    if (up(p) && r < near) (near = r), (who = p);
  }
  const at = who ? [who.m.x, who.m.z] : [K.home.x, K.home.z + (Math.hypot(b.x - K.home.x, b.z - K.home.z) < 0.4 ? 9 : 0)];
  const [dx, dz] = [at[0] - b.x, at[1] - b.z];
  const r = Math.hypot(dx, dz);
  const turn = turnTo(b, Math.atan2(dx, dz), dt);
  b.act = 'idle';
  if (who && b.cd <= 0 && r < K.sweep.r - 0.3 && Math.abs(turn) < 0.5) return swing(b);
  if (r < 2.6 || (who && Math.abs(turn) > 1)) return;
  if (step(b, K.speed, dt, Math.sin(b.yaw), Math.cos(b.yaw))) b.act = 'walk';
}

// Who gets up out of the pews and has a go. k: how many of them, against all of it
function guests(w, c, dt, k) {
  const h = w.horde;
  const v = K.wave[Math.min(3, c.poured)];
  const n = w.players.size;
  c.big = (c.big ?? 9) - dt;
  // (not with only the two of you: there's nobody spare to keep him off)
  if (v.big && n > 2 && c.act === 'held' && c.big <= 0) {
    let about = 0;
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === BREAKER) about++;
    const at = about < v.big && dropAt(w);
    if (at) (c.big = 12), spawnHotdog(h, BREAKER, at, true, w.rand), w.events.push({ k: 'breaker', x: at.x, y: UP, z: at.z });
  }
  if ((c.next -= dt) > 0 || h.alive >= Math.min(70, Math.round(v.most(n) * k))) return;
  c.next = Math.max(0.2, 2.2 / n);
  const at = dropAt(w);
  let u = w.rand() * 10;
  if (at) spawnHotdog(h, (u -= v.of[0]) < 0 ? INTERN : (u -= v.of[1]) < 0 ? RAT : PSYCHO, at, true, w.rand);
}
function dropAt(w) {
  for (let k = 0; k < 14; k++) {
    const x = inFrom(w.rand() < 0.5 ? 0 : 1, 0.6 + w.rand() * 5.5);
    const z = K.bands[Math.floor(w.rand() * K.bands.length)] + w.rand() - 0.5;
    if (solidAt(x, UP + 0.5, z) || [...w.players.values()].some((p) => Math.hypot(p.m.x - x, p.m.z - z) < 3)) continue;
    return { kind: 'drop', x, y: UP, z, from: 6, spread: 0 };
  }
  return null;
}
export const brideNow = (w) => {
  const n = Math.min(3, w.dir.c?.poured ?? 0);
  return { slots: 2 + n, every: 1.6 - 0.2 * n };
};

// For everyone's screens (with chem.js packChem). a: ACTS; t: s into it; b: her [x, z, yaw, which clip, s in]; r: the menu, m: s into a helping
// of it; l: which buttons are lit; p: how far out her power supply is; g: things got; s: how many want to skip it; in, of: aboard
export const ACTS = ['show', 'hurt', 'feed', 'ready', 'held', 'fly', 'open', 'fall', 'loot', 'go', 'launch'];
export const MOVES = ['idle', 'walk', 'sweep', 'slam', 'hit', 'feed', 'drag', 'lost', 'kneel'];
export function packBride(c) {
  const r = (v) => Math.round(v * 100) / 100;
  const { b } = c;
  return {
    a: ACTS.indexOf(c.act), t: r(c.t), b: [r(b.x), r(b.z), r(b.yaw), Math.max(0, MOVES.indexOf(b.act)), r(b.t)], g: c.got,
    ...(c.act === 'feed' ? { r: c.recipe, m: r(c.meal), l: c.lit, n: K.eats[Math.min(3, c.poured)] } : {}), ...(c.act === 'open' ? { p: r(c.pull) } : {}), ...(c.act === 'show' ? { s: c.skips ?? 0 } : {}),
    ...(c.act === 'go' ? { in: c.in ?? 0, of: c.of ?? 0 } : {}), ...(c.act === 'held' && c.loose > 0 ? { lo: r(c.loose) } : {}),
  };
}

// --- The bots ------------------------------------------------------------------------------
const nearest = (list, x, z) => list.reduce((a, p) => (!a || Math.hypot(p.m.x - x, p.m.z - z) < Math.hypot(a.m.x - x, a.m.z - z) ? p : a), null);
export function brideJob(w, p) {
  const c = w.dir.c;
  if (!c) return null;
  const { b } = c;
  const all = [...w.players.values()];
  const n = all.filter((o) => o.side === p.side).indexOf(p);
  const wait = [byGlass(p.side ?? 0, 3.5 + (n % 4) * 1.6), UP, K.bands[0] - (n >> 2)];
  if (WATCHING.has(c.act)) return { at: [p.m.x, UP, p.m.z], job: 'go' };
  if (c.act === 'go') return { at: [PAD.x - 1.2 + (n % 3) * 1.2, UP, PAD.z - 1 - (p.side ?? 0)], job: 'go' };
  if (c.act === 'loot') return { at: c.t > 14 && n === 0 ? [K.loot[0], UP, K.loot[1]] : [b.x + 4 + n, UP, K.home.z], job: 'go' };
  const ups = all.filter(up);
  const holder = c.by ? w.players.get(c.by) : null;
  const down = all.find((o) => o.c.down && nearest(ups.filter((q) => q.bot && q !== holder), o.m.x, o.m.z) === p);
  if (down) return { at: [down.m.x, down.m.y, down.m.z], job: 'help' };
  // (round her: at so many m, at so much of an angle from where somebody is)
  const about = (from, r, a) => {
    const t = Math.atan2(from.x - b.x, from.z - b.z) + a;
    return [b.x + Math.sin(t) * r, UP, b.z + Math.cos(t) * r];
  };
  if (c.act === 'open') {
    const k = ups.filter((o) => o.bot).indexOf(p);
    const t = b.yaw + (k % 2 ? 1 : -1) * 0.3 * Math.ceil(k / 2);
    return { at: [b.x + Math.sin(t) * 3, UP, b.z + Math.cos(t) * 3], job: 'help' };
  }
  const clean = ups.filter((o) => !o.mut);
  if (c.act === 'ready') {
    const real = clean.some((o) => !o.bot);
    const mine = nearest(clean.filter((o) => o.bot), K.stand.x, K.stand.z);
    if (p === mine && (!real || c.t > CHEM.shy)) return { at: [K.stand.x, UP, K.stand.z - 1.1], job: 'take' };
  }
  if (holder === p && c.act === 'held') {
    const mark = backAt(b, p.m, 9);
    const far = (o) => Math.hypot(o.m.x - p.m.x, o.m.z - p.m.z);
    // to somebody who's on the other side of her from here; or if it's about to go, to anybody who can have it
    const could = clean.filter((o) => mayCatch(p, o) && far(o) < CHEM.throw - 0.4);
    const good = could.filter((o) => round(b, o.m) < K.behind - 0.15 && Math.hypot(o.m.x - b.x, o.m.z - b.z) < K.reach - 0.5);
    const to = c.loose > 0 && mark ? null : good[0] ?? (c.fuse < 1.8 ? could[0] : null);
    return { at: about(p.m, 6.2, 0), job: 'carry', to, mark };
  }
  const from = c.act === 'fly' ? w.players.get(c.to) : holder;
  if (FLASK.includes(c.act) && !p.mut) {
    // round the back of her, one either side, whoever could be thrown it; till somebody's picked it up, the ones who won't
    const able = clean.filter((o) => o.bot && o !== from && (from ? o.side !== from.side : true));
    const k = able.indexOf(p);
    if (k >= 0 && (from || k > 0)) return { at: about(from ? from.m : K.stand, 6, Math.PI + (k % 2 ? 0.55 : -0.55) * (1 + (k >> 1) * 0.4)), job: 'catch' };
  }
  if (c.act === 'feed' && c.meal > K.first) {
    const o = botButton(c, p, all);
    if (o) return { at: [o.x, UP, o.z - 0.9], job: 'go' };
  }
  if (['sweep', 'slam'].includes(b.act) && b.t < 0.9) {
    const r = Math.hypot(p.m.x - b.x, p.m.z - b.z) || 1;
    if (r < K.sweep.r + 0.6) return { at: [p.m.x + ((p.m.x - b.x) / r) * 3, UP, p.m.z + ((p.m.z - b.z) / r) * 3], job: 'flee' };
  }
  const h = w.horde;
  let foe = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i]) continue;
    const r = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) - (h.kind[i] === BREAKER ? 5 : 0);
    if (!foe || r < foe[3]) foe = [h.x[i], h.y[i], h.z[i], r];
  }
  return { at: foe ? foe.slice(0, 3) : wait, job: 'fight' };
}
