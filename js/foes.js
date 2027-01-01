// Everybody in level 3's last fight but the crowd on all fours and the three (docs/level-3-gunfight.md, “Who's on it”; the Groom, Dec 28). The host's side; no three.js. gunfight.js says who comes and when, bosses.js has
// the three, foesview.js draws all of it. One rule: shoot the light. What changes is how you get at it:
//   Frank       an astronaut once. Runs at you, falls over, goes for the plug. Shoot his lamp and his helmet's off, and he feels about for it. Lose the Usher that's driving him and he panics
//   Usher       slow bolts, from behind something; dodges; comes at you when you're hurt; a bouquet if you won't come out. The one leading has an icing shell
//   Pallbearer  walks a coffin lid at you. A slot in it opens when it shoots. It turns slowly, and the gauntlet knocks it aside
//   Glutton     goes off, and takes its friends with it
//   Chorister   on the wreckage, off the deck: its note climbs for 2 s, and then it's got you. Shoot its light and it loses the note
//   Watcher     the heart of a bubble (veilorb.js). Nothing gets in, or out, but you do
//   the Couple  hand in hand. Kill one, and the other snaps
// All of the numbers are Claude's, NOT approved.
import { CANDLE, CHAPERONE, CHASING, COUPLE, GLUTTON, KINDS, WISHER, KNEELER, PALLBEARER, SINGER, SPACER, USHER, WATCHER, damageHotdog, removeHotdog, spawnHotdog, turnHotdog } from './horde.js';
import { clearLine, groundUnder, rayWall, solidAt } from './geo.js';
import { nextStep } from './nav.js';
import { ISLES, SPOTS, WRECKS, Z, edge, settle, shift } from './tiers.js';
import { postOf } from './lidwall.js';
import { tied } from './gaze.js';
import { R as RITES, alight, candle, chaperoneStep, wisher, stepRites, unwatched, warded } from './rites.js';

export const P = {
  frank: { run: [4.6, 5.8], near: 1.5, wind: 0.45, dmg: 8, again: 1.3, trip: [5, 13], down: 1.3, grope: 2.6, panic: 5, at: 2, tug: 1.15 },
  usher: { run: 4.6, push: 5.6, shell: 150, want: 12, burst: 4, gap: 0.17, wind: 0.55, rest: [1.1, 2], dmg: 8, v: 25, lead: 0.7, dodge: [6.4, 0.42, 1.7], at: 2, still: 1.2, camp: 3, weak: 0.35 },
  pall: { run: 2.3, turn: 1.7, lid: [0.62, 2.15, 0.72], slot: [0.34, 1.42, 1.78], look: [1.8, 3], open: 0.9, dmg: 9, v: 21, bash: [2.2, 0.75, 32, 11], aside: 2.6 }, // lid: half as wide, high, m in front; slot: half as wide, from, to
  glut: { run: 2.1, near: 2.2, swell: 0.95, r: 4.2, them: 260, you: 60, near2: 3 },
  sing: { rest: [2.6, 4.4], rise: 2, dmg: 95, range: 75, at: 1, lose: 2.6 },
  dome: { r: 3.1, up: 1.25, wake: 0.3, reel: 1.6 }, // m; m up its eye is; s you're in there before they do anything about it (it was 1.3, and it looked as if they never would: the Groom, Dec 31, “They should attack to defend their bubble”); s they reel. (Being in there doesn't hurt: they do. It used to)
  pair: { run: 3.2, mad: 5.6, apart: 1.05, shell: 225, wind: 0.95, rush: 10.5, long: 0.95, dmg: 55, shove: 9, lob: [2.6, 0.8], ball: 45, rest: 1.5 },
  bud: { fuse: 0.95, r: 2.9, dmg: 55 },
  ball: { r: 2.4 },
  reel: 1.15,
  mustard: 6, goo: { r: 2.1, t: 5, dps: 70 }, cork: { r: 3.4, dmg: 150 },
};
// What one of them's doing. (By position: they travel in the snapshot. Add to the end)
export const DOING = ['go', 'out', 'wind', 'hit', 'rest', 'trip', 'grope', 'panic', 'tug', 'stuck', 'duck', 'aim', 'fire', 'dodge', 'lob', 'open', 'bash', 'swell', 'sing', 'reel', 'rush', 'mad', 'charge', 'jam', 'skid', 'stare', 'shut', 'gone', 'come', 'rise', 'hold', 'watch', 'leap', 'emerge', 'stun', 'getup', 'dying', 'after', 'raise', 'sweep', 'rend', 'again', 'eat', 'lock'];
export const FLAG = { hat: 1, back: 2, shell: 4, lid: 8, aside: 16, ally: 32, mad: 64, her: 128, led: 256, gun: 512, lit: 1024, ward: 2048, hid: 4096, tied: 16384 };
export const NAMED = { [SPACER]: 'frank', [USHER]: 'usher', [PALLBEARER]: 'pallbearer', [GLUTTON]: 'glutton', [SINGER]: 'soloist', [WATCHER]: 'watcher', [COUPLE]: 'couple', [CHAPERONE]: 'chaperone', [CANDLE]: 'candle', [WISHER]: 'wisher' };
// Whose gun does what (guns.js ARMS): mustard, the concoction, and pink champagne
export const ELEMENT = { caterer: 'mustard', bartender: 'goo', bestman: 'cork' };

const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// (how long something takes is `long`, never `t`: sim.js flushEvents writes the world's own clock over that)
export const say = (world, what, more = {}) => world.events.push({ k: 'deck', what, ...more });
export const rnd = (w, [a, b]) => a + (b - a) * w.rand();
// Where somebody is in the horde. (There can be two hundred of them, and it's asked for each of them, every tick: so it remembers where they were)
export const slot = (h, id) => {
  const at = (h.where ??= new Map());
  const was = at.get(id);
  if (was !== undefined && h.on[was] && h.id[was] === id) return was;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === id) return at.set(id, i), i;
  return at.delete(id), -1;
};

// Anything of theirs that hurts one of you: not so much, if there aren't many of you
const SOFT = [0.48, 0.48, 0.75, 0.82, 0.85];
export const ouch = (world, p, dmg, x, z, sure = true) => world.hurt(p, Math.max(1, Math.round(dmg * SOFT[Math.min(4, world.players.size)])), x, z, sure);

const TOUGH = (n) => 0.85 + 0.25 * Math.max(1, n);
export const newFoes = () => ({ all: new Map(), shots: [], n: 0, goo: [], booms: [], last: null });

// One more of them
export function add(world, V, kind, x, y, z, more = {}) {
  const h = world.horde;
  const i = spawnHotdog(h, kind, { kind: 'walk', x, y, z, yaw: more.yaw ?? Math.PI, spread: 0 }, true, world.rand);
  if (i < 0) return null;
  h.y[i] = y, (h.vy[i] = 0), (h.state[i] = CHASING);
  const f = { id: h.id[i], kind, do: 'go', t: 0, cd: 0.2 + 0.5 * world.rand(), hat: kind === SPACER ? 1 : 0, shell: 0, lid: kind === PALLBEARER ? 1 : 0, aside: 0, way: h.id[i] % 2 ? 1 : -1, some: world.rand(), ok: [x, y, z], ...more };
  // (the ones who shoot are harder to put down the more of you there are: or they'd be gone before they'd got a shot off)
  if (kind === USHER || kind === PALLBEARER) h.hp[i] *= TOUGH(world.players.size) * (kind === USHER ? 0.85 : 1);
  if (kind === WATCHER) h.hp[i] *= 0.8 + 0.35 * world.players.size; // (a bubble's heart: a couple of seconds of it, for however many of you went in)
  if (kind === CANDLE || kind === CHAPERONE || kind === WISHER) h.hp[i] *= TOUGH(world.players.size) * 0.85;
  // (the ones who stand off had a shell of glass each, and it wasn't anybody's doing: it's gone. Nobody's shielded but by somebody you can see doing it: the Groom, Jan 1)
  f.shell0 = f.shell;
  V.f.all.set(f.id, f);
  return f;
}
export const doing = (f, what, t = 0) => ((f.do = what), (f.t = t), (f.n = (f.n ?? 0) + 1));
// Its light: where, and how close to it counts
export function lightOf(V, h, i) {
  const f = V.f?.all.get(h.id[i]);
  const [s, c] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
  const at = (up, out, r) => [h.x[i] + s * out, h.y[i] + up, h.z[i] + c * out, r];
  switch (h.kind[i]) {
    case KNEELER: return at(1.07, 0.62, 0.3);
    case SPACER: return at(f?.do === 'trip' || f?.do === 'grope' ? 0.7 : 1.98, 0.06, 0.27);
    case USHER: return at(f?.do === 'duck' ? 1.12 : 2, 0.2, 0.27);
    case PALLBEARER: return at(1.72, 0.3, 0.3);
    case GLUTTON: return at(0.95, 0.35, 0.52);
    case SINGER: return at(1.62, 0.2, 0.42);
    case WATCHER: return at(0, 0.35, 0.6);
    case CHAPERONE: return at(2.42, 0.18, 0.36);
    case CANDLE: return at(1.98, 0.18, 0.32);
    case WISHER: return at(2.02, 0.3, 0.34);
    case COUPLE: return at(2.55, 0.25, f?.mad || f?.do === 'reel' ? 0.5 : 0.34);
    default: return V.lights?.(h, i) ?? null;
  }
}
export const tallOf = (V, h, i) => (V.f?.all.get(h.id[i])?.do === 'duck' ? 1.25 : h.kind[i] === WATCHER ? 0.7 : KINDS[h.kind[i]].height);
export const footOf = (h, i) => (h.kind[i] === WATCHER ? -0.7 : 0);

