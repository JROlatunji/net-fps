// The pretend guest: what goes on in the head of a bot, so that it plays like one of your friends would and not like something that knows it all (the Groom, Dec 30).
// It's the one mind for all of them. The bot teammates in the game have it (bot.js BotTeam), and so do the pretend parties that try the bride out (scripts/try-bride.mjs), so what
// they say about a room is what the bots you're playing with would make of it.
//
// What there is to do comes from the room's own rules (bride.js brideJob, chem.js chemJob, and so on), never from here, so nobody has to remember to teach it twice when a rule
// changes. What's here is the person: they notice late, or not at all; they look again every so often, and carry on with what they were doing till then; they've to be told which
// costumes, and hear it wrong; they dither, and aim off; and they get better at each thing the more of it they've had. Their eyes and thumbs are human.js.
//
//   Guest    one of them: how good they are, and what they've got used to
//   Guests   all of them at the bride's: what they've said to each other, and who's going to do what
//
// With anybody real playing, they never do the things that'd finish it for everybody: let go when they shouldn't, two at once, or pick the punch up twice.
// Every number's Claude's, NOT approved. scripts/test-guest.mjs has the rules
import { BRIDE as K, BELLY, GULP, UP, inBelly } from './level2.js';
import { GUESTS, brideJob, menu, onFoot } from './bride.js';
import { wearing } from './costumes.js';
import { dodge } from './fling.js';
import { ringIn, wallIn } from './field.js';
import { atPump } from './fluxpump.js';
import { AIR, LAID, landsAt } from './pews.js';
import { PEWS, planOf } from './pewplan.js';
import { legsIn } from './sweeps.js';
import { looking } from './ward.js';

const lerp = (a, b, k) => a + (b - a) * k;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const far = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const up = (p) => !p.c.down;

export class Guest {
  // skill: 0, never played one of these, to 1, plays all the time
  constructor(seed = 1, skill = 0.5) {
    this.skill = skill;
    this.s = (seed * 7919 + 13) % 2147483647;
    for (let n = 0; n < 5; n++) this.rnd();
    this.had = {}; // how many of each sort of thing they've had come at them
    this.seen = new Map(); // and these ones: when they'll have noticed it by
    this.look = 0; // s till they look at what they're doing again
    this.doing = null;
  }
  rnd() { return ((this.s = (this.s * 16807) % 2147483647) % 100000) / 100000; }
  gauss() { return (this.rnd() + this.rnd() + this.rnd() + this.rnd() - 2) * 1.7; }
  // s it takes them to do something about something
  react(more = 1) { return lerp(0.6, 0.26, this.skill) * more * (0.8 + this.rnd() * 0.6); }
  // Something's coming at them. Have they seen it yet? (Some they never do; fewer, the more they've had.) busy: how much else there is, 0 to 1
  notice(key, kind, now, busy = 0) {
    let o = this.seen.get(key);
    if (!o) {
      const n = (this.had[kind] = (this.had[kind] ?? 0) + 1);
      const miss = lerp(0.5, 0.12, this.skill) * Math.max(0.35, 0.82 ** (n - 1)) * (1 + 0.6 * busy);
      this.seen.set(key, (o = { at: this.rnd() < miss ? Infinity : now + this.react(n < 3 ? 1.5 : 1), jit: this.gauss() * lerp(0.075, 0.03, this.skill) }));
      if (this.seen.size > 300) this.seen.delete(this.seen.keys().next().value);
    }
    return now >= o.at ? o : null;
  }
  // There's something else to do now? They're a moment changing over to it (not with something about to go off in their hands). For the bar
  consider(job, now) {
    const key = job ? `${job.job} ${job.to?.id ?? ''} ${job.guard ?? ''}` : '';
    if (key !== this.key) {
      if (this.next !== key) (this.next = key), (this.by = now + this.react(0.7));
      const now_ = [job?.job, this.doing?.job].some((k) => k === 'carry' || k === 'take');
      if (now < this.by && this.doing && !now_) return this.doing;
      this.key = key;
    }
    return (this.doing = job);
  }
}
// How good somebody is, by how quick they are (human.js WHO)
export const skillOf = (quick) => Math.max(0.1, Math.min(0.95, (quick - 0.8) / 0.4));

export class Guests {
  // talk: how well they talk to each other, 0 to 1
  constructor(world, talk = 0.85) {
    Object.assign(this, { w: world, talk, r: new Guest(7), ears: new Guest(3), calls: [], act: '' });
  }
  get mine() { return [...this.w.players.values()].filter((p) => p.guest); }
  get real() { return [...this.w.players.values()].filter((p) => !p.guest); }

