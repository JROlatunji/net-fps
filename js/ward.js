// Level 2's first encounter, the Interns' office (docs/level-2.md), as rules with no three.js:
// director.js runs it, js/lab.js and js/office.js draw it.
//
// Two teams, with glass down the middle. Everybody at a wedding knows the bride or the groom, and only one guest
// knows them both: they introduced them. So:
//
//   sit    Dr Quench tells you about them, and the guests in the pews have their backs to you
//   hunt   then they're after you, dozens of them, for as long as it takes. Three on each side are dressed up, and
//          they do just what the rest do; kill one and another crawls in, in the same thing. ONE of the three is the
//          same on both sides of the glass. You can only see your own three properly, so you shout. There's a
//          button for every costume by the way out: once BOTH sides have hit one, that's that
//   out    you both hit the right one: the doors open into an airlock, and they shut once every last one of you is in
//   pit    you didn't: the floor opens, and you're in the lab underneath, where he makes them
//
// Killing never finishes it, and nobody can work it out from one side. scripts/test-people.mjs holds it to that.
//
// The state, w.dir.q (in pairs: team 0's, team 1's):
//   act     which of those, and t: how long for
//   sets    the three costumes on each side; common: the one that's on both
//   dress   who's in them just now: { fit, id, next }, three a side
//   picks   the costume on the button each side's hit last (0: none yet); sure: s since both had
//   asleep  they've not turned on you yet, on that side
//   calm    Dr Quench is still talking, and the inner doors are shut

import { AID, BUTTONS, COSTUMES, DOORS, DUCTS, DUCT_Y, FRONT, GLASS, LOCK, PIT, QUARANTINE as Q, SEATS, UP, VENTS, WARD, byGlass, floorAt, inFrom, inWard, sideOf, wardSpot } from './level2.js';
import { DRESSED, INTERN, damageHotdog, inCone, intern, spawnHotdog } from './horde.js';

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

const shuffled = (list, rand) => list.map((o) => [rand(), o]).sort((a, b) => a[0] - b[0]).map((o) => o[1]);

export function enterWard(w, d, restart) {
  // (still not even? A bot changes sides, or if there isn't one, whoever's last)
  const team = (k) => [...w.players.values()].filter((p) => p.side === k);
  for (const k of [0, 1]) while (team(k).length - team(1 - k).length > 1) {
    const b = team(k).find((p) => p.bot) ?? team(k).pop();
    b.side = 1 - k;
    place(b, team(1 - k).length - 1);
  }
  // who wears what: new every time, so there's nothing to learn but how
  const [common, ...rest] = shuffled(COSTUMES, w.rand);
  const sets = [0, 1].map((s) => shuffled([common, ...rest.slice(s * 2, s * 2 + 2)], w.rand));
  const at = restart && d.q ? 0 : d.hall ?? 0;
  d.q = {
    act: ['sit', 'hunt', 'out', 'pit'][at], t: 0, set: false, sets, common, picks: [0, 0], sure: 0,
    dress: sets.map((set) => set.map((fit, k) => ({ fit, id: 0, next: Q.first + k * Q.apart }))),
    asleep: [true, true], wave: [0, 1].map(() => ({ t: 0, n: 0 })), since: 0, in: 0, shut: 0, aid: [],
    again: Boolean(restart && d.q), calm: !at && !d.told.has('ward7'), restart: restart || at > 0, over: false,
  };
}

// --- The room ------------------------------------------------------------------------
const slotOf = (h, id) => {
  for (let i = 0; id && i < h.used; i++) if (h.on[i] && h.id[i] === id) return i;
  return -1;
};
const up = (p) => !p.c.down;
const pick = (list, rand) => list[Math.floor(rand() * list.length)];

// Somewhere for one to come from, on side s: out of the ceiling, or up out of the floor
function mouth(s, rand, crawl = false) {
  const drop = !crawl && rand() < 0.6;
  const [x, z] = pick(drop ? DUCTS : VENTS, rand);
  return { kind: drop ? 'drop' : 'hole', x: inFrom(s, x), y: UP + floorAt(x, z), z, spread: drop ? 0.5 : 0.1, ...(drop ? { from: DUCT_Y - floorAt(x, z) } : {}) };
}

