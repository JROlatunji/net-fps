// Level 2's first stage, Quarantine (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js draws it.
//
// Two teams, a half each, with glass between, and three rooms one after the other.
// The ceremony and the reception are a fight: dozens of Interns who are guests at
// Dr Quench's wedding, till there are none left, and the door opens on the next.
// Then the steriliser, three rounds of it, both sides at once (the Groom's own design, Dec 25). The room's
// full of Interns in costume, and on each side ONE of them is still partly human. That's why it can't bring
// itself to hurt you (horde.js HUMAN), and why it can be changed back; and your old intern has a staff pass,
// which the doors need. Which one it is, by what it's wearing, is only on the OTHER side's screen, so they
// shout it. You kill all the rest, lead that one onto the grid in your floor, and they hit the button.
// With any of the others on there too it goes wrong, and kills the lot. Lose the one you're saving, that way
// or by killing it, and there's another in a moment, and more of the rest with it.
//
// The state, w.dir.q (in pairs: team 0's, team 1's):
//   room       0 the ceremony, 1 the reception, 2 the steriliser
//   pool       how many are still to come in this room, both sides between them; left: and with those in there
//   asleep     they've not turned on you yet, on that side
//   round      in the steriliser, 0 to 2 (-1: it's not started). saved: how many that side has
//   want       what the one they're saving has on; human: its id (0: none just now); next: s till there's another
//   pools      how many of the rest are still to come, on that side; lefts: and with those in there
//   charge     their grid, 0 to 1: fires at 1. hum: s left of it about to go off
//   on         s the one they're saving has been on their grid, alone; any: whether anything is
//   calm       Dr Quench is still talking, and the inner doors are shut

