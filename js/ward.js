// Level 2's first encounter, the Interns' office (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js and js/office.js draw it.
//
// Two teams, with glass down the middle. One side's Dr Quench's and one's the
// bride's, and she's got no friends of her own, so one guest is his best man and her maid of honour: on both sides. So:
//
//   sit    Dr Quench tells you about them, and the guests in the pews have their backs to you
//   hunt   then they're after you, dozens of them, for as long as it takes. Three on each side are dressed up, and
//          they do just what the rest do. They come in waves, each worse than the last, and there's one of each of the
//          dressed-up ones in every wave. The third wave never ends. ONE of the three is the
//          same on both sides of the glass. You can only see your own three properly, so you shout. There's a
//          button for every costume by the way out. Hit one, ANY one, and your side's door opens, into the airlock
//          you share. Once both sides have hit one, that's that
//          (Before all that there's the rehearsal, PRACTICE: the same thing with nobody after you, two a side, and no pit.)
//   out    everyone in, on their feet, or it won't shut
//   tell   it's shut. He asks who you said, and only now do you find out
//   pit    it wasn't them: the airlock's floor opens, and you're in the lab underneath, where he makes them, out of
//          people. They turn, one after another, and get up
//
// Then there's a second room straight on from the first (level2.js HALLS, labmaze.js), in the dark, with four costumes a side
// and TWO of them on both:
//
//   walk   a maze each, a new one every go, and you meet your four one at a time on the way through, each with a horde.
//          Remember them: you won't see them again
//   hunt   the room at the end, once a side's met all four and they're dead. No costumes in here, only waves of the
//          rest, from when both sides have made it. Two buttons to hit before your door opens; then as before.
//          (There first? The buttons work, and a few of them come for you (early), but no door opens till the other side's there)
//
// Killing never finishes it, and nobody can work it out from one side. scripts/test-people.mjs holds it to that.
//
// The state, w.dir.q (in pairs: team 0's, team 1's):
//   act     which of those, and t: how long for
//   n       which room (HALLS): 0 the office, 1 the stores
//   clock   in the second room: how long since its doors opened (late)
//   sd      in the second room: the number its mazes are made of
//   met     in there, a side: { k: which of the four they're on, on: it's started, t: s since the costumed one died, quiet: s since anything happened }
//   sets    the costumes on each side; common: the one, or ones, on both (costumes add up: they're bits)
//   dress   who's in them just now: { fit, id, next }: one of each a side, once a wave
//   wave    which wave it is (n, 0 to 2), and how long since it began; rest: s till it does; left: how many are still to come, a side
//   picks   the costumes on the buttons each side's hit last, added up; hits: the same, in order; sure: s since both had; open: whose doors are
//   right   it was them (from `tell` on)
//   asleep  they've not turned on you yet, on that side
//   calm    Dr Quench is still talking, and the inner doors are shut

import {
  OFFICE_Z, PRACTICE, REHEARSAL, REHEARSAL_CP, AID, BREATH, CLING, COSTUMES, DOORS, DROP_AT, DUCT_Y, FRONT, GLASS, EARLY, HALLS, LATE, LOCK, MACHINES, MEET, MEETINGS, PIT, QUARANTINE as Q, SHUTTERS, STRAYS, SWAMP, COSTUMED, LOST, TURN, UP, WARD, WARD_CP, WAVES_2, AMBUSH, byGlass, hallOf, inFrom, inWard, cellAt, cellOf, MAZE_AT,
  sideOf, turnAt, wardSpot,
} from './level2.js';
import { EXIT, MAZE, SEG, START, layMaze, walk } from './labmaze.js';
import { pourOne } from './drunk.js';
import { DRESSED, DRUNK, INTERN, PSYCHO, damageHotdog, inCone, intern, spawnHotdog } from './horde.js';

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
  // (shut till Dr Quench has said all he's got to say, the Interns are dead, and he's asked you in)
  if (!d.unlocked && d.told.has('lab10') && !d.asked && !talking(w) && d.loose && (!w.horde.alive || d.looseT > LOCK.clear)) {
    d.asked = true;
    once(w, 'lock1');
  } else if (!d.unlocked && d.asked && !talking(w)) {
    d.unlocked = true;
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: FRONT, open: 1 });
  }
  w.gates.labA = w.gates.labB = d.unlocked ? 0 : 1;
  w.gates.lockIn = 1;
  if (!d.unlocked) return false;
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

