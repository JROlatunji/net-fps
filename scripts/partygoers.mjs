// Pretend party guests for the bride's church, for finding out how a change of rules goes down with people (the Groom, Dec 25: “more realistic bots”).
// The game's own bots know everything at once, never misunderstand each other and turn on a sixpence. These see what a person could, a moment late;
// miss some of it, more when they're busy; aim off; mishear costumes; dither; forget who's had it; and get better at each thing the more they've had of it.
// They count as people, so none of the help the game gives a bot. A guess at people, though: nobody's been measured. scripts/try-bride.mjs plays them.
import { Bot } from '../js/bot.js';
import { BELLY, BRIDE as K, GLASS, UP, WARD, byGlass, inBelly } from '../js/level2.js';
import { CHEM, GULP } from '../js/level2.js';
import { atPump } from '../js/fluxpump.js';
import { CLUNG, PACKED, POISONED, WINDING } from '../js/horde.js';
import { GUESTS, backAt, holdBy, menu, sectionAt, through } from '../js/bride.js';
import { wearing } from '../js/costumes.js';
import { dodge } from '../js/fling.js';
import { ringIn, wallIn } from '../js/field.js';
import { legsIn } from '../js/sweeps.js';
import { AIR, LAID, grip, landsAt, walled } from '../js/pews.js';
import { PEWS, fencesOf, planOf, winds } from '../js/pewplan.js';
import { wayTo } from '../js/relayrun.js';

const lerp = (a, b, k) => a + (b - a) * k;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const far = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const up = (p) => !p.c.down;
const nearest = (list, m) => list.reduce((a, p) => (!a || far(p.m, m) < far(a.m, m) ? p : a), null);
const eager = '0123456789'.split(''); // (dodge() has bots miss some, by their ids: these find one that doesn't)

// How good they are at it, 0 (never played one) to 1 (plays all the time)
export const PARTIES = {
  new: () => [0.1, 0.25, 0.15, 0.3, 0.2, 0.1, 0.3, 0.2],
  mixed: () => [0.55, 0.3, 0.8, 0.15, 0.6, 0.4, 0.9, 0.25],
  good: () => [0.85, 0.9, 0.8, 0.95, 0.85, 0.8, 0.9, 0.95],
};

export class Guest {
  constructor(k, skill, seed) {
    this.k = k;
    this.skill = skill;
    this.s = (seed * 7919 + k * 104729 + 13) % 2147483647;
    this.brain = new Bot({ nav: 'guest' + k, spread: k * 2.4 });
    this.yaw = 0;
    this.seen = {}; // what they've had practice at: { kind: times }
    this.threats = new Map();
    this.job = null;
    this.think = 0;
    this.off = 0;
    this.known = new Map(); // (inside: who's got what on, and when they saw it)
  }
  rnd() { return ((this.s = (this.s * 16807) % 2147483647) % 100000) / 100000; }
  gauss() { return (this.rnd() + this.rnd() + this.rnd() + this.rnd() - 2) * 1.7; }
  react(more = 1) { return lerp(0.6, 0.26, this.skill) * more * (0.8 + this.rnd() * 0.6); }
  // Something new to notice? When they'll have noticed it by; or never. busy: how much else is going on, 0 to 1
  notice(key, kind, now, busy) {
    let o = this.threats.get(key);
    if (!o) {
      const n = (this.seen[kind] = (this.seen[kind] ?? 0) + 1);
      const miss = lerp(0.5, 0.12, this.skill) * Math.max(0.35, 0.82 ** (n - 1)) * (1 + 0.6 * busy);
      this.threats.set(key, (o = { at: this.rnd() < miss ? Infinity : now + this.react(n < 3 ? 1.5 : 1), jit: this.gauss() * lerp(0.075, 0.03, this.skill) }));
      if (this.threats.size > 300) this.threats.delete(this.threats.keys().next().value);
    }
    return now >= o.at ? o : null;
  }
}

