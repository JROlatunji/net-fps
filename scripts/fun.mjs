// Is it any fun? A number for level 3's last fight, out of 100, from pretend people playing it (the Groom, Dec 28: “create a "fun" metric for playtesting your bots”).
//   node scripts/fun.mjs [how many] [games] [good | ordinary | clumsy]      CHECK=1: does the number know a bad fight when it sees one?      MAP=where.svg: where they went, and where they died
//   TUNE='{"T":{"many":[1,1]}}' as in test-gunfight-people.mjs
// **It can't tell you it's fun. Nobody in it's having any.** It's twelve things that go with a fight being fun, each 0 to 100, and the number's what they come to together: multiplied up, not added, so that one thing being
// awful can't be hidden by the rest being fine. What counts as good (`BANDS`) is Claude's guess, till the Groom's scored a few himself: then it's got something to be measured against (docs/fun.md).
// Use it to compare one version with another, played by the same pretend people; and to see where it sags.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { target } from '../js/fivebot.js';
import { groundUnder } from '../js/geo.js';
import { G } from '../js/guns.js';
import { setMap } from '../js/level1.js';
import { STATION } from '../js/level3.js';
import { CLIMBING, KINDS } from '../js/horde.js';
import { KNEELER } from '../js/horde.js';
import { P } from '../js/foes.js';
import { B } from '../js/bosses.js';
import { T } from '../js/gunfight.js';
import { DECKS_CP } from '../js/deckplan.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';
import { play } from './test-gunfight-people.mjs';

// [nothing below this, full marks from, full marks to, nothing above that]
export const BANDS = {
  // (these four are his: Dec 28, once he'd played what this had called 79: “painfully boring. You just point and shoot and nothing does much damage to you ever… 95% Franks and kneelers”)
  stand: [-1, 0, 20, 70], // s you'd last if you never moved, and only shot what was nearest
  hurts: [15, 80, 260, 500], // how much each of you's hurt, a minute (you've got about 150)
  guns: [0.05, 0.4, 1.6, 4], // how many of them are having a go, at once, for each of you
  fodder: [-1, 0, 0.35, 0.75], // of all who turn up, the ones that are only after you with their hands
  swings: [0.3, 1.6, 5, 11], // times a minute it goes from calm to frightening
  close: [0, 1.2, 5, 14], // times each of you's nearly dead and gets away with it, every five minutes
  kinds: [0.9, 2, 4, 7], // sorts of them you can see at once
  matters: [0.05, 0.3, 0.85, 1.4], // of the time, the nearest isn't the one to shoot
  dies: [-1, 0, 1, 2.8], // s from first hitting one of them (not the three, or the Couple) to it being dead: the plan says a second at the most
  kills: [2, 9, 45, 100], // a minute, each
  sorts: [1, 4.5, 20, 30], // how many sorts of them there are to it all together, if they were shared out evenly
  change: [0.05, 0.35, 9, 10], // how different each 20 s is from the last (0 the same, 1 nothing alike)
  floor: [0.08, 0.4, 9, 10], // of the deck that somebody spent any time on
  off: [0.02, 0.22, 0.8, 1.1], // of the time spent off the middle of it
  moments: [0.8, 4, 16, 34], // a minute: things you'd tell somebody about, and less of one each time it's happened lately
  gap: [-9, 0, 18, 50], // s, the longest there was without one
  idle: [-1, 0, 0.08, 0.35], // of the time there's nothing to shoot
  down: [-1, 0, 0.09, 0.35], // of the time you're lying there
  behind: [-1, 0, 0.45, 0.95], // of what hurt you came from where you weren't looking
  cheap: [-1, 0, 0.2, 0.8], // of the times you went down, it was all at once
  left: [0, 4, 60, 130], // s on the clock at the end of it
  goes: [0, 1, 2.2, 6],
  clever: [0, 35, 400, 900], // s better off you are for thinking
};
export const band = ([a, b, c, d], x) => 100 * Math.max(0, Math.min(1, x < b ? (x - a) / (b - a) : x > c ? (d - x) / (d - c) : 1));
// What each of the twelve's made of, and how much it counts
export const TEN = [
  ['Danger', 2, 'stand there and you’re dead', (m) => 0.45 * band(BANDS.stand, m.stand) + 0.3 * band(BANDS.hurts, m.hurts) + 0.25 * band(BANDS.guns, m.guns)],
  ['Who it is', 1.5, 'they’re not nearly all the same, and they shoot back', (m) => band(BANDS.fodder, m.fodder)],
  ['Punch', 0.6, 'you shoot something and it dies', (m) => 0.6 * band(BANDS.dies, m.dies) + 0.4 * band(BANDS.kills, m.kills)],
  ['Tension', 1.3, 'it goes up and down, and you nearly die and don’t', (m) => 0.55 * band(BANDS.swings, m.swings) + 0.45 * band(BANDS.close, m.close)],
  ['Choices', 1.2, 'there’s more than one thing to shoot, and it matters which', (m) => 0.45 * band(BANDS.kinds, m.kinds) + 0.55 * band(BANDS.matters, m.matters)],
  ['Change', 1, 'it isn’t the same thing for long', (m) => 0.5 * band(BANDS.change, m.change) + 0.5 * band(BANDS.sorts, m.sorts)],
  ['Room', 1, 'the fight takes you all over the place', (m) => 0.6 * band(BANDS.floor, m.floor) + 0.4 * band(BANDS.off, m.off)],
  ['Big moments', 1.2, 'things you’d tell somebody about', (m) => 0.65 * band(BANDS.moments, m.moments) + 0.35 * band(BANDS.gap, m.gap)],
  ['In it', 1, 'you’re never stood about, or lying there', (m) => 0.5 * band(BANDS.idle, m.idle) + 0.5 * band(BANDS.down, m.down)],
  ['Fair', 1, 'you saw it coming', (m) => 0.6 * band(BANDS.behind, m.behind) + 0.4 * band(BANDS.cheap, m.cheap)],
  ['Close finish', 1, 'done in one or two goes, and not with ages to spare', (m) => (m.done * band(BANDS.left, m.left) * band(BANDS.goes, m.goes)) / 100],
  ['Being clever', 1, 'thinking gets you there quicker than not', (m) => band(BANDS.clever, m.clever)],
];
// The number: multiplied up, with the two worst of them counting for more again: people remember what was wrong with it. (Nothing counts for less than 4, or one nought would be the end of it)
export const total = (scores) => {
  const all = TEN.reduce((a, [, w]) => a + w, 0);
  const whole = Math.exp(TEN.reduce((a, [n, w]) => a + w * Math.log(Math.max(4, scores[n])), 0) / all);
  const [a, b] = TEN.map(([n]) => Math.max(4, scores[n])).sort((x, y) => x - y);
  // (and if there's no danger in it, or they're all alike, nothing else about it matters)
  return whole ** 0.7 * Math.sqrt(a * b) ** 0.3 * Math.min(1, 0.15 + Math.min(scores.Danger, scores['Who it is']) / 60);
};

