// What a bot does in level 3's last fight as a gunfight (gunfight.js): where it goes, and what it shoots. decksbot.js asks. scripts/test-gunfight-people.mjs plays pretend people with the same two, and worse aim.
// how: 'smart' does what each of them wants (docs/level-3-gunfight.md, “The quick way”); 'nearest' shoots whatever's nearest, lids and glass and all.
import { CANDLE, CHAPERONE, CHASING, CLIMBING, COUPLE, GLUTTON, KINDS, KNEELER, WISHER, PALLBEARER, SINGER, SPACER, USHER, WATCHER } from './horde.js';
import { clearLine, rayWall } from './geo.js';
import { HILL, ISLES, PLUG, SPOTS, Z, edge, isleAt, sealed } from './tiers.js';
import { lightOf, shield, slot } from './foes.js';
import { inFire, warded } from './rites.js';

const flat = (p, x, z) => Math.hypot(p.m.x - x, p.m.z - z);
const EYE = 1.6;

// What to shoot, from here: { i, at: its light, d }, or nothing
export function target(world, V, p, how = 'smart') {
  const h = world.horde;
  const o = [p.m.x, p.m.y + EYE, p.m.z];
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.side[i] || h.y[i] < -1) continue;
    const k = h.kind[i];
    if (h.state[i] === CLIMBING && k === KNEELER) continue;
    const f = V.f.all.get(h.id[i]);
    const L = V.boss?.id === h.id[i] ? V.boss : null;
    const l = lightOf(V, h, i);
    const at = l ? l.slice(0, 3) : [h.x[i], h.y[i] + 1.2, h.z[i]];
    const v = at.map((q, n) => q - o[n]);
    const d = Math.hypot(...v);
    if (d > 74) continue;
    let score = d;
    if (how === 'smart') {
      if (f && k !== CHAPERONE && warded(V, f)) continue; // (no use)
      if (k === SINGER) score = f?.do === 'sing' ? 4 : d * 0.6;
      else if (k === USHER) score -= f?.led ? 9 : 3;
      else if (k === CHAPERONE) score -= 26;
      else if (k === CANDLE) score -= 6;
      else if (k === WISHER) score -= 7;
      else if (k === WATCHER) score -= 30;
      else if (k === SPACER) score -= f?.do === 'tug' ? 40 : f?.do === 'panic' || f?.do === 'stuck' ? -14 : 0;
      else if (k === GLUTTON) { let n = 0; for (let j = 0; j < h.used; j++) if (h.on[j] && j !== i && Math.hypot(h.x[j] - h.x[i], h.z[j] - h.z[i]) < 3.6) n++; score += d < 3.4 ? 20 : n ? -5 - 3 * n : d < 7 ? -4 : 9; }
      else if (k === COUPLE) score -= f?.do === 'reel' ? 14 : 2;
      else if (L) score += ['stun', 'stare', 'sing', 'reel'].includes(L.do) ? -24 : L.what === 'vurst' ? 4 : 26;
      if (k === KNEELER && d < 6) score -= 7;
    } else if (L) score += 4;
    if (best && score >= best.score) continue;
    const u = v.map((q) => q / d);
    if (rayWall(...o, ...u, d) < d - 0.45) continue;
    if (how === 'smart' && shield(V, h, o, u, d)) continue;
    best = { i, at, d, score, k, f, L };
  }
  return best;
}

