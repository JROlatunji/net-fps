// Level 2's first encounter, Quarantine (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js and js/carousel.js draw it.
//
// Two teams in one big hall, with glass down the middle, and four rooms that go
// round it like a merry-go-round. Dr Quench's guests have fallen in love, and the
// glass has come down between them.
//
//   guests  a fight, and nothing else: dozens of them, plain
//   couple  the hall's full of Interns in costume. ONE costume is on both sides of
//           the glass, on one Intern each: they're a couple. They only want each
//           other, so they never hurt you. Nothing tells you which it is: you
//           shout what you can see. Kill all the rest, and both teams hit their
//           buttons together to let the two of them through
//   turn    both teams stand on the same arrow, and the rooms go round
//   (couple, turn, couple: and from the second one, whichever room's on your side
//   is doing something to you, and only the OTHER side can stop it, by standing
//   on the plate for it. They can send you health, too)
//   dance   everybody's got somebody. The glass goes up, and the two teams are
//           together at last, for the length of a song, with everyone who's got
//           nobody to dance with
//
// Kill one of a couple and its other half goes berserk (horde.js MAD); and there's
// another couple once that's dead.
//
// The state, w.dir.q (in pairs: team 0's, team 1's):
//   act        which of those. n: how many couples are together
//   pools      how many Interns are still to come, on that side; lefts: and with those in there; left: in all
//   asleep     they've not turned on you yet, on that side
//   ring       which way round the rooms are (level2.js roomOf). spin: { dir, t } while they're going
//   sets       what the rest of each side have on; common: what the couple have; done: what the ones together had
//   pair       the ids of the couple (0: not there); mad: the id of one who's gone berserk
//   ready      s since everyone but the couple's been dead; press: when each button was last hit
//   hurts      what's wrong on that side ('gas' | 'dark' | 'fire' | null); cured: whether the others are seeing to it
//   calm       Dr Quench is still talking, and the inner doors are shut

import { AID_SENT, BUTTONS, COSTUMES, DOORS, DOUBLES, FRONT, GLASS, HALL, HEART, HURTS, LOCK, PLATES, QUARANTINE as Q, SEATS, UP, WARD, byGlass, inFrom, inWard, onPlate, plateAt, roomOf, sideOf, wardSpot } from './level2.js';
import { INTERN, LOVER, MAD, damageHotdog, spawnHotdog } from './horde.js';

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
  // (a wipe: the part you were on again, and whoever's dead, or together, stays that way)
  const was = restart && d.q ? d.q : null;
  const at = d.hall ?? 0;
  d.q = {
    act: was?.act ?? ['guests', 'couple', 'turn', 'dance'][at], n: was?.n ?? [0, 0, 1, 3][at], ring: was?.ring ?? 0, done: was?.done ?? [[], [], [1], [1, 2, 4]][at],
    set: false, t: 0, left: 0, back: was?.act === 'guests' ? was.left : 0, pools: [0, 0], lefts: [0, 0], asleep: [false, false],
    spin: null, push: 0, arrows: [0, 0], sets: [[], []], common: 0, pair: [0, 0], mad: 0, madSide: -1, next: 0, ready: 0, press: [-99, -99],
    hurts: [null, null], cured: [false, false], sting: [0, 0], dose: [0, 0], restock: [0, 0], since: 0, idle: 0,
    wave: [0, 1].map(() => ({ t: 0, n: 0 })), calm: !at && !d.told.has('ward7'), restart: restart || at > 0, over: false,
  };
}

