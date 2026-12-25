// The rats in the wedding's bar (chem.js), as a swarm: rules with no three.js. The Groom, Dec 26: they “don't swarm like they should and don't
// pose much of an obstacle”. They'd been coming one at a time, each in a different place, after whoever was nearest: a dozen about where there
// were meant to be 37, and one or two anywhere near whoever was carrying it.
//
//   - they come in packs, all out of the same bit of ceiling, with a breather in between. Some drop, and some stay up and run along the
//     ceiling and the walls (ratrun.js, which is how they jump as well)
//   - with somebody carrying it, a pack comes down between them and the door, and every other one behind them
//   - till somebody picks it up they're round the stand, and not many of them, so there's time for the rest of you to get where you're going (bait)
//   - it's the drink they're after (scent: horde.js): they go for whoever's got it, and as soon as it's thrown they turn round and go for whoever's
//     catching it. Stand in their way and it's you
//
// The state's in w.dir.c: pack { left, x, z, next } (the one that's coming down now), next (s till another), packs (how many so far)

import { CHEM, UP } from './level2.js';
import { solidAt } from './geo.js';
import { pathDist } from './nav.js';
import { alone } from './walls.js';
import { RAT, spawnHotdog } from './horde.js';

// By how many you've poured (none in the practice). All Claude's numbers, NOT approved. pack: rats in one, for n of you; gap: s from the last of one
// to the first of the next; most: at once; still: a pack's size while you're at the taps, out of a whole one (none, for two or three of you)
export const SWARM = {
  runs: [null,
    { pack: (n) => 3 * n, gap: 2.5, most: (n) => 2 + 6 * n, still: 0 },
    { pack: (n) => Math.round(5.2 * n), gap: 1.6, most: (n) => 4 + 10 * n, still: 0.15 },
    { pack: (n) => Math.min(3 + 9 * n, 15 + 6 * n), gap: 0.85, most: (n) => Math.min(8 + 14 * n, 30 + 9 * n), still: 0.2 }],
  thin: (n) => (n < 3 ? 4 : n < 4 ? 2 : 1), // times as long a gap, for only a few of you: there's nobody to keep them off whoever's got it
  hp: 70, every: 0.07, wide: 1.7, // s between two of a pack; m across they come down
  near: 6, far: 14, // m from whoever's got it that a pack comes down
  first: 0.3, // s after it's picked up, the first one
  taps: 12, // s between two while you're at the taps, so there's time in between for everybody to pull at once
  scent: 2.5, // m: anybody nearer a rat than this, it goes for them instead
  wait: 0.25, waits: (n, t) => (1 + 2 * n) * (1 + Math.max(0, t - 9) / 9), slow: 2.2, // while it's on the stand: how many there are, out of a whole lot;
  // and at most, t s after it was made (it's that many again for every 9 s you're still arguing); and times as long between packs
  bait: [7, 22], // m from the stand: they go for anybody nearer than this first; till this long after it was made, when it's anybody
};

// How one pack after another gets to you (h.cling: 0 down onto the floor, 1 along the ceiling, 2 and 3 the walls), a rat at a time round the list. The
// odd ones start behind you
const WAYS = [[0, 1], [2, 3], [0, 0, 1], [1], [0, 2, 3], [1, 2, 1, 3]];
const SPOTS = CHEM.bands.flatMap((z) => Array.from({ length: 10 }, (_, k) => [CHEM.x0 + 1.4 + k * 2.75, z])).filter(([x, z]) => !solidAt(x, UP + 0.5, z));
const toDoor = (w, x, z) => pathDist('chemdoor' + CHEM.door + (CHEM.z0 + 1), x, UP, z, CHEM.door, UP, CHEM.z0 + 1, w.time);

// Where the next pack comes down, for p: ahead of them on the way to the door, or behind
export function packAt(w, p, ahead) {
  const left = toDoor(w, p.m.x, p.m.z);
  const could = SPOTS.filter(([x, z]) => {
    const r = Math.hypot(x - p.m.x, z - p.m.z);
    return r > SWARM.near && r < SWARM.far && ![...w.players.values()].some((o) => Math.hypot(x - o.m.x, z - o.m.z) < 3);
  });
  const right = could.filter(([x, z]) => {
    const d = left - toDoor(w, x, z);
    return ahead ? d > 5 && d < 16 : d < -3;
  });
  const from = right.length ? right : could;
  return from[Math.floor(w.rand() * from.length)] ?? null;
}

