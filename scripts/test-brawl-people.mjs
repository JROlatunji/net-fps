// node scripts/test-brawl-people.mjs [games]: could people win the Covenant's
// fight? Balance on this, not on the bots (who win in about 15 s).
// A pretend person knows what their joint should be doing (the vacant seats'
// helper rhythm in js/limbs.js) but is late by a reaction time, changes what
// they hold only every few tenths of a second, sometimes pushes the wrong way
// and sometimes lets go. Empty seats get the helpers, as in the game.
// The aim (Claude's, NOT approved): about a minute a fight, and a clumsy
// team of eight wins after a few goes. The numbers are TUNE in js/ragdoll.js.
import assert from 'node:assert/strict';
import { Brawl, TUNE } from '../js/ragdoll.js';
import { helpers, movement, order } from '../js/limbs.js';

const games = Number(process.argv[2]) || 16;
const SKILL = {
  clumsy: { lag: [0.25, 0.7], wrong: 0.25, idle: 0.25, every: 0.3 },
  average: { lag: [0.15, 0.4], wrong: 0.12, idle: 0.1, every: 0.2 },
};

function play(count, skill, seed) {
  let r = seed * 7919 + 1;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const S = SKILL[skill], humans = order.slice(0, count), hist = [];
  const people = humans.map(() => ({ lag: S.lag[0] + rnd() * (S.lag[1] - S.lag[0]), next: 0, key: 0 }));
  const sim = new Brawl();
  let falls = 0, was = false;
  while (sim.hp && sim.enemy && sim.t < 600) {
    const now = helpers(sim.t, sim.boss.getPosition().x - sim.torso.getPosition().x);
    hist.push(now);
    if (hist.length > 90) hist.shift();
    const inputs = now.slice();
    humans.forEach((n, i) => {
      const p = people[i];
      if (sim.t >= p.next) {
        p.next = sim.t + S.every * (0.6 + 0.8 * rnd());
        const want = hist[Math.max(0, hist.length - 1 - Math.round(p.lag * 90))][n];
        const u = rnd();
        p.key = u < S.idle ? 0 : u < S.idle + S.wrong ? movement(n, Math.floor(rnd() * 3) - 1, 0) : want;
      }
      inputs[n] = p.key;
    });
    sim.step(inputs);
    if (sim.down && !was) falls++;
    was = !!sim.down;
  }
  return { won: !sim.enemy && sim.hp > 0, t: sim.t, falls };
}

const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const report = {};
for (const skill of Object.keys(SKILL)) for (const count of [1, 4, 8]) {
  const g = Array.from({ length: games }, (_, i) => play(count, skill, i + 1));
  const won = g.filter(x => x.won).length / games;
  report[skill + ' ' + count] = { won, t: mean(g.map(x => x.t)), falls: mean(g.map(x => x.falls)) };
  console.log(`${skill} ${count}: won ${Math.round(won * games)}/${games}, ${mean(g.map(x => x.t)).toFixed(0)} s a fight, ${mean(g.map(x => x.falls)).toFixed(1)} falls`);
}
// Nobody at the controls loses; the vacant-seat helpers alone win quickly.
const idle = new Brawl();
while (idle.hp && idle.t < 120) idle.step(Array(8).fill(0));
assert.equal(idle.hp, 0);
assert.equal(idle.enemy, TUNE.foe);
const bots = new Brawl();
while (bots.hp && bots.enemy && bots.t < 120) bots.step(helpers(bots.t, bots.boss.getPosition().x - bots.torso.getPosition().x));
assert.ok(!bots.enemy && bots.t < 40, 'helpers win');
// Eight clumsy people: winnable, but not every time; a fight lasts about a minute.
const eight = report['clumsy 8'];
assert.ok(eight.won >= 0.12 && eight.won <= 0.7, 'eight clumsy people win ' + eight.won);
for (const r of Object.values(report)) assert.ok(r.t > 35 && r.t < 150, 'fight length ' + r.t);
console.log('People can win the Covenant fight OK');