// Put someone in their ward, in by the front door (or for the second room, in the airlock before it)
export function place(p, n, room) {
  const at = wardSpot(p.side, n, room);
  Object.assign(p.m, { x: at.x, y: at.y, z: at.z, yaw: at.yaw, vx: 0, vy: 0, vz: 0 });
}
const through = (q, s) => q.act === 'walk' && q.met[s]?.k >= MEETINGS.length; // (that side's out of its maze, and the other isn't)
export const spotOf = (q, s) => (q.n === PRACTICE ? 3 : q.n && (q.act === 'hunt' || through(q, s)) ? 2 : q.n); // (level2.js wardSpot)
// Everyone has a side; whoever hasn't gets the smaller
export function sides(w) {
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

const shuffled = (list, rand) => list.map((o) => [rand(), o]).sort((a, b) => a[0] - b[0]).map((o) => o[1]);

export function enterWard(w, d, restart) {
  // (still not even? A bot changes sides, or if there isn't one, whoever's last)
  const team = (k) => [...w.players.values()].filter((p) => p.side === k);
  for (const k of [0, 1]) while (team(k).length - team(1 - k).length > 1) {
    const b = team(k).find((p) => p.bot) ?? team(k).pop();
    b.side = 1 - k;
    place(b, team(1 - k).length - 1);
  }
  // (it killed them: ease off, unless that was the wave that's supposed to)
  if (restart && d.q && ['walk', 'sit', 'hunt', 'out'].includes(d.q.act)) (d.deaths = (d.deaths ?? 0) + 1), warm(w, d.q.act === 'walk' ? hallOf(d.q).heat.again[0] : hallOf(d.q).heat.again[d.q.wave.n]);
  const at = d.q ? 0 : (d.hall ?? 0) & 3;
  setUp(w, d, d.q?.n ?? (d.hall ?? 0) >> 2, { at, again: Boolean(restart && d.q), restart: restart || at > 0 });
}

// Room n, from its start
function setUp(w, d, n, { at = 0, again = false, restart = false } = {}) {
  const { need, own } = HALLS[n];
  // who wears what: new every time, so there's nothing to learn but how
  const all = shuffled(COSTUMES, w.rand);
  const both = all.slice(0, need);
  const sets = [0, 1].map((s) => shuffled([...both, ...all.slice(need + s * own, need + (s + 1) * own)], w.rand));
  d.q = {
    n, act: [['sit', 'walk', 'hunt'][n], 'hunt', 'out', 'tell'][at], met: [0, 1].map(() => ({ k: at ? MEETINGS.length : 0, on: false, t: 0, quiet: 0 })), sd: n === 1 ? 1 + Math.floor(w.rand() * 1e6) : 0, t: 0, set: false, sets, common: sum(both), picks: [0, 0], hits: [[], []], swung: {}, sure: 0,
    dress: sets.map((set) => set.map((fit, k) => ({ fit, id: 0, next: 1 + k * Q.apart }))),
    asleep: [!n, !n], wave: { n: 0, t: 0, rest: 0, left: null, every: [0, 0] }, since: 0, in: 0, shut: 0, aid: [], open: [false, false], soon: [], freed: [], right: false,
    again, calm: !at && !d.told.has(HELLO[n]), restart, over: false,
  };
}
const sum = (list) => list.reduce((a, b) => a + b, 0);
const count = (bits) => COSTUMES.filter((c) => bits & c).length;
const full = (q, s) => count(q.picks[s]) >= HALLS[q.n].need; // (that side's hit as many as it needs to)
// That side hits a button: the last so many stay lit. Hit a lit one and it goes out (the Groom, Dec 25), but not straight away:
// people mash
function hit(q, s, fit, now) {
  const at = (q.hitAt ??= {});
  if (now - (at[s + ':' + fit] ?? -9) < Q.mash) return (at[s + ':' + fit] = now);
  at[s + ':' + fit] = now;
  q.hits[s] = q.picks[s] & fit ? q.hits[s].filter((o) => o !== fit) : [...q.hits[s], fit].slice(-HALLS[q.n].need);
  q.picks[s] = sum(q.hits[s]);
}

// --- The room ------------------------------------------------------------------------
const up = (p) => !p.c.down;
const pick = (list, rand) => list[Math.floor(rand() * list.length)];

// Somewhere for one to come from, on side s: out of the ceiling, or up out of the floor
function mouth(q, s, rand, crawl = false) {
  const { ducts, vents, floorAt, dz } = HALLS[q.n];
  const up_ = !crawl && rand() < 0.75;
  const [x, z] = pick(up_ ? ducts : vents, rand);
  const at = { kind: 'hole', x: inFrom(s, x), y: UP + floorAt(x, z), z: z + dz, spread: 0.1 };
  if (!up_) return at;
  // (out of a duct: straight down, or off along the ceiling, or a wall, and down on you from there)
  const how = rand();
  if (how < 0.25) return { ...at, kind: 'drop', spread: 0.5, from: DUCT_Y - floorAt(x, z) };
  return { ...at, kind: 'cling', on: how < 0.65 ? 1 : rand() < 0.5 ? 2 : 3, y: UP, from: CLING.top(z + dz) - UP };
}

// They leave you alone while he talks
export const wardCalm = (q) => (q ? (x) => q.act !== 'pit' && (q.asleep[sideOf(x)] || q.calm) && 'still' : false);

// Level 2: down, and nobody on your side of the glass can come and get you up. (Then you get up by yourself, in time)
export function alone(w, p) {
  if (w.dir.stage !== 'ward') return true;
  if (w.dir.q?.act === 'pit') return false;
  for (const o of w.players.values()) if (o !== p && o.side === p.side && up(o)) return false;
  return true;
}

// Once the third wave's on you, a whole side down is the end of it, for both
// (and in the stores, once you're out of time, wherever you are)
export const lost = (w) => w.dir.stage === 'ward' && ((['hunt', 'out'].includes(w.dir.q?.act) && w.dir.q.wave.n === 2 && w.dir.q.wave.rest <= 0) || (w.dir.q?.act === 'walk' && late(w.dir.q) > 0))
  && [0, 1].some((s) => [...w.players.values()].some((p) => p.side === s) && [...w.players.values()].every((p) => p.side !== s || !up(p)));

// In the airlock at the end, with its doors open or shut: nothing gets at you in there (till they've been waiting too long: swamp)
export const sheltered = (w, p) => !w.dir?.q?.swamp && w.dir?.stage === 'ward' && ['hunt', 'out', 'tell'].includes(w.dir.q?.act) && p.m.z < WARD.z0 - 0.45 + hallOf(w.dir.q).dz;

// They've noticed: all of that side turn round at once
export function wakeWard(w, s) {
  const q = w.dir.q;
  if (!q || q.act !== 'sit' || !q.asleep[s] || q.calm) return;
  q.asleep[s] = false;
  const h = w.horde;
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === s) (h.aggro[i] = 1), n++;
  w.events.push({ k: 'turn', side: s, x: inFrom(s, 8), y: UP, z: -60 + HALLS[q.n].dz, n });
}

const HELLO = ['ward7', 'dark1', 'reh1']; // what he says before he lets you in
const ENDS = [['mag1', 'mag2', 'mag3'], ['mag4', 'mag5', 'mag6'], ['reh5', 'reh6']]; // and what's said once you've got it right
const WHY = [['guest1', 'guest2', 'guest3', 'guest4', 'guest5'], ['dark2', 'dark3', 'dark4', 'dark5'], ['reh2', 'reh3', 'reh4']]; // what it's all about, in each room
const killAll = (w) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
};