// --- What stops a shot before it gets there: a lid, or a dome. from [x, y, z] along d. Gives { t, id, what } ---
// Is (x, z) in front of this one's lid? However close: a punch doesn't get past it either (the Groom, Dec 30: “The shielded enemies can be meleed from the front, defeating the purpose of their shield”)
export function lidded(V, h, i, x, z) {
  const f = V.f?.all.get(h.id[i]);
  return Boolean(f && f.kind === PALLBEARER && f.lid && !(f.aside > 0) && !f.ally && (x - h.x[i]) * -Math.sin(h.yaw[i]) + (z - h.z[i]) * -Math.cos(h.yaw[i]) > 0);
}
export function shield(V, h, o, d, range) {
  let best = null;
  if (!V.f) return best;
  const L = V.boss && !V.boss.dead ? slot(h, V.boss.id) : -1;
  for (const f of V.f.all.values()) {
    if (f.kind === WATCHER && f.dome > 0) {
      // (Vurst's walked into it: it doesn't keep you off him)
      if (L >= 0 && Math.hypot(h.x[L] - f.at[0], h.z[L] - f.at[2]) < f.R + 0.6) continue;
      const c = [f.at[0], f.at[1], f.at[2]];
      const v = o.map((q, k) => q - c[k]);
      const R = f.R;
      const b = v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
      const q = b * b - (v[0] ** 2 + v[1] ** 2 + v[2] ** 2 - R * R);
      // (you're in it: and nothing gets out of it, either)
      if (Math.hypot(...v) < R) { const t = -b + Math.sqrt(q); if (t < range && (!best || t < best.t)) best = { t, id: f.id, what: 'dome' }; continue; }
      if (q < 0 || b > 0) continue;
      const t = -b - Math.sqrt(q);
      if (t < range && (!best || t < best.t)) best = { t, id: f.id, what: 'dome' };
    } else if (f.kind === PALLBEARER && f.lid && !(f.aside > 0) && !f.ally) {
      const i = slot(h, f.id);
      if (i < 0) continue;
      const [nx, nz] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
      const down = d[0] * nx + d[2] * nz;
      if (down >= -0.05) continue; // (from behind it, or along it)
      const [half, high, out] = P.pall.lid;
      const t = ((h.x[i] + nx * out - o[0]) * nx + (h.z[i] + nz * out - o[2]) * nz) / down;
      if (t < 0 || t > range || (best && t > best.t)) continue;
      const [x, y, z] = o.map((q, k) => q + d[k] * t);
      const side = (x - h.x[i]) * -nz + (z - h.z[i]) * nx;
      const up = y - h.y[i];
      if (Math.abs(side) > half || up < 0 || up > high) continue;
      if (f.do === 'open' && Math.abs(side) < P.pall.slot[0] && up > P.pall.slot[1] && up < P.pall.slot[2]) continue;
      best = { t, id: f.id, what: 'lid' };
    }
  }
  return best;
}
export const domeOver = (V, x, y, z) => { for (const f of V.orbs ?? V.f.all.values()) if (f.kind === WATCHER && f.dome > 0 && Math.hypot(x - f.at[0], y - f.at[1], z - f.at[2]) < f.R) return f; return null; };

// In a bubble, and whoever did it isn't in there too: nothing gets in from outside, whatever it is (the Groom, Dec 29. Till then the glass gave way if you shot it for long enough). Its heart's only hurt by one of you, in there with it
export function shut(world, V, i, by) {
  const h = world.horde;
  const o = i >= 0 && h.id[i] !== V.boss?.id && domeOver(V, h.x[i], h.y[i] + 0.1, h.z[i]);
  if (!o) return false;
  const p = world.players.get(by);
  return p ? domeOver(V, p.m.x, p.m.y + 0.6, p.m.z) !== o : true;
}

// --- What a hit does (horde.js damageHotdog asks: decks.js h.rules). How much of it counts ---
export function guard(world, V, id, dmg, by, cause) {
  if (cause === 'gone' || cause === 'spent') return dmg;
  const h = world.horde;
  const f = V.f.all.get(id);
  if (shut(world, V, slot(world.horde, id), by)) return 0;
  if (!f) return V.bossGuard ? V.bossGuard(world, V, id, dmg, by, cause) : 0;
  const i = slot(h, id);
  const last = cause === 'gun' && V.f.last?.by === by ? V.f.last : null;
  const crit = Boolean(last?.crit);
  if (f.kind === WATCHER && f.do === 'come') return (V.f.nope = id), 0; // (its glass isn't down yet)
  if (warded(V, f) || (tied(V, f) && cause !== 'gaze') || (f.stall !== undefined && f.still)) { V.f.nope = id; if (f.stall !== undefined) V.wasted = (V.wasted ?? 0) + 1; // (on one of the choir, that's not singing: overheard.js)
    if ((f.rang ?? -9) < world.time - 0.16) (f.rang = world.time), say(world, 'ward', { id }); return 0; }
  if (f.do === 'out') dmg *= 0.08; // (he's not all here yet)
  if (f.shell > 0) {
    f.shell -= dmg;
    if (f.shell > 0) return say(world, 'crack', { id }), 0;
    burstShell(world, V, f, i, by, last?.gun);
    return 0;
  }
  if (f.kind === SPACER && crit && f.hat && h.hp[i] > dmg * 0.5) return offHat(world, V, f), dmg * 0.5;
  if (f.kind === PALLBEARER && cause === 'cast' && f.lid) (f.aside = P.pall.aside), f.do !== 'reel' && doing(f, 'reel', 0.7), say(world, 'aside', { id });
  if (f.kind === SINGER && crit && f.do === 'sing') doing(f, 'reel', P.sing.lose), (f.cd = rnd(world, P.sing.rest)), say(world, 'flat', { id });
  if (f.kind === USHER && cause === 'gun' && !['dodge', 'reel', 'out', 'fire'].includes(f.do) && !f.isle && (f.dodged ?? -9) < world.time - P.usher.dodge[2]) f.jump = true;
  f.sore = world.time;
  return dmg;
}
export function burstShell(world, V, f, i, by, gun) {
  const h = world.horde;
  f.shell = 0;
  doing(f, 'reel', P.reel);
  say(world, 'shell', { id: f.id, x: r1(h.x[i]), y: r1(h.y[i]), z: r1(h.z[i]) });
  boom(world, V, h.x[i], h.y[i], h.z[i], 2.6, { them: 40, by, cause: 'boom', not: f.id });
  if (gun) element(world, V, i, by, gun, true);
}
export function offHat(world, V, f) {
  if (!f.hat || f.do === 'stuck') return;
  f.hat = 0;
  if (f.do !== 'out') doing(f, 'grope', P.frank.grope * (0.8 + 0.5 * world.rand()));
  say(world, 'hat', { id: f.id });
}