// What there is to tell somebody about, and how much of a thing it is
const TELL = { third: 1, glass: 1, shell: 0.5, pull: 1.5, widow: 1, jam: 1, smash: 0.7, plug: 1, charged: 2, gluttonous: 0.6, cork: 0.7, mustard: 0.7, goo: 0.6, flat: 0.8, vanish: 0.8, tug: 0.4, hat: 0.2, couple: 1, dome: 0.5, up: 1, shut: 1, unward: 1, bare: 1, rip: 1, dying: 1.5, rent: 0.6, toll: 0.5 };
const EVERY = 0.2;
const CELL = 4;
const cell = (x, z) => Math.floor(x / CELL) + ',' + Math.floor(z / CELL);

// Watches a game. Give it to play(); then ask it for report()
export class Watcher {
  constructor() {
    Object.assign(this, { seq: 0, t: 0, next: 0, who: new Map(), cells: new Map(), deaths: [], moments: [], kills: [], sights: [], mix: new Map(), hurt: [0, 0], downs: [0, 0], n: 0, off: 0, kinds: 0, matters: 0, asked: 0, idle: 0, lying: 0, fighting: 0, line: [], first: new Map(), took: [], guns: 0, met: new Map() });
    this.look = this.look.bind(this);
  }
  look(w, who, t, dt) {
    const V = w.dir.dk;
    if (!V || w.dir.stage !== 'decks' || (V.act !== 'fight' && V.act !== 'clear')) return void this.read(w, t, false);
    this.t += dt;
    this.read(w, t, true);
    if (V.act !== 'fight' || (this.next -= dt) > 0) return;
    this.next = EVERY;
    const h = w.horde;
    for (const f of V.f.all.values()) if (['aim', 'fire', 'sing', 'open', 'lob', 'wind', 'rush'].includes(f.do)) this.guns++;
    if (V.boss && ['charge', 'stare', 'sing', 'wind', 'raise', 'sweep', 'rend', 'leap'].includes(V.boss.do)) this.guns++;
    for (let i = 0; i < h.used; i++) if (h.on[i] && !this.met.has(h.id[i])) { const f = V.f.all.get(h.id[i]); this.met.set(h.id[i], h.kind[i] === KNEELER || (KINDS[h.kind[i]].name === 'Frank') ? 1 : 0); }
    const quiet = V.rest > 0 || V.leg === 'plug'; // (a rest that was meant)
    let scare = 0;
    const near = new Map();
    for (const { p } of who) {
      const o = this.who.get(p.id) ?? this.who.set(p.id, { hp: 1, low: false, calm: true, swings: 0, close: 0, scare: 0, was: [] }).get(p.id);
      this.n++;
      if (p.c.down) { this.lying++, (o.low = false); continue; }
      const hp = p.c.hp / p.c.maxHp;
      let by = 0;
      let aimed = 0;
      const seen = new Set();
      for (let i = 0; i < h.used; i++) {
        if (!h.on[i] || h.side[i] || h.state[i] === CLIMBING) continue;
        const d = Math.hypot(h.x[i] - p.m.x, (h.y[i] - p.m.y) * 1.5, h.z[i] - p.m.z);
        if (d < 6) by++;
        const f = V.f.all.get(h.id[i]);
        if (f?.on === p.id && ['aim', 'fire', 'sing', 'wind'].includes(f.do)) aimed++;
        if (d < 32) seen.add(KINDS[h.kind[i]].name);
      }
      if (V.boss && !V.boss.dead) aimed += 0.5;
      const now = Math.min(1, 0.6 * (1 - hp) + 0.3 * Math.min(1, by / 4) + 0.2 * Math.min(1, aimed / 2));
      o.scare += (now - o.scare) * 0.18;
      scare += o.scare;
      if (o.calm && o.scare > 0.42) (o.calm = false), o.swings++;
      else if (!o.calm && o.scare < 0.2) o.calm = true;
      if (hp < 0.35) o.low = true;
      else if (o.low && hp > 0.75) (o.low = false), o.close++;
      o.hp = hp;
      o.was.push([this.t, hp]), o.was.length > 12 && o.was.shift();
      const best = target(w, V, p);
      if (!best && !quiet) this.idle++;
      if (!quiet) this.fighting++;
      if (best) (this.kinds += seen.size), this.asked++, (this.matters += target(w, V, p, 'nearest')?.i !== best.i ? 1 : 0);
      for (const k of seen) near.set(k, (near.get(k) ?? 0) + 1);
      const c = cell(p.m.x, p.m.z);
      this.cells.set(c, (this.cells.get(c) ?? 0) + EVERY);
      if (Math.abs(p.m.x) > 8) this.off++;
    }
    const slice = Math.floor(this.t / 20);
    const m = this.mix.get(slice) ?? this.mix.set(slice, new Map()).get(slice);
    for (const [k, v] of near) m.set(k, (m.get(k) ?? 0) + v);
    this.line.push([this.t, scare / who.length, V.leg]);
  }
  // (the fifth cork in a minute isn't news)
  tell(k, what) {
    const lately = this.moments.filter(([t, , o]) => o === what && this.t - t < 45).length;
    this.moments.push([this.t, k / (1 + lately), what]);
  }
  read(w, t, on) {
    for (const e of w.log) {
      if (e.seq <= this.seq) continue;
      this.seq = e.seq;
      if (!on) continue;
      if (e.k === 'deck' && TELL[e.what]) this.tell(TELL[e.what], e.what);
      if (e.k === 'hit' && e.by && !this.first.has(e.id)) this.first.set(e.id, this.t);
      if (e.k === 'kill' && e.by) { this.shot = (this.shot ?? 0) + 1; if (KINDS[e.kind].hp <= 300) this.took.push(this.first.has(e.id) ? this.t - this.first.get(e.id) : 0.1); }
      if (e.k === 'kill') {
        // (three at once, or more, by the same one of you: between you it happens all the time)
        this.kills = this.kills.filter(([q]) => this.t - q < 0.7), this.kills.push([this.t, e.by]);
        const n = this.kills.filter(([, by]) => by === e.by).length;
        if (e.by && n === 3) this.tell(1, 'three at once');
      }
      if (e.k === 'heal' && e.up) this.tell(0.8, 'got up');
      const p = w.players.get(e.p);
      if (!p) continue;
      if (e.k === 'hurt') {
        const [x, z] = [e.x - p.m.x, e.z - p.m.z];
        const l = Math.hypot(x, z);
        const ahead = l < 0.7 || (x * -Math.sin(p.m.yaw) + z * -Math.cos(p.m.yaw)) / l > 0.4;
        this.hurt[ahead ? 0 : 1] += Math.min(150, e.dmg); // (falling off's a lot)
      }
      if (e.k === 'down') {
        this.deaths.push([p.m.x, p.m.z]);
        const o = this.who.get(e.p);
        const well = o?.was.find(([at]) => this.t - at < 1.1);
        this.downs[well && well[1] > 0.7 ? 1 : 0]++;
      }
    }
  }
  report(out) {
    const mins = Math.max(0.2, this.t / 60);
    const all = [...this.who.values()];
    const each = (k) => all.reduce((a, o) => a + o[k], 0) / Math.max(1, all.length);
    const slices = [...this.mix.values()];
    let change = 0;
    for (let i = 1; i < slices.length; i++) change += apart(slices[i - 1], slices[i]);
    const told = this.moments.reduce((a, [, k]) => a + k, 0);
    const times = [0, ...this.moments.filter(([, k]) => k >= 0.3).map(([t]) => t), this.t];
    let floor = 0;
    const took = this.took.sort((a, b) => a - b);
    const every = new Map();
    for (const s of slices) for (const [k, v] of s) every.set(k, (every.get(k) ?? 0) + v);
    const sum = [...every.values()].reduce((a, b) => a + b, 0) || 1;
    const sorts = Math.exp(-[...every.values()].reduce((a, v) => a + (v / sum) * Math.log(v / sum), 0));
    for (const [c, s] of this.cells) if (s > 0.8) void c, floor++;
    return {
      dies: took.length ? took[Math.floor(took.length * 0.75)] : 9, kills: (this.shot ?? 0) / mins / Math.max(1, all.length), sorts,
      guns: this.guns / Math.max(1, this.n), hurts: (this.hurt[0] + this.hurt[1]) / mins / Math.max(1, all.length), fodder: [...this.met.values()].reduce((a, b) => a + b, 0) / Math.max(1, this.met.size),
      swings: each('swings') / mins, close: (each('close') / mins) * 5, kinds: this.kinds / Math.max(1, this.asked), matters: this.matters / Math.max(1, this.asked),
      change: change / Math.max(1, slices.length - 1), floor: floor / DECK, off: this.off / Math.max(1, this.n), moments: told / mins, gap: Math.max(...times.map((t, i) => (i ? t - times[i - 1] : 0))),
      idle: this.idle / Math.max(1, this.fighting), down: this.lying / Math.max(1, this.n), behind: this.hurt[1] / Math.max(1, this.hurt[0] + this.hurt[1]), cheap: this.downs[1] / Math.max(1, this.downs[0] + this.downs[1]),
      left: out.done ? out.left : 0, goes: out.goes, done: out.done ? 1 : 0, secs: this.t,
      worth: out.done ? out.left - 60 * (out.goes - 1) : -300,
    };
  }
}
// How unlike two lots of them are (Jensen and Shannon's: 0 the same, 1 nothing in common)
function apart(a, b) {
  const sum = (m) => [...m.values()].reduce((x, y) => x + y, 0) || 1;
  const [A, B_] = [sum(a), sum(b)];
  let d = 0;
  for (const k of new Set([...a.keys(), ...b.keys()])) { const [p, q] = [(a.get(k) ?? 0) / A, (b.get(k) ?? 0) / B_]; const m = (p + q) / 2; if (p) d += 0.5 * p * Math.log2(p / m); if (q) d += 0.5 * q * Math.log2(q / m); }
  return d;
}
// How many squares of deck there are to stand on
let DECK = 1;
export function measureDeck() {
  DECK = 0;
  for (let x = -40; x < 44; x += CELL) for (let z = -244; z < -180; z += CELL) if (groundUnder(x + CELL / 2, z + CELL / 2, 9) > -1) DECK++;
}

