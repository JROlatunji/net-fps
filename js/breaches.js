// The ways through the station on level 3's jumps, and when each of them's blown (the Groom, Dec 27: every tear in the hull's made by an explosion, as you get to it, and the cult pour out
// of it). The host decides when, once, for everybody; and it's always open well before anybody can be at it, because what's solid never changes. No three.js. rends.js draws them.
import { leaps } from './leaps.js';

// [middle of the bottom of it, how wide, how high, which way it was blown out (level)]: the ones leaps.js puts a light round, and the ones it doesn't
export function ways(J) {
  const list = J.FRAME.map(([[x, y, z], w, h, way], i) => {
    const s = [0, 5, 6].includes(i) ? 1 : -1; // (the ones you come out of, and the ones you go in at)
    const [f] = J.WAY[way];
    const n = [f[0] * s, f[1] * s];
    return { at: [x - n[0] * 0.05, y, z - n[1] * 0.05], w, h, n, first: i === 0 };
  });
  const D = J.DOOR;
  const M = J.MACH;
  list.push(
    { at: [-7.8, -9, -60], w: 1, h: 2.1, n: [0, -1] }, // out of the corridor in 2
    { at: [M.at[0], -34.4, M.at[2] + 10], w: 1, h: 2.1, n: [0, 1] }, // into the machine
    { at: [242, -32, -120], w: 2.4, h: 2.8, n: [1, 0] }, // into the garden
    { at: [345.8, -88, -98.2], w: 3, h: 3.1, n: [-1, 0], door: true }, // the bottom of the leap of faith: a round door, that rolls open (hub.js)
    { at: [D.x0 - 0.1, D.y0, (D.z0 + D.z1) / 2], w: D.z1 - D.z0, h: D.y1 - D.y0, n: [-1, 0], last: true }, // and the last one, that isn't there till it goes
  );
  return list;
}

const TO = 21; // m of the way still to go, when one in front of you goes
const OUT = 8.5; // and for one you come out of, at the end of a corridor
const LATE = 5; // m: whoever's that near one, it goes
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
let made = null;
// the way round, every half a metre or so, and how far along it each of them is
export function along() {
  if (made) return made;
  const J = leaps();
  const r = J.run({ way: 0 });
  const line = [];
  let far = 0;
  for (let t = 0; t < r.long; t += 0.05) {
    const p = J.where(r, t).p;
    const l = line.at(-1);
    const d = l ? dist(p, l.p) : 1;
    if (d < 0.5) continue;
    line.push({ t, p: p.slice(), far: (far += Math.min(d, 6)) }); // (a portal's not a long way)
  }
  const list = ways(J).map((o) => {
    let i = 0;
    line.forEach((q, k) => dist(q.p, o.at) < dist(line[i].p, o.at) && (i = k));
    const [a, b] = [line[Math.max(0, i - 2)].p, line[Math.min(line.length - 1, i + 2)].p];
    const out = (b[0] - a[0]) * o.n[0] + (b[2] - a[2]) * o.n[1] > 0;
    // (further, if you're falling at it)
    const to = out ? OUT : Math.max(TO, Math.min(48, line[i].far - line.find((q) => q.t > line[i].t - 2.6).far));
    return { ...o, far: line[i].far, out, to };
  });
  return (made = { line, list });
}
const whereabouts = (m) => { let [best, far] = [1e9, 0]; for (const q of along().line) { const d = (q.p[0] - m.x) ** 2 + (2 * (q.p[1] - m.y)) ** 2 + (q.p[2] - m.z) ** 2; if (d < best) (best = d), (far = q.far); } return far; };

// Every tick, on the host. V.rends: when each of them went, by the clock everybody shares (0: it hasn't). went(k): one just has
export function stepBreaches(V, T, all, went = () => {}) {
  const { list } = along();
  V.rends ??= list.map(() => 0);
  V.tick = (V.tick ?? 0) + 1;
  if (V.tick % 4) return;
  const real = all.some((p) => !p.bot);
  for (const p of all) {
    if (p.lv?.out > 0 || p.lv?.den > 0) continue;
    const far = whereabouts(p.m);
    list.forEach((o, k) => {
      if (o.first || o.last || V.rends[k]) return;
      // (a bot in front of you doesn't set them off till it has to: they're for you)
      const near = dist([p.m.x, p.m.y, p.m.z], o.at) < LATE;
      const d = o.far - far;
      if (!near && !(d < (p.bot && real ? 7 : o.to) && d > -4)) return;
      (V.rends[k] = Math.max(0.01, T)), went(k, o);
    });
  }
}