import { BUTTONS, DANCERS, DOORS, FRONT, GLASS, GRID, GRIDS, HALLS, HALL_CAGES, HALL_DOOR, COSTUMES, CROWD, LOCK, QUARANTINE as Q, SEATS, UP, WARD, hallOf, inFrom, inWard, onGrid, sideOf, wardSpot } from './level2.js';
import { HUMAN, INTERN, damageHotdog, spawnHotdog } from './horde.js';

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
  if (!d.unlocked && d.told.has('lab9') && !d.asked && !talking(w) && d.loose && (!w.horde.alive || d.looseT > LOCK.clear)) {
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
export function place(p, n, room = 0) {
  const at = wardSpot(p.side, n, room);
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
  // (a wipe: the room you were in, and whoever's dead stays dead)
  const was = restart && d.q ? d.q : null;
  const room = was?.room ?? d.hall ?? 0;
  d.q = {
    room, pool: 0, left: 0, back: was?.left ?? 0, asleep: [false, false], set: false, t: 0,
saved: was ? [...was.saved] : [0, 0], round: -1, want: [0, 0], human: [0, 0], next: [0, 0], pools: [0, 0], lefts: [0, 0], charge: [1, 1], hum: [0, 0], on: [0, 0], any: [false, false], since: [0, 0],
    wave: [0, 1].map(() => ({ t: 0, n: 0 })), calm: !room && !d.told.has('ward7'), restart: restart || room > 0, over: false,
  };
}

// --- The rooms ------------------------------------------------------------------------
const cage = (s, room, rand) => ({ kind: 'walk', x: inFrom(s, 1.1), y: UP, z: HALL_CAGES[room][Math.floor(rand() * HALL_CAGES[room].length)], spread: 0.8 });
const slotOf = (h, id) => {
  for (let i = 0; id && i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
};

// They leave you alone: all of them while he talks, and in a room, till they notice
export const wardCalm = (q) => (q ? (x, z) => (q.asleep[sideOf(x)] || q.calm) && hallOf(z) === q.room && (q.room === 1 ? true : 'still') : false);

// They've noticed: all of that side turn round at once
export function wakeWard(w, s) {
  const q = w.dir.q;
  if (!q?.asleep[s] || q.calm) return;
  q.asleep[s] = false;
  const h = w.horde;
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === s) (h.aggro[i] = 1), n++;
  w.events.push({ k: 'turn', side: s, x: inFrom(s, 6), y: UP, z: (HALLS[q.room].z0 + HALLS[q.room].z1) / 2, n });
}

// Everyone who's in a room to start with, before you are
function seat(w, q, team) {
  q.set = true;
  q.t = 0;
  const n = Math.max(1, team[0].length, team[1].length);
  const sides = [0, 1].filter((s) => team[s].length);
  if (q.room > 1) return;
  const all = Q.halls[q.room](n) * sides.length;
  q.pool = q.back ? Math.min(all, Math.max(q.back, 8 * sides.length)) : all;
  q.back = 0;
  for (const s of sides) {
    q.asleep[s] = true;
    for (const [x, z] of (q.room ? DANCERS : SEATS).slice(0, Math.min(Q.start(team[s].length), Math.floor(q.pool / (s === sides[0] ? sides.length : 1))))) {
      if (spawnHotdog(w.horde, INTERN, { kind: 'walk', x: inFrom(s, x), y: UP, z, spread: 0, yaw: 0 }, false, w.rand) >= 0) q.pool--;
    }
  }
}

export function stepWard(w, d, dt, { tell, call, talking }) {
  const q = d.q;
  const h = w.horde;
  // everyone on their own side
  const fresh = sides(w);
  if (!q.placed) {
    q.placed = d.t > 0.12; // (a few times over: starting at a checkpoint puts everyone in one place first)
    if (q.restart) [...w.players.values()].forEach((p) => place(p, [...w.players.values()].filter((o) => o.side === p.side).indexOf(p), q.room));
    else fresh.concat([...w.players.values()].filter((p) => !inWard(p.m))).forEach((p, n) => place(p, n));
  } else fresh.forEach((p, n) => place(p, n, q.room));
  const G = w.gates;
  G.labA = G.labB = 1;
  G.lockIn = q.calm ? 1 : 0; // (shut in the airlock till he's done)
  G.hallA = q.room > 0 ? 0 : 1;
  G.hallB = q.room > 1 ? 0 : 1;
  G.labOut = q.over ? 0 : 1;
  if (q.over) return;

  const team = [[], []];
  for (const p of w.players.values()) team[p.side].push(p);
  if (q.placed && !q.set) seat(w, q, team);

  // Dr Quench (he's said who he is outside)
  if (d.t > 1.5 && q.calm) tell(w, 'ward7');
  if (q.calm && d.told.has('ward7') && !talking(w)) { // (they open once he's said so)
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z1, open: 1 }, { k: 'organ', x: GLASS, y: UP, z: HALLS[0].z0 });
    q.calm = false;
  }
  if (q.calm || !q.set) return;

  const after = [0, 0];
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN) after[sideOf(h.x[i])]++;
  if (q.room) tell(w, 'hall' + q.room);
  if (q.room < 2) return stepHall(w, d, q, dt, team, after);
  stepTrap(w, d, q, dt, team, after, { tell, call, talking });
}

// The horde, in waves: so many after each side, and more once most of those are dead, or when it's been long enough
function wave(w, q, s, dt, after, want) {
  const o = q.wave[s];
  o.t += dt;
  if (o.n && after > want * Q.low && o.t < Q.most) return 0;
  let n = 0;
  for (; n < want - after; n++) spawnHotdog(w.horde, INTERN, cage(s, q.room, w.rand), true, w.rand);
  Object.assign(o, { t: 0, n: o.n + 1 });
  return n;
}

