// Level 2's first room, Quarantine (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js draws it.
//
// Two teams, a ward each, with glass between. The screens on your side show
// three of Dr Quench's guests who are in the OTHER ward: shout what they're
// wearing, and that team finds them and kills them, while they do the same for
// you. Three goes, each harder; then the ways out open. The plain Interns are
// the fight, and never stop; the dressed-up ones never attack, and walk about
// each in the middle of a pack (horde.js stroll, and lead).
//
// The state, w.dir.q:
//   go         0 to 2, or 3: it's over
//   want       [[fits], [fits]]: who's to be killed in ward 0, and in ward 1 (FITS)
//   got        [bits, bits]: which of them have been
//   who        id → { side, fit, n (which of `want`, or -1) }: the dressed-up ones alive
//   calm       Dr Quench is still talking, and nobody's hit anything
//   since      [s, s] since each side last got one (Grace reads one out at QUARANTINE.call)

import { CAGES, DOORS, EXTRAS, FRONT, GLASS, HATS, LOCK, QUARANTINE as Q, UP, WARD, inWard, sideOf, wardSpot } from './level2.js';
import { DRESSED, INTERN, damageHotdog, spawnHotdog } from './horde.js';

const shuffle = (list, rand) => {
  const l = [...list];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
};
export const ROAM = { split: GLASS, x: WARD.x, z0: WARD.z0, z1: WARD.z1, room: [0, 0] };

// Who's in a ward for a go: the ones to kill first, and never two that match a face on the list
export function guests(go, rand) {
  const single = shuffle([...HATS, ...EXTRAS], rand);
  if (go < 2) {
    const want = single.slice(0, Q.faces);
    const rest = single.slice(Q.faces);
    const extra = Array.from({ length: Q.dressed[go] - Q.faces }, (_, n) => rest[n % rest.length]);
    return { want, all: [...want, ...extra] };
  }
  // two things each; and among the rest, ones wearing only half of it
  const pairs = shuffle(HATS.flatMap((a) => EXTRAS.map((b) => a + b)), rand);
  const want = pairs.slice(0, Q.faces);
  const half = shuffle([...new Set(want.flatMap((f) => [f & 15, f & 48]))], rand);
  const extra = [...half.slice(0, 3), ...pairs.slice(Q.faces)].slice(0, Q.dressed[2] - Q.faces);
  return { want, all: [...want, ...extra] };
}

// --- Getting in (director.js STAGE_STEP.lab) ---
// Two front doors, an airlock behind each. They're open once he's finished with
// you and there's nothing left outside to follow you in; and they shut once
// everyone's in one or the other and the two sides are even (one apart, if
// there's an odd number of you). True then: Quarantine starts, in the airlocks.
export function sortTeams(w, d, dt, { once, say, talking }) {
  const all = [...w.players.values()];
  const count = [0, 0];
  for (const p of all) {
    p.side = inWard(p.m) && p.m.y > UP - 1 ? sideOf(p.m.x) : undefined;
    if (p.side !== undefined) count[p.side]++;
  }
  d.lock = [...count, all.length];
  if (d.loose) d.looseT = (d.looseT ?? 0) + dt;
  if (!d.unlocked && d.loose && (!w.horde.alive || d.looseT > LOCK.clear)) {
    d.unlocked = true;
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: FRONT, open: 1 });
  }
  w.gates.labA = w.gates.labB = d.unlocked ? 0 : 1;
  w.gates.lockIn = 1;
  if (!d.unlocked) return false;
  once(w, 'lock1');
  if (!count[0] && !count[1]) {
    d.inT = d.oddT = 0;
    return false;
  }
  const out = all.filter((p) => p.side === undefined);
  d.inT = (d.inT ?? 0) + dt;
  if (out.length) {
    d.oddT = 0;
    // (nobody waits for ever: bots, and anyone down, are brought in soon, and then whoever's still outside)
    if (d.inT > LOCK.late && !talking(w) && out.some((p) => !p.bot && !p.c.down)) once(w, 'lock4');
    if (d.inT > (out.every((p) => p.bot || p.c.down) ? LOCK.late : LOCK.bring)) for (const p of out) {
      p.side = count[0] <= count[1] ? 0 : 1;
      place(p, count[p.side]++);
    }
    return false;
  }
  if (Math.abs(count[0] - count[1]) <= 1) return true;
  // all in, and not even: somebody has to swap
  const was = d.oddT ?? 0;
  d.oddT = was + dt;
  if (was <= LOCK.odd && d.oddT > LOCK.odd) say(w, 'lock2');
  else if (Math.floor((d.oddT - LOCK.odd) / LOCK.again) > Math.floor((was - LOCK.odd) / LOCK.again) && d.oddT > LOCK.odd + 1) say(w, 'lock3');
  return d.oddT > LOCK.force; // (enterWard evens them up)
}