// --- Mustard, the concoction and pink champagne. shell: it was a shell that went, and not one of them. True if that's instead of dying ---
export function element(world, V, i, by, what, shell = false) {
  const h = world.horde;
  const kind = h.kind[i];
  const f = V.f.all.get(h.id[i]);
  const at = { id: h.id[i], x: r1(h.x[i]), y: r1(h.y[i]), z: r1(h.z[i]) };
  if (what === 'mustard') {
    if (!f) return kind === KNEELER && turnHotdog(h, [i], by, world.events, world.time, P.mustard) >= 0;
    if (kind === COUPLE) return (f.row = 4), say(world, 'mustard', at), true;
    if (![SPACER, USHER, PALLBEARER].includes(kind)) return false;
    (f.ally = P.mustard), (h.side[i] = by), (h.soak[i] = 2), (h.pois[i] = 1), (h.hp[i] = KINDS[kind].hp), (f.shell = 0), doing(f, 'go');
    say(world, 'mustard', at);
    return true;
  }
  if (what === 'goo') {
    if (V.f.goo.length > 7) V.f.goo.shift();
    V.f.goo.push({ id: ++V.f.n, x: h.x[i], y: groundUnder(h.x[i], h.z[i], h.y[i] + 0.6), z: h.z[i], t: P.goo.t, by });
    say(world, 'goo', at);
  } else {
    say(world, 'cork', at);
    boom(world, V, h.x[i], h.y[i], h.z[i], P.cork.r, { them: P.cork.dmg, by, cause: 'boom', not: h.id[i], throw: 7 });
  }
  void shell;
  return false;
}

// Something's gone off. you, them: what it does to each in the middle of it
export function boom(world, V, x, y, z, r, { you = 0, them = 0, by = null, cause = 'boom', not = 0, throw: far = 0 }) {
  const h = world.horde;
  if (you) for (const p of world.players.values()) {
    const d = Math.hypot(p.m.x - x, p.m.y - y, p.m.z - z);
    if (p.c.down || d > r || domeOver(V, p.m.x, p.m.y + 0.6, p.m.z) !== domeOver(V, x, y + 0.6, z) || rayWall(x, y + 0.9, z, p.m.x - x, p.m.y + 0.9 - y - 0.9, p.m.z - z, d) < d - 0.4) continue;
    if (ouch(world, p, Math.round(you * (1 - 0.5 * (d / r))), x, z, true)) (p.m.vx += ((p.m.x - x) / (d || 1)) * 5), (p.m.vz += ((p.m.z - z) / (d || 1)) * 5);
  }
  if (them) for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.id[i] === not || h.side[i]) continue;
    const d = Math.hypot(h.x[i] - x, (h.y[i] - y) * 0.7, h.z[i] - z);
    if (d > r + KINDS[h.kind[i]].radius) continue;
    damageHotdog(h, i, them * (1 - 0.35 * Math.min(1, d / r)), x, z, 0.8, 0.4 + far * 0.25, world.events, by, cause, world.time);
    const f = V.f.all.get(h.id[i]);
    if (f && h.on[i] && !KINDS[h.kind[i]].boss) (f.kx = ((h.x[i] - x) / (d || 1)) * (4 + far)), (f.kz = ((h.z[i] - z) / (d || 1)) * (4 + far));
  }
}

// --- One of them's dead (decks.js deckEvent) ---
export function killed(world, V, e) {
  const f = V.f.all.get(e.id);
  if (!f) return null;
  V.f.all.delete(e.id);
  if (f.kind === USHER) for (const o of V.f.all.values()) if (o.kind === SPACER && o.boss === f.id && !['stuck', 'out', 'tug'].includes(o.do) && !o.ally) doing(o, 'panic', P.frank.panic * (0.7 + 0.6 * world.rand())), (o.turn = 0);
  if (f.kind === GLUTTON && e.cause !== 'spent') V.f.booms.push({ t: 0.13, x: e.x, y: e.y, z: e.z, by: e.by ?? null, id: e.id }), say(world, 'swell', { id: e.id, x: r1(e.x), y: r1(e.y), z: r1(e.z) });
  if (f.kind === CHAPERONE) unwatched(world, V, f, e);
  if (f.kind === WATCHER) shatter(world, V, f);
  if (f.kind === COUPLE) {
    const o = V.f.all.get(f.other);
    if (o) (o.mad = 1), (o.shell = 0), (o.row = 0), doing(o, 'mad', 1.2), say(world, 'widow', { id: o.id });
  }
  return f;
}
// It goes, whether or not you've been in there. torn: one of the bosses did it (the Groom, Dec 29: “if the bubbles aren't destroyed makes his boss fight very difficult”)
export function burst(world, f, torn = false) {
  const i = slot(world.horde, f.id);
  if (i < 0) return;
  (f.late = !torn), (f.torn = torn);
  damageHotdog(world.horde, i, 1e6, f.at[0], f.at[2] + 1, 0, 0, world.events, null, 'spent', world.time);
  // (now, and not when everybody hears about it: it might have been tidied away by then)
  const V = world.dir.dk;
  if (V?.f.all.delete(f.id)) shatter(world, V, f);
}
// The nearest of them to somewhere, that's still up
export const nearestOrb = (V, x, z) => (V.orbs ?? []).filter((f) => f.dome > 0 && !f.torn).sort((a, b) => Math.hypot(a.at[0] - x, a.at[2] - z) - Math.hypot(b.at[0] - x, b.at[2] - z))[0] ?? null;
function shatter(world, V, f) {
  f.dome = 0;
  say(world, 'glass', { id: f.id, x: r1(f.at[0]), y: r1(f.at[1]), z: r1(f.at[2]) });
  const h = world.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.id[i] === f.id || Math.hypot(h.x[i] - f.at[0], h.y[i] - f.at[1], h.z[i] - f.at[2]) > f.R + 0.6) continue;
    const o = V.f.all.get(h.id[i]);
    // (its heart's gone, and they reel. Or its time was up, and they're straight out of there)
    if (o) (o.hid = 0), (o.cd = 0.3 + 1.6 * world.rand()), f.torn && (o.cd = 0.2 + 0.7 * world.rand()), doing(o, 'reel', f.late ? 0.35 : f.torn ? 0.4 : P.dome.reel); // (torn: one of the bosses did it, and there's no catching them on the hop. Yours to do is the easy way: the Groom, Dec 31, “Vurst bursting a bubble is a difficulty spike”)
    else if (!KINDS[h.kind[i]].own) f.late || ((h.state[i] = 5), (h.t[i] = f.torn ? 0.4 : P.dome.reel));
  }
}
export function dropDome(world, V, [x, y, z], R = P.dome.r, up = P.dome.up) {
  const f = add(world, V, WATCHER, x, y + up, z, { dome: 0, at: [x, y, z], R, up });
  if (f) V.orbs?.push(f), (world.horde.hp[slot(world.horde, f.id)] *= Math.min(1, 0.6 + 0.2 * (R - 3))); // (a small one's heart goes quicker than a big one's)
  if (f) doing(f, 'come', 1.1), say(world, 'dome', { id: f.id, x: r1(x), y: r1(y), z: r1(z) });
  return f;
}

// --- Getting about ---
// Who it's after: the nearest of you; or, once it's got mustard on it, the nearest of them
export function prey(world, V, f, i, up) {
  const h = world.horde;
  if (f.ally) {
    let best = null;
    for (let n = 0; n < h.used; n++) {
      if (!h.on[n] || n === i || h.side[n] || h.kind[n] === SINGER || h.kind[n] === WATCHER) continue;
      const d = Math.hypot(h.x[n] - h.x[i], (h.y[n] - h.y[i]) * 2, h.z[n] - h.z[i]);
      if (d < 26 && (!best || d < best.d)) best = { d, id: 'f' + h.id[n], n, m: { x: h.x[n], y: h.y[n], z: h.z[n], vx: 0, vz: 0 } };
    }
    return best;
  }
  let best = null;
  for (const p of up) {
    const d = Math.hypot(p.m.x - h.x[i], (p.m.y - h.y[i]) * 1.6, p.m.z - h.z[i]) - (f.on === p.id ? 2 : 0);
    if (!best || d < best.d) best = { d, id: p.id, p, m: p.m };
  }
  if (best) (f.on = best.id), (best.d = Math.hypot(best.m.x - h.x[i], best.m.z - h.z[i]));
  return best;
}
const eyes = (h, i, m, from = 1.7, to = 1.2) => clearLine(h.x[i], h.y[i] + from, h.z[i], m.x, m.y + to, m.z);
function hurtIt(world, V, q, dmg, x, z, i) {
  if (q.p) return ouch(world, q.p, dmg, x, z, true);
  const h = world.horde;
  if (h.on[q.n]) damageHotdog(h, q.n, dmg * 5, x, z, 0.4, 0.4, world.events, h.side[i], 'ally', world.time);
  return true;
}
// One step along the way there. Gives how far it is
export function walk(world, h, i, id, m, speed, dt, r = 0.35, brave = false) {
  const [ax, az] = [m.x - h.x[i], m.z - h.z[i]];
  const near = Math.hypot(ax, az);
  let [gx, gz, dist] = [m.x, m.z, near];
  if (near > 3 || Math.abs(m.y - h.y[i]) > 0.9) {
    const s = nextStep(id, h.x[i], h.y[i], h.z[i], m.x, m.y, m.z, String(id).startsWith('spot') ? world.time / 5 : world.time); // (somewhere that doesn't move: the way there needn't be worked out again every second)
    if (s) [gx, gz, dist] = [s.x, s.z, s.dist];
  }
  const [dx, dz] = [gx - h.x[i], gz - h.z[i]];
  const d = Math.hypot(dx, dz) || 1;
  const go = Math.min(d, speed * dt);
  const was = [h.x[i], h.z[i]];
  shift(h, i, (dx / d) * go, (dz / d) * go, r, brave, 1.35);
  // (caught on something: along the side of it, and on round, the same way till it's clear; the other way, if that's no good either)
  const slips = (world.slips ??= new Map());
  const slip = slips.get(h.id[i]);
  if (go > 0.001 && (Math.hypot(h.x[i] - was[0], h.z[i] - was[1]) < go * 0.4 || slip?.to > world.time)) {
    const q = slip && world.time - slip.to < 2 ? slip : { e: h.id[i] % 2 ? 1 : -1, x: dx / d, z: dz / d, to: 0 };
    if (!(slip?.to > world.time)) (q.to = world.time + 0.8 + Math.min(1.2, 1.4 / speed)), (q.x = dx / d), (q.z = dz / d), slips.set(h.id[i], q);
    const at = [h.x[i], h.z[i]];
    shift(h, i, -q.z * go * q.e, q.x * go * q.e, r * 0.8, brave, 1.35);
    if (Math.hypot(h.x[i] - at[0], h.z[i] - at[1]) < go * 0.3) (q.e = -q.e), (q.to = world.time + 1.6), shift(h, i, -q.x * go, -q.z * go, r * 0.8, brave, 1.35);
  }
  return { dist, x: dx / d, z: dz / d };
}
export function face(h, i, x, z, rate, dt) {
  const off = wrap(Math.atan2(-x, -z) - h.yaw[i]);
  h.yaw[i] += Math.max(-rate * dt, Math.min(rate * dt, off));
  return Math.abs(off);
}

