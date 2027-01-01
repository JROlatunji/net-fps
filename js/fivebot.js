// What a bot does in level 3's last fight as a gunfight (gunfight.js): where it goes, and what it shoots. decksbot.js asks. scripts/test-gunfight-people.mjs plays pretend people with the same two, and worse aim.
// how: 'smart' does what each of them wants (docs/level-3-gunfight.md, “The quick way”); 'nearest' shoots whatever's nearest, lids and glass and all.
import { CANDLE, CHAPERONE, CHASING, CLIMBING, COUPLE, GLUTTON, KINDS, KNEELER, WISHER, PALLBEARER, SINGER, SPACER, USHER, WATCHER } from './horde.js';
import { clearLine, rayWall } from './geo.js';
import { HILL, ISLES, PLUG, SPOTS, TIERS, Z, edge, isleAt, sealed } from './tiers.js';
import { domeOver, lightOf, shield, slot } from './foes.js';
import { aimAt, tied } from './gaze.js';
import { inFire as burning, warded } from './rites.js';
import { inTeeth } from './vurst.js';
// (on fire, or stood in what Vurst's left sticking up out of the deck)
const inFire = (V, ...at) => burning(V, ...at) || inTeeth(V, ...at);

const flat = (p, x, z) => Math.hypot(p.m.x - x, p.m.z - z);
const EYE = 1.6;