// The ceremony, and the reception: kill them all
function stepHall(w, d, q, dt, team, after) {
  const { z1, z0 } = HALLS[q.room];
  if ([...w.players.values()].some((p) => p.m.z < z1 - 0.5)) q.t += dt;
  for (const s of [0, 1]) {
    const inside = team[s].filter((p) => p.m.z < z1 - 0.5);
    if (q.asleep[s]) {
      // (they notice you once you're well in, or after a bit)
      if (q.t > Q.wake || inside.some((p) => p.m.z < z1 - 6)) wakeWard(w, s);
    } else if (team[s].length && q.pool > 0) q.pool -= wave(w, q, s, dt, after[s], Math.min(q.pool + after[s], Q.hunt(team[s].length)));
  }
  count(w, q, dt, q.pool + after[0] + after[1]);
  if (q.left > 0) return;
  w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: z0, open: 1 });
  q.room++;
  q.set = false;
  q.wave = [0, 1].map(() => ({ t: 0, n: 0 }));
  if (q.room === 1) w.events.push({ k: 'organ', x: GLASS, y: UP, z: (HALLS[1].z0 + HALLS[1].z1) / 2, fast: 1 });
}

// How many are left in the room, and making sure they can all be got at
function count(w, q, dt, left) {
  const { z1, z0 } = HALLS[q.room];
  // Every last one has to be got at, or the door never opens. So any that's been knocked through a wall or a
  // shut door comes back out of a cage; and so do the last few, if nobody's managed to kill one in a while
  const h = w.horde;
  q.dry = left === q.left && !q.asleep[0] && !q.asleep[1] ? (q.dry ?? 0) + dt : 0;
  const lost = q.dry > Q.lost && left <= 6;
  if (lost) q.dry = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.kind[i] !== INTERN) continue;
    const [x, z] = [h.x[i], h.z[i]];
    const s = sideOf(x);
    if (!lost && z > z0 + 0.2 && z < z1 - 0.05 && x > WARD.x[s][0] && x < WARD.x[s][1] && h.y[i] > UP - 0.5) continue;
    if (!lost && q.room && z >= z1 - 0.05 && z < HALLS[0].z1) continue; // (it followed somebody back into the last room: fine)
    const at = cage(s, q.room, w.rand);
    [h.x[i], h.y[i], h.z[i]] = [at.x, UP, at.z];
    if (!q.asleep[s]) h.aggro[i] = 1;
  }
  q.left = left;
}