// Where you'll be, by the time it gets there: part of the way (how: 0 to 1). So changing your mind's what saves you, and not just walking
const ahead = (q, from, v, how) => { const t = Math.min(0.9, Math.hypot(q.m.x - from[0], q.m.z - from[2]) / v) * how; return [q.m.x + (q.m.vx ?? 0) * t, q.m.y, q.m.z + (q.m.vz ?? 0) * t]; };
// --- What they throw. k: 6 a Well-wisher's (it wanders); 0 an Usher's bolt, 1 a Pallbearer's, 2 a bouquet, 3 one of the Couple's, 4 what Ghrill sings, 5 one that's on your side ---
export function fire(world, V, k, from, to, v, dmg, by, off = 0) {
  const d = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const flat = Math.hypot(d[0], d[2]) || 1;
  let vel;
  const lob = k === 2 || k === 3 || k === 7;
  if (lob) { const t = Math.max(0.55, Math.min(1.5, flat / v)); vel = [d[0] / t, d[1] / t + 0.5 * 12 * t, d[2] / t]; }
  else { const l = Math.hypot(...d) || 1; const [c, s] = [Math.cos(off), Math.sin(off)]; vel = [((d[0] * c - d[2] * s) / l) * v, (d[1] / l) * v, ((d[0] * s + d[2] * c) / l) * v]; }
  const b = { id: ++V.f.n, k, p: [...from], v: vel, t: lob ? 3 : 3.2, age: 0, dmg, by, out: domeOver(V, ...from)?.id ?? 0 };
  V.f.shots.push(b);
  say(world, 'bolt', { b: b.id, n: k, by, from: from.map(r2), v: vel.map(r2) });
  return b;
}
// (one of a Well-wisher's. The same sum at both ends: foesview.js)
export function wander(v, id, age, dt) {
  const l = Math.hypot(v[0], v[2]) || 1;
  const a = 11 * Math.sin(id * 2.4 + age * 6.5) * dt;
  (v[0] += (-v[2] / l) * a), (v[2] += (v[0] / l) * a), (v[1] += 3.2 * Math.cos(id * 1.7 + age * 8) * dt);
}
function stepShots(world, V, dt) {
  const h = world.horde;
  for (const b of V.f.shots) {
    b.t -= dt;
    if (b.land) { if ((b.land -= dt) <= 0) (b.t = 0), say(world, 'bang', { b: b.id, n: 2, x: r1(b.p[0]), y: r1(b.p[1]), z: r1(b.p[2]) }), boom(world, V, ...b.p, P.bud.r, { you: P.bud.dmg }); else b.t = 1; continue; }
    const was = [...b.p];
    const lob = b.k === 2 || b.k === 3 || b.k === 7;
    if (lob) b.v[1] -= 12 * dt;
    if (b.k === 6) wander(b.v, b.id, (b.age += dt), dt);
    for (let k = 0; k < 3; k++) b.p[k] += b.v[k] * dt;
    const step = Math.hypot(...b.v) * dt;
    const wall = step > 0 ? rayWall(...was, ...b.v, step) : 1;
    const inside = domeOver(V, ...b.p);
    const kept = b.out && !inside && V.orbs?.some((q) => q.id === b.out && q.dome > 0);
    if (wall < step || (inside && inside.id !== b.out) || kept || (b.t <= 0 && lob)) {
      const at = wall < step ? was.map((q, k) => q + (b.v[k] / (step / dt)) * wall) : was;
      if (b.k === 2 && wall < step) { (b.p = [at[0], at[1] + 0.05, at[2]]), (b.land = P.bud.fuse), say(world, 'bud', { b: b.id, x: r1(at[0]), y: r1(at[1]), z: r1(at[2]) }); continue; }
      b.t = 0;
      say(world, 'bang', { b: b.id, n: b.k, x: r1(at[0]), y: r1(at[1]), z: r1(at[2]) });
      if (b.k === 3) boom(world, V, ...at, P.ball.r, { you: b.dmg });
      if (b.k === 7) alight(world, V, at);
      if (b.k === 6) boom(world, V, ...at, RITES.wisher.r, { you: b.dmg, them: 60, not: b.by });
      continue;
    }
    if (b.k === 5) {
      for (let i = 0; i < h.used && b.t > 0; i++) if (h.on[i] && !h.side[i] && h.id[i] !== b.by && Math.hypot(h.x[i] - b.p[0], h.z[i] - b.p[2]) < KINDS[h.kind[i]].radius + 0.3 && b.p[1] > h.y[i] && b.p[1] < h.y[i] + KINDS[h.kind[i]].height) (b.t = 0), damageHotdog(h, i, 45, was[0], was[2], 0.4, 0.3, world.events, b.for, 'ally', world.time), say(world, 'bang', { b: b.id, n: 5, x: r1(b.p[0]), y: r1(b.p[1]), z: r1(b.p[2]) });
      continue;
    }
    for (const p of world.players.values()) {
      if (b.t <= 0 || p.c.down || p.c.cloak > 0 || Math.hypot(b.p[0] - p.m.x, (b.p[1] - p.m.y - 0.95) * 0.55, b.p[2] - p.m.z) > (b.k === 3 || b.k === 6 ? 0.8 : b.k === 8 ? 0.6 : 0.52)) continue;
      b.t = 0;
      say(world, 'bang', { b: b.id, n: b.k, p: p.id, x: r1(b.p[0]), y: r1(b.p[1]), z: r1(b.p[2]) });
      if (b.k === 3) boom(world, V, ...b.p, P.ball.r, { you: b.dmg });
      else if (b.k === 6) boom(world, V, ...b.p, RITES.wisher.r, { you: b.dmg, them: 60, not: b.by });
      else ouch(world, p, b.dmg, was[0], was[2], true), b.k === 7 && alight(world, V, [p.m.x, p.m.y, p.m.z]);
    }
  }
  V.f.shots = V.f.shots.filter((b) => b.t > 0);
}