export function stepWard(w, d, dt, { tell, call, talking }) {
  const q = d.q;
  const h = w.horde;
  const { dz, need } = HALLS[q.n];
  if (q.n === 1) layMaze(q.sd);
  // everyone on their own side
  const fresh = sides(w);
  if (!q.placed) {
    q.placed = d.t > 0.12; // (a few times over: starting at a checkpoint puts everyone in one place first)
    if (q.restart) [...w.players.values()].forEach((p) => place(p, [...w.players.values()].filter((o) => o.side === p.side).indexOf(p), spotOf(q)));
    else fresh.concat([...w.players.values()].filter((p) => !inWard(p.m))).forEach((p, n) => place(p, n, spotOf(q, p.side)));
  } else fresh.forEach((p, n) => place(p, n, spotOf(q, p.side)));
  const G = w.gates;
  G.labA = G.labB = 1;
  // (shut in the airlock till he's done)
  HALLS.forEach((o, n) => (G[o.in] = q.calm || q.n !== n ? 1 : 0));
  SHUTTERS.forEach((g, s) => (G[g] = q.n === 1 && q.met[s].k >= MEETINGS.length ? 0 : 1));
  G.glass = 1;
  // (ones that start further on: &cp=)
  if (['out', 'tell'].includes(q.act) && !q.picks[0]) {
    q.picks = q.sets.map((set) => (q.act === 'out' ? q.common : sum(set.filter((c) => !(q.common & c)).slice(0, need))));
    q.open = [true, true];
  }
  HALLS.forEach(({ out, floor }, n) => {
    out.forEach((g, s) => (G[g] = n === q.n && (q.open[s] || q.back) && ['hunt', 'out'].includes(q.act) ? 0 : 1));
    G[floor] = n === q.n && q.act === 'pit' && q.t >= Q.drop ? 0 : 1;
  });
  G.between = q.over && q.n === 1 ? 0 : 1; // (each side keeps to its own half of the airlock)
  if (q.over) {
    const end = ENDS[q.n];
    end.forEach((id) => tell(w, id));
    if (!end.every((id) => d.told.has(id)) || talking(w)) return;
    if (q.n === 1) return void (q.on = true); // (into the chemistry lab: director.js)
    // further in: on to the next room, through the airlock's other doors. (It's a checkpoint)
    const next = q.n === PRACTICE ? 0 : 1;
    setUp(w, d, next);
    d.deaths = 0;
    Object.assign(d.q, { placed: true });
    d.hall = next * 4;
    w.checkpoint = WARD_CP + next * 4;
    for (const { c } of w.players.values()) c.hp = c.maxHp;
    w.events.push({ k: 'checkpoint', cp: w.checkpoint });
    return;
  }

  const team = [[], []];
  for (const p of w.players.values()) team[p.side].push(p);
  const here = [0, 1].filter((s) => team[s].length);
  if (!here.length) return;
  q.few = Math.min(...here.map((s) => team[s].length));
  if (q.placed && !q.set) {
    q.set = true;
    if (q.act === 'sit') for (const s of here) for (const [x, z] of HALLS[q.n].seats.slice(0, Q.start(team[s].length))) spawnHotdog(h, INTERN, { kind: 'walk', x: inFrom(s, x), y: UP, z: z + dz, spread: 0, yaw: 0 }, false, w.rand);
    else q.asleep = [false, false];
    if (q.n === PRACTICE) for (const s of here) HALLS[q.n].seats.slice(0, REHEARSAL.plain + q.dress[s].length).forEach(([x, z], k) => learner(w, q, s, x, z, q.dress[s][k - REHEARSAL.plain]));
  }

  // Dr Quench lets you in
  const hello = HELLO[q.n];
  if (d.t > 1.5 && q.calm) tell(w, hello);
  if (q.calm && d.told.has(hello) && !talking(w)) { // (they open once he's said so)
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: HALLS[q.n].z1 + dz, open: 1 }, { k: 'organ', x: GLASS, y: UP, z: -62 + dz });
    q.calm = false;
  }
  if (q.calm || !q.set) return;
  // (nobody's left outside once it's shut: somebody who's only just joined, or started here)
  if (q.act === 'tell' || (q.act === 'pit' && q.t < Q.drop)) for (const p of w.players.values()) if (p.m.z > WARD.z0 - 0.4 + dz) Object.assign(p.m, { x: byGlass(p.side, 1 + w.rand() * 2.5), y: UP, z: DROP_AT.z + dz + w.rand() - 0.5 });
  q.t += dt;
  if (q.n === 1 && ['walk', 'hunt'].includes(q.act)) q.clock = (q.clock ?? 0) + dt;
  // (what can wait till she's finished: a while, and if it's still so)
  q.soon = q.soon.filter((l) => w.time - l.at < 9 && l.still());
  if (q.soon.length && !talking(w)) call(w, q.soon[0].id, q.soon.shift().side);
  const real = [0, 1].map((s) => team[s].some((p) => !p.bot));
  ({ sit: stepSit, walk: stepWalk, hunt: stepHunt, out: stepOut, tell: stepTell, pit: stepPit })[q.act]({ w, d, q, dt, team, here, real, tell, call, talking });
}

// --- The rehearsal: one of them, learning to walk (drunk.js moves them, and they're never sick). o: which of the dressed-up ones it is
function learner(w, q, s, x, z, o) {
  const i = pourOne(w.horde, inFrom(s, x), UP, z + HALLS[q.n].dz, w.rand() * 6, w.rand, REHEARSAL.roam);
  if (i >= 0 && o) Object.assign(o, { id: w.horde.id[i], next: 0 });
}
function rehearse({ w, q, dt, here }) {
  const h = w.horde;
  // (they've been, and got it wrong: the doors stay open till you're all back out here)
  if (q.back && ![...w.players.values()].some((p) => p.m.z < WARD.z0 + 0.6 + HALLS[q.n].dz)) q.back = false;
  for (const s of here) {
    // the dressed-up ones are always about: kill one and it's back
    for (const o of q.dress[s]) {
      if (h.id.some((id, i) => id === o.id && h.on[i] && i < h.used)) continue;
      if ((o.gone = (o.gone ?? 0) + dt) < REHEARSAL.back) continue;
      o.gone = 0;
      const [x, z] = pick(HALLS[q.n].seats, w.rand);
      learner(w, q, s, x, z, o);
    }
    // and moaning, one after another
    if ((q.wave.every[s] -= dt) > 0) continue;
    const [a, b] = REHEARSAL.moan;
    q.wave.every[s] = a + w.rand() * (b - a);
    const all = Array.from({ length: h.used }, (_, i) => i).filter((i) => h.on[i] && h.kind[i] === DRUNK && sideOf(h.x[i]) === s);
    const i = pick(all, w.rand);
    if (i !== undefined) w.events.push({ k: 'moan', id: h.id[i], x: h.x[i], y: h.y[i], z: h.z[i] });
  }
}

const later = (w, q, id, side, still = () => true) => q.soon.push({ id, side, still, at: w.time });
function change(w, q, act) {
  Object.assign(q, { act, t: 0, since: 0 });
}