// Where to be: [x, y, z], and if it's got to be right there. mine: which of them it is; of: how many
export function place(world, V, p, mine, of, how = 'smart') {
  const h = world.horde;
  const { m, c } = p;
  // Out there: somebody goes, if there's anybody on it; stays till there isn't; and comes back
  // (in the air on the way: see it through, whichever way that was)
  if (!m.g && p.flying) return { job: 'fly', at: ISLES[p.flying[0]].land, fly: p.flying };
  const on = isleAt(m.x, m.y, m.z);
  const out = [...V.f.all.values()].filter((f) => f.isle && !f.front && f.do !== 'out' && ISLES[f.isle - 1].tier === (sealed(V) < 0 ? 2 : sealed(V)));
  if (on >= 0) {
    if (!out.some((f) => f.isle === on + 1)) return { job: 'fly', at: ISLES[on].from, fly: (p.flying = [on, 'back']) };
    p.flying = null;
    const o = ISLES[on];
    const s = o.spots[Math.floor(world.time / 2.2 + mine) % 4];
    return { job: 'isle', at: s, exact: true };
  }
  p.flying = null;
  const mineTo = (f) => { const e = ISLES[f.isle - 1].e; return of < 3 ? mine === 0 || e > 0 : mine % 4 === (e < 0 ? 3 : 1); };
  const go = V.leg !== 'hill' && c.hp > c.maxHp * 0.6 && out.find(mineTo);
  if (go) return { job: 'fly', at: ISLES[go.isle - 1].from, fly: (p.flying = [go.isle - 1, 'out']) };
  if (V.leg === 'plug') return { job: 'plug', at: [PLUG.x + ((mine % 5) - 2) * 1.2, 4, PLUG.z + 1.4], exact: true };
  const sway = Math.sin(world.time * 0.9 + mine * 2.1);
  const L = V.boss && !V.boss.dead ? V.boss : null;
  if (V.leg === 'hill') {
    // (one of them in the ring; the rest just off it, looking out; and somebody into her dome)
    const dome = how === 'smart' && [...V.f.all.values()].find((f) => f.kind === WATCHER && f.dome > 0);
    if (dome && (mine % 2 || of === 1) && (c.hp > c.maxHp * 0.62 || (domeAt(dome, m) && c.hp > c.maxHp * 0.25))) return { job: 'dome', at: [dome.at[0] * 0.82, 4, dome.at[2]], exact: true };
    if (how !== 'smart' && mine % 2 && c.hp > 30) return near(world, V, p, mine, how);
    // (one or two in it, never still; and the rest behind something, near by, or out of the way if they're hurt)
    const alive = [...world.players.values()].filter((o) => !o.c.down);
    const n = alive.indexOf(p);
    const in_ = how !== 'smart' || n < (alive.length > 3 ? 2 : 1);
    if (in_) return { job: 'hold', at: [HILL.x + (n % 2 ? 2 : -2) + 3.4 * Math.sin(world.time * 1.7 + mine * 2.1), 4, HILL.z + 1.6 * Math.cos(world.time * 1.3 + mine)], exact: true };
    return { job: 'guard', at: [[-6, 7.2, -10.5, 10.5][mine % 4] + sway, 4, Z([47.9, 47.9, 51.4, 51.4][mine % 4])], exact: true };
  }
  // (stood in it: out of it)
  if (how === 'smart' && inFire(V, m.x, m.y, m.z, 0.4)) for (let k = 0; k < 7; k++) { const a = mine * 2.4 + k * 0.9; const at = [m.x + Math.sin(a) * 5.5, m.y, m.z + Math.cos(a) * 5.5]; if (!edge(...at) && !inFire(V, ...at, 0.4)) return { job: 'dodge', at, exact: true, run: true }; }
  // (hurt: out of sight for a bit)
  if (c.hp < c.maxHp * (how === 'smart' ? 0.55 : 0.36)) {
    const t = target(world, V, p, 'nearest');
    if (t) {
      let best = null;
      for (const s of SPOTS) { if (Math.abs(s[1] - m.y) > 1.2) continue; const d = flat(p, s[0], s[2]) + (inFire(V, s[0], s[1], s[2], 0.6) ? 30 : 0) + 7 * [...world.players.values()].filter((o) => o !== p && Math.hypot(o.m.x - s[0], o.m.z - s[2]) < 2.6).length; if (d < 19 && !clearLine(s[0], s[1] + 1, s[2], h.x[t.i], h.y[t.i] + 1.6, h.z[t.i]) && (!best || d < best.d)) best = { d, s }; }
      if (best) return { job: 'hide', at: best.s, exact: true };
    }
  }
  if (L?.what === 'vurst') {
    const i = slot(h, L.id);
    if (i >= 0 && how === 'smart') {
      // (out of the way of whatever he's about to do; and near enough, when he's down)
      const [x, z] = [m.x - h.x[i], m.z - h.z[i]];
      const d = Math.hypot(x, z) || 1;
      const [fx, fz] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
      const off = x * fz - z * fx > 0 ? 1 : -1;
      const inside = (at) => [Math.max(-25, Math.min(25, at[0])), 0, Math.max(Z(20), Math.min(Z(2), at[2]))];
      const side = (by) => ({ job: 'dodge', at: inside([m.x + fz * by * off, 0, m.z - fx * by * off]), exact: true, run: true });
      if ((L.do === 'wind' && L.t < 0.5) || (L.do === 'charge' && x * fx + z * fz > 0)) return side(6);
      if (L.do === 'sweep' && d < 9) return { job: 'dodge', at: inside([m.x + (x / d) * 7, 0, m.z + (z / d) * 7]), exact: true, run: true };
      if (L.do === 'rend') { const a = Math.atan2(-x, -z); const near = Math.min(...L.lanes.map((q) => Math.abs(Math.atan2(Math.sin(a - q), Math.cos(a - q))) * d)); if (near < 1.5) return side(2.4); }
      if (L.do === 'leap' && L.to_ && Math.hypot(m.x - L.to_[0], m.z - L.to_[1]) < 4.5) return { job: 'dodge', at: inside([m.x + (m.x - L.to_[0] || 1) * 4, 0, m.z + (m.z - L.to_[1]) * 4]), exact: true, run: true };
      const a = mine * 1.9 + 0.5 * Math.sin(world.time * 0.6 + mine);
      const r = L.do === 'stun' ? 6 : 12;
      return { job: 'bait', at: inside([h.x[i] + Math.sin(a) * r, 0, h.z[i] + Math.cos(a) * r]), exact: true };
    }
  }
  // (he's looking: behind one of the tall ones, unless he's looking the other way)
  if (L?.what === 'futlong' && how === 'smart' && ['stare', 'wind'].includes(L.do)) {
    const i = slot(h, L.id);
    const off = i < 0 ? 9 : Math.abs(Math.atan2(Math.sin(Math.atan2(-(m.x - h.x[i]), -(m.z - h.z[i])) - (L.aim ?? 0)), Math.cos(Math.atan2(-(m.x - h.x[i]), -(m.z - h.z[i])) - (L.aim ?? 0))));
    if (L.do === 'wind' || off < 0.55) return { job: 'hide', at: [m.x < 0 ? -6 : 6, 4, Z(44.7)], exact: true, run: true };
  }
  if (L?.what === 'futlong') return { job: 'boss', at: [((mine % 5) - 2) * 4 + 3 * sway, 4, Z(46.6)] };
  if (how === 'smart') {
    // (a Chaperone that's out in the open: near enough to shoot it)
    const c1 = [...V.f.all.values()].find((f) => f.kind === CHAPERONE && f.front);
    if (c1 && mine % 2 === 0 && c.hp > c.maxHp * 0.4) { const o = ISLES[c1.isle - 1]; return { job: 'round', at: [o.e * 24, o.tier * 2, Z(Math.min(10.5, o.box[2] + 5 + (mine >> 1) * 1.5))], exact: true, run: true }; }
    // (round the side of a wall of lids, half of them each way. On your own, whichever's nearer)
    const w = V.walls?.[0];
    if (w && Math.abs(w.y - m.y) < 1.5 && (mine % 2 || of < 3)) {
      const [s, k] = [-Math.sin(w.yaw), -Math.cos(w.yaw)];
      const e = of < 3 ? (-(m.x - w.x) * k + (m.z - w.z) * s > 0 ? 1 : -1) : mine % 4 === 1 ? 1 : -1;
      const at = [w.x - k * 9 * e - s * 2.5, w.y, w.z + s * 9 * e - k * 2.5];
      if (!edge(...at)) return { job: 'flank', at, exact: true, run: true };
    }
    const dome = [...V.f.all.values()].find((f) => f.kind === WATCHER && f.dome > 0);
    if (dome && (mine % 2 === 0 || of < 3) && (c.hp > c.maxHp * 0.6 || (domeAt(dome, m) && c.hp > c.maxHp * 0.25))) return { job: 'dome', at: [dome.at[0] + 0.9, dome.at[1], dome.at[2] + 0.9], exact: true, run: true };
  }
  return near(world, V, p, mine, how);
}
function near(world, V, p, mine, how) {
  const h = world.horde;
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.side[i] || h.y[i] < -1 || h.kind[i] === SINGER || V.f.all.get(h.id[i])?.isle || KINDS[h.kind[i]].hp > 700) continue;
    const d = flat(p, h.x[i], h.z[i]) + Math.abs(h.y[i] - p.m.y) * 2;
    if (!best || d < best.d) best = { d, i };
  }
  const front = { bottom: 13, vurst: 13, middle: 32, futlong: 47 }[V.leg] ?? 50;
  if (!best) return { job: 'on', at: [((mine % 4) - 1.5) * 3, 0, Z(front)] };
  const { i } = best;
  const a = Math.atan2(p.m.x - h.x[i], p.m.z - h.z[i]);
  // (round the side of a lid; otherwise a fair way off, and never stood still)
  const lid = how === 'smart' && h.kind[i] === PALLBEARER;
  const turn = lid ? (mine % 2 ? 1 : -1) * 0.9 : 0.35 * Math.sin(world.time * 0.8 + mine * 1.7);
  const off = lid ? 4.5 : best.d < 6 ? 8 : 10;
  const at = [Math.max(-26, Math.min(26, h.x[i] + Math.sin(a + turn) * off)), h.y[i], Math.max(Z(58), Math.min(Z(1.5), h.z[i] + Math.cos(a + turn) * off))];
  // (it's up there, and you can't be: as near as you'll get)
  const shut = sealed(V);
  if (shut >= 0 && Z(shut ? 42.6 : 22.6) > at[2]) return { job: 'fight', at: [at[0], shut * 2, Z(shut ? 37.5 : 17.5)] };
  // (nothing there to stand on: go to it, then)
  return { job: 'fight', at: edge(...at) ? [h.x[i], h.y[i], h.z[i]] : at };
}
// Getting across, there or back: run at it, jump, push off again at the top of that, and hang on. Gives [which way: x, z], and if you're holding jump
export function flight(p, [n, way]) {
  const o = ISLES[n];
  const { m } = p;
  const [from, to] = way === 'out' ? [o.from, o.over] : [o.over, o.from];
  const go = (at) => { const l = Math.hypot(at[0] - m.x, at[2] - m.z) || 1; return [(at[0] - m.x) / l, (at[2] - m.z) / l]; };
  const side = o.e * (way === 'out' ? 1 : -1);
  // (the edge you've got to be going over when you jump)
  const lip = way === 'out' ? { 0: [-27.4, 32.4], 1: [-21.4, 32.4], 2: [-14.4, 14.4] }[o.tier][o.e < 0 ? 0 : 1] : o.over[0] + side * 0.4;
  if (m.g) {
    const late = Math.abs(m.z - from[2]) < 1.3 && (m.x - from[0]) * side > -1.2;
    if (!late) return { dir: null, at: from };
    return { dir: go(to), jump: (m.x - lip) * side > -0.7 && !m.jh, sprint: true };
  }
  // (off the floor a long way short of the edge, for whatever reason: that's not the jump. Carry on to where you go from)
  if (way === 'out' && (m.x - lip) * side < -4) return { dir: go(from), jump: false, sprint: false };
  const far = (to[0] - m.x) * side;
  // (over it: let go. Short of it, and coming down: hang on)
  return { dir: go(way === 'out' ? o.land : [to[0] + side * 2, to[1], to[2]]), jump: m.ju ? far > -0.6 || m.y < to[1] + 0.2 : m.vy < 1.2 && !m.jh, sprint: true };
}
// (in it already: see it through)
const domeAt = (f, m) => Math.hypot(m.x - f.at[0], m.z - f.at[2]) < f.R;
void CHASING;
// Is there a ring coming, off a slam? Then now's the time to jump
export const jumpRing = (V, m) => (V.f?.waves ?? []).some((w) => { const d = Math.hypot(m.x - w.x, m.z - w.z) - w.r; return d > 0.2 && d < 2.6 && Math.abs(m.y - w.y) < 0.6; });
