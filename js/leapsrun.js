// Level 3's jumps, played (docs/level-3.md, "In the game"): the rules (leaps.js), by the shared movement (sim.js stepPlayer, so your own machine works it out too), and what only
// the host decides: checkpoints, falling, the portals, who's shooting, and the room at the end. No three.js: leapsview.js draws it.
// Falling costs you nothing but the way back from your last checkpoint: the space magnet's plugged in there, and pulls you in (the Groom, Dec 26; checkpoints.js). The cult come up over the ledges at you now and then (creepers.js), and the ways through get blown open in front of you (breaches.js).
import { letsBy } from './answers.js';
import { stepBreaches } from './breaches.js';
import { hurtPlayer } from './combat.js';
import { stepCreepers, stirred } from './creepers.js';
import { clearHorde } from './horde.js';
import { layGarden } from './garden.js';
import { leaps } from './leaps.js';
import { BITE, byPortals, letOut, packLetOut, raiding, stepLetOut } from './letout.js';
import { BURST, CHOIR_COME, SPEAKS, WORDS, palmed, stepPalmed } from './palmed.js';
import { COME, SHAFT, plunge, spat, stepPlunge } from './plunge.js';
import { LOCK, LOCK_NOISES, LOCK_SAYS } from './level3.js';
import { FRANKS, LASTS, dropped, ringed, stepRinged } from './ringed.js';
import { stepTease } from './teases.js';
import { packTimes, stepTimes } from './leapstimes.js';
import { lastVow, stepVows } from './vows.js';

const BACK = 0.9; // s from falling to being back at your checkpoint
const ALL_IN = 2; // s after the last one's in, till the door opens
export const SHOT = { every: 0.9, far: 62, v: 19, r: 0.95, push: 0.15, life: 4 };
const thrown = ({ n }, vx, vz) => vx * n[0] + vz * n[1] > 2.5; // (on your way back out of one)
// What's behind a wrong one: one of three things, and all three are the Groom's (Dec 27). plunge.js, palmed.js, ringed.js
// Which is where is different every go. ?wrong=fall (or palm, or ring) in the address: they're all that one, and you start in front of them, to try it
const WRONG = ['fall', 'palm', 'ring'];
const TRY = WRONG.find((k) => k === new URLSearchParams(globalThis.location?.search ?? '').get('wrong'));
export const behind = (V, po) => TRY ?? WRONG[(po + V.seed) % 3];
const DID = [null, 'shoved', 'blown', 'stranded', 'portal'];

