// The bots' mind (js/guest.js): that they notice, dither and get better at it like somebody would; and at the bride's, with somebody real playing, that they leave the big
// decisions to you, and help when you're stuck. node scripts/test-guest.mjs
import assert from 'node:assert/strict';
import { BotTeam } from '../js/bot.js';
import { BELLY, BRIDE as K, BRIDE_CP, LAB, UP } from '../js/level2.js';
import { Guest, skillOf } from '../js/guest.js';
import { grip } from '../js/pews.js';
import { addPlayer, applyInput, createWorld, parseInput, tickWorld } from '../js/sim.js';

const T = 1 / 30;
const mean = (f, n = 400) => Array.from({ length: n }, (_, k) => f(k + 1)).reduce((a, b) => a + b, 0) / n;

// Somebody who plays all the time is quicker, and misses less; and everybody gets better at a thing
{
  const slow = mean((k) => new Guest(k, 0.1).react());
  const quick = mean((k) => new Guest(k, 0.9).react());
  assert(quick < slow * 0.7, `${quick} ${slow}`);
  const caught = (skill, nth) => mean((k) => {
    const g = new Guest(k, skill);
    let o;
    for (let n = 0; n < nth; n++) g.notice('r' + n, 'ring', n), (o = g.notice('r' + n, 'ring', n + 3));
    return o ? 1 : 0;
  });
  const [bad, good, later] = [caught(0.1, 1), caught(0.9, 1), caught(0.1, 6)];
  assert(good > bad + 0.2 && later > bad + 0.15, `${bad} ${good} ${later}`);
  assert(skillOf(0.84) < skillOf(1) && skillOf(1) < skillOf(1.2) && skillOf(9) < 1);
  // (a moment changing over; but not with something about to go off)
  const g = new Guest(1, 0.5);
  const [a, b] = [{ job: 'fight' }, { job: 'help' }];
  g.consider(a, 0), g.consider(a, 1);
  assert(g.consider(b, 1.01) === a && g.consider(b, 2) === b);
  assert.equal(g.consider({ job: 'carry' }, 2.01).job, 'carry');
  console.log(`ok  they miss ${Math.round((1 - bad) * 100)}% of the first rings if they've never played, ${Math.round((1 - good) * 100)}% if they have, and ${Math.round((1 - later) * 100)}% of the sixth`);
}

// You, and three of them, at the bride's. you(p, c): what you do about it, each tick
function play(seed, you, until, secs) {
  const w = createWorld({ map: LAB, seed, startCp: BRIDE_CP });
  const me = addPlayer(w, 'me', undefined, 'groom');
  const bots = new BotTeam({ world: w, observer: false, isHost: true, myId: 'me', roster: () => ({ me: { char: 'groom' } }) });
  for (const c of ['bestman', 'maid', 'dj']) bots.add(c);
  w.dir.told.add('wedding');
  tickWorld(w, T);
  Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  const o = { w, me, most: 0, events: [], t: 0 };
  for (; o.t < secs; o.t += T) {
    for (const p of w.players.values()) p.c.hp = p.c.maxHp; // (it's who does what that's being tried, not whether they live)
    applyInput(w, 'me', parseInput({ dt: T, yaw: me.m.yaw, ...you(me, w.dir.c, w) }));
    bots.step(T / 2), bots.step(T / 2);
    tickWorld(w, T);
    const c = w.dir.c;
    o.most = Math.max(o.most, c.guts.length + Object.keys(c.air).length);
    for (const e of w.log) if (e.t > w.time - T / 2) o.events.push({ ...e, act: c.act, at: c.t });
    if (until(c, o)) return o;
  }
  return Object.assign(o, { late: true });
}
// (to a pew, and hold on to it for dear life)
const hang = (p, c) => {
  if (!['hurt', 'vortex'].includes(c.act) || p.inside) return {};
  if (!p.grip && !p.air) { const g = grip(p.m); if (g) Object.assign(p.m, { x: g[0], z: g[1], y: UP }); }
  return { use: true };
};
for (const seed of [1, 2, 3]) {
  // you've not been in, and you're hanging on: none of them goes instead of you
  let o = play(seed, hang, (c) => c.act === 'ray', 80);
  assert(!o.late && !o.most, 'it’s yours to go first');
  // you have been: one of them goes, only the one, and it's them that gets him out of the pump
  o = play(seed, (p, c) => ((p.eaten = true), hang(p, c)), (c) => c.act === 'ready', 120);
  assert(!o.late && o.most === 1, `one of them, and one's enough: ${o.most}`);
  // and they left the pictures to you; and then, when you'd done nothing about it, did them, and got it right
  const press = o.events.filter((e) => e.k === 'press');
  assert(press.length >= 3 && press[0].at >= K.shy && !o.w.dir.c.bad, `after ${press[0]?.at} s`);
  // you're the one in there, looking at what comes down: they hit what you've seen
  o = play(seed, (p, c) => {
    if (!p.inside) return c.act === 'vortex' ? {} : hang(p, c);
    Object.assign(p.m, c.act === 'vortex' ? { x: BELLY.pump[0], z: BELLY.pump[1] + 1.7, y: UP } : {});
    return { yaw: c.act === 'vortex' ? 0 : Math.PI, atk: c.act === 'vortex' && c.t % 0.6 < 0.2 }; // (then round, to see what's come down)
  }, (c) => c.act === 'ready', 120);
  const first = o.events.find((e) => e.k === 'press');
  assert(!o.late && first.at > 1 && first.at < 25, `they need telling, and then they're on it: ${first?.at}`);
  console.log(`ok  seed ${seed}: your go first; one of them after you; the pictures left to you for ${press[0].at.toFixed(0)} s; and hit ${first.at.toFixed(0)} s after you're in there yourself${o.w.dir.c.bad ? ' (wrong)' : ''}`);
}
