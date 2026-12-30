// Bots on level 3's jumps: they play it, with the same buttons as you and the same rules (the Groom, Dec 26: “human like and run the puzzles like normal”). They know the way, as somebody
// would who'd seen it done, and that's all they know: they stand at the edge and look, wait for a gap in what's moving, jump, push and steer. Some are better at it than others.
// They push too soon, aim off, go when they shouldn't, fall, and start again from their checkpoint; they don't know which portal's the right one, but they watch who comes back out, and most of them can tell which one doesn't answer (answers.js).
import { applyInput, parseInput } from './sim.js';
import { ROUND, facing, singing } from './answers.js';
import { CHOIR, CLIMBING, CULTIST, FRANK } from './horde.js';
import { garden } from './garden.js';
import { leaps } from './leaps.js';
import { stepLeap } from './leapsrun.js';

const MOVING = new Set([2, 4, 5, 6, 7]); // the sections with something in them to wait for
const AHEAD = 2; // sections in front of the first of you, before one waits
const PATIENCE = 40; // s, and then it goes on
const LOOK = 6; // s of what's coming that it can see, at most

const far = (p, q) => Math.hypot(p[0] - q[0], p[2] - q[2]);
const mix = (a, b, k) => a + (b - a) * k;
const at = (m) => [m.x, m.y, m.z];

// The way round, one thing at a time. g: which lot it's in, that have to be done all in one go; stay: s to be all right where you end up
let [list, of] = [null, null];
function route() {
  if (list && of === garden()) return list;
  of = garden(); // (another go, another garden)
  list = [];
  let g = 0;
  const put = ([sec, what, ...a], first, stay) => {
    const o = { sec, what, g, first, stay };
    if (what === 'walk') Object.assign(o, { to: a[0], v: a[1] ?? 5.5 });
    else if (what === 'stand') Object.assign(o, { s: a[0], look: a[1] });
    else if (what === 'jump' || what === 'lift') Object.assign(o, { to: a[0], name: a[1] });
    else if (what === 'drop') o.to = a[0];
    else if (what === 'room') Object.assign(o, { s: a[0], look: a[1] });
    list.push(o);
  };
  for (const [sec, what, ...a] of of.route) {
    g++;
    if (what === 'chain') a[0].forEach((o, i) => put(o, i === 0, Math.max(0.3, a[1] ?? 0)));
    else if (what === 'portal') for (const w of ['edge', 'peer', 'in', 'through']) put([sec, w], w === 'edge', 0.3), g++;
    else put([sec, what, ...a], true, 0.3);
  }
  return list;
}
// Where something is that depends on which portal it's having a go at
const goal = (o, c) => { const J = leaps(); const q = J.PORTAL[c.guess ?? 0]; return o.what === 'edge' ? q.e : o.what === 'in' ? q.i : o.what === 'through' ? q.c : o.to; };
const jumps = (o) => o?.what === 'jump' || o?.what === 'lift' || o?.what === 'in';