  // Once a step, before any of them does anything: is this a new part of it? Then what have they said about it
  plan() {
    const { w, r } = this;
    const c = w.dir.c;
    if (!c) return;
    const now = w.time;
    if (!this.c) this.r = new Guest(1 + Math.floor(w.rand() * 1e6));
    if (c !== this.c) Object.assign(this, { c, act: '', calls: [], known: new Map() });
    const act = c.act + (c.by ?? '');
    if (act !== this.act) {
      this.act = act;
      this.since = now;
      if (c.act === 'vortex') {
        Object.assign(this, { calls: [], going: null, also: null, times: (this.times ?? 0) + 1 });
        for (const { guest: g } of this.mine) {
          g.holdAt = g.react(2) + g.rnd() * lerp(1.8, 0.4, g.skill);
          g.slip = !this.real.length && g.rnd() < lerp(0.04, 0.003, g.skill) ? c.blow + 1 + g.rnd() * 6 : Infinity; // (their grip goes)
        }
      }
      if (c.act === 'belly') Object.assign(this, { known: new Map(), said: [], sayAt: 0 });
      for (const { guest: g } of this.mine) {
        g.task = null;
        g.look = Math.min(g.look, g.react());
        g.settle = g.react(1.4) + g.rnd() * lerp(1.1, 0.2, g.skill); // (s they've had hold of it before they throw it)
        g.wide = [g.gauss() * lerp(0.5, 0.12, g.skill), g.gauss() * lerp(0.5, 0.12, g.skill)]; // (m off where they meant it to go)
        g.forgot = !this.real.length && g.rnd() < lerp(0.05, 0.004, g.skill); // (that they've had it)
      }
    }
    if (c.act === 'vortex') this.choose(c, now);
    if (c.act === 'belly') this.shout(c, now);
  }
  // Who's letting go? Anybody real first, every time, till they've all been. Then it's one of these: whoever's in the best shape, more or less
  choose(c, now) {
    const { w, r } = this;
    if (c.guts.length || Object.keys(c.air).length || this.real.some((p) => !p.eaten)) return;
    const can = this.mine.filter((p) => up(p) && !p.eaten && !p.inside);
    if (!can.length || can.some((p) => p.id === this.going?.id)) return;
    const well = (p) => p.c.hp + 50 * r.rnd();
    const [a, b] = can.map((p) => [well(p), p]).sort((x, y) => y[0] - x[0]).map(([, p]) => p);
    const wait = 0.4 + a.guest.react(1.5) + r.rnd() * (this.times < 2 ? 4 : 1.6); // (the first time, they've to work out that somebody's got to)
    this.going = { id: a.id, at: Math.max(now, now + c.blow - c.t) + wait };
    // (“I'll go!” “I'll go!”)
    this.also = b && !this.real.length && r.rnd() > this.talk ? { id: b.id, at: this.going.at + r.rnd() } : null;
  }
  // Whoever's in there shouts what they've seen, one at a time. (Somebody real? Then this is what they'll have heard them say, by what's been in front of them)
  shout(c, now) {
    const p = c.guts.map((g) => this.w.players.get(g.id)).find((o) => o && up(o));
    if (!p || this.talk <= 0) return;
    const g = p.guest ?? this.ears;
    const h = this.w.horde;
    for (let i = 0; i < h.used; i++) {
      const fit = h.on[i] && inBelly({ z: h.z[i] }) ? wearing(h, i) : 0;
      if (!fit) continue;
      const n = GUESTS.indexOf(fit);
      // (in front of them; or right up against them)
      if (!this.known.has(n) && (Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z) < 2.2 || Math.abs(wrap(Math.atan2(p.m.x - h.x[i], p.m.z - h.z[i]) - (p.m.yaw ?? 0))) < 0.8)) this.known.set(n, now + 0.5 + g.react(2));
    }
    if (now < this.sayAt) return;
    const ready = [...this.known].filter(([, at]) => now > at).map(([n]) => n);
    if (!ready.length) return;
    const n = ready.find((k) => !this.said.includes(k)) ?? ready[Math.floor(g.rnd() * ready.length)];
    this.said.push(n);
    this.sayAt = now + 1.2 + g.rnd() * lerp(3, 1.4, g.skill);
    // (they say the wrong one, or it's heard wrong)
    const wrong = g.rnd() < lerp(0.12, 0.03, g.skill) + (1 - this.talk) * 0.1;
    this.calls.push({ n: wrong ? Math.floor(g.rnd() * GUESTS.length) : n, at: now + 0.5 });
  }

  // What p's doing: { at, job, … }, as brideJob has it, and jump; look and lit, a button they're after; pump
  job(p, dt) {
    const { w } = this;
    const c = w.dir.c;
    const g = p.guest;
    if (!c) return null;
    const carrying = c.act === 'held' && c.by === p.id;
    if ((g.look -= dt) <= 0 || !g.doing || carrying !== (g.doing.job === 'carry')) {
      g.look = lerp(0.6, 0.25, g.skill) * (0.7 + g.rnd() * 0.6);
      g.doing = this.want(p, g, c, carrying) ?? { at: null, job: 'fight' };
    }
    let job = g.doing;
    if (carrying) {
      job = brideJob(w, p); // (that they never take their eyes off)
      if (c.t < g.settle) job = { ...job, to: null, mark: null, lob: false };
      else if (job.to) job = { ...job, to: { id: job.to.id, m: { x: job.to.m.x + g.wide[0], z: job.to.m.z + g.wide[1] } } };
    }
    if (p.inside || !up(p)) return job;
    const { jump, at } = this.mind(p, g, c, carrying);
    return at && !['hold', 'let'].includes(job.job) ? { at, job: carrying ? 'carry' : 'flee', jump } : { ...job, jump };
  }
  want(p, g, c, carrying) {
    const { w } = this;
    const now = w.time;
    const base = brideJob(w, p);
    if (carrying) return base;
    if (p.inside && c.act === 'vortex') return { at: [BELLY.pump[0], UP, BELLY.pump[1] + 1.7], job: c.guts.find((o) => o.id === p.id)?.t > GULP + g.react(2) ? 'pump' : 'go' };
    if (p.inside) return base;
    if (c.act === 'vortex') {
      if (c.t < Math.min(g.holdAt, c.blow - 2.5) && g.doing && !['carry', 'take'].includes(g.doing.job)) return g.doing; // (they've not twigged yet)
      const off = [this.going, this.also].some((o) => o?.id === p.id && now > o.at);
      if (c.t > c.blow && (c.t > g.slip || (off && !p.eaten && !c.guts.length && !w.dir.c.air[p.id]))) return { at: [p.m.x, UP, p.m.z], job: 'let' };
      return base;
    }
    if (base?.job === 'help') return base;
    // (hurt, and there's some champagne about)
    if (['belly', 'hurt'].includes(c.act) && base?.job === 'fight' && p.c.hp < p.c.maxHp * lerp(0.3, 0.55, g.skill)) {
      const kit = w.pickups.filter((k) => !k.used && k.z < K.z1 && k.z > K.z0 && far(k, p.m) < 16).sort((x, y) => far(x, p.m) - far(y, p.m))[0];
      if (kit) return onFoot(c, p, { at: [kit.x, UP, kit.z], job: 'kit' });
    }
    if (c.act === 'belly') {
      const k = this.button(p, g, c, now);
      if (k !== null) return { at: [K.buttons[k].x, UP, K.buttons[k].z - 1], job: 'button', look: K.buttons[k], lit: Boolean(c.lit & K.buttons[k].fit) };
    }
    if (g.forgot && p.mut && c.act === 'floor' && far(p.m, { x: c.land[0], z: c.land[2] }) < 4) return { at: [...c.land], job: 'go' };
    return base;
  }
  // Which button they're off to hit: one that's been shouted and nobody's on; or one that's lit, and nobody's shouted it for a while
  button(p, g, c, now) {
    // (it's for whoever's real out there, unless they've been at it a good long while)
    const slow = this.real.some((o) => up(o) && !o.inside);
    if (slow && c.t < K.shy) return null;
    const heard = this.calls.filter((o) => now > o.at);
    const count = (k) => heard.filter((o) => o.n === k).length;
    const say = slow ? menu(c.recipe) : [...new Set(heard.map((o) => o.n))].sort((x, y) => count(y) - count(x)).slice(0, K.kinds);
    const lit = menu(c.lit);
    const todo = say.filter((k) => !lit.includes(k)).concat(slow || heard.length > 4 ? lit.filter((k) => !say.includes(k)) : []);
    if (g.task && (g.task.till < now || !todo.includes(g.task.k))) g.task = null;
    const free = this.mine.filter((o) => o !== p && up(o) && !o.inside && !o.guest.task);
    if (!g.task) for (const k of todo) {
      if (this.mine.some((o) => o !== p && o.guest.task?.k === k) && g.rnd() > 0.04) continue;
      if (free.filter((o) => far(o.m, K.buttons[k]) < far(p.m, K.buttons[k])).length >= todo.length) continue;
      g.task = { k, till: now + 12 };
      break;
    }
    return g.task?.k ?? null;
  }
  // What's coming at them, if they've seen it: { jump } or { at }, somewhere else to be
  mind(p, g, c, carrying) {
    const now = this.w.time;
    const id = c.order.n;
    const { x, z } = p.m;
    let close = 0;
    const h = this.w.horde;
    for (let i = 0; i < h.used; i++) if (h.on[i] && Math.abs(h.x[i] - x) + Math.abs(h.z[i] - z) < 3.5) close++;
    const busy = Math.min(1, close / 4 + (carrying ? 0.5 : 0));
    let jump = false;
    for (const [what, o] of [['sweep', legsIn(c.pews, p.m)], ['ring', ringIn(c.field, p.m)]]) {
      if (!o || o.s > 1.6) continue;
      const t = g.notice(what + id + Math.round((now + o.s) / 0.9), what, now, busy);
      if (t && o.s < 0.15 + t.jit && o.s > -0.04) jump = true;
    }
    for (const o of c.mag?.list ?? []) {
      const at = dodge({ ...c, mag: { list: [o] } }, p);
      if (at && g.notice('mag' + o.id + (o.ph > 3 ? 'b' : ''), 'mag', now, busy)) return { jump, at };
    }
    if (c.pews.t < LAID) for (let k = 0; k < PEWS; k++) {
      const left = landsAt(k) - c.pews.t;
      if (left < 0 || left > 1.3) continue;
      const [px, pz, turn] = planOf(c.pews.lay)[k];
      const [hx, hz] = turn % 2 ? [0.4, 2.2] : [2.2, 0.4];
      if (Math.abs(x - px) > hx + AIR.r + 0.35 || Math.abs(z - pz) > hz + AIR.r + 0.35) continue;
      if (g.notice('pew' + c.pews.turns + ' ' + k, 'pew', now, busy)) return { jump, at: hx < hz ? [px + (x < px ? -1 : 1) * 1.5, UP, z] : [x, UP, pz + (z < pz ? -1 : 1) * 1.5] };
    }
    const wall = wallIn(c.field, p.m);
    if (wall && !wall.in && wall.s < 4 && g.notice('wall' + id, 'wall', now, busy)) return { jump, at: [wall.x, UP, z] };
    const { b } = c;
    if (['sweep', 'slam'].includes(b.act) && b.t < 0.9) {
      const r = far(p.m, b) || 1;
      if (r < K.sweep.r + 0.6 && g.notice('arm' + Math.round((now - b.t) * 2), 'arm', now, busy)) return { jump, at: [x + ((x - b.x) / r) * 3, UP, z + ((z - b.z) / r) * 3] };
    }
    return { jump, at: null };
  }
}