// The steriliser
function stepTrap(w, d, q, dt, team, after, { tell, call, talking }) {
  const h = w.horde;
  // (nothing till somebody's in there)
  if (!q.begun) {
    if (![...w.players.values()].some((p) => p.m.z < HALLS[2].z1 - 0.5)) return;
    q.begun = true;
    q.inT = 0;
  }
  // (anyone who hasn't come through in a while is brought in: it takes both sides, so nobody can hold it up)
  const was = q.inT;
  q.inT += dt;
  if (was < Q.bring && q.inT >= Q.bring) [...w.players.values()].filter((p) => hallOf(p.m.z) !== 2).forEach((p, n) => {
    place(p, n, 2);
    p.m.z = HALLS[2].z1 - 1.5; // (right inside)
  });
  const real = [0, 1].map((s) => team[s].some((p) => !p.bot));
  const here = [0, 1].filter((s) => team[s].length);
  const apart = (q.apart = here.length > 1);
  const round = Math.min(...here.map((s) => q.saved[s]));
  if (round >= Q.rounds) {
    for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
    q.over = true;
    d.queue.length = 0;
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 1 });
    return;
  }

  // a new round, for whoever hasn't done this one: a different costume each, and not the last one
  if (q.round !== round) {
    q.round = round;
    const outfits = COSTUMES.filter((c) => !q.want.includes(c)).map((c) => [w.rand(), c]).sort((a, b) => a[0] - b[0]).map((o) => o[1]);
    for (const s of here) {
      if (q.saved[s] > round) continue;
      q.want[s] = outfits.pop();
      q.pools[s] = Q.crowd(team[s].length, round);
      q.next[s] = 1;
      q.since[s] = 0;
      q.wave[s] = { t: 0, n: 0 };
    }
    q.dry = 0;
    // the first lot are in there when you come in, standing about in their costumes, and don't stir till it's
    // been explained (or you hit one): nobody can listen, or shout, with a horde on them
    if (!round && !q.lined) {
      q.lined = true;
      for (const s of here) {
        const spots = CROWD.map((o) => [w.rand(), o]).sort((a, b) => a[0] - b[0]).map((o) => o[1]).slice(0, Math.min(CROWD.length, Q.hunt(team[s].length) + 1));
        spots.forEach(([x, z], n) => {
          const i = spawnHotdog(h, n ? INTERN : HUMAN, { kind: 'walk', x: inFrom(s, x), y: UP, z, spread: 0, yaw: 0 }, false, w.rand);
          if (i < 0) return;
          if (n) return void q.pools[s]--;
          h.hp[i] = Q.tough(team[s].length);
          q.human[s] = h.id[i];
        });
        q.asleep[s] = true;
      }
    }
  }
  // why, and how: everybody hears all of it
  const how = apart ? 'ward8' : 'ward9';
  for (const id of ['ward6', how]) tell(w, id);
  if (d.told.has(how) && !talking(w)) for (const s of [0, 1]) wakeWard(w, s);

  // whoever's at the button isn't followed by the one you're saving, if there's anybody else up to follow (or it
  // stands by them, and nobody can get it to the grid)
  for (const s of [0, 1]) {
    const near = (p) => Math.hypot(p.m.x - BUTTONS[s].x, p.m.z - BUTTONS[s].z) < 3.2;
    const spare = team[s].some((p) => !p.c.down && !near(p));
    for (const p of team[s]) p.busy = spare && near(p);
  }

  let left = 0;
  for (const s of here) {
    if (q.saved[s] > round) {
      q.lefts[s] = q.on[s] = 0;
      q.any[s] = false;
      continue;
    }
    // the rest of them
    if (q.pools[s] > 0 && !q.asleep[s]) q.pools[s] -= wave(w, q, s, dt, after[s], Math.min(q.pools[s] + after[s], Q.hunt(team[s].length)));
    left += q.lefts[s] = q.pools[s] + after[s];

    // the one to save
    let b = slotOf(h, q.human[s]);
    if (b < 0 && q.human[s]) {
      // (they killed it)
      q.human[s] = 0;
      q.next[s] = Q.again;
      q.pools[s] += Q.more(team[s].length);
      w.events.push({ k: 'lostone', side: s, x: GRIDS[s].x, y: UP, z: GRIDS[s].z });
      if (real[s] && w.time - (q.scold ?? -99) > 4) call(w, 'lost1', s);
    }
    if (b < 0 && (q.next[s] -= dt) <= 0) {
      b = spawnHotdog(h, HUMAN, cage(s, 2, w.rand), true, w.rand);
      if (b >= 0) {
        h.hp[b] = Q.tough(team[s].length);
        q.human[s] = h.id[b];
      }
    }
    if (b >= 0 && w.time - h.lastHit[b] > Q.heal) h.hp[b] = Q.tough(team[s].length);

    // the grid: the other side's button fires it (or it goes by itself, if there's nobody standing over there to, or they've gone to sleep)
    const others = crowded(h, s);
    const there = b >= 0 && onGrid(s, h.x[b], h.z[b]);
    q.on[s] = there && !others ? q.on[s] + dt : 0;
    q.any[s] = there || others > 0;
    const over = team[1 - s]?.filter((p) => !p.c.down) ?? [];
    if (q.hum[s] > 0) {
      if ((q.hum[s] -= dt) <= 0) zap(w, q, s, { call, real });
    } else {
      q.charge[s] = Math.min(1, q.charge[s] + dt / Q.charge);
      const press = over.some((p) => (p.bot ? q.on[s] > 0.4 && at(p, 1 - s, 2.4) : p.c.act && at(p, 1 - s, 2.1, true)));
      if (q.charge[s] >= 1 && ((press && q.any[s]) || q.on[s] > (over.length ? Q.idle : 0.9))) {
        q.hum[s] = Q.hum;
        q.charge[s] = 0;
        w.events.push({ k: 'hum', x: BUTTONS[1 - s].x, y: UP, z: BUTTONS[1 - s].z, side: 1 - s });
      }
    }

    // what to do now, to whoever it's for
    if (!q.asleep[s]) q.since[s] += dt;
    if (talking(w)) continue;
    if (q.on[s] > 2 && q.charge[s] >= 1 && w.time - (q.told ?? -99) > 9 && over.some((p) => !p.bot)) {
      q.told = w.time;
      call(w, 'zap1', 1 - s);
    } else if (!q.lefts[s] && b >= 0 && q.led !== round + s / 2 && real[s]) {
      q.led = round + s / 2;
      call(w, 'zap2', s);
    } else if (q.since[s] > (real[1 - s] ? Q.nag : 2) && real[s]) {
      // (nobody real over there to shout which it is, or nobody has)
      q.since[s] = real[1 - s] ? 0 : -Q.nag;
      call(w, 'fit' + q.want[s], s);
    }
  }
  count(w, q, dt, left);
}