// --- Every tick ---
export function stepFoes(world, V, dt, up) {
  const h = world.horde;
  const F = V.f;
  V.orbs = [...F.all.values()].filter((f) => f.kind === WATCHER);
  for (const o of V.orbs) heart(world, o, dt, up);
  F.aim = new Map(), (F.maul = new Map()), (F.tug = 0), (F.taken = new Set());
  for (const f of F.all.values()) if (f.spotN >= 0) F.taken.add(f.spotN);
  for (const f of F.all.values()) if (f.on && ['aim', 'fire', 'sing', 'open'].includes(f.do)) { const key = (f.kind === SINGER ? 's' : f.kind === WISHER ? 'r' : 'u') + f.on; F.aim.set(key, (F.aim.get(key) ?? 0) + 1); } else if (f.on && f.kind === SPACER && ['wind', 'hit'].includes(f.do)) F.maul.set(f.on, (F.maul.get(f.on) ?? 0) + 1);
  for (const f of [...F.all.values()]) {
    const i = slot(h, f.id);
    if (i < 0) { F.all.delete(f.id); continue; }
    (h.frozen[i] = 0), (h.kx[i] = h.kz[i] = 0), (h.state[i] = CHASING);
    f.t -= dt, (f.cd -= dt);
    if (f.aside > 0) f.aside -= dt;
    if (f.ally) {
      h.pois[i] = 1;
      if ((f.ally -= dt) <= 0) { damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'spent', world.time); continue; }
    }
    // (shoved into something by the rest of them: back where it last was)
    if (f.kind !== SINGER && f.kind !== WATCHER) {
      if (solidAt(h.x[i], h.y[i] + 0.8, h.z[i])) [h.x[i], h.y[i], h.z[i]] = f.ok;
      else f.ok = [h.x[i], h.y[i], h.z[i]];
      if (f.kx || f.kz) { shift(h, i, f.kx * dt, f.kz * dt, 0.3, true), (f.kx *= Math.exp(-5 * dt)), (f.kz *= Math.exp(-5 * dt)); if (Math.abs(f.kx) + Math.abs(f.kz) < 0.2) f.kx = f.kz = 0; }
      if (f.do !== 'stuck') settle(h, i, dt);
      if (h.y[i] < -5) { say(world, 'lost', { id: f.id, kind: f.kind, x: r1(h.x[i]), y: r1(h.y[i]), z: r1(h.z[i]), over: 1 }), F.all.delete(f.id), removeHotdog(h, i); (V.over_ = (V.over_ ?? 0) + 1); if (f.kind === USHER) killed(world, V, { id: f.id }); continue; }
    }
    if (f.do === 'out') { if (f.t <= 0) doing(f, 'go'); continue; }
    if (f.do === 'reel') { if (f.t <= 0) doing(f, f.kind === COUPLE && f.mad ? 'mad' : 'go', f.mad ? 0 : 0), (f.cd = Math.max(f.cd, 0.4)); continue; }
    // (in a bubble: they wait, till there's one of you in there with them, and a moment longer; and they don't come out of it)
    const o = f.hid ? V.orbs.find((q) => q.id === f.hid) : null; // (it might not be all there yet)
    if (f.hid && !o) f.hid = 0;
    if (o) {
      if (!o.awake || !o.in_.length) { if (!['go', 'watch'].includes(f.do)) doing(f, 'go'); f.cd = 0.05 + 0.4 * f.some; continue; }
    }
    if (f.stroll && strolling(world, V, f, i, dt, up)) continue;
    if (f.stall !== undefined) continue; // (Ghrill's choir: concert.js)
    const q = f.kind === WATCHER ? null : prey(world, V, f, i, o ? o.in_ : up);
    ({ [SPACER]: frank, [USHER]: usher, [PALLBEARER]: pall, [GLUTTON]: glut, [SINGER]: sing, [WATCHER]: watch, [COUPLE]: pair, [CHAPERONE]: chaperoneStep, [CANDLE]: candle, [WISHER]: wisher })[f.kind](world, V, f, i, dt, q, up);
    if (o) { const [x, z] = [h.x[i] - o.at[0], h.z[i] - o.at[2]]; const d = Math.hypot(x, z); if (d > o.R - 0.7) (h.x[i] -= (x / d) * (d - o.R + 0.7)), (h.z[i] -= (z / d) * (d - o.R + 0.7)); }
  }
  stepShots(world, V, dt);
  stepRites(world, V, dt);
  for (const b of F.booms) if ((b.t -= dt) <= 0) (b.done = true), say(world, 'gluttonous', { id: b.id, x: r1(b.x), y: r1(b.y), z: r1(b.z) }), boom(world, V, b.x, b.y, b.z, P.glut.r, { them: P.glut.them, by: b.by }), boom(world, V, b.x, b.y, b.z, P.glut.near2, { you: P.glut.you });
  F.booms = F.booms.filter((b) => !b.done);
  for (const g of F.goo) {
    g.t -= dt;
    for (let i = 0; i < h.used; i++) if (h.on[i] && !h.side[i] && Math.hypot(h.x[i] - g.x, h.z[i] - g.z) < P.goo.r && Math.abs(h.y[i] - g.y) < 1.2) {
      const boss = KINDS[h.kind[i]].hp > 500;
      if (damageHotdog(h, i, P.goo.dps * (boss ? 0.3 : 1) * dt, h.x[i], h.z[i] + 0.01, 0, 0, world.events, g.by, 'goo', world.time)) say(world, 'melt', { id: h.id[i] });
    }
  }
  F.goo = F.goo.filter((g) => g.t > 0);
}

// Who's in a bubble with them: and once there's been somebody for a moment, they know about it
function heart(world, f, dt, up) {
  f.in_ = f.dome > 0 ? up.filter((p) => Math.hypot(p.m.x - f.at[0], p.m.y + 0.6 - f.at[1], p.m.z - f.at[2]) < f.R) : [];
  f.since = f.in_.length ? (f.since ?? 0) + dt : Math.max(0, (f.since ?? 0) - 2 * dt);
  f.awake = f.in_.length > 0 && f.since > P.dome.wake;
}
// Walking, not running, in to the middle of it, where you are (his). It stops for a shot at you, and it's had enough of walking once it's been hit, or you're close
function strolling(world, V, f, i, dt, up) {
  const h = world.horde;
  const q = prey(world, V, f, i, up);
  if (!q) return true;
  if (f.sore || f.ally || q.d < 9 || (f.strolled = (f.strolled ?? 0) + dt) > 34) return (f.stroll = 0), false;
  if (f.do !== 'go' || (f.kind !== GLUTTON && f.cd < -0.7 && q.d < 32)) return false;
  if (f.kind === GLUTTON) return false;
  const s = walk(world, h, i, q.id, q.m, 1.25, dt, 0.4);
  face(h, i, s.x, s.z, 4, dt);
  return true;
}

