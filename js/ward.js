// Level 2's first room, Quarantine (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js draws it.
//
// Two teams, a ward each, with glass between. In each there's a grid in the
// floor, and the button that fires it is on the OTHER side of the glass. A big
// one (horde.js BIG) that nothing hurts comes after you: lead it onto your grid,
// and the other team, who can see it, hit their button. It bursts, and takes
// whatever's round it too. Three each, and the ways out open. All the while the
// horde comes in waves; swinging at any of it is never wrong.
//
// The state, w.dir.q, each [team 0's, team 1's]:
//   burst      big ones that side's rid of, of QUARANTINE.bursts
//   big        the id of the one after them now (0: none), next: s till there is
//   charge     their grid, 0 to 1: fires at 1. hum: s left of it about to go off
//   on         s their big one's been on their grid
//   calm       Dr Quench is still talking, and the inner doors are shut

import { BUTTONS, CAGES, DOORS, FRONT, GLASS, GRID, GRIDS, LOCK, QUARANTINE as Q, UP, WARD, inWard, onGrid, sideOf, wardSpot } from './level2.js';
import { BIG, INTERN, damageHotdog, spawnHotdog } from './horde.js';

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
  // (a wipe: what's burst stays burst)
  const was = restart && d.q ? d.q.burst : [0, 0];
  d.q = {
    burst: [...was], next: [Q.first, Q.first + 1.5], big: [0, 0], charge: [1, 1], hum: [0, 0], on: [0, 0], since: [0, 0],
    wave: [0, 1].map(() => ({ t: 0, clear: 0, n: 0 })), calm: !d.told.has('ward1'), restart, over: false,
  };
}

// --- The room ------------------------------------------------------------------------
const cage = (s, rand) => ({ kind: 'walk', x: s ? WARD.x[1][1] - 1.1 : WARD.x[0][0] + 1.1, y: UP, z: CAGES[Math.floor(rand() * CAGES.length)], spread: 0.8 });
const slotOf = (h, id) => {
  for (let i = 0; id && i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
};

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
    q.calm = false;
  }
  if (q.calm) return;
  tell(w, 'ward6');

  const team = [[], []];
  for (const p of w.players.values()) team[p.side].push(p);
  const after = [0, 0];
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === INTERN) after[sideOf(h.x[i])]++;
  const done = [0, 1].map((s) => q.burst[s] >= Q.bursts || !team[s].length); // (nobody there: nothing to do there)

  if (done[0] && done[1]) {
    for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
    q.over = true;
    d.queue.length = 0;
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 1 });
    return;
  }

  for (const s of [0, 1]) {
    if (!team[s].length) continue;
    // the horde, in waves: the first as the doors open, then a breather after each is dead, or when it's been long enough
    const o = q.wave[s];
    o.t += dt;
    o.clear = after[s] ? 0 : o.clear + dt;
    if (!o.n || o.clear > Q.breather || o.t > Q.most) {
      const want = Q.hunt(team[s].length) * (done[s] ? 0.5 : 1); // (finished, and helping the others: fewer)
      for (let n = want - after[s]; n > 0; n--) spawnHotdog(h, INTERN, cage(s, w.rand), true, w.rand);
      Object.assign(o, { t: 0, clear: 0, n: o.n + 1 });
    }

    // the big one
    let b = slotOf(h, q.big[s]);
    if (b < 0) {
      q.big[s] = 0;
      if (!done[s] && (q.next[s] -= dt) <= 0) {
        b = spawnHotdog(h, BIG, cage(s, w.rand), true, w.rand);
        if (b >= 0) {
          q.big[s] = h.id[b];
          w.events.push({ k: 'bigone', x: h.x[b], y: UP, z: h.z[b] });
        }
        q.next[s] = Q.again;
        q.since[s] = 0;
      }
    }
    q.since[s] += dt;
    const there = b >= 0 && onGrid(s, h.x[b], h.z[b]);
    q.on[s] = there ? q.on[s] + dt : 0;

    // the grid: the other side's button fires it (or it goes by itself, if there's nobody standing over there to)
    const over = team[1 - s].filter((p) => !p.c.down);
    if (q.hum[s] > 0) {
      if ((q.hum[s] -= dt) <= 0) zap(w, q, s);
    } else {
      q.charge[s] = Math.min(1, q.charge[s] + dt / Q.charge);
      const anything = there || inGrid(w, s);
      const press = over.some((p) => (p.bot ? there && q.on[s] > 0.5 && at(p, 1 - s, 2.4) : p.c.act && at(p, 1 - s, 2.1, true)));
      if (q.charge[s] >= 1 && anything && (press || (!over.length && q.on[s] > 0.9))) {
        q.hum[s] = Q.hum;
        q.charge[s] = 0;
        w.events.push({ k: 'hum', x: BUTTONS[1 - s].x, y: UP, z: BUTTONS[1 - s].z, side: 1 - s });
      }
    }

    // stuck? Grace says what to do, to whoever it's for
    if (talking(w)) continue;
    if (q.on[s] > 3 && q.charge[s] >= 1 && w.time - (q.told ?? -99) > 9 && over.some((p) => !p.bot)) {
      q.told = w.time;
      call(w, 'zap1', 1 - s);
    } else if (q.big[s] && q.since[s] > Q.nag && team[s].some((p) => !p.bot)) {
      q.since[s] = 0;
      call(w, 'zap2', s);
    }
  }
}