// They're all facing the front, and he's telling you a story. Hit one, and that's the end of the story
function stepSit({ w, d, q, here, tell, talking }) {
  if (q.again && q.t > 0.6) tell(w, 'again1');
  why(w, d, tell);
  const said = WHY[q.n].every((id) => d.told.has(id)) && !talking(w);
  if (q.t > (q.again ? 3 : 1) && (said || q.t > Q.wake)) for (const s of here) wakeWard(w, s);
  if (here.every((s) => !q.asleep[s])) change(w, q, 'hunt');
}
// (one line at a time: a line kept waiting too long is dropped, director.js talk)
const why = (w, d, tell) => {
  const list = WHY[d.q.n];
  if (d.lines.some((l) => list.includes(l.id))) return;
  const next = list.find((id) => !d.told.has(id));
  if (next) tell(w, next);
};

// The mazes. Each side has its own four to meet, one at a time, as they get further through; and each comes with a horde
const cellIn = (p, dz) => cellOf(p.side ? WARD.x[1][1] - p.m.x : p.m.x - WARD.x[0][0], p.m.z - dz);

// All of them at once: down through the ceiling right by you, and the rest from round the corners, both ways
function ambush(w, s, near, lot, quiet = false) {
  const { dz } = HALLS[1];
  const far = walk(SEG.sides[s].on, near);
  const cells = (from, to) => [...far.keys()].filter((k) => far[k] >= from && far[k] <= to);
  const [close, round] = [cells(1, 2), cells(3, 6)];
  const ids = [];
  lot.forEach((kind, k) => {
    const above = k % 3 === 0 && kind !== DRESSED;
    const [u, z] = cellAt(pick(above ? close : round, w.rand) ?? near);
    const at = { x: inFrom(s, u), y: UP, z: z + dz, spread: 0.6 };
    const i = spawnHotdog(w.horde, kind, above ? { ...at, kind: 'drop', from: MAZE.ceiling - 0.1 } : { ...at, kind: 'walk' }, true, w.rand);
    if (i >= 0) ids.push(w.horde.id[i]);
  });
  const [u, z] = cellAt(near);
  if (!quiet) w.events.push({ k: 'swarm', x: inFrom(s, u), y: UP, z: z + dz, side: s, n: lot.length });
  return ids;
}

// s over the time you get in the stores (less than nothing: s left)
const late = (q) => (q.n === 1 ? (q.clock ?? 0) - LATE.limit(q.few ?? 1) : -1);
// Out of time, and not everybody's through: more and more of them, on both sides
function flood(w, q, s, n, near, after, dt) {
  const t = late(q);
  const o = (q.met[s].flood ??= { next: 0 });
  if ((o.next -= dt) > 0 || after >= LATE.most(n, t)) return;
  o.next = Math.max(LATE.fastest, LATE.every - t * 0.015);
  const kind = t > 20 && w.rand() < 0.3 ? PSYCHO : INTERN;
  if (through(q, s)) send(w, q, s, kind);
  else ambush(w, s, near < 0 ? START : near, [kind], true); // (still outside the maze? In after you)
}

// Through before the other side: a few of them, again and again, till they're there too. (A pack, and then a breath)
function early(w, q, s, n, after, dt) {
  const o = (q.met[s].early ??= { rest: EARLY.first, left: 0, next: 0 });
  if (o.left > 0) {
    if ((o.next -= dt) <= 0 && send(w, q, s, INTERN)) o.left--, (o.next = 0.3);
    if (!o.left) o.rest = EARLY.rest;
  } else if (!after && (o.rest -= dt) <= 0) o.left = many(w, EARLY.plain(n));
}

function stepWalk(all) {
  const { w, d, q, dt, team, here, tell, call, talking } = all;
  why(w, d, tell);
  aid(w, q, dt);
  const h = w.horde;
  const after = about(w, q);
  const { dz } = HALLS[q.n];
  const over = late(q) > 0;
  if (over && !q.rung) (q.rung = true), later(w, q, 'wave3', undefined, () => q.act !== 'out');
  for (const s of here) {
    const o = q.met[s];
    const m = MEETINGS[o.k];
    if (!m) {
      if (over) flood(w, q, s, team[s].length, -1, after[s], dt);
      else early(w, q, s, team[s].length, after[s], dt);
      buttons(all, s);
      continue;
    }
    // how far through whoever's furthest is
    const { far, length } = SEG.sides[s];
    let near = -1;
    for (const p of team[s]) {
      const k = up(p) ? cellIn(p, dz) : -1;
      if (k >= 0 && (near < 0 || far[k] < far[near])) near = k;
    }
    const n = team[s].length;
    if (over) flood(w, q, s, n, near, after[s], dt);
    if (!o.on) {
      if (near < 0) continue;
      if (far[near] > m.at * length) {
        // (nobody hangs about in here)
        o.quiet = after[s] ? 0 : o.quiet + dt;
        if (o.quiet > STRAYS.after) (o.quiet = 0), ambush(w, s, near, Array(many(w, STRAYS.plain(n))).fill(INTERN));
        continue;
      }
      q.lost = 0;
      Object.assign(o, { on: true, t: 0, quiet: 0 });
      const ids = ambush(w, s, near, [DRESSED, ...Array(many(w, m.plain(n))).fill(INTERN), ...Array(many(w, m.psycho(n))).fill(PSYCHO)]);
      Object.assign(q.dress[s][o.k], { id: ids[0] ?? 0, next: 0 });
      const i = h.id.indexOf(ids[0]);
      if (i >= 0) h.hp[i] *= COSTUMED; // (long enough to see what it's wearing)
      if (i >= 0) w.events.push({ k: 'dressed', x: h.x[i], y: UP, z: h.z[i], side: s });
      continue;
    }
    const c = q.dress[s][o.k];
    let alive = false;
    let one = -1;
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === c.id) (alive = true), (one = i);
    if (alive) {
      // (lost? It comes in again, round the corner from you. The shutter won't open while it's alive)
      const by = team[s].filter(up);
      const off = Math.min(...by.map((p) => Math.hypot(h.x[one] - p.m.x, h.z[one] - p.m.z)));
      const through = h.z[one] < MAZE_AT.z0 + MAZE.thick + dz; // (knocked right through the shutter)
      o.away = by.length && (through || off > LOST.r) ? (o.away ?? 0) + dt * (through ? 5 : 1) : 0;
      if (o.away > LOST.after && near >= 0) {
        o.away = 0;
        const beside = walk(SEG.sides[s].on, near);
        const [u, z] = cellAt(pick([...beside.keys()].filter((k) => beside[k] >= 1 && beside[k] <= 2), w.rand) ?? near);
        h.x[one] = inFrom(s, u);
        h.z[one] = z + dz;
        h.y[one] = UP;
        h.kx[one] = h.kz[one] = h.vy[one] = 0;
        h.cling[one] = 0;
        h.aggro[one] = 1;
      }
      continue;
    }
    // (seen it, and it's dead; and so are its friends, or as good as)
    if ((o.t += dt) < 1 || (after[s] > 2 && o.t < 20)) continue;
    Object.assign(o, { k: o.k + 1, on: false, t: 0 });
    howWas(w, q);
    for (const p of team[s]) if (up(p)) p.c.hp = Math.min(p.c.maxHp, Math.round(p.c.hp + (p.c.maxHp - p.c.hp) * BREATH));
    if (o.k < MEETINGS.length) continue;
    w.events.push({ k: 'labdoor', x: inFrom(s, 1.2), y: UP, z: MAZE_AT.z0 + dz, open: 1 });
    if (here.some((k) => q.met[k].k < MEETINGS.length)) call(w, 'end1', s);
  }
  if (!here.every((s) => q.met[s].k >= MEETINGS.length)) return;
  // both sides through: nobody else to meet. Now, who did you both see?
  q.dress = [[], []];
  Object.assign(q.wave, { n: 0, rest: 6, left: null });
  q.soon = [];
  later(w, q, 'end2');
  change(w, q, 'hunt');
}