// --- Each of them ---
function frank(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = P.frank;
  const speed = C.run[0] + (C.run[1] - C.run[0]) * f.some;
  const go = (what, t) => doing(f, what, t);
  if (f.do === 'stuck') {
    // (up against the module, by his suit: off his feet, and flat on it)
    const [x, y, z] = f.stuck;
    const k = Math.min(1, dt * 3.2);
    (h.x[i] += (x - h.x[i]) * k), (h.y[i] += (y - h.y[i]) * k), (h.z[i] += (z - h.z[i]) * k), (h.vy[i] = 0), (f.ok = [h.x[i], h.y[i], h.z[i]]);
    h.yaw[i] += wrap(Math.PI - h.yaw[i]) * k;
    return;
  }
  if (f.do === 'trip') { if (f.t <= 0) go('go'); return void (f.t > C.down - 0.35 && shift(h, i, -Math.sin(h.yaw[i]) * speed * 0.8 * dt, -Math.cos(h.yaw[i]) * speed * 0.8 * dt, 0.3)); }
  if (f.do === 'grope') {
    // (round and round on his hands and knees; and then it's on back to front)
    h.yaw[i] += f.way * 1.5 * dt;
    shift(h, i, -Math.sin(h.yaw[i]) * 0.5 * dt, -Math.cos(h.yaw[i]) * 0.5 * dt, 0.3);
    if (f.t <= 0) go('go'), (f.back = 1), !V.bare && (f.hat = 2);
    return;
  }
  if (f.do === 'panic') {
    if ((f.turn -= dt) <= 0) (f.turn = 0.3 + 0.7 * world.rand()), (f.dir = (f.dir ?? h.yaw[i]) + (world.rand() - 0.5) * 3.4);
    face(h, i, -Math.sin(f.dir), -Math.cos(f.dir), 9, dt);
    const [a, b] = shift(h, i, -Math.sin(h.yaw[i]) * speed * 1.25 * dt, -Math.cos(h.yaw[i]) * speed * 1.25 * dt, 0.3, true);
    if (!a || !b) f.turn = 0;
    if (f.t <= 0) go('go'), (f.boss = 0);
    return;
  }
  if (f.do === 'wind') { if (q) face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 8, dt); if (f.t <= 0) { if (q && q.d < C.near + 0.6 && Math.abs(q.m.y - h.y[i]) < 1.3) hurtIt(world, V, q, C.dmg, h.x[i], h.z[i], i); go('hit', 0.5); } return; }
  if (f.do === 'hit') { if (f.t <= 0) go('go'), (f.cd = C.again); return; }
  // the plug, if there's one to pull; it's what some of them have come for
  const plug = !f.ally && V.plug && f.plug ? V.plug : null;
  if (f.do === 'tug') { if (!plug) return go('go'); face(h, i, plug.x - h.x[i], plug.z - h.z[i], 9, dt); V.f.tug++; return; }
  if (!plug && !q) return;
  const m = plug ? { x: plug.x + (f.some - 0.5) * 1.6, y: plug.y, z: plug.z + 0.85 } : q.m;
  const id = plug ? 'plug' : q.id;
  const d = Math.hypot(m.x - h.x[i], m.z - h.z[i]);
  if (plug && d < C.tug && Math.abs(m.y - h.y[i]) < 0.8) return go('tug'), say(world, 'tug', { id: f.id });
  if (!plug && d < C.near && Math.abs(m.y - h.y[i]) < 1.2) {
    if (d < 1.2) shift(h, i, ((h.x[i] - m.x) / (d || 1)) * 2.4 * dt, ((h.z[i] - m.z) / (d || 1)) * 2.4 * dt, 0.3); // (not right up against you: you'd be looking at the inside of his helmet)
    face(h, i, m.x - h.x[i], m.z - h.z[i], 8, dt);
    if (f.cd <= 0 && (V.f.maul.get(q.id) ?? 0) < C.at) V.f.maul.set(q.id, (V.f.maul.get(q.id) ?? 0) + 1), go('wind', C.wind);
    return;
  }
  // (weaving about; all over the place, if it's on back to front; and down he goes, every so often)
  if ((f.fall ??= rnd(world, C.trip)) - dt <= 0 && d > 3) return (f.fall = rnd(world, C.trip)), go('trip', C.down), say(world, 'trip', { id: f.id });
  f.fall -= dt;
  const s = walk(world, h, i, id, m, speed * (f.back ? 0.8 : 1), dt, 0.3);
  const sway = Math.sin(world.time * (f.back ? 2.2 : 3.1) + f.some * 20) * (f.back ? 0.9 : 0.35);
  if (d > 2.5) shift(h, i, -s.z * sway * 2 * dt, s.x * sway * 2 * dt, 0.3);
  face(h, i, s.x - s.z * sway * 0.5, s.z + s.x * sway * 0.5, 8, dt);
}

function usher(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = P.usher;
  const kind = f.ally ? 5 : 0;
  if (!q) return;
  const see = eyes(h, i, q.m, 1.9);
  if (f.jump && !f.ally) {
    f.jump = false, (f.dodged = world.time);
    if (world.rand() < 0.75) f.way = -f.way;
    doing(f, 'dodge', C.dodge[1]), say(world, 'dodge', { id: f.id });
  }
  if (f.do === 'dodge') {
    const [x, z] = [(q.m.x - h.x[i]) / (q.d || 1), (q.m.z - h.z[i]) / (q.d || 1)];
    const [a, b] = shift(h, i, -z * f.way * C.dodge[0] * dt, x * f.way * C.dodge[0] * dt, 0.35);
    if (!a && !b) f.t = 0;
    face(h, i, x, z, 8, dt);
    if (f.t <= 0) doing(f, 'go'), (f.spot = null), (f.cd = Math.min(f.cd, 0.5));
    return;
  }
  if (f.do === 'aim') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 6, dt);
    if (f.t <= 0) (f.left = C.burst), doing(f, 'fire', 0);
    return;
  }
  if (f.do === 'fire') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 4, dt);
    if (f.t > 0) return;
    if (f.left-- <= 0) return void (doing(f, 'duck', rnd(world, C.rest)), (f.cd = f.t));
    const [s, c] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
    const from = [h.x[i] + s * 0.95 - c * 0.25, h.y[i] + 1.62, h.z[i] + c * 0.95 + s * 0.25];
    const to = ahead(q, from, C.v, C.lead * (0.6 + 0.8 * world.rand()));
    (to[0] += (world.rand() - 0.5) * 0.7), (to[1] += 1.05), (to[2] += (world.rand() - 0.5) * 0.7);
    const b = fire(world, V, kind, from, to, C.v, C.dmg, f.id);
    if (kind === 5) b.for = h.side[i];
    f.t = C.gap;
    return;
  }
  if (f.do === 'lob') { face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 6, dt); if (f.t <= 0) fire(world, V, 2, [h.x[i], h.y[i] + 2.3, h.z[i]], [q.m.x, q.m.y + 0.1, q.m.z], 11, 0, f.id), doing(f, 'duck', 1.4), (f.cd = 1.4); return; }
  // somewhere to do it from: a fair way off you, with something in front of it. Close, if you're hurt; and further off, if it is
  const hurt = q.p && q.p.c.hp < q.p.c.maxHp * 0.4;
  const weak = h.hp[i] < KINDS[USHER].hp * C.weak;
  const want = weak ? 19 : hurt ? 6 : C.want;
  if (f.perch) (f.spot = f.perch), (f.spotN = -1), (f.spotT = 9); // (up on a roof: it stops there)
  else if (f.isle) { if (!f.spot || (f.spotT = (f.spotT ?? 0) - dt) <= 0) { const S = ISLES[f.isle - 1].spots; (f.spotT = 2.5 + 3 * world.rand()), (f.spot = S[Math.floor(world.rand() * S.length)]), (f.spotN = -1); } }
  else if (!f.spot || (f.spotT -= dt) <= 0 || Math.hypot(f.spot[0] - q.m.x, f.spot[2] - q.m.z) < 3.4) {
    f.spotT = 3 + 3 * world.rand();
    let best = null;
    for (const [n, s] of SPOTS.entries()) {
      const d = Math.hypot(s[0] - q.m.x, s[2] - q.m.z);
      if (d > 28 || d < 3.5) continue;
      const taken = n !== f.spotN && V.f.taken.has(n);
      const covered = rayWall(s[0], s[1] + 0.7, s[2], q.m.x - s[0], q.m.y - s[1] + 0.2, q.m.z - s[2], d) < Math.min(2.4, d);
      const score = Math.abs(d - want) + 0.45 * Math.hypot(s[0] - h.x[i], (s[1] - h.y[i]) * 3, s[2] - h.z[i]) + (covered ? 0 : 7) + (taken ? 14 : 0) + 3 * world.rand();
      if (!best || score < best.score) best = { score, s, n };
    }
    if (best) (f.spot = best.s), (f.spotN = best.n);
  }
  // (behind a wall of lids: there, and nowhere else)
  const post = postOf(V, f);
  if (post) f.spot = post, (f.spotN = 1000 + f.id);
  else if (f.spotN >= 1000) f.spot = null;
  const s = f.spot;
  const far = s ? Math.hypot(s[0] - h.x[i], s[2] - h.z[i]) : 0;
  // (sat behind something for too long: it'll come over the top)
  if (q.p) { const still = f.camp && Math.hypot(q.m.x - f.camp[0], q.m.z - f.camp[1]) < 2.6; if (!still) f.camp = [q.m.x, q.m.z, 0]; else if ((f.camp[2] += dt) > C.camp && !see && q.d < 24 && f.cd <= 0) return (f.camp = null), doing(f, 'lob', 0.7), void say(world, 'lob', { id: f.id }); }
  if (f.cd <= 0 && see && q.d < 34 && (far < 1.2 || q.d < 9 || f.cd < -0.7) && ((V.f.aim.get('u' + q.id) ?? 0) < C.at + (f.camp?.[2] > C.still ? 2 : 0) || f.ally)) return V.f.aim.set('u' + q.id, (V.f.aim.get('u' + q.id) ?? 0) + 1), doing(f, 'aim', C.wind), void say(world, 'aim', { id: f.id });
  // (it's all taller than they are: so out past the end of it, whichever end you can be seen from, and back when it's done)
  if (f.cd > 0 || see || !s || f.perch || f.isle || !(f.spotN >= 0 && f.spotN < SPOTS.length)) f.peek = f.cd > 0 ? null : f.peek;
  else if (far < 1.2 || f.peek) {
    const n = f.spotN - (f.spotN % 4);
    f.peek ??= [n + 2, n + 3].map((k) => SPOTS[k]).filter((p) => clearLine(p[0], p[1] + 1.9, p[2], q.m.x, q.m.y + 1.2, q.m.z)).sort((a, b) => Math.hypot(a[0] - h.x[i], a[2] - h.z[i]) - Math.hypot(b[0] - h.x[i], b[2] - h.z[i]))[0] ?? null;
    if (f.peek) {
      if (f.do === 'duck') doing(f, 'go');
      const w = walk(world, h, i, 'peek' + f.id, { x: f.peek[0], y: f.peek[1], z: f.peek[2] }, C.run * 0.8, dt);
      return void face(h, i, w.x, w.z, 7, dt);
    }
  }
  if (s && far > 0.5) {
    if (f.do === 'duck') doing(f, 'go');
    const w = walk(world, h, i, 'spot' + f.spotN, { x: s[0], y: s[1], z: s[2] }, (hurt ? C.push : C.run) * (f.led ? 1.05 : 1), dt);
    face(h, i, q.d < 16 && see ? q.m.x - h.x[i] : w.x, q.d < 16 && see ? q.m.z - h.z[i] : w.z, 7, dt);
  } else { face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 5, dt); if (f.do !== 'duck' && f.cd > 0.2) doing(f, 'duck', f.cd); if (f.cd <= -1.6) f.spot = null; }
}