// --- The hall ------------------------------------------------------------------------
const door = (s, rand) => ({ kind: 'walk', x: inFrom(s, -1.3), y: UP, z: HALL.z + (rand() - 0.5) * (HALL.open * 2 - 1.6), spread: 0.3 });
const slotOf = (h, id) => {
  for (let i = 0; id && i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
};
const up = (p) => !p.c.down;

// They leave you alone while he talks, and till they notice you
export const wardCalm = (q) => (q ? (x) => (q.asleep[sideOf(x)] || q.calm) && 'still' : false);

// Where one of a couple is trying to get to: as near the other as the glass lets it
export function pining(q, id) {
  const s = q?.pair.indexOf(id) ?? -1;
  if (s < 0) return null;
  const yaw = s ? Math.PI / 2 : -Math.PI / 2;
  if (q.ready > 0) return { x: byGlass(s, HEART.x), z: HEART.z, yaw };
  // (both along the glass together, up and down, so they're not always in the same place)
  return { x: byGlass(s, 1.7), z: HALL.z + 9 * Math.sin(q.t * 0.16 + q.n), yaw };
}

// They've noticed: all of that side turn round at once
export function wakeWard(w, s) {
  const q = w.dir.q;
  if (!q?.asleep[s] || q.calm) return;
  q.asleep[s] = false;
  const h = w.horde;
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === s) (h.aggro[i] = 1), n++;
  w.events.push({ k: 'turn', side: s, x: inFrom(s, 6), y: UP, z: HALL.z, n });
}

// The first of them are stood in there before you are
function line(w, q, s, n) {
  q.asleep[s] = true;
  for (const [x, z] of SEATS.slice(0, Math.min(n, q.pools[s]))) if (spawnHotdog(w.horde, INTERN, { kind: 'walk', x: inFrom(s, x), y: UP, z, spread: 0, yaw: 0 }, false, w.rand) >= 0) q.pools[s]--;
}

const shuffled = (list, rand) => list.map((o) => [rand(), o]).sort((a, b) => a[0] - b[0]).map((o) => o[1]);

// The start of a part
function begin(w, q, act, here, team) {
  const h = w.horde;
  Object.assign(q, { act, set: true, t: 0, since: 0, idle: 0, push: 0, ready: 0, dry: 0, pools: [0, 0], lefts: [0, 0], hurts: [null, null], cured: [false, false], sting: [Q.grace, Q.grace], pair: [0, 0], mad: 0, madSide: -1, next: 0, press: [-99, -99] });
  q.wave = [0, 1].map(() => ({ t: 0, n: 0 }));
  if (act === 'guests') {
    for (const s of here) {
      const all = Q.guests(team[s].length);
      q.pools[s] = q.back ? Math.min(all, Math.max(8, Math.round(q.back / here.length))) : all;
      line(w, q, s, Q.start(team[s].length));
    }
    q.back = 0;
  }
  if (act === 'couple') {
    const rooms = [0, 1].map((s) => roomOf(q.ring, s));
    const later = q.n > 0; // (the first is only to learn it on)
    q.hurts = rooms.map((r, s) => (later && team[s].length && team[1 - s].length ? HURTS[r] ?? null : null));
    // who wears what: one thing the same, and nothing else the same
    const all = shuffled(later && rooms.includes('coats') ? DOUBLES : COSTUMES, w.rand).filter((c) => !q.done.includes(c));
    q.common = all.pop();
    const cut = Math.ceil(all.length / 2);
    q.sets = [all.slice(0, cut), all.slice(cut)];
    for (const s of here) q.pools[s] = Q.crowd(team[s].length, q.n);
    if (!later) {
      for (const s of here) line(w, q, s, Q.hunt(team[s].length));
      for (const s of [0, 1]) lovebird(w, q, s, team);
    } else q.next = 1.5;
  }
  if (act === 'dance') {
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === LOVER) (h.on[i] = 0), h.alive--;
    w.events.push({ k: 'glass', x: GLASS, y: UP, z: HALL.z });
  }
}
function lovebird(w, q, s, team) {
  const i = spawnHotdog(w.horde, LOVER, { ...door(s, w.rand) }, true, w.rand);
  if (i < 0) return;
  w.horde.hp[i] = Q.tough(Math.max(1, team[s].length));
  q.pair[s] = w.horde.id[i];
}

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
  const G = w.gates;
  G.labA = G.labB = 1;
  G.lockIn = q.calm ? 1 : 0; // (shut in the airlock till he's done)
  G.glass = q.act === 'dance' ? 0 : 1;
  G.labOut = q.over ? 0 : 1;
  if (q.over) return;

  const team = [[], []];
  for (const p of w.players.values()) team[p.side].push(p);
  const here = [0, 1].filter((s) => team[s].length);
  if (!here.length) return;
  q.apart = here.length > 1;
  if (q.placed && !q.set) begin(w, q, q.act, here, team);

  // Dr Quench lets you in
  if (d.t > 1.5 && q.calm) tell(w, 'ward7');
  if (q.calm && d.told.has('ward7') && !talking(w)) { // (they open once he's said so)
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z1, open: 1 }, { k: 'organ', x: GLASS, y: UP, z: HALL.z });
    q.calm = false;
  }
  if (q.calm || !q.set) return;
  q.t += dt;

  // how many are left, and nobody stuck where they can't be got at
  const after = [0, 0];
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN) after[sideOf(h.x[i])]++;
  for (const s of here) if (!q.asleep[s] && (q.pools[s] > 0 || q.act === 'dance')) {
    const n = team[s].length;
    const want = Q.hunt(n);
    const sent = wave(w, q, s, dt, after[s], q.act === 'dance' ? Math.round(want * Q.last) : Math.min(q.pools[s] + after[s], want));
    if (q.act !== 'dance') q.pools[s] -= sent;
    after[s] += sent;
  }
  for (const s of [0, 1]) q.lefts[s] = q.pools[s] + after[s];
  count(w, q, dt, q.lefts[0] + q.lefts[1]);

  const real = [0, 1].map((s) => team[s].some((p) => !p.bot));
  const all = { w, d, q, dt, team, here, real, tell, call, talking };
  health(all);
  ({ guests: stepGuests, couple: stepCouple, turn: stepTurn, dance: stepDance })[q.act](all);
}