// Health: there again, a bit after it's been taken
function aid(w, q, dt) {
  AID.forEach(({ z }, n) => {
    const k = w.pickups[n];
    // (the airlock's goes with its floor)
    if (z > MEET.z0 + OFFICE_Z && z < WARD.z0 - 0.3 + OFFICE_Z && w.gates[HALLS[0].floor] === 0) return void (k.used = true);
    q.aid[n] = k.used ? (q.aid[n] ?? 0) + dt : 0;
    if (q.aid[n] > Q.aid) k.used = false;
  });
}

// How many of them there are on each side; and anything that's been knocked through a wall comes back in
function about(w, q) {
  const { dz } = HALLS[q.n];
  const h = w.horde;
  const after = [0, 0];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !intern(h.kind[i])) continue;
    const s = sideOf(h.x[i]);
    if (h.y[i] < UP - 3 || h.z[i] > HALLS[q.n].z1 + 9 + dz || h.z[i] < WARD.z0 - 7 + dz || h.x[i] < WARD.x[0][0] - 0.5 || h.x[i] > WARD.x[1][1] + 0.5) {
      const at = mouth(q, s, () => 0.8);
      [h.x[i], h.y[i], h.z[i], h.cling[i]] = [at.x, at.y, at.z, 0];
    }
    after[s]++;
  }
  return after;
}
function send(w, q, s, kind) {
  const at = mouth(q, s, w.rand);
  if (spawnHotdog(w.horde, kind, at, true, w.rand) < 0) return false;
  if (at.kind !== 'hole') w.events.push({ k: 'duct', x: at.x, y: UP + DUCT_Y, z: at.z });
  return true;
}

// Once both sides have picked: just enough of them to keep you moving, and fewer and fewer
function press(w, q, dt, team, here, k = 1) {
  const after = about(w, q);
  for (const s of here) {
    const t = (q.wave.every[s] -= dt);
    if (t > 0 || after[s] >= Math.round(Q.trickle(team[s].length) * k)) continue;
    q.wave.every[s] = 1.5;
    send(w, q, s, INTERN);
  }
}

// --- How hard it is, against this party (level2.js HEAT) ---
const heat = (w) => (w.dir.heat ??= 1);
// (and the more often a room's killed them, the slower it goes back up)
const warm = (w, by) => {
  const { least, most } = hallOf(w.dir.q).heat;
  w.dir.heat = Math.max(least, Math.min(most, heat(w) * (by > 1 ? 1 + (by - 1) / (1 + 2 * (w.dir.deaths ?? 0)) : by)));
};
// n of them, to start with; more or fewer now. (At least one, if there were any)
const many = (w, n) => (n > 0 ? Math.max(1, Math.round(n * heat(w))) : 0);
// they've got through a lot of them: was that hard? (sim.js hurt adds up q.lost)
function howWas(w, q) {
  const HEAT = hallOf(q).heat;
  const people = [...w.players.values()].filter((p) => !p.bot);
  const all = people.length ? people : [...w.players.values()];
  const lost = (q.lost ?? 0) / all.reduce((a, p) => a + Math.min(150, p.c.maxHp), 0);
  q.lost = 0;
  warm(w, lost < HEAT.easy ? HEAT.up : lost < HEAT.fine ? HEAT.bit : lost > HEAT.rough ? HEAT.down : 1);
}
// How they come at you now
export function waveNow(w) {
  const q = w.dir.q;
  const k = heat(w);
  const v = q?.act === 'walk' ? (late(q) > 0 ? WAVES_2[2] : AMBUSH) : hallOf(w.dir.q).waves[q?.act === 'out' ? 0 : q?.wave.n ?? 0];
  return { slots: Math.max(1, Math.round(v.slots * k)), every: (v.every / Math.sqrt(k)) * (q?.few === 1 ? Q.alone : 1) };
}