function pall(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = P.pall;
  if (!q) return;
  const post = f.lid && !f.ally ? postOf(V, f) : null;
  const off = post ? Math.abs(wrap(Math.atan2(-(q.m.x - h.x[i]), -(q.m.z - h.z[i])) - (h.yaw[i] += Math.max(-2 * dt, Math.min(2 * dt, wrap(post[3] - h.yaw[i])))))) : face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], f.do === 'open' ? C.turn * 0.6 : C.turn, dt);
  const [s, c] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
  if (post && f.do !== 'bash') { const [x, z] = [post[0] - h.x[i], post[2] - h.z[i]]; const d = Math.hypot(x, z); if (d > 1.2) walk(world, h, i, 'post' + f.id, { x: post[0], y: post[1], z: post[2] }, 3.6, dt, 0.3); /* (round whatever's in the way) */ else if (d > 0.04) shift(h, i, (x / d) * Math.min(d, 3 * dt), (z / d) * Math.min(d, 3 * dt), 0.3, false, 1.35); }
  if (f.do === 'open') {
    if (!f.shot && f.t < 0.45) (f.shot = 1), [-0.05, 0.05].forEach((o) => { const b = fire(world, V, f.ally ? 5 : 1, [h.x[i] + s * 1, h.y[i] + 1.6, h.z[i] + c * 1], [q.m.x, q.m.y + 1, q.m.z], C.v, C.dmg, f.id, o); if (f.ally) b.for = h.side[i]; });
    if (f.t <= 0) doing(f, 'go'), (f.cd = rnd(world, C.look));
    return;
  }
  if (f.do === 'bash') {
    if (!f.hit && f.t < 0.35) {
      f.hit = 1;
      if (q.d < C.bash[0] + 0.5 && off < 0.7 && Math.abs(q.m.y - h.y[i]) < 1.3 && hurtIt(world, V, q, C.bash[2], h.x[i], h.z[i], i) && q.p) (q.m.vx += s * C.bash[3]), (q.m.vz += c * C.bash[3]), (q.m.vy = Math.max(q.m.vy, 2.6)), (q.m.g = 0);
      say(world, 'bash', { id: f.id });
    } else if (!f.hit) shift(h, i, s * 2.5 * dt, c * 2.5 * dt, 0.45);
    if (f.t <= 0) doing(f, 'go'), (f.cd = Math.max(f.cd, 0.9));
    return;
  }
  if (q.d < C.bash[0] && off < 0.6 && f.cd <= 0.6) return (f.hit = 0), doing(f, 'bash', C.bash[1] + 0.35), void say(world, 'windup', { id: f.id });
  if (f.lid && f.cd <= 0 && q.d > 4 && q.d < 26 && off < 0.35 && !(f.aside > 0) && eyes(h, i, q.m) && ((V.f.aim.get('u' + q.id) ?? 0) < P.usher.at + 1)) return (f.shot = 0), doing(f, 'open', C.open), void say(world, 'slot', { id: f.id });
  if (post) return;
  if (off < 1.2 && q.d > 1.7) walk(world, h, i, q.id, q.m, C.run * (f.lid ? 1 : 1.35), dt, 0.45);
}

function glut(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = P.glut;
  if (f.do === 'swell') { if (f.t <= 0) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, world.events, null, 'boom', world.time); return; }
  if (!q) return;
  if (q.d < C.near && Math.abs(q.m.y - h.y[i]) < 1.3) return doing(f, 'swell', C.swell), void say(world, 'full', { id: f.id });
  const was = [h.x[i], h.y[i], h.z[i]];
  const s = walk(world, h, i, q.id, q.m, C.run, dt, 0.5);
  // (it doesn't follow you into a bubble: there'd be no getting away from it)
  if (domeOver(V, h.x[i], h.y[i] + 0.6, h.z[i]) && !domeOver(V, was[0], was[1] + 0.6, was[2])) [h.x[i], h.y[i], h.z[i]] = was;
  face(h, i, s.x, s.z, 3, dt);
}

function sing(world, V, f, i, dt, q, up) {
  const h = world.horde;
  const C = P.sing;
  const eye = [h.x[i], h.y[i] + 1.62, h.z[i]];
  const sees = (p) => Math.hypot(p.m.x - eye[0], p.m.z - eye[2]) < C.range && clearLine(...eye, p.m.x, p.m.y + 1.3, p.m.z) && !domeOver(V, p.m.x, p.m.y + 1, p.m.z);
  if (f.do === 'rise') { h.y[i] = f.top - 2.6 * Math.max(0, f.t / 1.2); if (f.t <= 0) (h.y[i] = f.top), doing(f, 'go'), (f.cd = 1); return; }
  if (f.do === 'sing') {
    const p = world.players.get(f.on);
    if (!p || p.c.down) return doing(f, 'go'), void (f.cd = 1);
    face(h, i, p.m.x - h.x[i], p.m.z - h.z[i], 4, dt);
    // (get behind something and it waits, a moment; and then it's lost you)
    if (!sees(p)) { f.t += dt * 0.6; if ((f.lost = (f.lost ?? 0) + dt) > 1.3) doing(f, 'go'), (f.cd = 0.8 + world.rand()); return; }
    f.lost = 0;
    if (f.t > 0) return;
    say(world, 'note', { b: 0, id: f.id, p: p.id, hit: 1, from: eye.map(r2) });
    ouch(world, p, C.dmg, h.x[i], h.z[i], true);
    doing(f, 'rest', 0.6), (f.cd = rnd(world, C.rest));
    return;
  }
  if (f.do === 'rest') { if (f.t <= 0) doing(f, 'go'); return; }
  void q;
  const can = up.filter((p) => (V.f.aim.get('s' + p.id) ?? 0) < C.at && sees(p)).sort((a, b) => Math.hypot(a.m.x - eye[0], a.m.z - eye[2]) - Math.hypot(b.m.x - eye[0], b.m.z - eye[2]));
  const p = can[Math.floor(f.some * can.length)] ?? can[0];
  if (p) face(h, i, p.m.x - h.x[i], p.m.z - h.z[i], 3, dt);
  if (f.cd > 0 || !p) return;
  (f.on = p.id), (f.lost = 0), (f.some = world.rand());
  V.f.aim.set('s' + p.id, 1), doing(f, 'sing', C.rise), say(world, 'sing', { id: f.id, p: p.id });
}
export function addSinger(world, V) {
  const free = WRECKS.map((o, n) => [o, n]).filter(([, n]) => ![...V.f.all.values()].some((f) => f.wreck === n) && (V.wrecks ?? [0, 1, 2, 3]).includes(n));
  if (!free.length) return null;
  const [o, n] = free[Math.floor(world.rand() * free.length)];
  const f = add(world, V, SINGER, (o[0] + o[1]) / 2, o[4] - 2.6, Z((o[2] + o[3]) / 2), { wreck: n, top: o[4] });
  if (f) doing(f, 'rise', 1.2), say(world, 'perch', { id: f.id, x: r1((o[0] + o[1]) / 2), z: r1(Z(o[2])) });
  return f;
}

function watch(world, V, f, i, dt, _, up) {
  const h = world.horde;
  (h.x[i] = f.at[0]), (h.z[i] = f.at[2]), (h.y[i] = f.at[1] + f.up + 0.12 * Math.sin(world.time * 1.7 + f.id));
  if (f.do === 'come') { if (f.t <= 0) (f.dome = 1), doing(f, 'go'); return; }
  h.yaw[i] += 0.7 * dt;
  const p = f.in_?.[0];
  if (p) face(h, i, p.m.x - h.x[i], p.m.z - h.z[i], 5, dt);
}