// Broken on purpose: does the number notice?
const BREAK = {
  'as it is': () => {},
  'bullet sponges': () => { for (const k of ['hp']) G[k] = G[k].map((v) => v * 0.28); G.boss *= 0.35; },
  'hardly anybody comes': () => { T.many = T.many.map((v) => v * 0.28); (T.hill.every *= 3.5); },
  'nothing hurts': () => { for (const o of [P.frank, P.usher, P.pall, P.sing, P.pair, P.bud, B.vurst, B.futlong, B.ghrill]) for (const k of ['dmg', 'you', 'ball', 'dps']) if (typeof o[k] === 'number') o[k] = 0; P.glut.you = 0; P.usher.dmg = 0; KINDS[KNEELER].dmg = 0; SOFTEN.on = true; },
  'twice as many': () => { T.many = T.many.map((v) => v * 2); (T.hill.every *= 0.5); },
  'much too hard': () => { T.many = T.many.map((v) => v * 2); for (const o of [P.frank, P.usher, P.pall, P.sing, P.pair, P.bud, B.vurst, B.futlong, B.ghrill]) for (const k of ['dmg', 'ball', 'dps']) if (typeof o[k] === 'number') o[k] *= 9; KINDS[KNEELER].dmg *= 5; },
  // (these two weren't looked at till the number was settled: they're the exam)
  'bosses that go on for ever': () => { (B.vurst.third *= 5), (B.futlong.third *= 5), (B.ghrill.half *= 5); },
  'it’s all snipers': () => { P.sing.at = 3, (P.sing.rest = [0.5, 1]), (P.sing.dmg = 75), (P.sing.rise = 1.1); },
  'only the ones on all fours': () => { SAME.on = true; },
};
const SOFTEN = { on: false };
const SAME = { on: false };