// What their hands do about it that they don't already know how to (chem.js chemInput does the rest): up to a button, or the pump, look at it, and hit it
export function guestHands(w, p, job, input) {
  const out = { ...input };
  if (job.jump) out.jump = true;
  const c = w.dir.c;
  const it = job.job === 'pump' ? { x: BELLY.pump[0], z: BELLY.pump[1] } : job.look;
  p.pushing = Boolean(job.look) && looking(p.m, K.buttons) === job.look.fit; // (that one, and not whichever they're still turning away from: bride.js)
  if (!it) return out;
  const [dx, dz] = [job.at[0] - p.m.x, job.at[2] - p.m.z];
  const r = Math.hypot(dx, dz);
  if (r > 2) return out;
  out.yaw = Math.atan2(p.m.x - it.x, p.m.z - it.z);
  const go = r > 0.25 ? Math.min(1, r) / r : 0;
  out.f = (dx * -Math.sin(out.yaw) + dz * -Math.cos(out.yaw)) * go;
  out.s = (dx * Math.cos(out.yaw) + dz * -Math.sin(out.yaw)) * go;
  out.sprint = out.jump = false;
  out.pitch = 0;
  // (once it's done they stop, or they'd put it out again)
  out.atk = job.job === 'pump' ? atPump(p.m) || r < 0.8 : p.pushing && Boolean(c.lit & it.fit) === job.lit;
  return out;
}