function wave(w, q, s, dt, after, want) {
  const o = q.wave[s];
  o.t += dt;
  if (o.n && after > want * Q.low && o.t < Q.most) return 0;
  let n = 0;
  for (; n < want - after; n++) if (spawnHotdog(w.horde, INTERN, door(s, w.rand), true, w.rand) < 0) break;
  Object.assign(o, { t: 0, n: o.n + 1 });
  return n;
}

// Every last one has to be got at, or it never ends. So any that's been knocked through a wall comes back in, and
// so do the last few, if nobody's managed to kill one in a while
function count(w, q, dt, left) {
  const h = w.horde;
  q.dry = left === q.left && !q.asleep[0] && !q.asleep[1] ? (q.dry ?? 0) + dt : 0;
  const lost = q.dry > Q.lost && left <= 6;
  if (lost) q.dry = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || (h.kind[i] !== INTERN && h.kind[i] !== MAD && h.kind[i] !== LOVER)) continue;
    const [x, z] = [h.x[i], h.z[i]];
    const s = h.kind[i] === LOVER ? Math.max(0, q.pair.indexOf(h.id[i])) : sideOf(x);
    const inside = z > WARD.z0 + 0.2 && z < WARD.z1 + 8 && x > WARD.x[0][0] - 2.4 && x < WARD.x[1][1] + 2.4 && h.y[i] > UP - 0.5 && sideOf(x) === s;
    if (inside && !(lost && h.kind[i] === INTERN)) continue;
    const at = door(s, w.rand);
    [h.x[i], h.y[i], h.z[i]] = [inFrom(s, 1), UP, at.z];
    if (!q.asleep[s]) h.aggro[i] = 1;
  }
  q.left = left;
}

// The first fight: kill them all
function stepGuests({ w, q, dt, team, here }) {
  for (const s of here) {
    if (!q.asleep[s]) continue;
    // (they notice you once you're well in, or after a bit)
    if (q.t > Q.wake || team[s].some((p) => p.m.z < WARD.z1 - 6)) wakeWard(w, s);
  }
  if (q.left <= 0) begin(w, q, 'couple', here, team);
}

// Health: you can't have your own, but the other side can send it
function health({ w, q, dt, team }) {
  for (const s of [0, 1]) {
    q.restock[s] = Math.max(0, q.restock[s] - dt);
    if (q.restock[s] || !team[s].some((p) => up(p) && onPlate(s, 'med', p.m))) {
      q.dose[s] = 0;
      continue;
    }
    if ((q.dose[s] += dt) < Q.dose) continue;
    q.dose[s] = 0;
    // (nobody over there: it's yours)
    const to = team[1 - s].length ? 1 - s : s;
    const k = AID_SENT(to).map((n) => w.pickups[n]).find((o) => o?.used);
    if (!k) continue;
    k.used = false;
    q.restock[s] = Q.restock;
    w.events.push({ k: 'sent', x: k.x, y: k.y, z: k.z, side: to });
  }
}

