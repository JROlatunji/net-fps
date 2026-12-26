// What you did, so it can be looked at afterwards (the Groom, Dec 26): where you were, five times a second, and every jump, push, landing, shove and fall. One lot for each go.
// Kept with the page (its own private store) if it can be, and in this browser either way. Read one with: node scripts/jumps/read-log.cjs <file>
const LOG = (() => {
  const LAYOUT = 13; // (put it up whenever anything moves: a log's only any good against the layout it was played on)
  const r1 = (v) => Math.round(v * 10) / 10, at = (p) => p.map(r1), say = (s) => (document.getElementById('logsay').textContent = s);
  let go = null, last = {}, store = null, busy = false, again = false, since = 0, jumps = [];
  const goes = new Map();
  try { for (const g of JSON.parse(localStorage.getItem('goes') ?? '[]')) goes.set(g.id, g); } catch {}
  const count = () => { const n = goes.size; say(n ? `${n} ${n === 1 ? 'go' : 'goes'} logged. ${store ? 'Claude can read them from here too.' : 'Export them, and give Claude the file.'}` : 'Nothing logged yet. Play it, and it logs where you go, and every jump, landing and fall.'); document.getElementById('export').disabled = !n; };
  async function keep() {
    if (!go) return;
    goes.set(go.id, go);
    try { localStorage.setItem('goes', JSON.stringify([...goes.values()].slice(-8))); } catch {}
    count();
    if (!store) return;
    if (busy) return void (again = true);
    busy = true;
    try { await store.doc('goes/' + go.id).set(JSON.parse(JSON.stringify(go))); } catch (e) { say(`Logged, but only in this browser (${e?.code ?? 'it couldn’t be saved'}). Export it.`); }
    busy = false;
    if (again) (again = false), keep();
  }
  const note = (G, k, more = {}) => go.events.push({ t: r1(G.t), k, sec: G.sec, p: at(G.me.p), ...more });
  // which of the jumps you're having a go at: the one that starts nearest
  const aim = (p) => { let [best, d] = [null, 9]; for (const j of jumps) { const e = Math.hypot(j.from[0] - p[0], j.from[2] - p[2]) + 3 * Math.abs(j.from[1] - p[1]); if (e < d) (d = e), (best = j.name); } return best; };
  return {
    begin(G, touch, list) {
      jumps = list;
      go = { id: new Date().toISOString().replace(/\D/g, '').slice(0, 17), layout: LAYOUT, when: new Date().toISOString(), touch, wide: innerWidth, high: innerHeight, from: G.sec, way: G.way, time: 0, falls: 0, done: false, events: [], track: [] };
      (last = { falls: 0, rail: G.rail, n: 0, done: false }), (since = 0), note(G, 'go');
    },
    // after every step. what: what step() said. i: what you were holding
    tick(G, what, i) {
      if (!go) return;
      const m = G.me;
      if (m !== last.me) (last.me = m), (last.on = m.on), (last.up = m.v[1]), (last.pushed = m.pushed), (last.from = null); // (you've been put somewhere)
      else {
        if (last.on && !m.on && i.jump && m.v[1] > 3) (last.from = { p: m.p.slice(), t: G.t, aim: aim(m.p) }), note(G, 'jump', { aim: last.from.aim, look: Math.round((G.yaw * 180) / Math.PI) });
        else if (last.on && !m.on) (last.from ??= { p: m.p.slice(), t: G.t, aim: aim(m.p) }), note(G, 'off', { aim: last.from.aim });
        else if (!m.on && !m.pushed && i.jump && m.v[1] - last.up > 3) note(G, 'jump', { late: true, aim: last.from?.aim ?? aim(m.p) }); // (just off the edge)
        if (!m.on && m.pushed && !last.pushed && m.lit > 0.3) note(G, 'push', { after: last.from ? r1(G.t - last.from.t) : null, v: r1(m.v[1]) });
        if (m.on && !last.on && last.from) note(G, 'land', { far: r1(Math.hypot(m.p[0] - last.from.p[0], m.p[2] - last.from.p[2])), air: r1(G.t - last.from.t), fuel: r1(last.fuel), aim: last.from.aim }), (last.from = null);
      }
      if (['shoved', 'blown', 'stranded'].includes(what) && what !== last.what) note(G, what);
      if (what === 'portal') note(G, 'portal', { right: G.den <= 0 && Math.hypot(m.p[0] - J.BEHIND[0], m.p[2] - J.BEHIND[2]) < 2 });
      if (m.slip && !last.slip) note(G, 'slip');
      if (G.falls > last.falls) note(G, 'fall', { aim: last.from?.aim ?? null, fuel: r1(m.fuel), pushed: m.pushed, out: last.from ? at(last.from.p) : null, rail: G.rail });
      if (G.rail !== last.rail) note(G, 'rail', { rail: G.rail });
      if (G.done && !last.done) note(G, 'done');
      Object.assign(last, { up: m.v[1], on: m.on, pushed: m.pushed, fuel: m.fuel, slip: Boolean(m.slip), what, falls: G.falls, rail: G.rail, done: G.done });
      Object.assign(go, { time: r1(G.t), falls: G.falls, done: G.done, to: G.sec });
      // seconds, where, which way you're looking (across, up), then: 1 on something, 2 running, 4 holding jump, 8 jets lit
      if (last.n++ % 12 === 0 && go.track.length < 9000) go.track.push([r1(G.t), ...at(m.p), Math.round((G.yaw * 180) / Math.PI), Math.round((G.pitch * 180) / Math.PI), (m.on ? 1 : 0) + (i.run ? 2 : 0) + (i.jump ? 4 : 0) + (m.floating ? 8 : 0)].join());
      if ((since += 1 / 60) > 15 || (G.done && go.saved !== 'done')) (since = 0), (go.saved = G.done ? 'done' : 'going'), keep();
    },
    flush: () => keep(),
    hit(G) { if (go) note(G, 'hit'); },
    end(G) { if (go) note(G, 'stop'), keep(), (go = null); },
    async start() {
      count();
      const use = async (n) => { try { return (await window.claude?.use?.(n)) ?? null; } catch { return null; } };
      document.getElementById('export').onclick = async () => {
        const text = JSON.stringify({ what: 'Level 3 jump puzzle', layout: LAYOUT, goes: [...goes.values()] }), name = `level-3-jumps-${new Date().toISOString().slice(0, 16).replace(/\D/g, '-')}.json`, d = await files;
        try {
          if (d) await d.save({ filename: name, data: text }), say('Exported.');
          else { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name }); a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 9000), say('Exported, if this browser allows it.'); }
        } catch (e) { say(e?.code === 'declined' ? 'Not exported.' : `It wouldn’t export (${e?.code ?? 'no reason given'}). ${store ? 'Claude can still read your goes from here.' : 'Try it in a browser on a computer.'}`); }
      };
      const files = use('downloads');
      store = await use('db');
      if (!store) return;
      try { for (const o of (await store.collection('goes').get()).docs) if (!goes.has(o.id)) goes.set(o.id, o.data()); } catch {}
      // (and any that never got there)
      count(), keep();
    },
  };
})();
document.addEventListener('visibilitychange', () => document.hidden && LOG.flush());