// Put someone in their ward, in by the front door
export function place(p, n) {
  const at = wardSpot(p.side, n);
  Object.assign(p.m, { x: at.x, y: at.y, z: at.z, yaw: at.yaw, vx: 0, vy: 0, vz: 0 });
}
// Everyone has a side; whoever hasn't gets the smaller
function sides(w) {
  const count = [0, 0];
  for (const p of w.players.values()) if (p.side !== undefined) count[p.side]++;
  const fresh = [];
  for (const p of w.players.values()) {
    if (p.side !== undefined) continue;
    p.side = count[0] <= count[1] ? 0 : 1;
    count[p.side]++;
    fresh.push(p);
  }
  return fresh;
}

export function enterWard(w, d, restart) {
  // (still not even? A bot changes sides, or if there isn't one, whoever's last)
  const team = (k) => [...w.players.values()].filter((p) => p.side === k);
  for (const k of [0, 1]) while (team(k).length - team(1 - k).length > 1) {
    const b = team(k).find((p) => p.bot) ?? team(k).pop();
    b.side = 1 - k;
    place(b, team(1 - k).length - 1);
  }
  // (a wipe: the go you were on, not the lot)
  d.q = { go: (restart ? Math.max(0, d.q?.go ?? 0) : 0) - 1, want: [[], []], got: [0, 0], who: new Map(), calm: !d.told.has('ward1'), since: [0, 0], acc: [0, 0], wave: [0, 1].map(() => ({ t: 0, clear: 0, n: 0 })), back: [], stray: [0, 0], room: [0, 0], keep: restart && d.q?.begun ? { want: d.q.want, got: d.q.got, all: d.q.all } : null, all: [[], []], next: 0.1, restart, over: false };
}

// --- The room ------------------------------------------------------------------------
const inside = (s, rand) => {
  const [x0, x1] = WARD.x[s];
  return { x: x0 + 3.6 + rand() * (x1 - x0 - 5), z: WARD.z0 + 3 + rand() * (WARD.z1 - WARD.z0 - 14) };
};
const mirrored = (s, x) => (s ? WARD.x[1][0] + WARD.x[1][1] - x : x);
const cage = (s, rand) => ({ kind: 'walk', x: s ? WARD.x[1][1] - 1.1 : WARD.x[0][0] + 1.1, y: UP, z: CAGES[Math.floor(rand() * CAGES.length)], spread: 0.8 });

function dress(w, q, s) {
  // (after a wipe: the same faces, and the ones you'd got stay got)
  const old = q.keep?.all[s].length ? q.keep : null;
  const { want, all } = old ? { want: old.want[s], all: old.all[s] } : guests(q.go, w.rand);
  q.want[s] = want;
  q.all[s] = all;
  q.got[s] = old ? old.got[s] : 0;
  q.since[s] = 0;
  all.forEach((fit, n) => {
    if (n < Q.faces && q.got[s] & (1 << n)) return;
    const at = inside(s, w.rand);
    // (the first lot are walking about when you come in; after that they come out of the cages)
    const i = spawnHotdog(w.horde, DRESSED, q.go ? cage(s, w.rand) : { kind: 'walk', x: mirrored(s, at.x), y: UP, z: at.z, spread: 0 }, false, w.rand);
    if (i >= 0) q.who.set(w.horde.id[i], { side: s, fit, n: n < Q.faces ? n : -1 });
  });
}

// A plain one: into a pack, or (hunting) after you, wherever you are
function plain(w, q, s, at, hunting) {
  const h = w.horde;
  const i = spawnHotdog(h, INTERN, at, hunting, w.rand);
  if (i < 0 || hunting) return;
  const packs = [...q.who].filter(([, o]) => o.side === s).map(([id]) => id);
  if (packs.length) h.lead[i] = packs[Math.floor(w.rand() * packs.length)];
}