// Is p at team s's button (and looking at it)?
function at(p, s, r, look = false) {
  const [dx, dz] = [BUTTONS[s].x - p.m.x, BUTTONS[s].z - p.m.z];
  const d = Math.hypot(dx, dz);
  return d < r && (!look || d < 0.5 || (-Math.sin(p.m.yaw) * dx - Math.cos(p.m.yaw) * dz) / d > 0.5);
}
export const atButton = (m) => at({ m }, sideOf(m.x), 2.1, true);
// How many of the rest are on side s's grid
function crowded(h, s) {
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN && onGrid(s, h.x[i], h.z[i])) n++;
  return n;
}

// It goes off. The one they're saving, on its own: changed back. Anything else, or both: all dead
function zap(w, q, s, { call, real }) {
  const h = w.horde;
  const g = GRIDS[s];
  w.events.push({ k: 'zap', x: g.x, y: UP, z: g.z, side: s });
  const b = slotOf(h, q.human[s]);
  const there = b >= 0 && onGrid(s, h.x[b], h.z[b], 0.3);
  if (there && !crowded(h, s)) {
    const [x, z] = [h.x[b], h.z[b]];
    h.on[b] = 0;
    h.alive--;
    q.human[s] = 0;
    q.on[s] = 0;
    q.saved[s]++;
    w.events.push({ k: 'saved', x, y: UP, z, side: s, n: q.saved[s] });
    if (q.saved[0] + q.saved[1] === 1) call(w, 'saved1');
  } else {
    for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === s && onGrid(s, h.x[i], h.z[i], i === b ? 0.3 : 0)) damageHotdog(h, i, 1e6, g.x, g.z, 0, 3, w.events, null, 'zap', w.time);
    if (there && real.some(Boolean)) {
      q.scold = w.time;
      call(w, 'lost2');
    }
  }
  // (your friends, sending you into the air)
  for (const p of w.players.values()) {
    if (p.side !== s || p.c.down || !onGrid(s, p.m.x, p.m.z)) continue;
    Object.assign(p.m, { vy: 9.5, g: 0, vx: (p.m.x - g.x) * 2.5, vz: (p.m.z - g.z) * 2.5 });
    p.c.kd = Math.max(p.c.kd, 1);
    w.hurt(p, 12, g.x, g.z, true);
  }
}