// They leave you alone while he talks; and down below, till you've had a good look
export const wardCalm = (q) => (q ? (x) => (q.act === 'pit' ? q.t < Q.drop + Q.grim : q.asleep[sideOf(x)] || q.calm) && 'still' : false);

// Level 2: down, and nobody on your side of the glass can come and get you up. (Then you get up by yourself, in time)
export function alone(w, p) {
  if (w.dir.stage !== 'ward') return true;
  if (w.dir.q?.act === 'pit') return false;
  for (const o of w.players.values()) if (o !== p && o.side === p.side && up(o)) return false;
  return true;
}

// They've noticed: all of that side turn round at once
export function wakeWard(w, s) {
  const q = w.dir.q;
  if (!q || q.act !== 'sit' || !q.asleep[s] || q.calm) return;
  q.asleep[s] = false;
  const h = w.horde;
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && sideOf(h.x[i]) === s) (h.aggro[i] = 1), n++;
  w.events.push({ k: 'turn', side: s, x: inFrom(s, 8), y: UP, z: -60, n });
}

const WHY = ['guest1', 'guest2', 'guest3', 'guest4', 'guest5']; // what it's all about
const killAll = (w) => {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i]) damageHotdog(h, i, 1e6, h.x[i], h.z[i] + 1, 0, 0, w.events, null, 'door', w.time);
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
  const G = w.gates;
  G.labA = G.labB = 1;
  G.lockIn = q.calm ? 1 : 0; // (shut in the airlock till he's done)
  G.glass = 1;
  G.labOut = q.act === 'out' && !q.over ? 0 : 1;
  G.floor = q.act === 'pit' && q.t >= Q.drop ? 0 : 1;
  if (q.over) return void ['in1', 'mag1', 'mag2', 'mag3'].forEach((id) => tell(w, id));

  const team = [[], []];
  for (const p of w.players.values()) team[p.side].push(p);
  const here = [0, 1].filter((s) => team[s].length);
  if (!here.length) return;
  q.few = Math.min(...here.map((s) => team[s].length));
  if (q.placed && !q.set) {
    q.set = true;
    if (q.act === 'sit') for (const s of here) for (const [x, z] of SEATS.slice(0, Q.start(team[s].length))) spawnHotdog(h, INTERN, { kind: 'walk', x: inFrom(s, x), y: UP, z, spread: 0, yaw: 0 }, false, w.rand);
    else q.asleep = [false, false];
  }

  // Dr Quench lets you in
  if (d.t > 1.5 && q.calm) tell(w, 'ward7');
  if (q.calm && d.told.has('ward7') && !talking(w)) { // (they open once he's said so)
    w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z1, open: 1 }, { k: 'organ', x: GLASS, y: UP, z: -62 });
    q.calm = false;
  }
  if (q.calm || !q.set) return;
  q.t += dt;
  const real = [0, 1].map((s) => team[s].some((p) => !p.bot));
  ({ sit: stepSit, hunt: stepHunt, out: stepOut, pit: stepPit })[q.act]({ w, d, q, dt, team, here, real, tell, call, talking });
}

function change(w, q, act) {
  Object.assign(q, { act, t: 0, since: 0 });
}

// They're all facing the front, and he's telling you a story. Hit one, and that's the end of the story
function stepSit({ w, d, q, here, tell, talking }) {
  if (q.again && q.t > 0.6) tell(w, 'again1');
  why(w, d, tell);
  const said = WHY.every((id) => d.told.has(id)) && !talking(w);
  if (q.t > (q.again ? 3 : 1) && (said || q.t > Q.wake)) for (const s of here) wakeWard(w, s);
  if (here.every((s) => !q.asleep[s])) change(w, q, 'hunt');
}
// (one line at a time: a line kept waiting too long is dropped, director.js talk)
const why = (w, d, tell) => {
  if (d.lines.some((l) => WHY.includes(l.id))) return;
  const next = WHY.find((id) => !d.told.has(id));
  if (next) tell(w, next);
};