// Whether to open a bubble, and which (the Groom, Dec 30: “It should not be default bot behaviour to burst a bubble but an intelligent strategic behaviour”). Only if everybody's up, and well enough; there's next to nobody left outside; and
// there's time to be done with it before whoever's due. Then it's the one there's least to: not many in it, near you, something to get behind outside it, and not right up against another. One at a time, and all together; and once they're out,
// that's dealt with before anybody thinks about the next.
//   With somebody real there, it's for them to say. The bots wait where they can cover it, and go in after whoever goes in
const LONG = 9; // s it takes, about, from starting for it to there being nobody left of it
function plan(world, V) {
  if (V.plan_?.at === world.time) return V.plan_;
  const h = world.horde;
  const orbs = (V.orbs ?? []).filter((f) => f.dome > 0);
  const inside = new Map(orbs.map((f) => [f.id, 0]));
  let open = 0;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.side[i] || h.y[i] < -1 || KINDS[h.kind[i]].hp >= 700 || [SINGER, WATCHER].includes(h.kind[i])) continue;
    const f = V.f.all.get(h.id[i]);
    const o = f?.hid ? f.hid : h.kind[i] === KNEELER ? domeOver(V, h.x[i], h.y[i] + 0.3, h.z[i])?.id : 0;
    if (o) inside.set(o, (inside.get(o) ?? 0) + 1);
    else if (!f?.isle && !f?.perch) open++;
  }
  const all = [...world.players.values()];
  const up = all.filter((p) => !p.c.down);
  const real = up.filter((p) => !p.bot);
  const n = up.length || 1;
  const x = up.reduce((a, p) => a + p.m.x, 0) / n, z = up.reduce((a, p) => a + p.m.z, 0) / n;
  const due = { bottom: 50, middle: 120 }[V.leg] ?? 0;
  const left = due - V.spent;
  const well = up.length === all.length && up.every((p) => p.c.hp > p.c.maxHp * 0.6);
  const worth = (f) => {
    const cover = SPOTS.filter((s) => { const d = Math.hypot(s[0] - f.at[0], s[2] - f.at[2]); return Math.abs(s[1] - f.at[1]) < 1 && d > f.R + 1 && d < f.R + 6; }).length;
    const close = orbs.some((o) => o !== f && Math.hypot(o.at[0] - f.at[0], o.at[2] - f.at[2]) < f.R + o.R + 1);
    return 2.4 * (inside.get(f.id) ?? 0) / n + 0.35 * Math.hypot(f.at[0] - x, f.at[2] - z) - 0.4 * Math.min(8, cover) + (close ? 2 : 0);
  };
  const was = orbs.find((f) => f.id === V.plan_?.orb?.id);
  const in_ = orbs.find((f) => real.some((p) => domeOver(V, p.m.x, p.m.y + 0.6, p.m.z) === f));
  const best = [...orbs].sort((a, b) => worth(a) - worth(b))[0] ?? null;
  const going = Boolean(was && V.plan_.go); // (having started: see it through, unless it's gone wrong)
  const orb = in_ ?? (going ? was : best);
  const time = LONG + (orb ? Math.hypot(orb.at[0] - x, orb.at[2] - z) / 7 : 0);
  const can = Boolean(orb) && ['bottom', 'middle'].includes(V.leg) && !V.boss;
  const go = can && (going ? up.length > all.length / 2 && left > 2 : well && open <= 0.8 + 0.8 * n && left > time);
  return (V.plan_ = { at: world.time, open, orb, go, in_, left });
}
// Which way to go, [x, z], when it's (x, z) they want to go and `to` is where they'll end up: round any bubble that isn't where they're off to, and straight out of one they've no business in
export function skirt(V, m, x, z, to) {
  const l = Math.hypot(x, z);
  if (!l || !V?.orbs?.length) return [x, z];
  for (const f of V.orbs) {
    if (!(f.dome > 0) || Math.abs(m.y - f.at[1]) > 2 || Math.hypot(to[0] - f.at[0], to[2] - f.at[2]) < f.R) continue;
    const [a, b] = [m.x - f.at[0], m.z - f.at[2]];
    const d = Math.hypot(a, b) || 0.01;
    if (d < f.R + 0.3) return [(a / d) * l, (b / d) * l];
    if (d > f.R + 1.8 || (x * a + z * b) / (l * d) > -0.05) continue;
    const e = -b * x + a * z > 0 ? 1 : -1;
    return [(-b * e * l) / d + (a / d) * l * 0.12, (a * e * l) / d + (b / d) * l * 0.12];
  }
  return [x, z];
}
// Somewhere to be, near a bubble that's best left alone: behind something, with it in view round the end of that, and out of its way
function watchIt(world, V, p, orb, mine) {
  let best = null;
  for (const [k, s] of SPOTS.entries()) {
    if (Math.abs(s[1] - orb.at[1]) > 1) continue;
    const d = Math.hypot(s[0] - orb.at[0], s[2] - orb.at[2]);
    if (d < orb.R + 4 || d > 17 || (V.orbs ?? []).some((o) => o.dome > 0 && Math.hypot(s[0] - o.at[0], s[2] - o.at[2]) < o.R + 2.5)) continue;
    const taken = [...world.players.values()].some((o) => o !== p && Math.hypot(o.m.x - s[0], o.m.z - s[2]) < 1.8);
    const hid = !clearLine(s[0], s[1] + 1, s[2], orb.at[0], orb.at[1] + 1.4, orb.at[2]);
    const score = flat(p, s[0], s[2]) + (hid ? 0 : 5) + (taken ? 12 : 0) + ((k * 7 + mine * 3) % 5) * 0.3;
    if (!best || score < best.score) best = { score, s };
  }
  return best && { job: 'watch', at: best.s, exact: true };
}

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
      if (f && (warded(V, f) || tied(V, f))) continue; // (no use)
      if (L?.what === 'futlong' && [...V.f.all.values()].some((q) => q.kind === CHAPERONE && q.ward === L.id)) continue;
      if (k === SINGER) { if (f?.still) continue; score = V.leg === 'hill' ? d - 30 : d + 3; }
      else if (k === USHER) score -= f?.led ? 9 : 3;
      else if (k === CHAPERONE) score -= 26;
      else if (k === CANDLE) score -= 6;
      else if (k === WISHER) score -= 7;
      else if (k === WATCHER) score -= 30;
      else if (k === SPACER) score -= f?.do === 'tug' ? 40 : f?.do === 'panic' || f?.do === 'stuck' ? -14 : 0;
      else if (k === GLUTTON) { let n = 0; for (let j = 0; j < h.used; j++) if (h.on[j] && j !== i && Math.hypot(h.x[j] - h.x[i], h.z[j] - h.z[i]) < 3.6) n++; score += d < 3.4 ? 20 : n ? -5 - 3 * n : d < 7 ? -4 : 9; }
      else if (k === COUPLE) score -= f?.do === 'reel' ? 14 : 2;
      else if (L?.what === 'ghrill') { if ([...V.f.all.values()].some((q) => q.stall !== undefined)) continue; score = d - 40; }
      else if (L) score += ['stun', 'stare', 'reel', 'lock'].includes(L.do) || (L.what === 'futlong' && L.do === 'wind') || L.meal ? -24 : L.what === 'vurst' ? 4 : 26;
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
    if (how !== 'smart' && mine % 2 && c.hp > 30) return near(world, V, p, mine, how);
    // (one or two of you by the magnet, never still; and the rest after the choir, wherever you can see one of them from, and two of you not after the same one. On your own it's by turns. Once there are none, she's open: and from anywhere)
    const alive = [...world.players.values()].filter((o) => !o.c.down);
    const n = Math.max(0, alive.indexOf(p)); // (down: nobody's)
    const choir = [...V.f.all.values()].filter((f) => f.stall !== undefined).sort((a, b) => a.stall - b.stall);
    const stay = alive.length > 1 ? n < (alive.length > 4 ? 2 : 1) && !V.stuck : !V.stuck && (!choir.length || Math.floor(V.legT / 5) % 2 === 0);
    if (how !== 'smart' || stay || !choir.length) return { job: 'hold', at: [HILL.x + (n % 2 ? 2 : -2) + 3.2 * Math.sin(world.time * 1.7 + mine * 2.1), 4, HILL.z + 1.8 * Math.cos(world.time * 1.3 + mine)], exact: true };
    const f = choir[n % choir.length], e = Math.sign(h.x[slot(h, f.id)]) || 1;
    const [x, z] = [[10.6, 52], [5.6, 51], [10.4, 53.4], [5.6, 51], [10.4, 53.4], [10.6, 52]][f.stall];
    return { job: 'hunt', at: [x * e + 0.7 * sway, 4, Z(z)], exact: true };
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
    // (he's off to eat one, or he's looking at it: half of you get there first, whoever's nearest, and the rest see to him)
    if (i >= 0 && how === 'smart' && L.meal?.dome > 0 && ['stun', 'charge', 'eat'].includes(L.do) && c.hp > c.maxHp * 0.35) {
      const f = L.meal;
      const real = [...world.players.values()].filter((o) => !o.c.down).sort((a, b) => flat(a, f.at[0], f.at[2]) - flat(b, f.at[0], f.at[2]));
      if (real.indexOf(p) < Math.max(1, Math.floor(real.length / 2))) { const a = mine * 2.4; return { job: 'race', at: [f.at[0] + 1.6 * Math.sin(a), 0, f.at[2] + 1.6 * Math.cos(a)], exact: true, run: true }; }
    }
    if (i >= 0 && how === 'smart') {
      // (out of the way of whatever he's about to do; and near enough, when he's down)
      const [x, z] = [m.x - h.x[i], m.z - h.z[i]];
      const d = Math.hypot(x, z) || 1;
      const [fx, fz] = [-Math.sin(h.yaw[i]), -Math.cos(h.yaw[i])];
      const off = x * fz - z * fx > 0 ? 1 : -1;
      const inside = (at) => [Math.max(-28.5, Math.min(28.5, at[0])), 0, Math.max(Z(24.5), Math.min(Z(2), at[2]))];
      const side = (by) => ({ job: 'dodge', at: inside([m.x + fz * by * off, 0, m.z - fx * by * off]), exact: true, run: true });
      if ((L.do === 'wind' && L.t < 0.5) || (L.do === 'charge' && !L.meal && x * fx + z * fz > 0)) return side(6);
      if (L.do === 'sweep' && d < 9) return { job: 'dodge', at: inside([m.x + (x / d) * 7, 0, m.z + (z / d) * 7]), exact: true, run: true };
      if (L.do === 'rend') { const a = Math.atan2(-x, -z); const near = Math.min(...L.lanes.map((q) => Math.abs(Math.atan2(Math.sin(a - q), Math.cos(a - q))) * d)); if (near < 1.5) return side(2.4); }
      if (L.do === 'leap' && L.to_ && Math.hypot(m.x - L.to_[0], m.z - L.to_[1]) < 4.5) return { job: 'dodge', at: inside([m.x + (m.x - L.to_[0] || 1) * 4, 0, m.z + (m.z - L.to_[1]) * 4]), exact: true, run: true };
      const a = mine * 1.9 + 0.5 * Math.sin(world.time * 0.6 + mine);
      const r = L.do === 'stun' ? 6 : 12;
      return { job: 'bait', at: inside([h.x[i] + Math.sin(a) * r, 0, h.z[i] + Math.cos(a) * r]), exact: true };
    }
  }
  // (Fûtlong: together, while there's a Chaperone up, somewhere that puts her in the way of it; out of it, once it's stopped; and apart, when there's none, where there's nothing of his to open)
  if (L?.what === 'futlong' && how === 'smart' && !['come', 'dying'].includes(L.do)) {
    const i = slot(h, L.id);
    if (i >= 0 && ['lock', 'stare'].includes(L.do) && L.beams) {
      const [x, z] = [m.x - h.x[i], m.z - h.z[i]];
      const b = L.beams.filter((q) => !q.done && x * -Math.sin(q.a) + z * -Math.cos(q.a) > 0).sort((a, c) => Math.abs(x * Math.cos(a.a) - z * Math.sin(a.a)) - Math.abs(x * Math.cos(c.a) - z * Math.sin(c.a)))[0];
      const side = b ? x * Math.cos(b.a) - z * Math.sin(b.a) : 9;
      if (Math.abs(side) < 2.3) { const e = Math.abs(side) < 0.5 ? (mine % 2 ? 1 : -1) : Math.sign(side); const to = (q) => [m.x + Math.cos(b.a) * 4.5 * q, m.y, m.z - Math.sin(b.a) * 4.5 * q], off = (q) => edge(...to(q)); return { job: 'dodge', at: off(e) && !off(-e) ? to(-e) : off(e) ? [m.x, m.y, m.z] : to(e), exact: true, run: true }; }
    }
    // (a bot goes to whoever's real, if there is anybody: it's for them to say)
    const all = [...world.players.values()].filter((o) => !o.c.down);
    const real = p.bot ? all.filter((o) => !o.bot).sort((a, b) => flat(p, a.m.x, a.m.z) - flat(p, b.m.x, b.m.z))[0] : null;
    const hers = [...V.f.all.values()].filter((f) => tied(V, f)).sort((a, b) => a.id - b.id);
    if (hers.length && real && ['wind', 'go', 'rest'].includes(L.do)) return { job: 'gather', at: [real.m.x + 1.3 * Math.sin(mine * 2.4), real.m.y, real.m.z + 1.3 * Math.cos(mine * 2.4)], exact: true, run: true };
    const at = hers.map((f) => aimAt(world, V, L, f)).find(Boolean);
    if (at && !real) return { job: 'gather', at: [at[0] + 0.7 * Math.sin(mine * 2.4), at[1], at[2] + 0.7 * Math.cos(mine * 2.4)], exact: true, run: true };
    if (!hers.length) return { job: 'boss', at: [(mine - (all.length - 1) / 2) * Math.min(4, 16 / Math.max(1, all.length)) * 1.05 + sway, 2, Z(42.6 - 3.2 * (mine % 2))], exact: true };
  }
  if (L?.what === 'futlong') return { job: 'boss', at: [((mine % 5) - 2) * 4 + 3 * sway, 2, Z(44)] };
  if (how === 'smart') {
    // (a Chaperone that's out in the open: near enough to shoot it)
    const c1 = [...V.f.all.values()].find((f) => f.kind === CHAPERONE && f.front);
    if (c1 && mine % 2 === 0 && c.hp > c.maxHp * 0.4) { const o = ISLES[c1.isle - 1]; return { job: 'round', at: [o.e * 20, o.tier * 2, Z(Math.min(10.5, o.box[2] + 5 + (mine >> 1) * 1.5))], exact: true, run: true }; }
    // (round the side of a wall of lids, half of them each way. On your own, whichever's nearer)
    const w = V.walls?.[0];
    if (w && Math.abs(w.y - m.y) < 1.5 && (mine % 2 || of < 3)) {
      const [s, k] = [-Math.sin(w.yaw), -Math.cos(w.yaw)];
      const e = of < 3 ? (-(m.x - w.x) * k + (m.z - w.z) * s > 0 ? 1 : -1) : mine % 4 === 1 ? 1 : -1;
      const at = [w.x - k * 9 * e - s * 2.5, w.y, w.z + s * 9 * e - k * 2.5];
      if (!edge(...at)) return { job: 'flank', at, exact: true, run: true };
    }
    // (into the next bubble, all together; or if you're in one, see it through)
    // (a bot, with somebody real there: it's up to them. In after them, once they're in)
    const { orb, go: now, in_, open } = plan(world, V);
    const led = p.bot && [...world.players.values()].some((o) => !o.bot);
    const mineIn = domeOver(V, m.x, m.y + 0.6, m.z);
    const to = mineIn && (led ? in_ === mineIn : now || mineIn.awake) ? mineIn : (led ? in_ : now && orb) || null;
    if (to && c.hp > c.maxHp * (mineIn ? 0.3 : 0.5)) { const a = mine * 2.4; return { job: 'dome', at: [to.at[0] + 2.6 * Math.sin(a), to.at[1], to.at[2] + 2.6 * Math.cos(a)], exact: true, run: true }; }
    if (orb && !V.boss && open < 1) { const s = watchIt(world, V, p, orb, mine); if (s) return s; }
  }
  return near(world, V, p, mine, how);
}
function near(world, V, p, mine, how) {
  const h = world.horde;
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.side[i] || h.y[i] < -1 || h.kind[i] === SINGER || h.kind[i] === WATCHER || V.f.all.get(h.id[i])?.isle || V.f.all.get(h.id[i])?.perch || V.f.all.get(h.id[i])?.hid || KINDS[h.kind[i]].hp > 700) continue;
    if (h.kind[i] === KNEELER && domeOver(V, h.x[i], h.y[i], h.z[i])) continue;
    const d = flat(p, h.x[i], h.z[i]) + Math.abs(h.y[i] - p.m.y) * 2;
    if (!best || d < best.d) best = { d, i };
  }
  const front = { bottom: 9, vurst: 15, middle: 34, futlong: 44 }[V.leg] ?? 56;
  if (!best) return { job: 'on', at: [((mine % 4) - 1.5) * 3, 0, Z(front)] };
  const { i } = best;
  const a = Math.atan2(p.m.x - h.x[i], p.m.z - h.z[i]);
  // (round the side of a lid; otherwise a fair way off, and never stood still)
  const lid = how === 'smart' && h.kind[i] === PALLBEARER;
  const turn = lid ? (mine % 2 ? 1 : -1) * 0.9 : 0.35 * Math.sin(world.time * 0.8 + mine * 1.7);
  const off = lid ? 4.5 : best.d < 6 ? 8 : 10;
  const at = [Math.max(-29.5, Math.min(29.5, h.x[i] + Math.sin(a + turn) * off)), h.y[i], Math.max(Z(64), Math.min(Z(1.5), h.z[i] + Math.cos(a + turn) * off))];
  // (it's up there, and you can't be: as near as you'll get)
  const shut = sealed(V);
  if (shut >= 0 && Z(shut ? 54 : 25.6) > at[2]) return { job: 'fight', at: [Math.max(-14, Math.min(14, at[0])), shut * 4, Z(shut ? 50.6 : 19)] };
  // (not into a bubble, on the way back from somebody: round it)
  const by = (V.orbs ?? []).find((f) => f.dome > 0 && Math.hypot(at[0] - f.at[0], at[2] - f.at[2]) < f.R + 1.2);
  if (by) { const [x, z] = [at[0] - by.at[0], at[2] - by.at[2]]; const l = Math.hypot(x, z) || 1; (at[0] = by.at[0] + (x / l) * (by.R + 1.6)), (at[2] = by.at[2] + (z / l) * (by.R + 1.6)); }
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
  const lip = way === 'out' ? { 0: [-30.4, 30.4], 1: [-23.4, 23.4], 2: [-15.4, 15.4] }[o.tier][o.e < 0 ? 0 : 1] : o.over[0] + side * 0.4;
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
void CHASING;
// Is there a ring coming, off a slam? Then now's the time to jump
export const jumpRing = (V, m) => (V.f?.waves ?? []).some((w) => { const d = Math.hypot(m.x - w.x, m.z - w.z) - w.r; return d > 0.2 && d < 2.6 && Math.abs(m.y - w.y) < 0.6; });