// Somebody who never moves, and only shoots what's nearest: how long do they last? If it's long, it's not much of a fight
function stood(n, seed) {
  const w = createWorld({ map: STATION, seed, startCp: DECKS_CP });
  const who = Array.from({ length: n }, (_, i) => addPlayer(w, 'p' + i, undefined, ['groom', 'caterer', 'maid', 'bestman', 'crasher', 'dj', 'bartender', 'photo'][i % 8]));
  while (['ambush', 'nearly'].includes(w.dir.stage)) (w.dir.t = 99), tickWorld(w, 1 / 60);
  let t = 0;
  for (; t < 150; t += 1 / 30) {
    const V = w.dir.dk;
    if (V?.act === 'fight') for (const p of who) {
      const a = p.c.down ? null : target(w, V, p, 'nearest');
      const { m } = p;
      applyInput(w, p.id, parseInput({ f: 0, s: 0, yaw: a ? Math.atan2(-(a.at[0] - m.x), -(a.at[2] - m.z)) + 0.03 * Math.sin(t * 9) : m.yaw, pitch: a ? Math.atan2(a.at[1] - m.y - 1.6, Math.hypot(a.at[0] - m.x, a.at[2] - m.z)) : 0, atk: Boolean(a), dt: 1 / 30 }));
    }
    tickWorld(w, 1 / 30);
    if (who.every((p) => p.c.down)) break;
  }
  return t;
}
async function one([n, seed, skill, how, wreck]) {
  BREAK[wreck ?? 'as it is']();
  if (how === 'stood') return { m: {}, stand: stood(+n, +seed), wreck, how };
  const eye = new Watcher();
  let set = false;
  const out = play(+n, +seed, skill, how, 900, (w, who, t, dt) => {
    if (!set) (set = true), measureDeck();
    if (SOFTEN.on) for (const { p } of who) p.c.hp = Math.max(p.c.hp, p.c.down ? 0 : p.c.maxHp * 0.98);
    // (everybody but the three swapped for one of the crowd, as they turn up)
    if (SAME.on && w.dir.dk?.f) for (const f of [...w.dir.dk.f.all.values()]) if (f.do === 'out' || f.do === 'rise' || f.do === 'come') { const h = w.horde; for (let i = 0; i < h.used; i++) if (h.on[i] && h.id[i] === f.id) (h.kind[i] = KNEELER), (h.hp[i] = KINDS[KNEELER].hp), h.y[i] < -1 && (h.on[i] = 0, h.alive--), w.dir.dk.f.all.delete(f.id); }
    eye.look(w, who, t, dt);
  });
  const cut = (l, k) => l.map((a) => a.map((v) => (typeof v === 'number' ? Math.round(v * k) / k : v)));
  return { m: eye.report(out), line: cut(eye.line.filter((_, i) => i % 5 === 0), 100), told: cut(eye.moments, 10), cells: [...eye.cells].map(([c, s]) => [c, Math.round(s)]), deaths: cut(eye.deaths, 10), wreck, how };
}
// As many at once as there's room for
export async function many(jobs) {
  const out = [];
  let k = 0;
  const go = async () => { while (k < jobs.length) { const j = k++; out[j] = await new Promise((yes) => { const c = spawn(process.execPath, [fileURLToPath(import.meta.url), 'ONE', JSON.stringify(jobs[j])], { stdio: ['ignore', 'pipe', 'inherit'] }); let s = ''; c.stdout.on('data', (d) => (s += d)), c.on('close', () => { try { yes(JSON.parse(s.slice(s.lastIndexOf('{"m":')))); } catch { yes(null); } }); }); } };
  await Promise.all(Array.from({ length: 4 }, go));
  return out.filter(Boolean);
}
const mean = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length);
export function score(clever, not, stood = []) {
  const m = Object.fromEntries(Object.keys(clever[0].m).map((k) => [k, mean(clever.map((o) => o.m[k]))]));
  m.stand = mean(stood.map((o) => o.stand));
  m.clever = mean(clever.map((o) => o.m.worth)) - mean(not.map((o) => o.m.worth));
  // (each game's scored, and then they're averaged: a dull one and a mad one don't make a good one)
  const scores = Object.fromEntries(TEN.map(([name, , , f]) => [name, mean(clever.map((o) => f({ ...o.m, clever: m.clever, stand: m.stand })))]));
  // (how much of it's luck: the same again, from a different handful of the same games)
  const again = Array.from({ length: 200 }, () => { const pick = clever.map(() => clever[Math.floor(Math.random() * clever.length)]); return total(Object.fromEntries(TEN.map(([name, , , f]) => [name, mean(pick.map((o) => f({ ...o.m, clever: m.clever, stand: m.stand })))]))); });
  const mid = mean(again);
  return { m, scores, fun: total(scores), give: 2 * Math.sqrt(mean(again.map((v) => (v - mid) ** 2))) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'ONE') { process.stdout.write(JSON.stringify(await one(JSON.parse(process.argv[3])))); process.exit(0); }
  const [n, games, skill] = [Number(process.argv[2]) || 4, Number(process.argv[3]) || 6, process.argv[4] ?? 'good'];
  const jobs = (wreck, g) => [...Array.from({ length: g }, (_, i) => [n, i + 1, skill, 'smart', wreck]), ...Array.from({ length: Math.ceil(g / 2) }, (_, i) => [n, i + 1, skill, 'nearest', wreck]), ...[1, 2, 3].map((i) => [n, i, skill, 'stood', wreck])];
  const split = (all) => [all.filter((o) => o.how === 'smart'), all.filter((o) => o.how === 'nearest'), all.filter((o) => o.how === 'stood')];
  if (process.env.CHECK) {
    const list = process.env.CHECK === '1' ? Object.keys(BREAK) : process.env.CHECK.split(',');
    const all = await many(list.flatMap((b) => jobs(b, Math.min(3, games))));
    for (const b of list) { const { scores, fun, give } = score(...split(all.filter((o) => o.wreck === b))); console.log(`${String(Math.round(fun)).padStart(3)} ±${String(Math.round(give)).padEnd(3)} ${b.padEnd(28)}${TEN.map(([k]) => `${k} ${Math.round(scores[k])}`).join(' · ')}`); }
    process.exit(0);
  }
  const all = await many(jobs('as it is', games));
  const [clever, not, still] = split(all);
  const { m, scores, fun, give } = score(clever, not, still);
  if (process.env.JSON) writeFileSync(process.env.JSON, JSON.stringify({ m, scores, fun, all }));
  console.log(`\nFUN ${Math.round(fun)} out of 100, give or take ${Math.round(give)}   (${n} ${skill}, ${clever.length} games. A guess: see the top of this file)\n`);
  for (const [k, , why] of TEN) console.log(`${String(Math.round(scores[k])).padStart(4)}  ${k.padEnd(14)}${'█'.repeat(Math.round(scores[k] / 5)).padEnd(21)}${why}`);
  const r = (v, k = 100) => Math.round(v * k) / k;
  console.log(`\nstand still and you last ${Math.round(m.stand)} s · each of you's hurt ${Math.round(m.hurts)} a minute · ${r(m.guns, 10)} of them having a go at once, for each of you · ${Math.round(m.fodder * 100)}% are only after you with their hands`);
  console.log(`${r(m.swings, 10)} scares a minute, ${r(m.close, 10)} close calls each · ${r(m.kinds, 10)} sorts in sight, and ${Math.round(m.matters * 100)}% of the time the nearest isn't the one to shoot · each 20 s ${Math.round(m.change * 100)}% unlike the last · one takes ${r(m.dies, 10)} s to kill, ${Math.round(m.kills)} kills a minute each`);
  console.log(`${Math.round(m.floor * 100)}% of the deck used, ${Math.round(m.off * 100)}% of the time off the middle · ${r(m.moments, 10)} big moments a minute, longest without ${Math.round(m.gap)} s · nothing to shoot ${Math.round(m.idle * 100)}%, lying down ${Math.round(m.down * 100)}%`);
  console.log(`${Math.round(m.behind * 100)}% of the damage from behind, ${Math.round(m.cheap * 100)}% of downs all at once · ${r(m.goes, 10)} goes, ${Math.round(m.left)} s left · thinking's worth ${Math.round(m.clever)} s`);
  // (the bots never jump a gap, so there's never anybody on the Boom: that's them, and not the level)
  const all_ = clever.flatMap((o) => o.cells);
  const secs = all_.reduce((a, [, s]) => a + s, 0);
  const part = (f) => Math.round((100 * all_.reduce((a, [c, s]) => a + (f(...c.split(',').map((v) => +v * CELL)) ? s : 0), 0)) / secs);
  console.log(`${part((x) => x < -21)}% of the time in the Gallery · ${part((x, z) => z < -226)}% on the top tier`);
  // where it sags: each part of it, by how frightening it is and how much happens
  const legs = {};
  for (const o of clever) for (const [i, [t, scare, leg]] of o.line.entries()) { const L = (legs[leg] ??= { secs: 0, scare: 0, told: 0, n: 0 }); (L.scare += scare), L.n++, (L.secs += Math.min(2, (o.line[i + 1]?.[0] ?? t) - t)); }
  for (const o of clever) for (const [t, k] of o.told) { const at = o.line.findLast(([q]) => q <= t)?.[2]; if (at) legs[at].told += k; }
  console.log('\nPart by part:');
  for (const [k, L] of Object.entries(legs)) console.log(`  ${k.padEnd(9)}${String(Math.round(L.secs / clever.length)).padStart(4)} s   scary ${'▮'.repeat(Math.round((L.scare / L.n) * 20)).padEnd(12)}  ${r(L.told / (L.secs / 60), 10)} big moments a minute`);
  if (process.env.MAP) writeFileSync(process.env.MAP, map([...clever, ...not]));
}
// Where they went (brighter: longer), and where they went down
function map(all) {
  setMap(STATION);
  const K = 11;
  const [X, Y] = [(x) => (x + 40) * K, (z) => (z + 246) * K];
  const sum = new Map();
  for (const o of all) for (const [c, s] of o.cells) sum.set(c, (sum.get(c) ?? 0) + s);
  const top = Math.max(...sum.values());
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${84 * K}" height="${68 * K}"><rect width="100%" height="100%" fill="#10151f"/>`;
  for (let x = -40; x < 44; x += CELL) for (let z = -244; z < -180; z += CELL) {
    const y = groundUnder(x + CELL / 2, z + CELL / 2, 9);
    if (y < -1) continue;
    const u = Math.sqrt((sum.get(cell(x + 1, z + 1)) ?? 0) / top);
    s += `<rect x="${X(x)}" y="${Y(z)}" width="${CELL * K - 1}" height="${CELL * K - 1}" fill="#2c3a4f"/><rect x="${X(x)}" y="${Y(z)}" width="${CELL * K - 1}" height="${CELL * K - 1}" fill="#ffd23f" opacity="${u.toFixed(2)}"/>`;
  }
  for (const o of all) for (const [x, z] of o.deaths) s += `<circle cx="${X(x)}" cy="${Y(z)}" r="5" fill="#ff4d6d" stroke="#10151f"/>`;
  return s + '</svg>';
}