// What it presses next. c: how far it's got, and what it's in the middle of; m: where it is. Sets c.k on when it's done with something; c.lost if it's not where it thought
function press(c, m, dt, open) {
  const J = leaps();
  const o = route()[c.k];
  const still = { f: 0, x: 0, z: 0, run: false, jump: false };
  if (!o) return still;
  const p = at(m);
  const next = () => ((c.k += 1), (c.ph = 0), (c.t = 0), still);
  const head = (to, more = {}) => { const d = far(to, p) || 1; return { x: (to[0] - p[0]) / d, z: (to[2] - p[2]) / d, run: false, jump: false, ...more }; };
  c.t = (c.t ?? 0) + dt;
  if (m.ri && !jumps(o) && m.y < J.LIFT.high - 0.15) return still; // (on its way up)
  if (o.what === 'stand' || o.what === 'peer') {
    if (o.look) c.look = o.look;
    else if (o.what === 'peer') c.look = J.PORTAL[c.guess ?? 0].c;
    return c.t > (o.s ?? 0.7) * (c.quick ? 0 : c.pause ?? 0.5) ? next() : still;
  }
  if (o.what === 'room') return open ? next() : still;
  const to = goal(o, c);
  if (jumps(o)) {
    if (!c.ph) {
      const d = far(to, p);
      const h = J.how(d + 0.2, to[1] - p[1]) ?? { run: true, push: true };
      Object.assign(c, { ph: 1, need: h.run, push: h.push, air: 0, up: false });
      c.aim = c.off ? [to[0] + c.off * (to[2] - p[2]) / d, to[1], to[2] - c.off * (to[0] - p[0]) / d] : to;
    }
    if (!c.up) {
      // (a run at it, right up to the edge)
      const quick = !c.need || Math.hypot(m.vx, m.vz) > 6.8 || !m.g;
      if (quick && !m.jh) c.up = true;
      return head(c.aim, { run: c.need, jump: quick && !m.jh });
    }
    c.air += dt;
    if (m.g && c.air > 0.12) {
      if (far(to, p) < 2.4 && Math.abs(to[1] - m.y) < (o.what === 'lift' ? 14 : 1)) return next();
      return (c.lost = true), still;
    }
    const d = far(c.aim, p);
    const over = d < 0.35;
    const late = c.late ?? 0.68;
    // (jets, till it's over it; then it drops)
    const hold = c.air < 0.1 || (c.push && c.air >= late && !(over && m.y > to[1] + 0.35 && m.ju));
    return over ? { ...still, jump: hold } : head(c.aim, { run: true, jump: hold });
  }
  if (o.what === 'drop') return Math.abs(m.y - to[1]) < 0.4 && m.g ? next() : far(to, p) > 0.15 ? head(to) : still;
  if (far(to, p) < 0.3 && Math.abs(to[1] - m.y) < 1.5) return next();
  if (c.t > 9) c.lost = true;
  return head(to, { run: o.v > 6 || (c.keen && far(to, p) > 5 && o.sec !== 10) });
}

// Would that work, if it went now? It plays it through in its head, right first time
function clear(c, m, open) {
  const first = route()[c.k];
  const q = { ...c, late: Math.max(0.45, c.late ?? 0.68), off: 0, lost: false, t: 0, ph: 0, quick: true };
  let s = { ...m };
  let stay = 0;
  for (let t = 0; t < LOOK + first.stay; t += 1 / 60) {
    const o = route()[q.k];
    const done = !o || o.g !== first.g;
    if (done && (stay += 1 / 60) > first.stay) return true;
    const i = done ? { x: 0, z: 0, run: false, jump: false } : press(q, s, 1 / 60, open);
    s = stepLeap(s, hands(i, 0, 1 / 60));
    if (s.wh === 4) return true; // (through a portal)
    if (s.wh || s.lo || q.lost || s.y < m.y - 22) return false;
  }
  return true;
}
// (which way it wants to go, whichever way it's looking)
const hands = ({ x, z, run, jump }, yaw, dt, pitch = 0) => ({ f: -x * Math.sin(yaw) - z * Math.cos(yaw), s: x * Math.cos(yaw) - z * Math.sin(yaw), yaw, pitch, sprint: run, jump, dt });

// Where it is on the way: what to do from here
function locate(m, sec) {
  const p = at(m);
  let [best, d] = [0, 1e9];
  let from = [0, 0, 1];
  route().forEach((o, k) => {
    const to = o.to ?? from;
    if (o.sec >= sec - 1 && o.sec <= sec + 2 && o.to && (o.what === 'walk' || o.what === 'drop')) {
      const [x, z] = [to[0] - from[0], to[2] - from[2]];
      const u = Math.max(0, Math.min(1, ((p[0] - from[0]) * x + (p[2] - from[2]) * z) / (x * x + z * z || 1)));
      const e = Math.hypot(mix(from[0], to[0], u) - p[0], mix(from[2], to[2], u) - p[2]) + 4 * Math.abs(mix(from[1], to[1], u) - p[1]);
      if (e < d - 1e-6) (d = e), (best = k);
    }
    from = to;
  });
  // (stood where the portals are: that's a place too)
  const edge = route().findIndex((o) => o.what === 'edge');
  const [x, y, z] = leaps().PORTAL[0].e;
  if (Math.hypot(p[0] - x, p[2] - z) < 8 && Math.abs(p[1] - y) < 1.5 && d > 0.6) best = edge;
  return best;
}

