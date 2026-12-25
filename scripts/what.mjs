// what hurts them (bite 2, leap 1, hang 3; boom and burst are the big ones), one run
import { play } from './test-together.mjs';
const [, , n, how, skill, run, games = 4] = process.argv;
const by = {}; let [T, ready, held, mix, alive, ready_] = [0, 0, 0, 0, 0, 0]; const downsIn = {}; let hold = [];
for (let s = 1; s <= games; s++) {
  let seq = 0;
  play(Number(n), s, how, skill, (w) => {
    const c = w.dir.c; if (!c || c.poured !== run - 1) { seq = w.log.at(-1)?.seq ?? seq; return; }
    T += 1 / 30; if (c.act === 'ready') ready += 1 / 30; else if (c.act === 'mix') mix += 1 / 30; else held += 1 / 30; alive += w.horde.alive / 30;
    for (const e of w.log) if (e.seq > seq) { seq = e.seq;
      if (e.k === 'hurt') { const k = e.dmg === 2 ? 'bite' : e.dmg === 1 ? 'leap' : e.dmg === 3 ? 'hang' : 'boom/burst'; by[k] = (by[k] ?? 0) + e.dmg; }
      if (e.k === 'down') downsIn[c.act] = (downsIn[c.act] ?? 0) + 1; }
  }, Number(run));
}
const r = (v) => Math.round(v / games);
console.log(`${n} ${skill} ${how} run ${run}: per game: ${r(T)} s (taps ${r(mix)}, stand ${r(ready)}, carrying ${r(held)}), ${(alive / T).toFixed(0)} rats about; hurt per person: ${Object.entries(by).map(([k, v]) => k + ' ' + Math.round(v / games / n)).join(', ')}; went down while: ${JSON.stringify(downsIn)}`);