// What's wrong on each side, and whether the other side's seeing to it
function hazards({ w, q, dt, team, call, talking, real, d }) {
  for (const s of [0, 1]) {
    if (!q.hurts[s]) continue;
    q.cured[s] = team[1 - s].some((p) => up(p) && onPlate(1 - s, 'cure', p.m));
    if (q.cured[s]) {
      q.sting[s] = Math.max(q.sting[s], 2);
      continue;
    }
    if (q.hurts[s] === 'dark' || (q.sting[s] -= dt) > 0) continue;
    q.sting[s] = Q.stingEvery;
    for (const p of team[s]) if (up(p) && p.m.z < WARD.z1) w.hurt(p, Q.sting, p.m.x, p.m.z, true);
  }
  // (told once each, only the ones who can do something about it)
  if (talking(w)) return;
  for (const s of [0, 1]) {
    const id = q.hurts[s] && 'cure' + q.hurts[s];
    if (!id || q.cured[s] || !real[1 - s] || d.told.has(id) || q.t < 1) continue;
    d.told.add(id);
    return void call(w, id, 1 - s);
  }
}

// Find them, and get them together
function stepCouple(all) {
  const { w, d, q, dt, team, here, real, tell, call, talking } = all;
  const h = w.horde;
  if (!q.n) {
    // why, and how. Nobody stirs till it's been said (or you hit one)
    for (const id of ['pair1', 'pair2']) tell(w, id);
    if (d.told.has('pair2') && !talking(w)) for (const s of here) wakeWard(w, s);
  }
  if (q.asleep[0] || q.asleep[1]) return;
  hazards(all);

  // one of them's been killed: the other one's not taking it well
  if (q.pair[0] && q.pair[1]) for (const s of [0, 1]) {
    if (slotOf(h, q.pair[s]) >= 0) continue;
    const i = slotOf(h, q.pair[1 - s]);
    q.pair = [0, 0];
    q.ready = 0;
    // (it's after whoever's on its side; or if there's nobody, whoever did it)
    const to = team[1 - s].length ? 1 - s : s;
    if (i >= 0) {
      h.kind[i] = MAD;
      h.hp[i] = Q.mad(team[to].length);
      h.aggro[i] = 1;
      if (to === s) h.x[i] = byGlass(s, 2);
      q.mad = h.id[i];
      q.madSide = to;
      w.events.push({ k: 'mad', id: h.id[i], x: h.x[i], y: UP, z: h.z[i], side: to });
    }
    if (real.some(Boolean)) call(w, 'heart1');
    break;
  }
  if (q.mad) {
    if (slotOf(h, q.mad) >= 0) return;
    q.mad = 0;
    q.madSide = -1;
    q.next = Q.again;
  }
  // a couple, if there isn't one (in the same thing, so what you've worked out still holds)
  if (!q.pair[0] || !q.pair[1]) {
    if ((q.next -= dt) > 0) return;
    for (const s of [0, 1]) if (!q.pair[s]) lovebird(w, q, s, team);
    return;
  }
  for (const s of [0, 1]) {
    const i = slotOf(h, q.pair[s]);
    if (w.time - h.lastHit[i] > Q.heal) h.hp[i] = Q.tough(Math.max(1, team[s].length));
  }

  // stuck? Nobody real on the other side to ask: Grace says
  q.since += dt;
  if (!q.ready && q.since > (q.apart && real[0] && real[1] ? 1e9 : q.n ? 5 : 2) && !talking(w)) {
    q.since = -Q.nag;
    call(w, 'fit' + q.common);
  }

  // only the two of them left: both buttons, together
  if (q.left > 0) {
    q.ready = 0;
    return;
  }
  if (!q.ready) w.events.push({ k: 'readynow', x: GLASS, y: UP, z: HEART.z });
  q.ready += dt;
  if (q.ready > 1) tell(w, 'pair3');
  const there = [0, 1].every((s) => {
    const i = slotOf(h, q.pair[s]);
    return Math.hypot(h.x[i] - byGlass(s, HEART.x), h.z[i] - HEART.z) < 0.9;
  });
  if (!there) return;
  const bell = (s) => {
    if (w.time - q.press[s] > 0.5) w.events.push({ k: 'press', x: BUTTONS[s].x, y: UP, z: BUTTONS[s].z, side: s });
    q.press[s] = w.time;
  };
  for (const s of here) {
    for (const p of team[s]) if (!p.bot && p.c.act && at(p, s, 2.1, true)) bell(s);
    // (a bot hits it when the other side has, or if there's nobody real over there to wait for)
    if (team[s].some((p) => p.bot && up(p) && at(p, s, 2.4)) && !(team[s].some((p) => !p.bot && at(p, s, 2.4))) && (w.time - q.press[1 - s] < 0.7 || (!real[1 - s] && Math.floor(w.time / 2.5) !== Math.floor((w.time - dt) / 2.5)))) bell(s);
  }
  for (const s of [0, 1]) if (!team[s].length) q.press[s] = q.press[1 - s];
  if (Math.abs(q.press[0] - q.press[1]) > Q.together || w.time - Math.max(...q.press) > 0.5) {
    if (q.ready < Q.idle) return;
  }

  // through they go
  for (const id of q.pair) {
    const i = slotOf(h, id);
    h.on[i] = 0;
    h.alive--;
  }
  // (and it does everybody good)
  for (const p of w.players.values()) if (up(p) && p.c.hp < p.c.maxHp) {
    p.c.hp = Math.min(p.c.maxHp, p.c.hp + 50);
    w.events.push({ k: 'heal', p: p.id });
  }
  q.done = [...q.done, q.common];
  q.n++;
  w.events.push({ k: 'together', x: GLASS, y: UP, z: HEART.z, n: q.n, fit: q.common });
  begin(w, q, q.n >= Q.couples ? 'dance' : 'turn', here, team);
}