// Is p at team s's button (and looking at it)?
function at(p, s, r, look = false) {
  const [dx, dz] = [BUTTONS[s].x - p.m.x, BUTTONS[s].z - p.m.z];
  const d = Math.hypot(dx, dz);
  return d < r && (!look || d < 0.5 || (-Math.sin(p.m.yaw) * dx - Math.cos(p.m.yaw) * dz) / d > 0.5);
}
export const atButton = (m) => at({ m }, sideOf(m.x), 2.1, true);
const inGrid = (w, s) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && onGrid(s, h.x[i], h.z[i])) return true;
  return false;
};

// It goes off: everything on it, and if the big one was, everything round that
function zap(w, q, s) {
  const h = w.horde;
  const g = GRIDS[s];
  w.events.push({ k: 'zap', x: g.x, y: UP, z: g.z, side: s });
  const b = slotOf(h, q.big[s]);
  const pop = b >= 0 && onGrid(s, h.x[b], h.z[b], 0.3);
  const [bx, bz] = pop ? [h.x[b], h.z[b]] : [0, 0];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || sideOf(h.x[i]) !== s) continue;
    if (onGrid(s, h.x[i], h.z[i], 0.3) || (pop && Math.hypot(h.x[i] - bx, h.z[i] - bz) < Q.blast)) damageHotdog(h, i, 1e6, pop ? bx : g.x, pop ? bz : g.z, 0, 3, w.events, null, 'zap', w.time);
  }
  // (your friends, sending you into the air)
  for (const p of w.players.values()) {
    if (p.side !== s || p.c.down || !onGrid(s, p.m.x, p.m.z)) continue;
    Object.assign(p.m, { vy: 9.5, g: 0, vx: (p.m.x - g.x) * 2.5, vz: (p.m.z - g.z) * 2.5 });
    p.c.kd = Math.max(p.c.kd, 1);
    w.hurt(p, 12, g.x, g.z, true);
  }
  if (!pop) return;
  q.big[s] = 0;
  q.next[s] = Q.again;
  q.burst[s]++;
  w.events.push({ k: 'bigburst', x: bx, y: UP, z: bz, side: s, n: q.burst[s] });
}

// For everyone's screens: bursts, how charged each grid is, and whether it's all over
export function packWard(q) {
  return { b: q.burst, c: q.charge.map((c, s) => (q.hum[s] > 0 ? 2 : Math.round(c * 20) / 20)), on: q.on.map((t) => (t > 0 ? 1 : 0)), o: q.over ? 1 : 0 };
}

// --- What a sensible person would be doing, for bots (and scripts/clumsy.mjs) ---------------
// On the way in: whichever side's short. Then: whoever the big one's after leads it over the
// grid; one of the rest watches the button; everybody else fights.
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
  const h = w.horde;
  const s = p.side;
  const mates = [...w.players.values()].filter((o) => o.side === s && !o.c.down);
  // the button: theirs is on our grid's far side. Whoever's least use leading (the big one's not after them)
  const b = slotOf(h, q.big[s]);
  const far = (o) => Math.hypot(o.m.x - h.x[b], o.m.z - h.z[b]);
  const runner = b < 0 ? null : mates.reduce((a, o) => (!a || far(o) < far(a) ? o : a), null);
  const spare = mates.filter((o) => o !== runner);
  const presser = spare.length ? spare.reduce((a, o) => (!a || Math.abs(o.m.z - BUTTONS[s].z) < Math.abs(a.m.z - BUTTONS[s].z) ? o : a), null) : q.on[1 - s] > 0 || !runner ? p : null;
  const press = [BUTTONS[s].x + (s ? 1 : -1), UP, BUTTONS[s].z];
  if (p === presser && q.burst[1 - s] < Q.bursts) return press;
  if (p === runner) {
    // on the far side of the grid from it, so it comes across to you
    const g = GRIDS[s];
    let [dx, dz] = [g.x - h.x[b], g.z - h.z[b]];
    const l = Math.hypot(dx, dz);
    if (l < 1.2) [dx, dz] = [0, p.m.z < g.z ? -1 : 1];
    else [dx, dz] = [dx / l, dz / l];
    const x = Math.max(WARD.x[s][0] + 3, Math.min(WARD.x[s][1] - 0.6, g.x + dx * (GRID + 1.2)));
    return [x, UP, g.z + (dz || 0.01) * (GRID + 1.2) + (Math.abs(x - (g.x + dx * (GRID + 1.2))) > 0.3 ? (dz < 0 ? -2.5 : 2.5) : 0)];
  }
  return [GRIDS[s].x + (s ? 4.5 : -4.5), UP, GRIDS[s].z];
}