// The two of them: side by side, an arm's length apart, and hand in hand. One of them (`lead`) decides for both
export function addPair(world, V, [x, y, z]) {
  const a = add(world, V, COUPLE, x - 1, y, z, { her: 0, shell: P.pair.shell, lead: 1 });
  const b = add(world, V, COUPLE, x + 1, y, z, { her: 1, shell: P.pair.shell });
  if (!a || !b) return null;
  (a.other = b.id), (b.other = a.id);
  for (const f of [a, b]) doing(f, 'out', 1);
  say(world, 'couple', { id: a.id });
  return [a, b];
}
function pair(world, V, f, i, dt, q) {
  const h = world.horde;
  const C = P.pair;
  if (!q) return;
  const o = f.mad ? null : V.f.all.get(f.other);
  const j = o ? slot(h, o.id) : -1;
  // (they've had words)
  if (f.row > 0) {
    f.row -= dt;
    if (j >= 0) { face(h, i, h.x[j] - h.x[i], h.z[j] - h.z[i], 7, dt); if (f.cd <= 0) (f.cd = 0.7), say(world, 'slap', { id: f.id }), damageHotdog(h, j, 45, h.x[i], h.z[i], 0, 0, world.events, null, 'ally', world.time), (o.row = Math.max(o.row ?? 0, 0.8)); }
    return;
  }
  const hit = () => {
    // (whoever's in front of either of them, or between the two)
    for (const p of world.players.values()) {
      if (p.c.down || f.hits?.has(p.id) || Math.abs(p.m.y - h.y[i]) > 1.5) continue;
      const d = Math.hypot(p.m.x - h.x[i], p.m.z - h.z[i]);
      const mid = j >= 0 ? Math.hypot(p.m.x - (h.x[i] + h.x[j]) / 2, p.m.z - (h.z[i] + h.z[j]) / 2) : 9;
      if (d > 1.35 && mid > 1.1) continue;
      (f.hits ??= new Set()).add(p.id), o && (o.hits ??= new Set()).add(p.id);
      if (ouch(world, p, C.dmg, h.x[i], h.z[i], true) && !p.c.down) (p.m.vx += -Math.sin(h.yaw[i]) * C.shove), (p.m.vz += -Math.cos(h.yaw[i]) * C.shove), (p.m.vy = Math.max(p.m.vy, 3.4)), (p.m.g = 0);
    }
  };
  const lead = f.mad || f.lead || j < 0 || o.row > 0;
  if (!lead) {
    // (whatever the other one's doing, beside it)
    if (o.do === 'reel' || o.do === 'out') return;
    const [s, c] = [-Math.sin(h.yaw[j]), -Math.cos(h.yaw[j])];
    const [tx, tz] = [h.x[j] - c * -C.apart * 2, h.z[j] + s * -C.apart * 2];
    const d = Math.hypot(tx - h.x[i], tz - h.z[i]);
    if (d > 6) walk(world, h, i, 'pair' + o.id, { x: h.x[j], y: h.y[j], z: h.z[j] }, C.run * 1.5, dt, 0.5);
    else if (d > 0.05) { const go = Math.min(d, (o.do === 'rush' ? C.rush * 1.15 : C.run * 1.6) * dt); shift(h, i, ((tx - h.x[i]) / d) * go, ((tz - h.z[i]) / d) * go, 0.45); }
    if (f.do !== 'lob') face(h, i, -Math.sin(h.yaw[j]), -Math.cos(h.yaw[j]), 6, dt);
    if (['wind', 'rush', 'rest'].includes(o.do)) { if (f.do !== o.do) doing(f, o.do, o.t), (f.hits = null); if (o.do === 'rush') hit(); return; }
    if (['wind', 'rush', 'rest'].includes(f.do)) doing(f, 'go');
    return bombs();
  }
  function bombs() {
    if (f.do === 'lob') { face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 5, dt); if (f.t <= 0) fire(world, V, 3, [h.x[i], h.y[i] + 2.7, h.z[i]], [q.m.x + (q.m.vx ?? 0) * 0.35, q.m.y + 0.2, q.m.z + (q.m.vz ?? 0) * 0.35], 13, C.ball, f.id), doing(f, 'go'), (f.lobbed = world.time); return; }
    if (world.time - (f.lobbed ?? 0) > C.lob[0] && q.d > 5) doing(f, 'lob', C.lob[1]), say(world, 'lob', { id: f.id });
  }
  if (f.do === 'wind') { face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 3, dt); if (f.t <= 0) doing(f, 'rush', C.long * (f.mad ? 1.15 : 1)), (f.hits = null), o && (o.hits = null), say(world, 'rush', { id: f.id }); return; }
  if (f.do === 'rush') {
    face(h, i, q.m.x - h.x[i], q.m.z - h.z[i], 0.9, dt);
    const [a, b] = shift(h, i, -Math.sin(h.yaw[i]) * C.rush * dt, -Math.cos(h.yaw[i]) * C.rush * dt, 0.55);
    hit();
    if (f.t <= 0 || (!a && !b)) doing(f, 'rest', f.mad ? 0.7 : C.rest);
    return;
  }
  if (f.do === 'rest') { if (f.t <= 0) doing(f, f.mad ? 'mad' : 'go'), (f.cd = f.mad ? 0.5 : 2.2); return; }
  if (f.mad && f.do === 'mad' && f.t > 0) return;
  if (f.cd <= 0 && q.d < 9.5 && Math.abs(q.m.y - h.y[i]) < 0.8 && eyes(h, i, q.m, 1.2, 0.9)) return doing(f, 'wind', C.wind * (f.mad ? 0.6 : 1)), void say(world, 'windup', { id: f.id });
  if (!f.mad && !f.lead) bombs();
  const s = q.d > 1.9 ? walk(world, h, i, q.id, q.m, f.mad ? C.mad : C.run, dt, 0.5) : { x: q.m.x - h.x[i], z: q.m.z - h.z[i] };
  face(h, i, s.x, s.z, f.mad ? 6 : 3, dt);
}

// --- What the magnet pulls (gunfight.js): their hats; their lids; and them ---
export function pull(world, V, what) {
  const h = world.horde;
  if (what === 'hats') { V.bare = true; for (const f of V.f.all.values()) if (f.kind === SPACER) offHat(world, V, f); }
  if (what === 'lids') for (const f of V.f.all.values()) if (f.kind === PALLBEARER && f.lid) (f.lid = 0), doing(f, 'reel', 1.3);
  if (what === 'franks') {
    let n = 0;
    for (const f of V.f.all.values()) if (f.kind === SPACER && !f.ally) {
      const k = n++;
      (f.stuck = [(k % 2 ? 1 : -1) * (2.6 + 1.5 * (Math.floor(k / 2) % 4)) + (world.rand() - 0.5) * 0.5, 5.2 + 2 * Math.floor(k / 8) + world.rand() * 0.9, V.wall + 0.45]), (f.kx = f.kz = 0), doing(f, 'stuck');
    }
  }
  say(world, 'pull', { n: ['hats', 'lids', 'franks'].indexOf(what) + 1 });
  void h;
}

// For the snapshot: [id, what it's doing, how many times it's changed its mind, flags, who it's after]; the shots in the air; and the puddles
export function packFoes(V) {
  const F = V.f;
  return {
    fo: [...F.all.values()].map((f) => [f.id, DOING.indexOf(f.do), (f.n ?? 0) % 100, (f.hat ? FLAG.hat : 0) + (f.hat === 2 ? FLAG.back : 0) + (f.shell > 0 ? FLAG.shell : 0) + (f.lid ? FLAG.lid : 0) + (f.aside > 0 ? FLAG.aside : 0) + (f.ally ? FLAG.ally : 0) + (f.mad ? FLAG.mad : 0) + (f.her ? FLAG.her : 0) + (f.led ? FLAG.led : 0) + (tied(V, f) ? FLAG.tied : 0) + (warded(V, f) || (f.stall !== undefined && f.still) ? FLAG.ward : 0) + (f.hid ? FLAG.hid : 0), ['sing', 'aim', 'fire'].includes(f.do) ? f.on ?? 0 : 0, ...(f.kind === WATCHER ? [f.dome, ...f.at.map(r1), f.R] : [])]),
    sh: F.shots.map((b) => [b.id, b.k, ...b.p.map(r1), b.land ? 1 : 0]),
    ...(F.goo.length ? { go: F.goo.map((g) => [g.id, r1(g.x), r1(g.y), r1(g.z), r1(g.t)]) } : {}),
  };
}