// One step of it. All of it's in the state, as plain numbers, so that it's the same on your own machine as on the host's. lp: 1, in here; T: the clock everything moves by; od: the last door's open; hd: the first one is;
// ju: you've pushed; fu: what's left in your jets; jh: holding jump; bu: they're lit; fl: they're holding you up; lo: tumbling; gr: s you can still jump for; ri: on the lift; ad: s stuck; sx, sz, sk: sliding, which way; wh, po: what's happened to you
export function stepLeap(state, input) {
  if (state.pl) return stepPlunge(state, input); // (down the shaft: plunge.js)
  if (state.pm) return stepPalmed(state, input); // (in her hand: palmed.js)
  if (state.vd) return stepRinged(state, input); // (in the middle of their marks: ringed.js)
  const J = leaps();
  const [sin, cos] = [Math.sin(input.yaw), Math.cos(input.yaw)];
  let [x, z] = state.h ? [0, 0] : [-sin * input.f + cos * input.s, -cos * input.f - sin * input.s];
  const l = Math.hypot(x, z);
  if (l > 0) (x /= l), (z /= l);
  const s = { p: [state.x, state.y, state.z], v: [state.vx, state.vy, state.vz], on: Boolean(state.g), ride: state.ri ?? 0, pushed: Boolean(state.ju), fuel: state.fu ?? J.P.fuel, held: Boolean(state.jh), lit: 0, floating: false, slip: state.sx || state.sz ? [state.sx, state.sz] : null, slick: Boolean(state.sk), lost: Boolean(state.lo), burn: Boolean(state.bu), adrift: state.ad ?? 0, grace: state.gr ?? 0 };
  const T = (state.T ?? 0) + input.dt;
  const what = input.dt > 0 ? J.step(s, { x, z, run: Boolean(input.sprint), jump: Boolean(input.jump) && !state.h, k: state.k }, T, input.dt, Boolean(state.od), Boolean(state.hd)) : null;
  // (shut, till she's led all of them: answers.js. You're kept out on the ledge in front of it)
  if (what === 'portal' && (state.rd || !letsBy(T)) && !thrown(J.PORTAL[s.portal], s.v[0], s.v[2])) { const { n } = J.PORTAL[s.portal]; (s.v[0] = n[0] * 2), (s.v[2] = n[1] * 2); }
  return {
    ...state, x: s.p[0], y: s.p[1], z: s.p[2], vx: s.v[0], vy: s.v[1], vz: s.v[2], g: s.on ? 1 : 0, yaw: input.yaw, pitch: input.pitch, T,
    ri: s.ride ? 1 : 0, ju: s.pushed ? 1 : 0, fu: s.fuel, jh: s.held ? 1 : 0, bu: s.burn ? 1 : 0, fl: s.floating ? 1 : 0, lo: s.lost ? 1 : 0, gr: s.grace, ad: s.adrift, sx: s.slip?.[0] ?? 0, sz: s.slip?.[1] ?? 0, sk: s.slick ? 1 : 0, wh: Math.max(0, DID.indexOf(what)), po: what === 'portal' ? s.portal : -1,
  };
}

const at = ([x, y, z], yaw = 0, m = {}) => ({ x, y, z, vx: 0, vy: 0, vz: 0, g: 1, yaw, pitch: 0, k: 1, h: 0, lp: 1, T: m.T ?? 0, od: m.od ?? 0, hd: m.hd ?? 0, rd: m.rd ?? 0 });
const ROLLS = 0.95; // s from the switch till you can get through
const PORTALS = 7; // the checkpoint by the portals. All of the platform's it, and the ledges: you could walk right past it, and be pulled back to the one before
const REACH = 2.4; // m from it that you can hit it from
const PATIENT = 40; // s they'd wait for one of you to do it (Claude's, NOT approved)
const hatched = (d) => Boolean(d.lv?.hatch) && d.t >= d.lv.hatch + ROLLS;
const GUESSES = 3; // wrong portals, between all of you, and Grace says to listen; and again after that many more (that she does is the Groom's, Jan 1; how many is Claude's, NOT approved)
const inPit = (m) => m.y < -0.3 && m.y > -7 && m.z > 1.2 && m.z < 14.5 && Math.abs(m.x) < 3.2;
// (in the last room, inside its round wall: not falling past it. leapsview.js too)
export const inRoom = (J, m) => m.y < -80 && m.y > -90 && m.x < J.DOOR.x0 && Math.hypot(m.x - J.HUB.x, m.z - J.HUB.z) < J.HUB.r;
const fresh = () => ({ rail: 0, out: 0, den: 0, falls: 0, down: -1 }); // (down: the portal you're falling from)

export function enterLeaps(world, d) {
  const J = leaps();
  clearHorde(world.horde);
  const way = Math.floor(world.rand() * J.PORTAL.length);
  const seed = 1 + Math.floor(world.rand() * 1e6); // (what's through it, and where the hole is: garden.js. New every go)
  layGarden(seed);
  // (how low you'd be in each stretch of it, if you were doing it right)
  const low = [];
  const run = J.run({ way });
  for (const g of run.segs) low[g.sec] = Math.min(low[g.sec] ?? 99, g.pos(0, g.t0)[1], g.pos(1, g.t1)[1]);
  d.lv = { way, seed, low, all: -1, open: 0, shot: 0, bolts: [], begun: false, tried: new Set(), lock: true }; // (lock: you're all in the airlock, getting ready: level3.js LOCK)
  for (const p of world.players.values()) p.lv = fresh();
}