// Health: there again, a bit after it's been taken
function aid(w, q, dt) {
  AID.forEach((_, n) => {
    const k = w.pickups[n];
    q.aid[n] = k.used ? (q.aid[n] ?? 0) + dt : 0;
    if (q.aid[n] > Q.aid) k.used = false;
  });
}

// More of them, for ever: as many as n of you can just about cope with, and a few more every minute
function press(w, q, dt, team, here, k = 1) {
  const h = w.horde;
  const after = [0, 0];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !intern(h.kind[i])) continue;
    // (one that's been knocked through a wall comes back in)
    const s = sideOf(h.x[i]);
    if (h.y[i] < UP - 3 || h.z[i] > WARD.z1 + 9 || h.z[i] < WARD.z0 - 7 || h.x[i] < WARD.x[0][0] - 0.5 || h.x[i] > WARD.x[1][1] + 0.5) {
      const at = mouth(s, () => 0.7);
      [h.x[i], h.y[i], h.z[i]] = [at.x, at.y, at.z];
    }
    if (h.kind[i] === INTERN) after[s]++;
  }
  for (const s of here) {
    const o = q.wave[s];
    const want = Math.round(Q.hunt(team[s].length) * Math.min(Q.cap, 1 + (Q.more * q.t) / 60) * k);
    o.t += dt;
    if ((o.n && after[s] > want * Q.low && o.t < Q.most) || after[s] >= want) continue;
    for (let n = after[s]; n < want; n++) {
      const at = mouth(s, w.rand);
      if (spawnHotdog(w.horde, INTERN, at, true, w.rand) < 0) break;
      if (at.kind === 'drop') w.events.push({ k: 'duct', x: at.x, y: UP + DUCT_Y, z: at.z });
    }
    Object.assign(o, { t: 0, n: o.n + 1 });
  }
}

// The three in costume, on each side: there's always one of each, or one on its way
function dress(w, q, dt, here) {
  for (const s of here) for (const o of q.dress[s]) {
    if (slotOf(w.horde, o.id) >= 0) continue;
    if (o.id) Object.assign(o, { id: 0, next: Q.back });
    if ((o.next -= dt) > 0) continue;
    const at = mouth(s, w.rand, true); // (they crawl in, so you see them coming)
    const i = spawnHotdog(w.horde, DRESSED, at, true, w.rand);
    if (i < 0) continue;
    o.id = w.horde.id[i];
    w.events.push({ k: 'dressed', x: at.x, y: at.y, z: at.z, side: s });
  }
}

function stepHunt(all) {
  const { w, d, q, dt, team, here, real, tell, call, talking } = all;
  if (q.act === 'hunt') why(w, d, tell); // (you went for them before he'd finished: the rest of it)
  press(w, q, dt, team, here);
  aid(w, q, dt);
  dress(w, q, dt, here);

  // the buttons
  for (const s of here) {
    const was = q.picks[s];
    for (const p of team[s]) {
      const fit = !p.bot && p.c.act ? reaching(w, p) : 0;
      if (fit) q.picks[s] = fit;
      // (a bot goes along with the other side; or if there's nobody real to do it, it works it out)
      if (p.bot && !real[s] && up(p) && Math.hypot(botPick(q, s, real).x - p.m.x, botPick(q, s, real).z - p.m.z) < 1.5) q.picks[s] = botPick(q, s, real).fit;
    }
    if (q.picks[s] !== was) {
      const b = BUTTONS[s].find((o) => o.fit === q.picks[s]);
      w.events.push({ k: 'press', x: b.x, y: UP, z: b.z, side: s });
      q.sure = 0;
      const o = 1 - s;
      if (team[o].length && !q.picks[o] && real[o]) call(w, 'pick1', o);
    }
  }
  const both = here.every((s) => q.picks[s]);
  if (both && (q.sure += dt) > Q.think) {
    if (here.every((s) => q.picks[s] === q.common)) {
      w.events.push({ k: 'right', x: GLASS, y: UP, z: WARD.z0 }, { k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 1 });
      call(w, 'right1');
      change(w, q, 'out');
    } else {
      w.events.push({ k: 'wrong', x: GLASS, y: UP, z: WARD.z0 });
      killAll(w);
      call(w, 'wrong1');
      change(w, q, 'pit');
    }
    return;
  }

  // nobody real on the other side to ask? They say, on the phone
  q.since += dt;
  const ask = here.find((s) => real[s] && !real[1 - s] && !q.picks[s]);
  if (ask !== undefined && q.t > Q.tell && q.since > Q.nag && !talking(w) && WHY.every((id) => d.told.has(id))) {
    q.since = 0;
    call(w, 'has' + q.sets[1 - ask].reduce((a, b) => a + b, 0), ask);
  }
}

