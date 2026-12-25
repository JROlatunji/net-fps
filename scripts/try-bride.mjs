// How would the bride go, with the rules changed? Played by scripts/partygoers.mjs. node scripts/try-bride.mjs [how many] [new | mixed | good] [games] [first seed]
// RULES='{"crowd":0.5,"passing":0.2}' (level2.js BRIDE.rules); FUSE=8 for that long each; JSON=1 for a line a game; LOG=1 for what happens
import { addPlayer, applyInput, createWorld, parseInput, tickWorld, worldEntities } from '../js/sim.js';
import { BRIDE, BRIDE_CP, LAB, inBelly } from '../js/level2.js';
import { Guest, PARTIES, Party } from './partygoers.mjs';

const n = Number(process.argv[2]) || 4;
const kind = process.argv[3] || 'mixed';
const games = Number(process.argv[4]) || 4;
const first = Number(process.argv[5]) || 1;
const LIMIT = Number(process.env.LIMIT) || 1500;
Object.assign(BRIDE.rules, JSON.parse(process.env.RULES ?? '{}'));
if (process.env.FUSE) BRIDE.fuse.fill(Number(process.env.FUSE));
const T = 1 / 30;
const cast = ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher', 'manager'];

export function play(seed) {
  const w = createWorld({ map: LAB, seed, startCp: BRIDE_CP });
  const skill = PARTIES[kind]();
  const who = Array.from({ length: n }, (_, k) => [addPlayer(w, 'p' + k, undefined, cast[k % 8]), new Guest(k, skill[(k + seed) % 8], seed)]);
  const party = new Party(w, who, { talk: Number(process.env.TALK ?? 0.85) });
  w.dir.told.add('wedding');
  Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  const out = { n, kind, seed, done: false, t: 0, stage: [0, 0, 0, 0], wipes: 0, why: {}, lost: 0, bad: 0, made: 0, downs: 0, dead: 0, in: {}, hers: 0, theirs: 0, boom: {}, out: 0 };
  const hurt = w.hurt;
  // (hers: what she does herself, and the punch going off; theirs: her guests)
  w.hurt = (...a) => {
    const was = new Set(w.events);
    const r = hurt(...a);
    for (const e of w.events) if (!was.has(e) && e.k === 'hurt') e.hers = true;
    return r;
  };
  let [seq, act, late] = [0, '', []];
  let [t, ray] = [0, null];
  for (; t < LIMIT && w.dir.stage === 'bride' && !['fall', 'loot', 'go', 'launch'].includes(w.dir.c?.act); t += T) {
    const view = worldEntities(w);
    late.push(view['h:0']?.a ?? []);
    if (late.length > 8) late.shift();
    const c = w.dir.c;
    if (c.act !== act) {
      if (process.env.LOG) console.log(t.toFixed(1), act, '→', c.act, 'cables', c.poured, 'in', c.gut, 'eaten', who.filter(([p]) => p.eaten).map(([p]) => p.id).join(), 'hp', who.map(([p]) => (p.c.down ? 'X' : Math.round(p.c.hp))).join());
      act = c.act;
      if (act === 'ray') (ray = c.why), c.why === 'all' && out.out++;
    }
    party.plan();
    for (const [p, g] of who) applyInput(w, p.id, parseInput(party.input(p, g, view, late[Math.max(0, late.length - 1 - Math.round(lerp(8, 3, g.skill)))], w.time, T)));
    tickWorld(w, T);
    out.stage[Math.min(3, w.dir.c?.poured ?? 0)] += T;
    out.dead += (T * who.filter(([p]) => p.c.down).length) / n;
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'down') out.downs++;
      if (e.k === 'eaten') out.in[e.p] = (out.in[e.p] ?? 0) + 1;
      if (e.k === 'brewed') out.made++;
      if (e.k === 'chemboom') e.why === 'bad' ? out.bad++ : (out.lost++, (out.boom[e.why] = (out.boom[e.why] ?? 0) + 1));
      if (e.k === 'wipe') out.wipes++, (out.why[act === 'ray' ? 'ray:' + ray : 'fight'] = (out.why[act === 'ray' ? 'ray:' + ray : 'fight'] ?? 0) + 1);
      if (e.k === 'hurt' && act !== 'ray') e.dmg < 500 && (out[e.hers ? 'hers' : 'theirs'] += e.dmg ?? 0);
      if (process.env.LOG && ['down', 'chemboom', 'wipe', 'eaten', 'brewed', 'cableoff', 'press', 'chemtake', 'chemthrow'].includes(e.k)) console.log('   ', t.toFixed(1), e.k, e.p ?? '', e.why ?? '', e.to ?? '');
    }
  }
  out.done = (w.dir.c?.poured ?? 9) >= 4;
  out.t = Math.round(t);
  return out;
}
const lerp = (a, b, k) => a + (b - a) * k;
const all = [];
for (let k = 0; k < games; k++) {
  const o = play(first + k);
  all.push(o);
  if (process.env.JSON) console.log(JSON.stringify(o));
}
if (!process.env.JSON) for (const o of all) console.log(`${o.done ? 'won ' : 'NOT '} ${o.t}s stages ${o.stage.map((s) => s.toFixed(0)).join('/')} wipes ${o.wipes} ${JSON.stringify(o.why)} lost ${o.lost} ${JSON.stringify(o.boom)} of ${o.made} bad ${o.bad} downs ${o.downs} dead ${(100 * o.dead / o.t).toFixed(0)}% in ${JSON.stringify(o.in)} dmg ${o.hers}/${o.theirs}`);