// Before each step of yours (sim.js applyInput): the clock, kept near everybody else's, and the door
export function readyLeap(world, p) {
  const { m } = p;
  if (!m.lp) Object.assign(m, { lp: 1, g: 0 }), (p.c.fizz = 0); // (nobody brings a special in: his, Dec 26. There's the cult to fill it up on)
  if (m.T === undefined || Math.abs(m.T - world.dir.t) > 0.12) m.T = world.dir.t;
  m.od = world.dir.lv?.open ?? 0;
  m.hd = hatched(world.dir) ? 1 : 0;
  m.rd = world.dir.lv?.raid ? 1 : 0; // (the portals are all shut: letout.js)
}

// And after it: what's happened to you
export function afterLeap(world, p) {
  const d = world.dir;
  if (d.stage !== 'leaps' || !d.lv || !p.m.wh) return;
  const J = leaps();
  const L = (p.lv ??= fresh());
  const { m } = p;
  const what = DID[m.wh];
  const tell = (what, more = {}) => world.events.push({ k: 'leap', p: p.id, what, ...more });
  if (what === 'stranded') return fall(world, p);
  if (what === 'portal') {
    if (thrown(J.PORTAL[m.po], m.vx, m.vz)) return;
    if (m.rd || !letsBy(m.T)) { // (shut: stepLeap, above)
      if (!(L.said > world.time)) tell('shut');
      L.said = world.time + 0.6;
      return;
    }
    L.thru = true; // (straight in, without ever landing by them: you still got there)
    d.lv.tried.add(m.po); // (what everybody's seen: leapsbot.js)
  }
  if (what !== 'portal') {
    if (!(L.said > world.time)) tell(what);
    L.said = world.time + 0.6;
    return;
  }
  const kind = m.po === d.lv.way ? 'home' : behind(d.lv, m.po);
  const all = [...world.players.values()];
  const had = d.lv.raid;
  if (kind === 'fall') letOut(world, d.lv, all, COME, (SHAFT.y1 - SHAFT.y0) / 10); // (they wait for you)
  else if (kind === 'palm') letOut(world, d.lv, all, CHOIR_COME(Math.max(1, all.filter((q) => !q.bot && q.lv?.rail === 7).length)), 20, 'choir');
  else if (kind === 'ring') letOut(world, d.lv, all, FRANKS, 20, 'franks');
  // (several of you through at once is one guess. The bots' don't count, if there's anybody real)
  if (kind !== 'home' && !had && (!p.bot || all.every((q) => q.bot)) && (d.lv.wrong = (d.lv.wrong ?? 0) + 1) % GUESSES === 0) d.lv.raid.tell = true;
  if (m.po === d.lv.way) (p.m = at(J.BEHIND, -Math.PI / 2, m)), (d.lv.found = true), tell('right', { yaw: -Math.PI / 2 });
  else if (kind === 'fall') (L.down = m.po), (p.m = plunge(m, all.indexOf(p))), tell('plunge');
  else if (kind === 'palm') (L.words = words(world, d.lv)), (p.m = palmed(m, L.words, all.indexOf(p))), tell('palm', { yaw: Math.PI });
  else (p.m = ringed(m)), tell('ring');
}

// What's said as the first of you gets to each checkpoint (grace.js chk1 to chk11). Only these: the Groom had the rest out, Jan 1
const CHK = { 6: ['chk6'], 9: ['chk9', 'chk9b'], 10: ['chk10', 'chk10b'], 11: ['chk11'] };
const LAST = 11; // (the one in the room at the bottom)
const CAME = Array.from({ length: 8 }, (_, n) => `came${n + 1}`);
// What Grace says as the next of you gets in there: not one that's been said, till they all have
function came(world, V) {
  if (!V.came?.length) V.came = [...CAME];
  return V.came.splice(Math.floor(world.rand() * V.came.length), 1)[0];
}

// What she says to you: not one that's been said, till they all have
function words(world, V) {
  if (!V.words?.length) V.words = [...WORDS];
  return V.words.splice(Math.floor(world.rand() * V.words.length), 1)[0];
}