// Round go the rooms
function stepTurn({ w, q, dt, team, here, tell }) {
  if (q.spin) {
    if ((q.spin.t += dt) < Q.spin) return;
    q.ring = (((q.ring + q.spin.dir) % 4) + 4) % 4;
    q.spin = null;
    w.events.push({ k: 'stopped', x: GLASS, y: UP, z: HALL.z });
    begin(w, q, 'couple', here, team);
    return;
  }
  if (q.t < 2) return;
  tell(w, q.n === 1 ? 'turn1' : 'turn2');
  q.idle += dt;
  const on = (s, k) => team[s].some((p) => up(p) && onPlate(s, k, p.m));
  q.arrows = [0, 1].map((s) => (on(s, 'back') ? 1 : 0) + (on(s, 'on') ? 2 : 0));
  const way = here.reduce((a, s) => a & q.arrows[s], 3);
  // (both of them, on both sides? Then nobody's made their minds up)
  const dir = way === 1 ? -1 : way === 2 ? 1 : 0;
  q.push = dir ? (q.pushDir === dir ? q.push : 0) + dt : Math.max(0, q.push - dt * 2);
  if (dir) q.pushDir = dir;
  if (q.push < Q.push && q.idle < Q.lazy) return;
  q.spin = { dir: q.pushDir ?? 1, t: 0 };
  q.push = 0;
  w.events.push({ k: 'spin', x: GLASS, y: UP, z: HALL.z, dir: q.spin.dir });
}

// The first dance: everybody, for the length of a song
function stepDance({ w, d, q, tell }) {
  const h = w.horde;
  tell(w, 'dance1');
  tell(w, 'dance2');
  if (q.t < Q.song) return;
  for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
  q.over = true;
  q.left = 0;
  d.queue.length = 0;
  for (const id of ['dance3', 'mag1', 'mag2', 'mag3']) tell(w, id);
  w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 1 });
}

// Is p at team s's button (and looking at it)?
function at(p, s, r, look = false) {
  const [dx, dz] = [BUTTONS[s].x - p.m.x, BUTTONS[s].z - p.m.z];
  const d = Math.hypot(dx, dz);
  return d < r && (!look || d < 0.5 || (-Math.sin(p.m.yaw) * dx - Math.cos(p.m.yaw) * dz) / d > 0.5);
}