const FULL = (1 << Q.faces) - 1;

export function stepWard(w, d, dt, { tell, call, talking }) {
  const q = d.q;
  const h = w.horde;
  // everyone on their own side
  const fresh = sides(w);
  if (!q.placed) {
    q.placed = d.t > 0.12; // (a few times over: starting at a checkpoint puts everyone in one place first)
    if (q.restart) [...w.players.values()].forEach((p) => place(p, [...w.players.values()].filter((o) => o.side === p.side).indexOf(p)));
    else fresh.concat([...w.players.values()].filter((p) => !inWard(p.m))).forEach((p, n) => place(p, n));
  } else fresh.forEach((p, n) => place(p, n));
  w.gates.labA = w.gates.labB = 1;
  w.gates.lockIn = q.calm ? 1 : 0; // (shut in the airlock till he's done)
  w.gates.labOut = q.over ? 0 : 1;
  if (q.over) return;

  // Dr Quench, and who he is; then the trick
  if (d.t > 1 && q.calm) for (const id of ['ward1', 'ward2', 'ward3', 'ward4', 'ward5', 'ward7']) tell(w, id);
  if (q.calm && d.talking?.id === 'ward7') { // (they open as he says so)
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z1, open: 1 });
    loosen(w);
  }
  if (!q.calm) tell(w, 'ward6');

  // a go: three faces each, and a ward full of them
  const team = [0, 0];
  const people = [0, 0];
  for (const p of w.players.values()) {
    team[p.side]++;
    if (!p.bot) people[p.side]++;
  }
  const done = [0, 1].map((s) => q.got[s] === FULL || !team[s]); // (nobody there: nothing to do there)
  if (!q.begun || (done[0] && done[1])) {
    if ((q.next -= dt) > 0) return;
    q.next = 1.4;
    // (last go's leftovers drop where they are)
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === DRESSED) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
    q.who.clear();
    q.back = [];
    q.go++;
    for (const k of w.pickups) k.used = false;
    if (q.go > 2) {
      for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
      q.over = true;
      d.queue.length = 0;
      w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 1 });
      return;
    }
    for (const s of [0, 1]) if (team[s]) dress(w, q, s);
    q.keep = null;
    if (q.begun) w.events.push({ k: 'faces' });
    else for (const s of [0, 1]) for (let n = team[s] ? Q.packs(team[s]) : 0; n > 0; n--) {
      const at = inside(s, w.rand);
      plain(w, q, s, { kind: 'walk', x: mirrored(s, at.x), y: UP, z: at.z, spread: 0 });
    }
    q.begun = true;
    return;
  }

  // the plain ones never run out: so many always after you, and the rest in the packs
  const packed = [0, 0];
  const after = [0, 0];
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN) (h.lead[i] ? packed : after)[sideOf(h.x[i])]++;
  // (walk right up to a pack, and now and then one of that comes for you too)
  for (const s of [0, 1]) {
    if (ROAM.room[s] < q.room[s]) q.stray[s] = Q.stray / Math.max(1, team[s]);
    q.stray[s] -= dt;
    q.room[s] = ROAM.room[s] = team[s] && q.stray[s] <= 0 && after[s] <= team[s] ? 1 : 0;
  }
  // a wrong one that was killed gets back up, out of a cage
  for (const b of q.back) b.t -= dt;
  for (const b of q.back.filter((o) => o.t <= 0)) {
    const i = spawnHotdog(h, DRESSED, cage(b.side, w.rand), false, w.rand);
    if (i >= 0) q.who.set(h.id[i], { side: b.side, fit: b.fit, n: -1 });
  }
  q.back = q.back.filter((o) => o.t > 0);
  if (!q.calm) for (const s of [0, 1]) {
    if (!team[s]) continue;
    // the next wave: the first as the doors open, then a breather after each is dead, or when it's been long enough
    const o = q.wave[s];
    o.t += dt;
    o.clear = after[s] ? 0 : o.clear + dt;
    if (!o.n || o.clear > Q.breather || o.t > Q.most) {
      for (let n = Q.hunt(team[s]) - after[s]; n > 0; n--) plain(w, q, s, cage(s, w.rand), true);
      Object.assign(o, { t: 0, clear: 0, n: o.n + 1 });
    }
    // and the packs fill up again
    q.acc[s] = Math.min(1, q.acc[s] + dt * Q.rate);
    if (q.acc[s] < 1 || packed[s] >= Q.packs(team[s])) continue;
    q.acc[s] = 0;
    plain(w, q, s, cage(s, w.rand), false);
  }

  // nobody's shouted: Grace reads one out to whoever's after it
  for (const s of [0, 1]) {
    if (done[s] || q.calm) continue;
    q.since[s] += dt;
    if (!people[s] || q.since[s] < (people[1 - s] ? Q.call : Q.alone) || talking(w)) continue;
    const n = [0, 1, 2].find((k) => !(q.got[s] & (1 << k)));
    q.since[s] = people[1 - s] ? 0 : Q.alone - 11; // (with nobody to shout, every 11 s)
    call(w, 'fit' + q.want[s][n], s);
  }
}