function fall(world, p) {
  const L = p.lv;
  if (L.out > 0) return;
  (L.out = BACK), (L.den = 0), L.falls++;
  world.events.push({ k: 'leap', p: p.id, what: 'fell', n: L.rail });
}

// (?wrong=: straight there)
function tryIt(world, V, J) {
  (V.hatch = 0.01), (V.said = 99), (V.vow = 5), (V.face = 0.4);
  for (const p of world.players.values()) (p.lv = { ...fresh(), rail: 7 }), (p.m = at(J.RAILS[7], Math.PI, p.m)), world.events.push({ k: 'leap', p: p.id, what: 'rail', n: 7, sec: 8, yaw: Math.PI });
}

// Every tick, on the host. over: you're all there, and that's the end of the jumps
export function stepLeaps(world, d, dt, { over, say = () => {}, speak = () => {}, quiet = () => true, tease = () => {} }) {
  const J = leaps();
  const V = d.lv;
  if (!V.begun) (V.begun = true), world.events.push({ k: 'leap', what: 'start', yaw: 0 });
  if (V.lock) {
    const at = (list, fn) => list.forEach(([t, what]) => d.t - dt < t && d.t >= t && fn(what));
    at(LOCK_SAYS, speak), at(LOCK_NOISES, (what) => world.events.push({ k: 'space', what }));
    V.lock = d.t < LOCK.end;
    if (!V.lock) (V.said = 1), say('chk1'); // (the first checkpoint's in there with you)
    if (!V.lock && TRY) tryIt(world, V, J);
    return;
  }
  const all = [...world.players.values()];
  if (V.face > 0 && (V.face -= dt) <= 0) for (const p of all) world.events.push({ k: 'leap', p: p.id, what: 'back', yaw: Math.PI }); // (tryIt: once the airlock's camera has let go)
  const real = all.filter((p) => !p.bot);
  const who = real.length ? real : all;
  for (const p of all) {
    const L = (p.lv ??= fresh());
    const { m } = p;
    if (L.out > 0) {
      if ((L.out -= dt) > 0) continue;
      const [x, y, z, yaw] = J.RAILS[L.rail];
      p.m = at([x, y, z], yaw, m);
      if (L.got || !raiding(V, y, z)) p.c.hp = p.c.maxHp; // (or you'd jump off for it. got: they got you)
      L.got = false;
      world.events.push({ k: 'leap', p: p.id, what: 'back', yaw });
      stepTease(world, V, p, { quiet, tease }); // (again? Grace has noticed)
      continue;
    }
    // (all the way down: and out you come)
    if (m.pl) {
      if (m.y > SHAFT.y0) continue;
      p.m = spat(m, L.down), (L.down = -1);
      if (V.raid) V.raid.hold = 0;
      world.events.push({ k: 'leap', p: p.id, what: 'spat', yaw: p.m.yaw });
      continue;
    }
    // (in her hand, till she's said it: and then it all goes)
    if (m.pm) {
      if (L.words && m.pt >= SPEAKS) tease(L.words, p.id), (L.words = null);
      if (m.pt < m.pe) continue;
      p.m = at(BURST, Math.PI, m);
      if (V.raid) V.raid.hold = 0;
      world.events.push({ k: 'leap', p: p.id, what: 'burst', yaw: Math.PI });
      continue;
    }
    if (m.vd) {
      if (m.vt < LASTS) continue;
      p.m = dropped(m, all.indexOf(p));
      if (V.raid) V.raid.hold = 0;
      world.events.push({ k: 'leap', p: p.id, what: 'dropped', yaw: Math.PI });
      continue;
    }
    if (m.g) for (let i = J.RAILS.length - 1; i > L.rail; i--) {
      const [x, y, z] = J.RAILS[i];
      if (!(i === PORTALS && (L.thru || byPortals(m))) && (Math.hypot(m.x - x, m.z - z) >= J.GRAB || Math.abs(m.y - y) >= 1)) continue;
      L.rail = i;
      (L.back = 0), (L.tease = undefined); // (teases.js)
      // (the first of you to each of them: Grace, and what Jamal says to that. Everybody hears it. The bots don't set it off if there's anybody real)
      const at = i < 8 ? i + 1 : i + 2; // (9's said without one: below)
      if (at > (V.said ?? 0) && who.includes(p)) (V.said = at), (CHK[at] ?? []).forEach((id) => say(id));
      else if (i === J.RAILS.length - 1 && V.said === LAST && who.includes(p)) say(came(world, V)); // (and everybody after the first, in the room at the bottom)
      world.events.push({ k: 'leap', p: p.id, what: 'rail', n: i, sec: J.RAILS[i][4] });
      break;
    }
    const sec = J.RAILS[L.rail][4];
    // (in the pit, to begin with: you've the stairs. A bot's put back, or it'd stand there)
    if (p.bot && m.g && inPit(m)) fall(world, p);
    if (m.y < Math.min(V.low[sec], V.low[sec + 1] ?? 99) - 14) fall(world, p);
  }
  // down the hidden hole, and back on the station: the first of you
  if ((V.said ?? 0) < 9 && who.some(({ m }) => m.g && m.x > 241 && m.x < 278 && m.z > -133 && m.z < -107 && m.y < -36 && m.y > -38)) (V.said = 9), CHK[9].forEach((id) => say(id));
  // the wall across from the thin one in 3 goes, once, as the first of you lands on it (only to look at: leapslook.js)
  if (!V.bang && all.some(({ m }) => m.g && m.y < -43 && m.y > -45 && Math.abs(m.x - 5.95) < 1.2 && m.z < -160 && m.z > -169)) V.bang = Math.max(0.01, d.t + 0.6);
  // the switch for the door out: a hit, or Use, from anybody who's got to it (his, Dec 27). It's yours to do: a bot only does it if there's nobody real, or you've left them stood there
  for (const p of all) {
    const press = Boolean(p.c.atk || p.c.useHeld);
    const tap = press && !p.lv.press;
    p.lv.press = press;
    if (V.hatch || p.lv.out > 0 || !p.m.g || Math.hypot(p.m.x - J.SWITCH[0], p.m.z - J.SWITCH[2]) > REACH + (p.bot ? 2 : 0) || p.m.y < -0.5) continue;
    if (p.bot) V.wait = (V.wait ?? 0) + dt / all.filter((o) => o.bot).length;
    if (p.bot ? real.length && V.wait < PATIENT : !tap) continue;
    V.hatch = Math.max(0.01, d.t);
    world.events.push({ k: 'space', what: 'switch' });
  }
  stepBreaches(V, d.t, all, (k, o) => stirred(V, o.at));
  // (nobody goes down here: the last of it's gone, and the magnet has you back, good as new)
  stepLetOut(world, V, d.t, dt, all);
  if (V.raid?.tell && V.raid.hold <= 0 && quiet()) (V.raid.tell = false), say('sing1'); // (once you're back out of it, and Ghrill's done talking: GUESSES)
  if (!V.calm || V.raid) stepCreepers(world, V, dt, all, (p, dmg, from) => {
    const raid = raiding(V, p.m.y, p.m.z);
    if (raid) dmg = Math.round(dmg * BITE);
    if (p.c.hp - dmg > 0 || p.c.invincible || p.c.shield > 0) return hurtPlayer(world, p, dmg, from.x, from.z);
    if (raid) p.lv.got = true; // (and back to the checkpoint by the portals: letout.js)
    return fall(world, p), false;
  });
  shoot(world, d, dt, all);
  stepVows(V, world.time, who, { say, quiet });
  stepTimes(d.t, all, (p) => inRoom(J, p.m)); // (the board in there)
  room(world, d, dt, all, who, { say, quiet, over });
}