// For everyone's screens. t: the act (0 to 3); n: couples together, dn: and what they had on; l: how many are left,
// m: on each side; z: whether they've noticed; r: the rooms, sp: [dir, how far round, 0 to 1] while they go; ar: who's
// on which arrow, pu: how long, 0 to 1; hz: what's wrong on each side, cu: whether it's being seen to; md: health to
// send; cs: what the rest have on, c: and the couple; rd: they're ready; br: which side the berserk one's on (-1:
// none); bt: buttons just hit; sg: s left of the song; o: all over
export const ACTS = ['guests', 'couple', 'turn', 'dance'];
export function packWard(q, time) {
  return {
    t: ACTS.indexOf(q.act), n: q.n, dn: q.done, l: q.left, m: q.lefts, a: q.apart === false ? 1 : 0, z: q.asleep.map(Number), r: q.ring,
    sp: q.spin ? [q.spin.dir, Math.round((q.spin.t / Q.spin) * 1000) / 1000] : 0, ar: q.arrows, pu: Math.min(1, Math.round((q.push / Q.push) * 20) / 20),
    hz: q.hurts, cu: q.cured.map(Number), md: q.restock.map((v) => (v ? 0 : 1)), cs: q.sets, c: q.common, rd: q.ready > 0 ? 1 : 0, br: q.madSide,
    bt: q.press.map((v) => (time - v < 0.6 ? 1 : 0)), sg: q.act === 'dance' ? Math.max(0, Math.ceil(Q.song - q.t)) : 0, o: q.over ? 1 : 0,
  };
}

// --- What a sensible person would be doing, for bots (and scripts/clumsy.mjs) ---------------
// On the way in: whichever side's short. Then: one of them stands on whatever plate the other side needs, and the
// rest kill things; one goes to the button when the couple's ready; and all of them go to the arrow somebody real's on.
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
  if (!q || p.side === undefined) return [p.m.x, p.m.y, p.m.z]; // (just joined: not on a side till the next tick)
  if (q.calm) return [p.m.x, p.m.y, p.m.z]; // (shut in: nowhere to go)
  if (q.over) return p.m.z > WARD.z0 ? [DOORS[p.side], UP, WARD.z0 - 1.6] : [GLASS, UP, WARD.z0 - 3];
  const h = w.horde;
  const s = p.side;
  const team = [...w.players.values()].filter((o) => o.side === s && up(o));
  const n = team.indexOf(p);
  if (p.m.z > WARD.z1 - 0.3) return [DOORS[s], UP, WARD.z1 - 2];
  const spot = (k) => {
    const o = plateAt(s, k);
    return [o.x, UP, o.z];
  };
  if (q.act === 'turn') {
    if (q.spin) return [byGlass(s, 5 + n), UP, HALL.z];
    const lead = [...w.players.values()].find((o) => !o.bot && up(o) && o.side !== undefined && ['back', 'on'].some((k) => onPlate(o.side, k, o.m)));
    return spot(lead && onPlate(lead.side, 'back', lead.m) ? 'back' : 'on');
  }
  // the plate for what's wrong on the other side: the last of the bots, or of you
  if (q.act === 'couple' && q.hurts[1 - s]) {
    const helper = [...team].reverse().find((o) => o.bot) ?? team[team.length - 1];
    if (helper === p && !(q.ready && team.length < 2)) return spot('cure');
  }
  if (q.act === 'couple' && q.ready && n === 0) return [BUTTONS[s].x + (s ? 0.9 : -0.9), UP, BUTTONS[s].z];
  // whoever's nearest to kill
  let far = null;
  if (!q.asleep[s]) for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] === LOVER || (q.act !== 'dance' && sideOf(h.x[i]) !== s)) continue;
    const m = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
    if (!far || m < far[3]) far = [h.x[i], UP, h.z[i], m];
  }
  return far ? far.slice(0, 3) : [inFrom(s, 7) + ((n % 3) - 1) * 0.9, UP, HALL.z + 5 - (n % 2)];
}
