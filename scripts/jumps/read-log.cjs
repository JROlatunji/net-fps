// What happened, from what the page logs: node scripts/jumps/read-log.cjs <file.json> (exported from the page, or a list of goes from its store)
const all = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8')), goes = (all.goes ?? (Array.isArray(all) ? all : [all])).map((g) => g.data ?? g);
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, mid = (l) => [...l].sort((a, b) => a - b)[l.length >> 1];
const jumps = {}, secs = {};
for (const g of goes) {
  console.log(`${g.when.slice(0, 16)}  layout ${g.layout}  ${g.touch ? 'phone' : 'keys'}  from ${g.from}, got to ${g.to ?? g.from}${g.done ? ', finished' : ''}  ${clock(g.time)}  ${g.falls} falls`);
  for (const e of g.events) {
    if (['jump', 'off', 'land', 'fall'].includes(e.k) && e.aim) { const j = (jumps[e.aim] ??= { sec: e.sec, jump: 0, land: 0, fall: 0, push: [], fuel: [], never: 0, off: 0 }); j[e.k]++; if (e.k === 'fall' && !e.pushed) j.never++; if (e.k === 'land') j.fuel.push(e.fuel); j.last = e.k; }
    if (e.k === 'jump' || e.k === 'off') g.now = e.aim;
    if (e.k === 'push' && g.now && jumps[g.now] && e.after !== null) jumps[g.now].push.push(e.after);
    const s = (secs[e.sec] ??= { falls: 0, shoved: 0, blown: 0, hit: 0, slip: 0, time: 0 }); if (e.k === 'fall') s.falls++; else if (e.k in s) s[e.k]++;
  }
  g.track.forEach((l) => { const t = +l.split(',')[0], e = g.events.filter((q) => q.t <= t).at(-1); if (e && secs[e.sec]) secs[e.sec].time += 0.2; });
}
console.log('\nsection  time  falls  shoved  blown  shot  slipped'); for (const [n, s] of Object.entries(secs)) console.log(`${n.padStart(4)}   ${clock(s.time).padStart(6)}  ${[s.falls, s.shoved, s.blown, s.hit, s.slip].map((v) => String(v).padStart(5)).join(' ')}`);
console.log('\njump: jumped, ran off the edge, landed, fell (never pushed) | usual push, s after | usual jets left on landing'); for (const [n, j] of Object.entries(jumps).sort((a, b) => b[1].fall - a[1].fall)) console.log(`${j.sec}. ${n}: ${j.jump}, ${j.off}, ${j.land}, ${j.fall} (${j.never}) | ${mid(j.push) ?? '-'} | ${mid(j.fuel) ?? '-'}`);