// How long one of theirs has got: till it runs out, or lands on one of the little platforms on the shafts. (hymns.js too: the same sum, so it breaks where it stops)
export function landing(J, p, v) {
  let t = SHOT.life;
  for (const o of J.BLAST) {
    const at = (o.y - p[1]) / v[1];
    if (at > 0 && at < t && J.over(o, [p[0] + v[0] * at, o.y, p[2] + v[2] * at], -0.15)) t = at;
  }
  return t;
}

// The three over the tiny hole: the Choir (the Groom, Dec 27)
function shoot(world, d, dt, all) {
  const J = leaps();
  const V = d.lv;
  const [x, y, z] = J.GUN[1];
  const near = all.filter(({ m, lv }) => !(lv.out > 0) && m.z < z && z - m.z < SHOT.far && Math.abs(m.x - x) < 25 && m.y < y + 4 && m.y > y - 40);
  if (near.length && (V.shot -= dt) <= 0) {
    V.shot = SHOT.every / Math.min(3, near.length);
    const { m } = near[Math.floor(world.rand() * near.length)];
    // (who's next is settled now, so you can see them getting ready to)
    const pick = () => Math.floor(world.rand() * J.GUN.length);
    const n = V.gun ?? pick();
    V.gun = pick();
    const g = J.GUN[n];
    const p = [g[0], g[1] + 1.9, g[2]];
    const v = [m.x - p[0], m.y + 1 - p[1], m.z - p[2]];
    const l = Math.hypot(...v) || 1;
    const b = { p, v: v.map((q) => (q / l) * SHOT.v), t: 0, id: (V.sung = (V.sung ?? 0) + 1) };
    b.t = landing(J, p, b.v);
    V.bolts.push(b);
    world.events.push({ k: 'leap', what: 'bolt', b: b.id, g: n, n: V.gun, s: Math.round(V.shot * 100) / 100, from: p.map((q) => Math.round(q * 100) / 100), v: b.v.map((q) => Math.round(q * 100) / 100) });
  }
  for (const b of V.bolts) {
    b.t -= dt;
    for (let i = 0; i < 3; i++) b.p[i] += b.v[i] * dt;
    for (const p of near) {
      const { m } = p;
      if (b.t <= 0 || Math.hypot(b.p[0] - m.x, b.p[1] - m.y - 0.9, b.p[2] - m.z) >= SHOT.r) continue;
      b.t = 0;
      (m.vx += b.v[0] * SHOT.push), (m.vz += b.v[2] * SHOT.push), (m.g = 0);
      world.events.push({ k: 'leap', p: p.id, what: 'hit', b: b.id });
    }
  }
  V.bolts = V.bolts.filter((b) => b.t > 0);
}