export function stepSwarm(w, c, dt) {
  const now = SWARM.runs[Math.min(3, c.poured)];
  if (!now) return;
  const h = w.horde;
  const n = w.players.size;
  // (somebody's just picked it up: here they come)
  if (c.act === 'held' && c.was0 === 'ready') c.next = Math.min(c.next, SWARM.first);
  c.was0 = c.act;
  if (c.pack) {
    if ((c.pack.next -= dt) > 0) return;
    c.pack.next = SWARM.every;
    const { x, z, on } = c.pack;
    const how = on.length ? on[c.pack.left % on.length] : 0;
    const a = w.rand() * Math.PI * 2;
    const r = Math.sqrt(w.rand()) * SWARM.wide;
    const [u, v] = [x + Math.cos(a) * r, z + Math.sin(a) * r];
    const i = how ? spawnHotdog(h, RAT, { kind: 'cling', on: how, x: how === 1 ? u : how === 2 ? CHEM.x0 : CHEM.x1, y: UP, z: v, from: CHEM.top - UP, spread: 0 }, true, w.rand)
      : spawnHotdog(h, RAT, { kind: 'drop', x: solidAt(u, UP + 0.5, v) ? x : u, y: UP, z: solidAt(u, UP + 0.5, v) ? z : v, from: CHEM.top - UP - 0.2, spread: 0 }, true, w.rand);
    if (i >= 0) h.hp[i] = SWARM.hp;
    if (--c.pack.left <= 0) (c.pack = null), (c.next = c.act === 'mix' ? SWARM.taps : now.gap * SWARM.thin(n) * (c.act === 'ready' ? SWARM.slow : 1));
    return;
  }
  if ((c.next = Math.max(-1, c.next - dt)) > 0) return;
  // (at the taps: none for a bit after the first one, a small one now and then later on; and don't dawdle)
  const mixing = c.act === 'mix';
  const waiting = c.act === 'ready' ? SWARM.wait : 1;
  // (it's gone off on this one already? A few less, each time: it's meant to be hard, not a wall)
  const ease = Math.max(0.5, 1 - (n < 7 ? 0.17 : 0.1) * (c.lost ?? 0)); // (quicker for a few of you)
  const whole = Math.round(ease * now.pack(n) * (mixing ? Math.max(n < 4 ? 0 : now.still, c.t > CHEM.dawdle ? 0.4 : 0) : waiting));
  const most = Math.min(c.act === 'ready' ? Math.round(ease * SWARM.waits(n, c.t)) : CHEM.horde, Math.round(ease * now.most(n) * (c.act === 'ready' ? 1 : waiting)));
  // (whoever's got it is shut in by themselves? Fewer: there's nobody to help. walls.js)
  const by = w.players.get(c.act === 'held' ? c.by : null);
  const size = Math.round(Math.min(whole, most - h.alive) * (by && alone(w, by) ? 0.5 : 1));
  if (size <= 0 || size < whole / 3 || (mixing && h.alive > whole)) return; // (never a couple by themselves)
  const up = [...w.players.values()].filter((p) => !p.c.down);
  const got = c.act === 'held' ? w.players.get(c.by) : c.act === 'fly' ? w.players.get(c.to) : null;
  const p = got ?? (c.act === 'floor' || (c.act === 'fly' && c.land) ? { m: { x: c.land[0], z: c.land[2] } } : c.act === 'ready' ? { m: { x: CHEM.stand.x, z: CHEM.stand.z - 1.5 } } : up[Math.floor(w.rand() * up.length)]);
  const k = (c.packs ?? 0) % WAYS.length;
  const at = p && packAt(w, p, k % 2 === 0);
  if (!at) return;
  c.packs = (c.packs ?? 0) + 1;
  c.pack = { left: size, x: at[0], z: at[1], next: 0, on: WAYS[k] };
  w.events.push({ k: 'ratpack', x: at[0], y: CHEM.top - 0.3, z: at[1], n: size });
}