// Wave after wave of them. The next is on its way once both sides have killed the last, or it's taken too long
function waves({ w, q, dt, team, here, call }) {
  const o = q.wave;
  // (out of time: straight to the last)
  if (late(q) > 0 && o.n < 2) {
    Object.assign(o, { n: 2, rest: 3, left: null });
    if (!q.rung) (q.rung = true), later(w, q, 'wave3', undefined, () => q.act === 'hunt');
  }
  const v = hallOf(w.dir.q).waves[o.n];
  const crowd = HALLS[q.n].crowd * heat(w);
  const after = about(w, q);
  if (o.rest > 0) {
    if ((o.rest -= dt) > 0) return;
    o.left = null;
  }
  if (!o.left) {
    // (the ones in the pews are the first of the first)
    o.left = [0, 1].map((s) => {
      const n = team[s].length;
      if (!n) return [0, 0];
      return [Math.max(0, Math.round(v.plain(n) * crowd) - (o.n ? 0 : after[s])), Math.round(v.psycho(n) * crowd)];
    });
    o.t = 0;
    if (!q.n) q.dress.flat().forEach((c, k) => Object.assign(c, { id: 0, next: 0.8 + (k % q.dress[0].length) * Q.apart }));
    w.events.push({ k: 'wave', n: o.n, x: GLASS, y: UP, z: -62 + HALLS[q.n].dz });
  }
  o.t += dt;
  for (const s of here) {
    if ((o.every[s] -= dt) > 0) continue;
    const [plain, mad] = o.left[s];
    if (plain + mad <= 0 || after[s] >= Math.round(v.most(team[s].length) * crowd)) continue;
    o.every[s] = 0.22; // (one after another out of the ceiling)
    const k = mad > 0 && (plain <= 0 || w.rand() < 0.5) ? 1 : 0;
    if (send(w, q, s, k ? PSYCHO : INTERN)) o.left[s][k]--;
  }
  const done = here.every((s) => !after[s] && o.left[s][0] + o.left[s][1] <= 0 && q.dress[s].every((c) => c.next <= 0));
  if (o.n + 1 >= hallOf(w.dir.q).waves.length || !(done || o.t > v.cap)) {
    // (nobody's meant to last through this)
    if (o.n + 1 >= hallOf(w.dir.q).waves.length && o.t > 3 && !o.said) {
      o.said = true;
      for (const s of here) if (!full(q, s)) later(w, q, 'wave4', s, () => !full(q, s));
    }
    return;
  }
  howWas(w, q);
  o.n++;
  o.rest = done ? Q.rest : 0.5;
  later(w, q, o.n === 1 ? 'wave2' : 'wave3', undefined, () => q.act === 'hunt');
}

// The ones in costume, on each side: one of each, every wave, and that's all till the next
function dress(w, q, dt, here) {
  if (q.n || q.wave.rest > 0) return; // (the second room's you've met already)
  for (const s of here) for (const o of q.dress[s]) {
    if (o.next <= 0 || (o.next -= dt) > 0) continue;
    const at = mouth(q, s, w.rand, true); // (they crawl in, so you see them coming)
    const i = spawnHotdog(w.horde, DRESSED, at, true, w.rand);
    if (i < 0) {
      o.next = 0.2;
      continue;
    }
    o.next = 0;
    o.id = w.horde.id[i];
    w.events.push({ k: 'dressed', x: at.x, y: at.y, z: at.z, side: s });
  }
}

// Whoever's hitting a button on side s
function buttons({ w, q, team, real }, s) {
  const { buttons: row, dz } = HALLS[q.n];
  const was = q.picks[s];
  for (const p of team[s]) {
    // (one swing, one button: not every one you go past before it's over)
    const fit = !p.bot && p.c.act && q.swung[p.id] !== p.c.swings ? reaching(w, p) : 0;
    if (fit) hit(q, s, fit, w.time), (q.swung[p.id] = p.c.swings);
    // (a bot goes along with the other side; or if there's nobody real to do it, it works it out)
    const b = p.bot && q.act === 'hunt' && !real[s] && up(p) ? botPick(q, s, real) : null;
    if (b?.fit && Math.hypot(b.x - p.m.x, b.z + dz - p.m.z) < 1.5) hit(q, s, b.fit, w.time);
  }
  if (q.picks[s] === was) return;
  const off = was & ~q.picks[s];
  const b = row[s].find((o) => (q.picks[s] & ~was || off) & o.fit);
  w.events.push({ k: 'press', x: b.x, y: UP, z: b.z + dz, side: s });
  q.sure = 0;
}

function stepHunt(all) {
  const { w, d, q, dt, team, here, real, tell, call, talking } = all;
  if (q.act === 'hunt') why(w, d, tell); // (you went for them before he'd finished: the rest of it)
  if (q.n === PRACTICE) rehearse(all);
  else waves(all), aid(w, q, dt), dress(w, q, dt, here);

  const { dz } = HALLS[q.n];
  for (const s of here) {
    buttons(all, s);
    // (the door stays open, whatever you do after)
    // as many as it takes, any of them, and the door opens. Whether they're the right ones, you find out inside
    if (!full(q, s) || q.open[s]) continue;
    q.open[s] = true;
    w.events.push({ k: 'labdoor', x: DOORS[s], y: UP, z: WARD.z0 + dz, open: 1 });
    call(w, 'open1', s);
    const o = 1 - s;
    if (real[o] && !full(q, o)) later(w, q, q.n === 1 ? 'pick2' : 'pick1', o, () => !full(q, o));
  }
  swamp(all);
  airlock(all);
  if (here.every((s) => full(q, s)) && (q.sure += dt) > Q.think) {
    q.swamp = null; // (you've both done it: it's safe in there again)
    later(w, q, 'open2', undefined, () => q.act === 'out');
    return change(w, q, 'out');
  }

  // every real person on one side, and only bots on the other? Bots can't shout, so there'd be no way to win it: Grace says what they've got
  // over there. With somebody real on each side she never does: that's the game (the Groom's rule, Dec 25)
  q.since += dt;
  const ask = here.find((s) => real[s] && !real[1 - s] && !full(q, s));
  if (ask !== undefined && q.t > Q.tell && q.since > (q.asked ? Q.nag : 0) && !talking(w) && WHY[q.n].every((id) => d.told.has(id))) {
    q.since = 0;
    q.asked = true;
    call(w, 'has' + sum(q.sets[1 - ask]), ask);
  }
}

// The third wave's on, and one side's sat in the airlock while the other makes up its mind? Nobody gets to sit it out. They come
// down through its ceiling and in after you through the door, more and more of them, till the other side's done or you're all
// dead (and a whole side dead is the end of it for both: lost). So both of you want to be quick
function swamp({ w, q, dt, team, here, call }) {
  const end = WARD.z0 + HALLS[q.n].dz;
  const s = q.wave.n === 2 && q.wave.rest <= 0 && here.length > 1 ? here.find((k) => q.open[k] && !full(q, 1 - k) && team[k].some((p) => up(p) && p.m.z < end - 0.45)) : undefined;
  if (s === undefined) {
    // (gone back out? It's shut to them again once nobody's in there)
    if (q.swamp && !team.flat().some((p) => p.m.z < end - 0.45)) q.swamp = null;
    return;
  }
  if (!q.warned) (q.warned = { t: 0 }), call(w, 'swamp1');
  if ((q.warned.t += dt) < SWAMP.warn) return;
  if (!q.swamp) {
    q.swamp = { t: 0, next: 0 };
    w.events.push({ k: 'swarm', x: byGlass(s, 2), y: UP, z: end - 3, side: s, n: 1 });
    later(w, q, 'swamp2');
  }
  const o = q.swamp;
  o.t += dt;
  if ((o.next -= dt) > 0) return;
  const h = w.horde;
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.z[i] < end && sideOf(h.x[i]) === s) n++;
  if (n >= SWAMP.most(team[s].length, o.t)) return;
  o.next = Math.max(SWAMP.fastest, SWAMP.every - o.t * 0.03);
  const at = { kind: 'drop', x: byGlass(s, 0.7 + w.rand() * 3.4), y: UP, z: MEET.z0 + HALLS[q.n].dz + 0.9 + w.rand() * (WARD.z0 - MEET.z0 - 2.2), from: WARD.top - UP - 0.1, spread: 0 };
  spawnHotdog(h, w.rand() < 0.25 ? PSYCHO : INTERN, at, true, w.rand);
}