const NAMES = GUESTS.length;
export class Party {
  constructor(w, who, { talk = 0.85 } = {}) {
    this.w = w;
    this.who = who; // [[player, Guest]]
    this.talk = talk; // how well they talk to each other: 0, not at all
    this.calls = []; // what the one inside has shouted: { n: costume (as heard), at }
    this.stage = '';
    this.first = {}; // (when each part of it started)
  }
  // Before each tick: a new part of it? Then who's agreed to do what
  plan() {
    const { w } = this;
    const c = w.dir.c;
    const [me0] = this.who;
    const r = me0[1];
    if (c.act === 'ready') this.right = menu(c.recipe); // (it worked: they'll remember that)
    const key = c.act + (c.act === 'belly' ? c.gut ?? '' : c.act === 'vortex' ? (this.dead = (this.was && !c.gut ? 1 : 0) + (this.dead ?? 0), (this.was = c.gut), 'd' + this.dead) : '') + (c.by ?? '');
    if (key === this.stage) return;
    this.stage = key;
    const outside = this.who.filter(([p]) => !p.inside && up(p));
    if (c.act === 'vortex') {
      this.calls = [];
      this.right = null;
      // who's going? If they've talked about it, one of them; if they haven't, whoever loses their nerve (or their grip) first
      const can = outside.filter(([p]) => !p.eaten);
      const agreed = r.rnd() < this.talk && can.length ? can.reduce((a, o) => (!a || o[0].c.hp + 50 * r.rnd() > a[0].c.hp + 25 ? o : a), null) : null; // (whoever's in the best shape, more or less)
      const spare = Math.max(1, (c.charge - c.blow - 14) * 0.6);
      const late = c.t > c.blow ? c.t - c.blow : 0; // (whoever went in first is dead, and it's still going)
      for (const [p, g] of this.who) {
        g.lets = late + (p.eaten ? (g.rnd() < lerp(0.05, 0.004, g.skill) ? 2 + g.rnd() * 3 : Infinity) : agreed?.[0] === p ? 0.4 + g.react(1.5) + g.rnd() * 2 : 2.5 + g.rnd() * spare * (agreed ? 3 : 1.4));
        g.holdAt = g.react(2) + g.rnd() * lerp(1.8, 0.4, g.skill); // (s till they've stopped what they were doing)
        g.spot = null;
      }
    }
    if (c.act === 'belly') {
      for (const [, g] of this.who) (g.known.clear(), (g.said = []), (g.task = null));
      if (this.right) this.calls = [0, 1, 2].flatMap((v) => this.right.map((k) => ({ n: r.rnd() < 0.06 ? Math.floor(r.rnd() * NAMES) : k, at: w.time + 2 + v, keep: v < 2 })));
      this.since = w.time;
    }
    if (c.act === 'ready') {
      // who's picking it up: whoever says they will, once they've said it
      const can = outside.filter(([p]) => !p.mut);
      this.taker = nearest(can.map(([p]) => p), K.stand)?.id;
      this.takeAt = (walled(c.pews) ? LAID * 2 : 0) + 1 + r.rnd() * lerp(4, 1.5, this.talk);
      // who's going where? If they've talked, wherever there's nobody yet; if they haven't, wherever they fancy. And some of them take a while to twig
      const many = fencesOf(c.pews.lay).length + 1;
      const said = Array(many).fill(0);
      for (const [p, g] of [...this.who].sort((x, y) => x[0].m.z - y[0].m.z)) {
        if (p.inside || !up(p)) continue;
        const least = said.lastIndexOf(Math.min(...said));
        g.sect = g.rnd() < this.talk ? least : Math.floor(g.rnd() * many);
        said[g.sect]++;
        g.goAt = g.react(2) + g.rnd() * lerp(2.6, 0.8, g.skill);
      }
    }
    if (c.act === 'held') for (const [p, g] of this.who) if (p.id === c.by) g.settle = g.react(1.4) + g.rnd() * lerp(1.1, 0.2, g.skill), (g.to = null);
    for (const [, g] of this.who) (g.think = Math.min(g.think, g.react()));
  }
  // The one inside: what they've seen, and what they shout
  shout(p, g, now) {
    const { w } = this;
    const h = w.horde;
    for (let i = 0; i < h.used; i++) {
      const fit = h.on[i] && inBelly({ z: h.z[i] }) ? wearing(h, i) : 0;
      if (!fit) continue;
      const n = GUESTS.indexOf(fit);
      const m = { x: h.x[i], z: h.z[i] };
      const front = Math.abs(wrap(Math.atan2(p.m.x - m.x, p.m.z - m.z) - g.yaw)) < 0.8;
      if (front && !g.known.has(n)) g.known.set(n, now + 0.5 + g.react(2));
    }
    if (now < (g.sayAt ?? 0) || this.talk <= 0) return;
    const ready = [...g.known].filter(([, at]) => now > at).map(([n]) => n);
    if (!ready.length) return;
    // one at a time; the ones they've not said yet first, and then round again
    g.said ??= [];
    const n = ready.find((k) => !g.said.includes(k)) ?? ready[Math.floor(g.rnd() * ready.length)];
    g.said.push(n);
    g.sayAt = now + 1.2 + g.rnd() * lerp(3, 1.4, g.skill);
    // (they say the wrong one, or it's heard wrong)
    const heard = g.rnd() < lerp(0.12, 0.03, g.skill) + (1 - this.talk) * 0.1 ? Math.floor(g.rnd() * NAMES) : n;
    this.calls.push({ n: heard, at: now + 0.5 });
  }
  // What they'd do about what's coming at them, if they've seen it: { jump } or { at }
  mind(p, g, now, busy) {
    const c = this.w.dir.c;
    const id = c.order.n;
    let jump = false;
    const leg = legsIn(c.pews, p.m);
    const ring = ringIn(c.field, p.m);
    for (const [what, o] of [['sweep', leg], ['ring', ring]]) {
      if (!o || o.s > 1.6) continue;
      const t = g.notice(what + id + Math.round((now + o.s) / 0.9), what, now, busy);
      if (t && o.s < 0.13 + t.jit && o.s > -0.04) jump = true;
    }
    let at = null;
    for (const o of c.mag?.list ?? []) {
      const e = eager.find((v) => (o.id * 7 + v.charCodeAt(0) * 3) % 10 >= 3);
      const to = dodge({ ...c, mag: { list: [o] } }, { id: e, m: p.m });
      if (to && g.notice('mag' + o.id + (o.ph > 3 ? 'b' : ''), 'mag', now, busy)) at = to;
    }
    if (c.pews.t < LAID) for (let k = 0; k < PEWS && !at; k++) {
      const left = landsAt(k) - c.pews.t;
      if (left < 0 || left > 1.3) continue;
      const [px, pz, turn] = planOf(c.pews.lay)[k];
      const [hx, hz] = turn % 2 ? [0.4, 2.2] : [2.2, 0.4];
      const { x, z } = p.m;
      if (Math.abs(x - px) > hx + AIR.r + 0.35 || Math.abs(z - pz) > hz + AIR.r + 0.35) continue;
      if (g.notice('pew' + c.poured + k, 'pew', now, busy)) at = hx < hz ? [px + (x < px ? -1 : 1) * 1.5, UP, z] : [x, UP, pz + (z < pz ? -1 : 1) * 1.5];
    }
    const wall = wallIn(c.field, p.m);
    if (!at && wall && !wall.in && wall.s < 4 && g.notice('wall' + id, 'wall', now, busy)) at = [wall.x, UP, p.m.z];
    const { b } = c;
    if (!at && ['sweep', 'slam'].includes(b.act) && b.t < 0.9) {
      const r = far(p.m, b) || 1;
      if (r < K.sweep.r + 0.6 && g.notice('arm' + Math.round((now - b.t) * 2), 'arm', now, busy)) at = [p.m.x + ((p.m.x - b.x) / r) * 3, UP, p.m.z + ((p.m.z - b.z) / r) * 3];
    }
    return { jump, at };
  }
  // What they mean to be doing
  want(p, g, now) {
    const { w } = this;
    const c = w.dir.c;
    const { b } = c;
    const mates = this.who.filter(([o]) => o !== p && up(o) && !o.inside);
    const n = this.who.findIndex(([o]) => o === p);
    if (['show', 'fall', 'launch', 'ray'].includes(c.act)) return { at: null, job: 'watch' };
    // (stuck in the pump: they find him, once they've had a look round, and hit him)
    if (p.inside && c.act === 'vortex') return { at: [BELLY.pump[0], UP, BELLY.pump[1] + 2], job: c.guts.find((o) => o.id === p.id).t > GULP + g.react(3) ? 'pump' : 'watch' };
    if (p.inside) return c.guts.some((o) => o.exit) ? { at: [BELLY.out[0], UP, BELLY.out[1]], job: 'out' } : { at: this.foe(p, true), job: 'fight' };
    if (c.act === 'go') return { at: [GLASS - 1.2 + (n % 3) * 1.2, UP, -326.3], job: 'go' };
    if (c.act === 'loot') return { at: n === 0 ? [K.loot[0], UP, K.loot[1]] : [b.x + 4, UP, K.home.z], job: 'grab' };
    if (c.act === 'open') return { at: [b.x + Math.sin(b.yaw + (n - 2) * 0.3) * 3, UP, b.z + Math.cos(b.yaw + (n - 2) * 0.3) * 3], job: 'grab' };
    const bracing = c.act === 'vortex' || (c.act === 'hurt' && !c.guts.length && c.t > K.rest(this.who.length) - 1);
    if (bracing && (c.act === 'hurt' || c.t > g.holdAt)) {
      if (!g.spot || (c.t % 1 < 0.05 && !holdBy(p.m))) g.spot = grip(p.m, mates.map(([o]) => [o.m.x, o.m.z])) ?? [p.m.x < GLASS ? WARD.x[0][0] + 1 : WARD.x[1][1] - 1, K.posts.reduce((a, z) => (Math.abs(z - p.m.z) < Math.abs(a - p.m.z) ? z : a))];
      const lets = c.act === 'vortex' && c.t > c.blow + g.lets && !this.who.some(([o]) => o.air || o.inside); // (they can see somebody's gone)
      return { at: p.grip || holdBy(p.m) ? [p.m.x, UP, p.m.z] : [g.spot[0], UP, g.spot[1]], job: lets ? 'let' : 'hold' };
    }
    if (c.act === 'held' && c.by === p.id) return { at: null, job: 'carry' };
    // somebody's down, and nobody's nearer
    const down = this.who.map(([o]) => o).filter((o) => o.c.down && !o.inside && o.c.down > g.react(3)).find((o) => {
      const near = mates.filter(([m]) => m.id !== c.by && far(m.m, o.m) < far(p.m, o.m)).length;
      return near === 0 || (near === 1 && this.talk < 0.5);
    });
    if (down) {
      // (they know to clear round them first, if they've played one of these)
      const h = w.horde;
      let near = null;
      for (let i = 0; i < h.used; i++) if (h.on[i] && Math.hypot(h.x[i] - down.m.x, h.z[i] - down.m.z) < 3.4) near = [h.x[i], h.y[i], h.z[i]];
      if (near && g.skill > 0.45 && down.c.down < 11 && far(p.m, down.m) < 6) return { at: near, job: 'clear' };
      return { at: [down.m.x, UP, down.m.z], job: 'help' };
    }
    if (p.c.hp < p.c.maxHp * lerp(0.3, 0.55, g.skill)) {
      const kit = w.pickups.filter((k) => !k.used && k.z < K.z1 && k.z > K.z0 && far(k, p.m) < 16).sort((x, y) => far(x, p.m) - far(y, p.m))[0];
      if (kit) return { at: [kit.x, UP, kit.z], job: 'kit' };
    }
    if (c.act === 'belly') {
      // shouts they've heard that nobody's on, and buttons lit that nobody shouted
      // (and nobody left in there to shout, and it's not worked? Then they start guessing)
      if (!this.who.some(([o]) => o.inside) && now - this.since > 20) (this.since = now), (this.calls = (this.right ?? [...K.buttons.keys()].sort(() => g.rnd() - 0.5).slice(0, K.kinds)).map((k) => ({ n: k, at: now, keep: true })));
      const fresh = this.calls.filter((o) => now - o.at > 0 && (o.keep || now - o.at < 14)).map((o) => o.n);
      const count = (k) => fresh.filter((q) => q === k).length;
      const lit = menu(c.lit);
      const heard = [...new Set(fresh)].sort((x, y) => count(y) - count(x)).slice(0, K.kinds);
      const todo = heard.filter((k) => !lit.includes(k)).concat(this.calls.length > 4 ? lit.filter((k) => !heard.includes(k)) : []);
      if (g.task && (g.task.till < now || !todo.includes(g.task.k))) g.task = null;
      if (!g.task) for (const k of todo) {
        const o = K.buttons[k];
        const on = this.who.filter(([, q]) => q !== g && q.task?.k === k).length;
        const nearer = mates.filter(([m, q]) => !q.task && far(m.m, o) < far(p.m, o)).length;
        if ((on === 0 || g.rnd() < 0.06) && nearer < (g.rnd() < 0.8 ? 1 : 2)) { g.task = { k, till: now + 12 }; break; }
      }
      if (g.task) return { at: [K.buttons[g.task.k].x, UP, K.buttons[g.task.k].z - 1.1], job: 'button', k: g.task.k };
    }
    const clean = !p.mut;
    const zs = fencesOf(c.pews.lay);
    const sect = (m) => sectionAt(c, m);
    const spot = (k) => (k ? [K.stand.x + (n % 2 ? 4 : -4), UP, zs[k - 1] - 3] : [K.stand.x + (n % 2 ? 1.5 : -1.5), UP, K.stand.z - 1.4]);
    if (c.act === 'ready' && walled(c.pews) && c.pews.t < LAID && c.t > g.goAt) return { at: spot(g.sect ?? 0), job: 'open' };
    if (c.act === 'ready') {
      // (whoever's in there with it; and once it's gone wrong, some of them know better)
      const by = this.who.map(([o]) => o).filter((o) => up(o) && !o.inside && !o.mut && sect(o.m) === 0);
      if (nearest(by, K.stand) === p && c.t > this.takeAt && !(c.bad && g.skill < 0.3)) return { at: [K.stand.x, UP, K.stand.z - 1.1], job: 'take' };
      if (c.bad && sect(p.m) === 0) return { at: [p.m.x < GLASS ? 3 : 24, UP, K.z1 - 3], job: 'keep off' };
      if (walled(c.pews) && sect(p.m)) return { at: spot(sect(p.m)), job: 'open' };
    }
    if (c.act === 'floor' || (c.act === 'fly' && c.land)) {
      const o = { x: c.land[0], z: c.land[2] };
      const can = this.who.map(([q]) => q).filter((q) => up(q) && !q.inside && !q.mut && sect(q.m) === sect(o));
      if (clean && sect(p.m) === sect(o) && (nearest(can, o) === p || g.rnd() < 0.2)) return { at: [o.x, UP, o.z], job: 'fetch' };
      if (!clean && far(p.m, o) < 2.5) return { at: [p.m.x + (p.m.x - o.x) * 2, UP, p.m.z + (p.m.z - o.z) * 2], job: 'keep off' };
    }
    const from = w.players.get(c.by);
    if (from && from !== p && clean && ['held', 'fly', 'floor'].includes(c.act)) {
      const k = sect(p.m);
      if (k && k === sect(from.m) + 1) return { at: [Math.max(2, Math.min(25, from.m.x + g.off * 6)), UP, zs[k - 1] - 3], job: 'open' };
      // (in there with her: keep her busy)
      if (k && k === zs.length && sect(from.m) === k && g.skill > 0.3) return { at: [b.x + Math.sin(b.yaw) * 4, UP, b.z + Math.cos(b.yaw) * 4], job: 'open' };
    }
    return { at: this.foe(p, false), job: 'fight' };
  }
  foe(p, inside) {
    const h = this.w.horde;
    let best = null;
    for (let i = 0; i < h.used; i++) {
      if (!h.on[i] || inBelly({ z: h.z[i] }) !== inside) continue;
      const r = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z);
      if (r < 14 && (!best || r < best[3])) best = [h.x[i], h.y[i], h.z[i], r];
    }
    return best ? best.slice(0, 3) : inside ? [BELLY.x, UP, BELLY.z] : [byGlass(p.side ?? 0, 3.5 + (this.who.findIndex(([o]) => o === p) % 4) * 1.6), UP, K.bands[1]];
  }
  input(p, g, view, horde, now, dt) {
    const c = this.w.dir.c;
    if (!c || !up(p)) return { yaw: g.yaw, dt };
    if (p.inside && c.act === 'belly') this.shout(p, g, now);
    const old = g.job;
    if ((g.think -= dt) <= 0 || !g.job) {
      g.think = lerp(0.6, 0.25, g.skill) * (0.7 + g.rnd() * 0.6);
      g.job = this.want(p, g, now);
      g.off = g.gauss() * lerp(0.2, 0.05, g.skill);
      g.steady = g.rnd() < 0.35 + 0.6 * g.skill; // (backs off when there's two on them; or just stands there and hits things)
    }
    let job = g.job ?? old;
    const carrying = c.by === p.id && c.act === 'held';
    // who's about, as they saw it a moment ago: what's in front of them, and what's right on them
    const foes = [];
    let close = 0;
    let arm = null; // (one with its arm back: the good ones step out of it, and hit it as it misses)
    const see = job.job === 'fight' || job.job === 'clear' ? 12 : carrying || job.job === 'fetch' || job.job === 'take' ? 0 : job.job === 'hold' ? 1.6 : job.job === 'help' ? lerp(1.6, 3.4, g.skill) : lerp(2.4, 3.4, g.skill);
    for (let n = 0; n < horde.length; n += PACKED) {
      const m = { x: horde[n + 2] / 100, z: horde[n + 3] / 100 };
      const r = far(m, p.m);
      if (r > 12 || inBelly(m) !== Boolean(p.inside) || horde[n + 6] >= CLUNG) continue;
      if (r < 3) close++;
      if (r < 2.4 && horde[n + 6] % POISONED === WINDING && !arm && Math.abs(wrap(Math.atan2(p.m.x - m.x, p.m.z - m.z) - g.yaw)) < 1.3) {
        const key = 'wind' + horde[n] + Math.round(now / 1.2);
        if (!g.threats.has(key)) g.threats.set(key, { at: g.rnd() < 0.85 * g.skill ** 1.5 ? now + g.react(0.4) : Infinity, jit: 0 });
        if (now >= g.threats.get(key).at) arm = [p.m.x + ((p.m.x - m.x) / (r || 1)) * 3, UP, p.m.z + ((p.m.z - m.z) / (r || 1)) * 3];
      }
      if (r < see && (r < 2.6 || Math.abs(wrap(Math.atan2(p.m.x - m.x, p.m.z - m.z) - g.yaw)) < 1.1)) for (let k = 0; k < PACKED; k++) foes.push(horde[n + k]);
    }
    const mind = p.inside ? {} : this.mind(p, g, now, Math.min(1, close / 4 + (carrying ? 0.5 : 0)));
    if (arm && !mind.at && !['hold', 'let', 'help'].includes(job.job)) mind.at = arm;
    let at = mind.at ?? job.at;
    let [look, press, use] = [null, false, false];
    if (carrying) {
      // up to the pews with it, and over, to whoever's there (or just over); and once it's in there with her, round the back
      const t = c.full - c.fuse;
      const k = sectionAt(c, p.m);
      const zs = fencesOf(c.pews.lay);
      if (!through(c, p.m)) {
        const to = nearest(this.who.map(([o]) => o).filter((o) => o !== p && up(o) && !o.inside && !o.mut && sectionAt(c, o.m) === k + 1), p.m);
        const x = to ? to.m.x : p.m.x;
        at = at ?? [Math.max(1, Math.min(26, x)), UP, zs[k] + 1.4];
        if (t > g.settle && p.m.z < zs[k] + 3.2 && (to ? far(to.m, p.m) < 9 : c.fuse < 2)) {
          look = to ? to.m : { x: p.m.x, z: p.m.z - 5 };
          press = true;
          // (some of them never work out that looking up makes it go further)
          g.pitch = to ? Math.max(-0.6, Math.min(0.45, ((far(to.m, p.m) - 0.8 - CHEM.lob[0]) / CHEM.lob[3]) * g.skill ** 0.5)) : 0;
        }
      } else {
        const { b } = c;
        const mark = backAt(b, p.m, 9);
        const a = Math.atan2(p.m.x - b.x, p.m.z - b.z);
        const way = Math.sin(a - b.yaw) >= 0 ? 1 : -1;
        const r = Math.min(far(p.m, b), 7);
        at = at ?? [b.x + Math.sin(a + way * 0.7) * r, UP, b.z + Math.cos(a + way * 0.7) * r];
        if (t > g.settle && mark) (look = mark), (press = true);
        g.pitch = 0;
      }
    }
    // (the last cable: round the ends of the pews)
    if (at && !p.inside && !mind.at && winds(c.pews.lay) && c.pews.t >= LAID) at = wayTo(c.pews.lay, p.m, at);
    const { brain } = g;
    brain.yaw = g.yaw;
    const goalAt = at ?? null;
    const team = this.who.filter(([o]) => o === p || (!mind.at && job.job === 'help' && o.c.down && !(foes.length && g.skill > 0.45 && close > 1))).map(([o]) => ({ id: o.id, x: o.m.x, y: o.m.y, z: o.m.z, down: Boolean(o.c.down), sauce: 0, hp: o.c.hp, maxHp: o.c.maxHp }));
    const o = brain.input({ me: view[p.id], c: view['c:' + p.id], horde: mind.at ? [] : foes, d: { ...view['d:0'], goal: goalAt, hold: false }, id: p.id, team, hunt: true }, dt);
    // their own hands: how quick they turn, and how near to it they get
    let want = look ? Math.atan2(p.m.x - look.x, p.m.z - look.z) : o.yaw;
    const wx = -Math.sin(o.yaw) * (o.f ?? 0) + Math.cos(o.yaw) * (o.s ?? 0);
    const wz = -Math.cos(o.yaw) * (o.f ?? 0) - Math.sin(o.yaw) * (o.s ?? 0);
    if (job.job === 'button' && !mind.at) {
      const bt = K.buttons[job.k];
      if (Math.hypot(p.m.x - bt.x, p.m.z - bt.z) < 2.2) (want = Math.atan2(p.m.x - bt.x, p.m.z - bt.z)), (press = Math.abs(wrap(want - g.yaw)) < 0.2 && now > (g.hitT ?? 0));
      if (press && p.c.act) (g.hitT = now + 1.6), (g.task = null), (g.job = null);
    }
    if (job.job === 'pump') (want = Math.atan2(p.m.x - BELLY.pump[0], p.m.z - BELLY.pump[1])), (press = atPump(p.m));
    const speed = lerp(3, 7, g.skill);
    g.yaw += Math.max(-speed * dt, Math.min(speed * dt, wrap(want + g.off * (look ? 0.6 : 1) - g.yaw)));
    let f = wx * -Math.sin(g.yaw) + wz * -Math.cos(g.yaw);
    let s = wx * Math.cos(g.yaw) - wz * Math.sin(g.yaw);
    if (!g.steady && foes.length && !at && f < 0) f = 0;
    const lined = look ? Math.abs(wrap(want - g.yaw)) < 0.3 : true;
    let atk = o.atk;
    if (carrying) atk = press && lined && now % 0.4 < 0.2;
    else if (press) atk = now % 0.4 < 0.2;
    if (job.job === 'take') use = far(p.m, K.stand) < CHEM.reach, (atk = false);
    if (job.job === 'fetch') atk = false;
    if (job.job === 'hold') use = holdBy(p.m), (atk = atk && !use);
    if (job.job === 'let') (use = false), (atk = false), (f = s = 0);
    if (job.job === 'help' || job.job === 'grab') use = !at || Math.hypot(at[0] - p.m.x, at[2] - p.m.z) < 2.6;
    if (use && job.job === 'hold') f = s = 0;
    // (pulled about, right by what they're after: up to it)
    if (at && !use && !carrying && ['take', 'hold', 'fetch', 'out', 'grab', 'pump'].includes(job.job)) {
      const r = Math.hypot(at[0] - p.m.x, at[2] - p.m.z);
      if (r > 0.2 && r < 1.8) (f = ((at[0] - p.m.x) * -Math.sin(g.yaw) + (at[2] - p.m.z) * -Math.cos(g.yaw)) / r), (s = ((at[0] - p.m.x) * Math.cos(g.yaw) - (at[2] - p.m.z) * Math.sin(g.yaw)) / r);
    }
    // (their special: some of them forget they've got one)
    if (o.sw !== g.sw) { if (g.rnd() < 0.25 + 0.75 * g.skill) g.sw = o.sw; else brain.sw = g.sw ?? 0; }
    return { ...o, f, s, yaw: g.yaw, pitch: look ? g.pitch ?? 0 : o.pitch, atk, use: use || Boolean(o.use && job.job === 'help'), jump: mind.jump || (o.jump && !carrying), sw: g.sw ?? 0, dt };
  }
}