// Which button p's got in front of them: near the end wall, and looking right at it
export function facing(m, s) {
  const far = m.z - WARD.z0;
  const ahead = Math.cos(m.yaw); // (1: straight at the wall)
  if (far > 2.6 || far < 0 || m.y > UP + 0.7 || ahead < 0.45) return 0;
  const x = m.x - Math.tan(m.yaw) * (far - 0.25);
  return BUTTONS[s].find((b) => Math.abs(b.x - x) < 0.6 && Math.hypot(b.x - m.x, far) < 2.8)?.fit ?? 0;
}
// and are they hitting it, not something in the way?
function reaching(w, p) {
  const m = p.m;
  const fit = facing(m, p.side);
  if (!fit) return 0;
  // (once your side's picked, only a deliberate hit changes it: not one meant for an Intern)
  const [far, half] = w.dir.q.picks[p.side] ? [3, Math.PI] : [1.8, 0.9];
  return inCone(w.horde, m.x, m.y, m.z, m.yaw, far, half, 1).length ? 0 : fit;
}
// The button a bot's going for on side s: whatever somebody real's hit on the other side, or the right one
const botPick = (q, s, real) => {
  const fit = real[1 - s] ? q.picks[1 - s] : q.t > 26 ? q.common : 0;
  return BUTTONS[s].find((b) => b.fit === fit) ?? { x: 1e6, z: 1e6, fit: 0 };
};

// You know him after all: into the airlock, every one of you
function stepOut(all) {
  const { w, q, dt, team, here, call, talking } = all;
  press(w, q, dt, team, here, Math.max(0.15, 0.6 - q.t / 60)); // (fewer and fewer: somebody might need carrying)
  aid(w, q, dt);
  if (q.t > 2 && !q.told && !talking(w)) (q.told = true), call(w, 'right2');
  // (the airlock's own steam does for any that follow you in)
  const h = w.horde;
  for (let i = 0; i < h.used; i++) if (h.on[i] && h.z[i] < WARD.z0 - 0.5) damageHotdog(h, i, 1e6, h.x[i], h.z[i] - 1, 0, 0, w.events, null, 'door', w.time);
  const everyone = [...w.players.values()];
  q.in = everyone.filter((p) => up(p) && p.m.z < WARD.z0 - 0.7).length;
  q.shut = q.in === everyone.length ? q.shut + dt : 0;
  if (q.shut < 0.5) return;
  q.over = true;
  killAll(w);
  w.dir.queue.length = 0;
  w.events.push({ k: 'labdoor', x: GLASS, y: UP, z: WARD.z0, open: 0 }, { k: 'safe', x: GLASS, y: UP, z: WARD.z0 - 3 });
}