// The airlock while its doors are open: its own steam does for any that follow you in, and Grace says what it's waiting for
function airlock({ w, q, dt, team, call, talking }) {
  const h = w.horde;
  const end = WARD.z0 + HALLS[q.n].dz;
  if (!q.swamp) for (let i = 0; i < h.used; i++) if (h.on[i] && h.z[i] < end - 0.5) damageHotdog(h, i, 1e6, h.x[i], h.z[i] - 1, 0, 0, w.events, null, 'door', w.time);
  const everyone = [...w.players.values()];
  q.in = everyone.filter((p) => up(p) && p.m.z < end - 0.45).length;
  q.nag = (q.nag ?? 0) - dt;
  if (q.nag > 0 || talking(w) || q.soon.length) return;
  // (somebody down, where there's a door open to be carried to: whoever's side it is, or everybody's once that's all it's waiting for)
  const s = [0, 1].find((k) => q.open[k] && team[k].some((p) => p.c.down) && team[k].some(up));
  if (s !== undefined) call(w, 'fetch1', q.act === 'out' ? undefined : s), (q.nag = 13);
  else if (q.act === 'out' && q.t > Q.late && q.in < everyone.length) call(w, 'stay1'), (q.nag = 13);
}

// Which button someone at m on side s has got in front of them, in room n: near it, and looking right at it
export const facing = (m, s, n = 0) => looking(m, HALLS[n].buttons[s], HALLS[n].dz);
export function looking(m, row, dz = 0) {
  if (m.y > UP + 0.7) return 0;
  const [lx, lz] = [-Math.sin(m.yaw), -Math.cos(m.yaw)];
  for (const b of row) {
    const [x, z] = [m.x - b.x, m.z - dz - b.z];
    const far = x * b.nx + z * b.nz;
    const ahead = -(lx * b.nx + lz * b.nz); // (1: straight at it)
    if (far < -0.3 || far > 2.4 || ahead < 0.45 || Math.hypot(x, z) > 2.8) continue;
    const t = far / ahead;
    if (Math.abs((x + lx * t) * b.nz - (z + lz * t) * b.nx) < 0.6) return b.fit;
  }
  return 0;
}
// and are they hitting it, not something in the way?
function reaching(w, p) {
  const { q } = w.dir;
  const m = p.m;
  const fit = facing(m, p.side, q.n);
  if (!fit) return 0;
  // (once your side's picked, only a deliberate hit changes it: not one meant for an Intern)
  const [far, half] = full(q, p.side) ? [3, Math.PI] : [1.8, 0.9];
  return inCone(w.horde, m.x, m.y, m.z, m.yaw, far, half, 1).length ? 0 : fit;
}
// The button a bot's going for on side s: whatever somebody real's settled on, on the other side, or the right ones
const botPick = (q, s, real) => {
  const want = real[1 - s] ? (full(q, 1 - s) ? q.picks[1 - s] : 0) : q.t > 26 ? q.common : 0;
  return HALLS[q.n].buttons[s].find((b) => b.fit & want && !(b.fit & q.picks[s])) ?? { x: 1e6, z: 1e6, fit: 0, nx: 0, nz: 0 };
};

// Both sides have picked: into the airlock, every one of you
function stepOut(all) {
  const { w, q, dt, team, here } = all;
  if (q.n !== PRACTICE) press(w, q, dt, team, here, Math.max(0.15, 0.6 - q.t / 60)); // (fewer and fewer: somebody might need carrying)
  aid(w, q, dt);
  airlock(all);
  q.shut = q.in === w.players.size ? q.shut + dt : 0;
  if (q.shut < 0.5) return;
  killAll(w);
  w.dir.queue.length = 0;
  w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0 + HALLS[q.n].dz, open: 0 }, { k: 'sealed', x: GLASS, y: UP, z: WARD.z0 - 3 + HALLS[q.n].dz });
  change(w, q, 'tell');
}

// It's shut. Who did you say it was?
function stepTell({ w, q, dt, here, call, talking }) {
  if (!q.asks) (q.asks = true), (q.soon = []), call(w, ['in1', 'in2', 'in3'][q.n]);
  q.since = talking(w) ? 0 : q.since + dt;
  if (q.since < Q.hush && q.t < 9) return;
  q.right = here.every((s) => q.picks[s] === q.common);
  w.events.push({ k: q.right ? 'right' : 'wrong', x: DROP_AT.x, y: UP, z: DROP_AT.z + HALLS[q.n].dz });
  call(w, q.right ? ['right1', 'right2', 'right3'][q.n] : ['wrong1', 'wrongB', 'wrongC'][q.n]);
  if (q.right) q.over = true;
  else if (q.n !== PRACTICE) change(w, q, 'pit');
  else setUp(w, w.dir, PRACTICE, { again: true }), Object.assign(w.dir.q, { placed: true, back: true }); // (nobody minds: back out, and have another go)
}