// For everyone's screens. r: the room; l: how many are left in it; a: there's only one side; z: whether they've
// noticed; b: how many are saved; n: how many are left to kill on each side, w: and what the one to save has on;
// c: how charged each grid is (2: going off); on: 2, the one to save's on it, alone; 1, something is; o: all over
export function packWard(q) {
  return {
    r: q.room, l: q.left, a: q.apart === false ? 1 : 0, z: q.asleep.map(Number), b: q.saved, n: q.lefts, w: q.want,
    c: q.charge.map((c, s) => (q.hum[s] > 0 ? 2 : Math.round(c * 20) / 20)), on: q.any.map((v, s) => (q.on[s] > 0 ? 2 : Number(v))), o: q.over ? 1 : 0,
  };
}

// --- What a sensible person would be doing, for bots (and scripts/clumsy.mjs) ---------------
// On the way in: whichever side's short. Then: kill the rest; once there's only the one to save, get to the far
// side of the grid from it; and whoever's nearest the button hits it when theirs is on.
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
  if (q.room < 2 || !q.begun || (hallOf(p.m.z) === 2 && q.lefts[p.side] > 0 && !presses(w, q, p))) {
    // (on through the door, and into the middle of it, each a bit apart)
    const n = [...w.players.values()].filter((o) => o.side === s).indexOf(p);
    const H = HALLS[q.room];
    if (p.m.z > H.z1 + 0.4 && q.room) return [HALL_DOOR.x[s], UP, H.z1 - 1.5];
    // (whoever's still in there, if there are only a few)
    let far = null;
    if (!q.asleep[s]) for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] !== HUMAN && sideOf(h.x[i]) === s && (!far || Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < far[3])) far = [h.x[i], UP, h.z[i], Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z)];
    return far ? far.slice(0, 3) : [inFrom(s, q.room ? 7 : 12.4) + ((n % 3) - 1) * 0.8, UP, H.z1 - (q.room ? 7 : 7.5) - (n % 2)];
  }
  const mates = [...w.players.values()].filter((o) => o.side === s && !o.c.down);
  if (p.m.z > HALLS[2].z1 + 0.4) return [HALL_DOOR.x[s], UP, HALLS[2].z1 - 1.5];
  if (presses(w, q, p) || (q.saved[s] > q.round && mates[0] === p)) return [BUTTONS[s].x + (s ? 1 : -1), UP, BUTTONS[s].z];
  const b = slotOf(h, q.human[s]);
  if (b >= 0) {
    // (all of them together: anybody off on their own draws it away)
    const k = mates.indexOf(p);
    // on the far side of the grid from it, so it comes across to you
    const g = GRIDS[s];
    let [dx, dz] = [g.x - h.x[b], g.z - h.z[b]];
    const l = Math.hypot(dx, dz);
    if (l < 1.2) [dx, dz] = [0, p.m.z < g.z ? -1 : 1];
    else [dx, dz] = [dx / l, dz / l];
    const x = Math.max(WARD.x[s][0] + 3, Math.min(WARD.x[s][1] - 0.6, g.x + dx * (GRID + 1.2)));
    return [x + (s ? 1 : -1) * 0.7 * (k % 3), UP, g.z + (dz || 0.01) * (GRID + 1.2) + (Math.abs(x - (g.x + dx * (GRID + 1.2))) > 0.3 ? (dz < 0 ? -2.5 : 2.5) : 0)];
  }
  return [GRIDS[s].x + (s ? 4.5 : -4.5), UP, GRIDS[s].z];
}
// Is it p who should go and hit the button? (theirs is on its own on the grid, or about to be: whoever's nearest)
function presses(w, q, p) {
  const s = p.side;
  if (q.lefts[1 - s] || !q.human[1 - s] || q.saved[1 - s] > q.round) return false;
  const mates = [...w.players.values()].filter((o) => o.side === s && !o.c.down);
  // (one of you on your own: only once it's there)
  if (mates.length < 2 && !q.on[1 - s] && (q.human[s] || q.lefts[s])) return false;
  const far = (o) => Math.hypot(o.m.x - BUTTONS[s].x, o.m.z - BUTTONS[s].z);
  return mates.every((o) => o === p || far(p) <= far(o));
}
