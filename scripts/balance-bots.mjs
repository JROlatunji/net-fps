// How hard is a room of level 2 for a team of nothing but bot teammates? For comparing numbers, before and after: it passes and fails nothing.
// node scripts/balance-bots.mjs <office | stores | bar | bride> [how many] [games] [first seed]
// Run a few side by side with different first seeds, and add them up: under about 36 games it's mostly luck.
import { BotTeam } from '../js/bot.js';
import { BRIDE_CP, CHEM_CP, LAB, WARD_CP } from '../js/level2.js';
import { createWorld, tickWorld } from '../js/sim.js';

const [room = 'bride', n = 4, games = 9, first = 1] = process.argv.slice(2).map((v) => (isNaN(v) ? v : Number(v)));
const startCp = { office: WARD_CP + 1, stores: WARD_CP + 4, bar: CHEM_CP, bride: BRIDE_CP }[room];
const LIMIT = 900;
const sum = { t: 0, downs: 0, wipes: 0, lost: 0, stuck: 0 };
const why = {}; // what the concoction went off for, and how many bars or cables had gone
for (let seed = first; seed < first + games; seed++) {
  const w = createWorld({ map: LAB, seed, startCp });
  const roster = {};
  const bots = new BotTeam({ world: w, observer: true, isHost: true, myId: null, roster: () => roster });
  for (const c of ['groom', 'bestman', 'maid', 'dj', 'caterer', 'photo', 'crasher'].slice(0, n)) bots.add(c);
  if (room === 'bride') {
    w.dir.told.add('wedding');
    bots.step(1 / 60);
    tickWorld(w, 1 / 30);
    Object.assign(w.dir.c, { act: 'hurt', t: 0 });
  }
  let hall;
  const over = () => {
    if (room === 'bar') return w.dir.stage === 'bride';
    if (room === 'bride') return w.dir.stage === 'demo';
    if (w.dir.stage === 'ward') hall ??= w.dir.q?.n;
    return hall !== undefined && (w.dir.stage !== 'ward' || w.dir.q?.n !== hall || w.dir.q?.over);
  };
  let [t, seq] = [0, 0];
  for (; t < LIMIT && !over(); t += 1 / 30) {
    bots.step(1 / 60);
    bots.step(1 / 60);
    tickWorld(w, 1 / 30);
    for (const e of w.log) if (e.seq > seq) {
      seq = e.seq;
      if (e.k === 'down') sum.downs++;
      if (e.k === 'wipe') sum.wipes++;
      if (e.k === 'hurt' && e.dmg < 500) sum.lost += e.dmg / n;
      if (e.k === 'chemboom') why[e.why + (w.dir.c?.poured ?? 0)] = (why[e.why + (w.dir.c?.poured ?? 0)] ?? 0) + 1;
    }
  }
  sum.t += t;
  sum.stuck += t >= LIMIT ? 1 : 0;
}
const a = (k, d = 1) => (sum[k] / games).toFixed(d);
console.log(`${room}, ${n} bots, games ${first} to ${first + games - 1}: ${a('t', 0)} s, ${a('downs')} downs, ${a('wipes', 2)} wipes, each lost ${a('lost', 0)}, not finished ${sum.stuck}; went off ${JSON.stringify(why)}`);