// Not them. He's hurt; and then there's no floor
function stepPit({ w, q, dt, call, talking }) {
  const h = w.horde;
  const { dz } = HALLS[q.n];
  if (q.t < Q.drop) return;
  if (!q.fell) {
    q.fell = true;
    w.events.push({ k: 'floor', x: DROP_AT.x, y: UP, z: DROP_AT.z + dz });
    call(w, 'wrong2');
    later(w, q, 'pit1');
  }
  // they've all got somebody in them. One after another it comes out (office.js draws that), and gets up
  MACHINES.forEach(([x, z], n) => {
    if (q.t < turnAt(n) + TURN.long || q.freed[n]) return;
    q.freed[n] = true;
    const [dx, bz] = [DROP_AT.x - x, DROP_AT.z - z];
    const r = Math.hypot(dx, bz) || 1;
    spawnHotdog(h, INTERN, { kind: 'walk', x: x + (dx / r) * 1.15, y: PIT.y, z: z + (bz / r) * 1.15 + dz, spread: 0, yaw: Math.atan2(-dx, -bz) }, true, w.rand);
  });
  if (q.t < Q.drop + TURN.first + TURN.long + 1) return;
  if (!q.woke) (q.woke = true), later(w, q, 'pit2'), w.events.push({ k: 'shriek', id: 0, x: DROP_AT.x, y: PIT.y, z: DROP_AT.z + dz });
  // and there were more in the dark. More and more, however many you kill
  q.since += dt;
  if (q.since > 0.2 && h.alive < Q.pitMost) (q.since = 0), edge(w, dz);
  if (q.t > Q.drop + Q.doom) for (const p of w.players.values()) if (up(p)) w.hurt(p, 1e4, p.m.x, p.m.z, true);
}
// one of them, from somewhere along the walls down there
function edge(w, dz) {
  const [x0, x1, z0, z1] = [PIT.x0 + 0.8, PIT.x1 - 0.8, PIT.z0 + 0.8, PIT.z1 - 0.8];
  const [a, b] = [x1 - x0, z1 - z0];
  let u = w.rand() * 2 * (a + b);
  const at = u < a ? [x0 + u, z0] : (u -= a) < b ? [x1, z0 + u] : (u -= b) < a ? [x1 - u, z1] : [x0, z1 - (u - a)];
  spawnHotdog(w.horde, INTERN, { kind: 'walk', x: at[0], y: PIT.y, z: at[1] + dz, spread: 0.4 }, true, w.rand);
}

// For everyone's screens. r: which room; sd: its mazes' number; t: the act (0 to 5), s: s into it; z: whether they've noticed; cs: who's in what, [id, costume,
// ...]; ck: s left, in the second room; pk: what each side's hit; op: whose doors are open; w: which wave (-1: between two); m: how many of the four each side's met; n: how many are in the airlock; o: it was them, and that's it
export const ACTS = ['sit', 'hunt', 'out', 'pit', 'tell', 'walk'];
export function packWard(q) {
  return {
    r: q.n, ...(q.n ? { sd: q.sd } : {}), ...(q.n === 1 && !q.calm && ['walk', 'hunt'].includes(q.act) ? { ck: Math.max(0, Math.ceil(-late(q))) } : {}), t: ACTS.indexOf(q.act), s: Math.round(q.t * 10) / 10, z: q.asleep.map(Number), cs: q.dress.flat().flatMap((o) => (o.id ? [o.id, o.fit] : [])),
    pk: q.picks, op: q.open.map(Number), w: q.wave.rest > 0 ? -1 : q.wave.n, m: q.met.map((o) => o.k), n: q.in, o: q.over ? 1 : 0,
  };
}

// --- What a sensible person would be doing, for bots (and scripts/clumsy.mjs) ---------------
// On the way in: whichever side's short. Then they kill things; one goes to the button, if there's nobody real on
// their side to do it; and out, once the doors are open.
export function wardGoal(w, p, people) {
  const d = w.dir;
  if (d.stage === 'lab') {
    if (!d.unlocked || (people.length && !people.some((o) => o.side !== undefined))) return null; // (you first; if there is a you)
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
  if (!q || p.side === undefined) return [p.m.x, p.m.y, p.m.z]; // (just joined: not on a side till the next tick)
  if (q.calm) return [p.m.x, p.m.y, p.m.z]; // (shut in: nowhere to go)
  const { dz } = HALLS[q.n];
  const [z0, z1] = [WARD.z0 + dz, HALLS[q.n].z1 + dz];
  const s = p.side;
  const n = [...w.players.values()].filter((o) => o.side === s).indexOf(p);
  // (somebody on their side's down? The nearest of them goes back for them, out of the airlock too: nobody else can)
  if (q.act !== 'pit' && q.act !== 'tell' && !q.over) {
    const all = [...w.players.values()].filter((o) => o.side === s);
    for (const o of all) if (o.c.down) {
      const r = (b) => Math.hypot(b.m.x - o.m.x, b.m.z - o.m.z);
      if (all.filter((b) => up(b) && b.bot).every((b) => r(b) >= r(p))) return [o.m.x, o.m.y, o.m.z];
    }
  }
  // out, and well in out of the way
  if (q.over || q.act === 'tell' || (q.open[s] && q.act !== 'pit')) return p.m.z > z0 - 0.4 ? [DOORS[s], UP, z0 - 1.2] : [byGlass(s, 0.8 + (n % 3) * 1.1), UP, z0 - 2 - (n % 4) * 0.8];
  if (p.m.z > z1 - 0.3) return [DOORS[s], UP, z1 - 2];
  const real = [0, 1].map((k) => people.some((o) => o.side === k));
  if (q.act === 'walk') {
    // (with somebody real: keep up with them. Without: on to the next lot)
    const lead = people.find((o) => o.side === s && up(o));
    // (through already: kill whatever's come for you)
    const there = through(q, s) && p.m.z < MAZE_AT.z0 + dz;
    if (!there && lead && lead !== p && Math.hypot(lead.m.x - p.m.x, lead.m.z - p.m.z) > 3.5) return [lead.m.x, UP, lead.m.z];
    if (!there && (!lead || lead === p)) {
      // (on through, to the way out)
      const [u, z] = q.met[s].k >= MEETINGS.length ? [2.5, MAZE_AT.z0 - 3] : cellAt(EXIT);
      return [inFrom(s, u), UP, z + dz];
    }
  }
  if (q.act === 'hunt' && !real[s] && !full(q, s) && n === 0) {
    const b = botPick(q, s, real);
    if (b.fit) return [b.x + b.nx * 0.9, UP, b.z + dz + b.nz * 0.9];
  }
  // whoever's nearest to kill
  const h = w.horde;
  let far = null;
  if (q.act !== 'sit' || !q.asleep[s]) for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || (q.act !== 'pit' && sideOf(h.x[i]) !== s) || h.kind[i] === DRUNK) continue;
    const m = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
    if (!far || m < far[3]) far = [h.x[i], h.y[i], h.z[i], m];
  }
  return far ? far.slice(0, 3) : q.n ? [inFrom(s, 4 + 2 * (n % 3)), UP, z0 + (q.n === 1 ? 5 : 13)] : [byGlass(s, 1.3 + (n % 2)), UP, z1 - 3 - (n >> 1) * 1.2];
}