// You don't. He's hurt; and then there's no floor
function stepPit({ w, q, dt, call }) {
  const h = w.horde;
  if (q.t < Q.drop) return;
  if (!q.fell) {
    q.fell = true;
    // (nobody sits it out in the airlock)
    for (const p of w.players.values()) if (p.m.z > WARD.z1 - 0.6) Object.assign(p.m, { x: byGlass(p.side, 2.2), y: UP, z: WARD.z1 - 2 });
    w.events.push({ k: 'floor', x: GLASS, y: UP, z: -62 });
    call(w, 'wrong2');
    // they're all round the edges, watching you land
    for (let n = 0; n < Q.pit; n++) edge(w, n, Q.pit, false);
  }
  if (q.t < Q.drop + Q.grim) return;
  if (!q.woke) {
    q.woke = true;
    for (let i = 0; i < h.used; i++) h.aggro[i] = 1;
    w.events.push({ k: 'shriek', id: 0, x: GLASS, y: PIT.y, z: -62 }, { k: 'turn', side: -1, x: GLASS, y: PIT.y, z: -62, n: Q.pit });
    call(w, 'pit1');
  }
  // more and more, however many you kill
  q.since += dt;
  if (q.since > 0.16 && h.alive < Q.pitMost) (q.since = 0), edge(w, Math.floor(w.rand() * 1000), 1000, true);
  if (q.t > Q.drop + Q.doom) for (const p of w.players.values()) if (up(p)) w.hurt(p, 1e4, p.m.x, p.m.z, true);
}
// one of them, a kth of the way round the walls down there
function edge(w, n, k, aggro) {
  const [x0, x1, z0, z1] = [WARD.x[0][0] + 0.8, WARD.x[1][1] - 0.8, WARD.z0 + 0.8, WARD.z1 - 0.8];
  const [a, b] = [x1 - x0, z1 - z0];
  let u = (n / k) * 2 * (a + b);
  const at = u < a ? [x0 + u, z0] : (u -= a) < b ? [x1, z0 + u] : (u -= b) < a ? [x1 - u, z1] : [x0, z1 - (u - a)];
  spawnHotdog(w.horde, INTERN, { kind: 'walk', x: at[0], y: PIT.y, z: at[1], spread: 0.4, yaw: Math.atan2(at[0] - GLASS, at[1] + 62) }, aggro, w.rand);
}

// For everyone's screens. t: the act (0 to 3), s: s into it; z: whether they've noticed; cs: who's in what, [id, costume,
// ...]; pk: what each side's hit; j: s till you find out (0: not yet); n: how many are in the airlock; o: all over
export const ACTS = ['sit', 'hunt', 'out', 'pit'];
export function packWard(q) {
  return {
    t: ACTS.indexOf(q.act), s: Math.round(q.t * 10) / 10, z: q.asleep.map(Number), cs: q.dress.flat().flatMap((o) => (o.id ? [o.id, o.fit] : [])),
    pk: q.picks, j: q.sure > 0 ? 1 : 0, n: q.in, ok: q.act === 'out' ? q.common : 0, o: q.over ? 1 : 0,
  };
}

// --- What a sensible person would be doing, for bots (and scripts/clumsy.mjs) ---------------
// On the way in: whichever side's short. Then they kill things; one goes to the button, if there's nobody real on
// their side to do it; and out, once the doors are open.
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
  const s = p.side;
  const n = [...w.players.values()].filter((o) => o.side === s).indexOf(p);
  // out, and well in out of the way
  if (q.over || (q.act === 'out' && q.t > 1)) return p.m.z > WARD.z0 - 0.4 ? [DOORS[s], UP, WARD.z0 - 1.2] : [byGlass(s, 0.8 + (n % 3) * 1.1), UP, WARD.z0 - 2 - (n % 4) * 0.8];
  if (p.m.z > WARD.z1 - 0.3) return [DOORS[s], UP, WARD.z1 - 2];
  const real = [0, 1].map((k) => people.some((o) => o.side === k));
  if (q.act === 'hunt' && !real[s] && !q.picks[s] && n === 0) {
    const b = botPick(q, s, real);
    if (b.fit) return [b.x, UP, b.z + 0.9];
  }
  // whoever's nearest to kill
  const h = w.horde;
  let far = null;
  if (q.act !== 'sit' || !q.asleep[s]) for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || (q.act !== 'pit' && sideOf(h.x[i]) !== s)) continue;
    const m = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
    if (!far || m < far[3]) far = [h.x[i], h.y[i], h.z[i], m];
  }
  return far ? far.slice(0, 3) : [byGlass(s, 1.3 + (n % 2)), UP, -49 - (n >> 1) * 1.2];
}
