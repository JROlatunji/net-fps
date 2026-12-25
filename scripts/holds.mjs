// every time somebody's had it: how long, how many hung on, how it ended
import { play } from './test-together.mjs';
const [, , n, how, skill, games = 3] = process.argv;
const out = {};
for (let s = 1; s <= games; s++) {
  let now = null;
  play(Number(n), s, how, skill, (w) => {
    const c = w.dir.c;
    if (!c) return;
    const held = c.act === 'held' ? c.by : null;
    if (now && now.id !== held) {
      const e = w.log.filter((q) => q.t > w.time - 0.06 && ['chemthrow', 'chemboom', 'poured'].includes(q.k)).at(-1);
      now.end = e ? (e.k === 'chemboom' ? 'BOOM ' + e.why : e.k) : '?';
      (out[now.run] ??= []).push(now);
      now = null;
    }
    if (held && !now) now = { id: held, run: c.poured + 1, leg: Object.keys(c.posts ?? {}).length, t: 0, hung: 0, under: 0, first: null, z: w.players.get(held).m.z };
    if (now) {
      const p = w.players.get(held);
      now.t += 1 / 30;
      now.hung = Math.max(now.hung, p.hung ?? 0);
      if (p.hung && now.first === null) now.first = now.t;
      if (p.under) now.under += 1 / 30;
    }
  });
}
for (const [run, list] of Object.entries(out)) {
  const m = (f) => (list.reduce((a, o) => a + f(o), 0) / list.length).toFixed(1);
  const ends = {};
  for (const o of list) ends[o.end] = (ends[o.end] ?? 0) + 1;
  console.log(`${n} ${skill} ${how} run ${run}: ${list.length} holds, ${m((o) => o.t)} s each; first rat on at ${m((o) => o.first ?? o.t)} s; most on ${m((o) => o.hung)}; buried in ${Math.round((100 * list.filter((o) => o.under).length) / list.length)}%`, JSON.stringify(ends));
}