export class Leapers {
  constructor() {
    this.minds = new Map();
    this.turn = 0;
  }
  mind(id, n, skill = Math.random()) {
    let c = this.minds.get(id);
    if (!c) {
      const good = 0.35 + 0.6 * skill; // (guest.js)
      this.minds.set(id, (c = { k: -1, n, good, keen: Math.random() < 0.6, wait: 0.8 + 1.1 * n + 2 * Math.random(), pause: mix(1.1, 0.35, good), tries: new Map(), yaw: 0, pitch: 0 }));
    }
    return c;
  }
  step(world, bots, dt) {
    const V = world.dir.lv;
    if (!V) return;
    if (V !== this.of) (this.of = V), this.minds.clear();
    const J = leaps();
    // (how far the first of you's got)
    const real = [...world.players.values()].filter((p) => !p.bot && p.lv);
    const lead = real.length ? Math.max(...real.map((p) => J.RAILS[p.lv.rail][4])) : 99;
    let looked = this.turn++ % 3 !== 0; // (one of them at a time works out whether to go: it's a lot of sums)
    const ids = bots.map((b) => b.id).filter((id) => world.players.has(id));
    ids.forEach((id, n) => {
      const p = world.players.get(id);
      const c = this.mind(id, n, p.guest?.skill);
      const { m } = p;
      const L = p.lv;
      let i = { x: 0, z: 0, run: false, jump: false };
      const moved = c.at && Math.hypot(m.x - c.at[0], m.z - c.at[2]) > 4;
      c.at = at(m);
      if (L && (L.out > 0 || L.den > 0 || m.pl || m.pm || m.vd)) (c.k = -1), (c.fell = true);
      else if (!V.hatch && m.g && m.y > -1 && m.z < 0.7 && m.z > -3.2 && (c.ph ?? 0) === 0) (c.t = 0), (c.look = J.SWITCH); // (at the door out, till somebody's opened it)
      else if (c.wait > 0 && m.g) c.wait -= dt;
      else {
        if (c.k < 0 || c.lost || moved) {
          if (m.g) {
            // (that didn't work: a breath, and look at it again)
            if (c.fell) c.wait = mix(1.8, 0.5, c.good) * Math.random();
            Object.assign(c, { k: locate(m, J.RAILS[L?.rail ?? 0][4]), lost: false, ph: 0, t: 0, ready: false, fell: false });
          }
        } else {
          const o = route()[c.k];
          const steady = m.g && !m.ri && !c.ph && !J.TILT.some((q) => !q.slick && J.over(q, at(m)));
          if (o && o.first && c.ready !== c.k && !c.ph) {
            if (this.decide(world, c, o, m, steady, lead, () => !looked && (looked = true), dt)) c.ready = c.k;
          }
          if (!o || !o.first || c.ready === c.k || c.ph) (c.quick = Boolean(o && !o.first)), (i = press(c, m, dt, Boolean(V.open)));
        }
      }
      // turning its head, not snapping it round
      const [x, z] = Math.hypot(i.x, i.z) > 0.1 ? [i.x, i.z] : c.look ? [c.look[0] - m.x, c.look[2] - m.z] : [0, 0];
      if (Math.hypot(x, z) > 0.1) {
        const want = Math.atan2(-x, -z);
        c.yaw += Math.atan2(Math.sin(want - c.yaw), Math.cos(want - c.yaw)) * Math.min(1, dt * 9);
      }
      const o = route()[c.k];
      const to = o && jumps(o) ? goal(o, c) : c.look;
      const tilt = to ? Math.atan2(to[1] - m.y - 1.2, Math.max(3, Math.hypot(to[0] - m.x, to[2] - m.z))) : 0;
      c.pitch += (Math.max(-1, Math.min(0.5, tilt)) - c.pitch) * Math.min(1, dt * 5);
      const mad = V.raid && m.g && facing(m.x, m.y, m.z) ? this.fight(world, c, m) : null;
      applyInput(world, id, parseInput({ ...hands(mad ?? i, c.yaw, dt, mad ? -0.35 : c.pitch), ...(mad ? { atk: mad.atk } : {}) }));
    });
  }
  // The cult's been let out on the platform it's on (letout.js): at the nearest of them
  fight(world, c, m) {
    const { horde: h } = world;
    let [best, d] = [-1, 1e9];
    for (let i = 0; i < h.used; i++) if (h.on[i] && (h.kind[i] === CULTIST || h.kind[i] === CHOIR || h.kind[i] === FRANK) && h.state[i] !== CLIMBING && Math.abs(h.y[i] - m.y) < 1) { const e = Math.hypot(h.x[i] - m.x, h.z[i] - m.z); if (e < d) (d = e), (best = i); }
    if (best < 0) return { x: 0, z: 0, run: false, jump: false, atk: false };
    const [x, z] = [(h.x[best] - m.x) / (d || 1), (h.z[best] - m.z) / (d || 1)];
    c.yaw = Math.atan2(-x, -z);
    return { x: d > 1.5 ? x * 0.7 : 0, z: d > 1.5 ? z * 0.7 : 0, run: false, jump: false, atk: d < 2.4 && Math.floor(world.time * 6) % 2 === 0 };
  }
  // About to start on something: whether to go yet, and how well it's going to do it
  decide(world, c, o, m, steady, lead, mine, dt) {
    const V = world.dir.lv;
    if (o.what === 'edge' && !V.found) {
      // (it's yours to work out, and getting it wrong costs everybody: with any of you there, they wait till one of you's been through. If you're nowhere near, they've stood there long enough
      // after a bit, and listen to a whole round of it first)
      if (lead < 99 && (lead >= 8 || (c.hung ?? 0) < PATIENCE)) return (c.hung = (c.hung ?? 0) + dt), false;
      const T = world.dir.t;
      if (V.raid) return (c.heard = undefined), false;
      c.heard ??= Math.ceil(T / ROUND);
      if (singing(T).n < c.heard || (singing(T).n === c.heard && !singing(T).open)) return false;
    }
    if (o.what === 'edge' && V.raid) return false; // (shut)
    if (c.moves !== V.moves) (c.moves = V.moves), (c.guess = undefined); // (it's another one now: letout.js)
    if (o.what === 'edge' && (c.guess === undefined || (V.tried.has(c.guess) && !(V.found && c.guess === V.way)))) {
      const left = leaps().PORTAL.map((_, k) => k).filter((k) => !V.tried.has(k));
      c.guess = V.found || !left.length || Math.random() < 0.35 + 0.55 * c.good ? V.way : left[Math.floor(Math.random() * left.length)];
    }
    // (a long way in front of everybody: it stops and looks back)
    if (steady && o.sec > lead + AHEAD && (c.stood ?? 0) < PATIENCE && o.sec < 11) return (c.stood = (c.stood ?? 0) + dt), false;
    if (o.sec <= lead + AHEAD) c.stood = 0;
    const doing = jumps(o) || route().some((q) => q.g === o.g && jumps(q));
    if (c.think !== c.k) {
      (c.think = c.k), (c.nm = route()[c.k].name ?? route()[c.k + 1]?.name ?? o.what), (c.for = steady && doing ? c.pause * (0.2 + 0.9 * Math.random()) : 0);
      // is it going to get this one wrong? (Less and less often, the more goes it's had)
      const n = c.tries.get(c.k) ?? 0;
      Object.assign(c, { off: 0, rash: false, late: mix(0.45, 0.62, Math.random()) + 0.1 * c.good });
      if (doing && steady) {
        c.tries.set(c.k, n + 1);
        if (Math.random() < 0.2 * (1.05 - c.good) * 0.6 ** n) {
          const how = Math.random();
          if (how < 0.4) c.late = 0.04 + 0.15 * Math.random();
          else if (how < 0.75) c.off = (Math.random() < 0.5 ? -1 : 1) * (1.3 + 1.6 * Math.random());
          else c.rash = true;
        }
        if (n > 5) c.late = 0.68;
      }
    }
    // (it's going to blow, or tip up: now or never)
    const T = m.T ?? 0;
    const p = at(m);
    const J = leaps();
    if (doing && steady && (J.BLAST.some((q) => J.over(q, p) && Math.abs(p[1] - q.y) < 1 && J.blast(q, T).warn > 0.15) || J.FLAP.some((q) => J.over(q, p) && Math.abs(p[1] - q.y) < 1 && (((T - q.late) % q.every) + q.every) % q.every > q.stay - 1))) return true;
    if ((c.for -= dt * (o.sec === 7 || o.sec === 6 ? 2 : 1)) > 0) return false;
    if (!MOVING.has(o.sec) || c.rash || !steady) return true;
    return mine() && clear(c, m, Boolean(V.open));
  }
}