// He's finished, or somebody hit one: here they come
export function loosen(w) {
  const q = w.dir.q;
  if (!q?.calm) return;
  q.calm = false;
  q.since = [0, 0];
  const h = w.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] !== INTERN) continue;
    w.events.push({ k: 'shriek', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
    break;
  }
}

// One of them's dead: was it on the list?
export function wardKill(w, e) {
  const q = w.dir.q;
  const o = q?.who.get(e.id);
  if (!o || e.cause === 'door') return;
  q.who.delete(e.id);
  const at = { x: e.x, y: e.y, z: e.z };
  if (o.n >= 0) {
    q.got[o.side] |= 1 << o.n;
    q.since[o.side] = 0;
    w.events.push({ k: 'crossed', ...at });
  } else if (!w.players.get(e.by)?.bot) {
    w.events.push({ k: 'wrongone', p: e.by, ...at });
  }
  if (o.n < 0) q.back.push({ t: Q.back, side: o.side, fit: o.fit });
}

// For everyone's screens: the go, who's wanted and who's been got in each ward, and what each one's wearing
export function packWard(q) {
  return { g: q.go, w: q.want, m: q.got, f: [...q.who].flatMap(([id, o]) => [id, o.fit]), o: q.over ? 1 : 0 };
}

// --- Bots: through whichever door has room, then after their side's faces ------------
// (they take their time over it, so it's still worth your shouting)
export function wardGoal(w, p, people) {
  const d = w.dir;
  if (d.stage === 'lab') {
    if (!d.unlocked || !people.some((o) => o.side !== undefined)) return null; // (you first)
    // (whichever side's short, once everybody real has picked; and across to it if they've been left odd)
    const count = [0, 0];
    for (const o of people) if (o.side !== undefined) count[o.side]++;
    let mine = 0;
    for (const o of w.players.values()) {
      if (!o.bot) continue;
      const s = count[0] === count[1] ? (o.side ?? 0) : count[0] < count[1] ? 0 : 1;
      count[s]++;
      if (o === p) mine = s;
    }
    if (p.side === mine) return [DOORS[mine], UP, -43.6];
    if (p.side !== undefined) return [DOORS[p.side], UP, FRONT + 1.6];
    // (in line with the door first, then through it)
    return p.m.y < UP - 0.2 || p.m.z > FRONT + 2.4 || (Math.abs(p.m.x - DOORS[mine]) > 0.5 && p.m.z > FRONT) ? [DOORS[mine], UP, FRONT + 1.6] : [DOORS[mine], UP, -43.6];
  }
  const q = d.q;
  if (!q) return null;
  if (q.calm) return [p.m.x, p.m.y, p.m.z]; // (shut in: nowhere to go)
  if (q.over) return p.m.z > WARD.z0 ? [DOORS[p.side], UP, WARD.z0 - 1.6] : [GLASS, UP, WARD.z0 - 3];
  const id = wardPrey(w, p);
  const h = w.horde;
  for (let i = 0; id && i < h.used; i++) if (h.on[i] && h.id[i] === id) return [h.x[i], h.y[i], h.z[i]];
  return [DOORS[p.side] + (p.side ? 2 : -2), UP, -58];
}
export function wardPrey(w, p) {
  const q = w.dir.q;
  if (!q || q.calm || q.since[p.side] < 5) return 0;
  for (const [id, o] of q.who) if (o.side === p.side && o.n >= 0) return id;
  return 0;
}