// The room at the bottom: once you're all in it, however long that takes (no timer: the Groom, Dec 27), it's the scene that says how far you've got (nearly.js), and the door in here never
// opens: the way on's in the next one like it (anteroom.js). Nobody's brought along to it: everybody gets to their own
// checkpoints (his too)
function room(world, d, dt, all, who, talk) {
  const J = leaps();
  const V = d.lv;
  if (V.open || !who.length) return;
  const here = who.filter((p) => inRoom(J, p.m)).length;
  (V.n = here), (V.of = who.length);
  V.all = here === who.length ? (V.all < 0 ? ALL_IN : V.all - dt) : -1;
  if (!V.ready && !(V.all <= 0 && V.all > -1)) return;
  if (!lastVow(V, world.time, talk)) return; // (Fûtlong has the last word, and then it goes: vows.js)
  clearHorde(world.horde), talk.over();
}

export const packLeaps = (d, all = []) => {
  const V = d.lv;
  return { T: Math.round(d.t * 100) / 100, g: V.seed, c: V.way, ...packLetOut(V), ...(V.lock ? { k: 1 } : {}), ...(V.hatch ? { h: Math.round(V.hatch * 100) / 100 } : {}), o: V.open, ...(V.rends?.some(Boolean) ? { r: V.rends.map((t) => Math.round(t * 100) / 100) } : {}), ...(V.bang ? { b: Math.round(V.bang * 100) / 100 } : {}), n: V.n ?? 0, of: V.of ?? 0, ...packTimes(all) };
};
