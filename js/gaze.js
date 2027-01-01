// Fûtlong's stare, in level 3's last fight (the Groom, Jan 1: “he stares at everyone simultaneously and we have to group up to direct his beam where we want it”; “It should track us all individually perfectly, but start not damaging and
// telegraph when it will become a damaging beam”). He looks at every one of you at once, a thread of light each, and it does nothing but follow you; then it stops dead where you are, and marks the deck; and then it burns, along that.
//   The rule: a thin one hurts you, and a joined one breaks things. Stand together, half of you, and the threads are one beam: and that's what breaks a Chaperone of his, where it goes off on her (“It takes more than one beam to break a shield, I'd say at least half of
//   all players”), and it goes through whatever's there to hide behind, his own lot, and any bubble it touches. What she's got round her is the colour his eye is when it burns, and nothing else is (“Their shields have to be the same color as
//   his eye beam when damaging”); what she's got round him is still gold.
//   So it's where you all stand that says what it breaks. He's only after you: he never picks a bubble out for himself. The numbers are Claude's, NOT approved. No three.js.
import { BURN_GATES, BURNS, TIERS, Z } from './tiers.js';
import { CHAPERONE, SINGER, WATCHER, damageHotdog } from './horde.js';
import { clearLine, groundUnder, solidAt } from './geo.js';
import { once } from './overheard.js';
import { burst, domeOver, ouch, say, slot } from './foes.js';

export const G = {
  track: [2.7, 2.3, 2], lock: 0.5, fire: 1.3, v: 36, // s: following you, doing nothing; stopped, and the deck's marked; and it's let go: a face, off down each of them at v m/s, and you don't want to be there as it goes by, nor for so many m behind it (gazefaces.js). (each third of him)
  near: 3.1, // m: that close to the middle of you, and you're one of them
  thin: { wide: 0.45, dmg: 46, blast: 1.6 }, thick: { wide: 1.15, dmg: 105, blast: 3.4 }, // m either side; and m round it, as it goes off
  far: 46, them: 360,
};
export const BURNING = 0xff35c0; // his eye, when it hurts; and a Chaperone's shield
// How many of you it takes: half of everybody, and more than one. (Or all there are left, if there aren't that many still up)
export const need = (many, up = many) => (many < 2 ? 1 : Math.min(Math.max(1, up), Math.max(2, Math.ceil(many / 2))));
// Who's stood together: all: [{ id, x, z }]. Gives [{ ids, x, z, thick }]: one for the biggest lot of you, if it's big enough, and one each for everybody else. (The host, and what you see, both ask this: so they always agree)
export function looks(all, many = all.length) {
  let best = null;
  for (const p of all) {
    let of = all.filter((q) => Math.hypot(q.x - p.x, q.z - p.z) < G.near);
    const mid = (a) => of.reduce((t, q) => t + q[a], 0) / of.length;
    const at = { x: mid('x'), z: mid('z') };
    of = all.filter((q) => Math.hypot(q.x - at.x, q.z - at.z) < G.near);
    if (!best || of.length > best.of.length) best = { of };
  }
  const one = best && best.of.length >= need(many, all.length) ? best.of : [];
  const mid = (a) => one.reduce((t, q) => t + q[a], 0) / one.length;
  return [...(one.length ? [{ ids: one.map((q) => q.id), x: mid('x'), z: mid('z'), thick: 1 }] : []), ...all.filter((q) => !one.includes(q)).map((q) => ({ ids: [q.id], x: q.x, z: q.z, thick: 0 }))];
}
// A Chaperone of his: he's looking after her as much as she's looking after him, along the same line. So there's only his own eye gets through it
export const tied = (V, f) => f.kind === CHAPERONE && Boolean(f.ward) && f.ward === V.boss?.id && !f.ally;

// Where they stand. It's tucked in beside a bubble, so that if he's looking straight at her he's looking at that too, and there's only a bit of her, on the far side, that he can burn and not touch it: “It should be a skill for us to group
// up and try to just get a chaperone without a bubble”; “difficult but not impossible” (the Groom, Jan 1). Or if somebody's seen to the bubble, there's nothing in your way. CLEAN: how much of her that is, of all there is of her to hit
export const CLEAN = [0.3, 0.46];
const ANYWHERE = [-18, -15, -12, -9, -6, -3, 0, 3, 6, 9, 12, 15, 18].flatMap((x) => [33, 35.5, 38, 40.5, 43].map((z) => [x, z])); // (and if there isn't a bubble to put her by: wherever)
const HER = 0.6; // m, of her, either side
// How far off it gets to a bubble, if it does: m, or Infinity
const reaches = (b, u, v, R) => { const a = across(b, u, v), r = R + 0.3; return along(b, u, v) > 0.5 && a < R * 0.8 + G.thick.wide ? along(b, u, v) - Math.sqrt(Math.max(0, r * r - a * a)) : Infinity; };
// Which ways he can look, to get somebody stood at (x, z), and no bubble first: { part: how much of them that is, a: the middle of it }. (One that's behind her doesn't matter: it goes off on her)
export function cleanly(V, hx, hz, x, z) {
  const d = Math.hypot(x - hx, z - hz);
  const to = Math.atan2(-(x - hx), -(z - hz)), most = Math.asin(Math.min(1, (G.thick.wide + HER) / d));
  let run = [], best = [];
  const N = 40;
  for (let k = 0; k <= N; k++) {
    const b = { a: to + most * ((2 * k) / N - 1) * 0.98 };
    const free = !(V.orbs ?? []).some((f) => f.dome > 0 && reaches(b, f.at[0] - hx, f.at[2] - hz, f.R) < d - 0.5);
    if (free) run.push(b.a); else run = [];
    if (run.length > best.length) best = [...run];
  }
  return { part: best.length / (N + 1), a: best.length ? best[best.length >> 1] : to };
}
// How high it is, d m along from his eye (at y0): down out of it, and along over the deck, whichever tier that is
const slope = (p, edge, up, down) => down + (up - down) * Math.max(0, Math.min(1, (p - edge + 3) / 3));
const deckAt = (z) => { const p = -182 - z; return p > TIERS[2][2] - 3 ? slope(p, TIERS[2][2], 4, 2) : slope(p, TIERS[1][2], 2, 0); };
export const heightAt = (y0, d, z, big) => { const u = Math.min(1, d / 11); return y0 + (deckAt(z) + 0.35 + 0.72 * big - y0) * u * u * (3 - 2 * u); };
export const bigOf = (b) => (b.thick || b.many ? 2.5 + 0.12 * Math.min(8, b.n ?? b.many) : 1);
// Something solid in the way of it, that far along?
const walled = (x0, z0, y0, b, d) => { const big = bigOf(b); const [x, z] = [x0 - Math.sin(b.a) * d, z0 - Math.cos(b.a) * d]; return solidAt(x, heightAt(y0, d, z, big) - (b.thick ? 0.95 : 0.15), z); };
// A place for one more of them: [x, y, z]
export function postFor(world, V, L) {
  const h = world.horde, i = slot(h, L.id);
  const [hx, hz] = i < 0 ? [0, Z(52.4)] : [h.x[i], h.z[i]];
  const others = [...V.f.all.values()].filter((f) => tied(V, f)).map((f) => slot(h, f.id)).filter((k) => k >= 0);
  const orbs = (V.orbs ?? []).filter((f) => f.dome > 0 && Math.abs(f.at[1] - 2) < 1);
  const may = [];
  // (is there something solid on the way to there?)
  const blocked = (x, z, a) => Array.from({ length: 60 }, (_, k) => 3 + k * 0.4).some((d) => d < Math.hypot(x - hx, z - hz) - 1 && walled(hx, hz, 9.55, { a, thick: 1, n: 4 }, d));
  // (just out from behind the edge of one, from where he is: so he can't look straight at her without that being in the way)
  for (const f of orbs) for (const e of [-1, 1]) for (let d = 9; d < 27; d += 0.5) {
    const [u, v] = [f.at[0] - hx, f.at[2] - hz], far = Math.hypot(u, v);
    const a = Math.atan2(-u, -v) + e * (Math.asin(Math.min(1, (f.R * 0.8 + G.thick.wide) / far)) - 0.24 * Math.asin(Math.min(1, (G.thick.wide + HER) / d)));
    const [x, z] = [hx - Math.sin(a) * d, hz - Math.cos(a) * d];
    if (z > Z(TIERS[1][2] + 2) || z < Z(TIERS[1][3] - 1.6) || Math.abs(x) > TIERS[1][1] - 1.5 || Math.abs(groundUnder(x, z, 3) - 2) > 0.1 || [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].some(([u, v]) => solidAt(x + u, 2.8, z + v))) continue;
    if (orbs.some((o) => Math.hypot(o.at[0] - x, o.at[2] - z) < o.R + 0.8) || others.some((k) => Math.hypot(h.x[k] - x, h.z[k] - z) < 7)) continue;
    const c = cleanly(V, hx, hz, x, z);
    if (c.part >= CLEAN[0] && c.part <= CLEAN[1] && !blocked(x, z, c.a)) { const at = standFor(V, hx, hz, x, z, 2, c.a); if (at) may.push([x, 2, z, at[3]]); }
  }
  // (somewhere there's room behind her, if there is: it's her that gets it then, and not whoever's getting him to look)
  const pick = (all) => { const good = all.filter((q) => q[3]); const of = good.length ? good : all; return of[Math.floor(world.rand() * of.length)]?.slice(0, 3); };
  if (may.length) return pick(may);
  const free = ANYWHERE.map(([x, p]) => [x, Z(p)]).filter(([x, z]) => Math.abs(groundUnder(x, z, 3) - 2) < 0.1 && !solidAt(x, 2.8, z) && !solidAt(x + 0.6, 2.8, z) && !solidAt(x - 0.6, 2.8, z) && !others.some((k) => Math.hypot(h.x[k] - x, h.z[k] - z) < 6) && !orbs.some((o) => Math.hypot(o.at[0] - x, o.at[2] - z) < o.R + 1.1))
    .map(([x, z]) => { const c = cleanly(V, hx, hz, x, z); const at = c.part > 0.25 && !blocked(x, z, c.a) && standFor(V, hx, hz, x, z, 2, c.a); return at && [x, 2, z, at[3]]; }).filter(Boolean);
  return pick(free) ?? [0, 2, Z(41)];
}
// Somewhere all of you can stand, for him to be looking that way: behind her, so that she gets it and you don't, or else a bit nearer him than she is
function standFor(V, hx, hz, x, z, y, a) {
  const d = Math.hypot(x - hx, z - hz);
  for (const k of [d + 4.8, d + 6, d - 3.4, d - 5, d - 7]) {
    const [u, v] = [hx - Math.sin(a) * k, hz - Math.cos(a) * k];
    const at = groundUnder(u, v, y + 1);
    if (k > 5 && Math.abs(u) < TIERS[1][1] - 3.5 && Math.abs(at - y) < 0.4 && v > Z(TIERS[1][3] - 0.8) && v < Z(TIERS[1][2] + 1) && !solidAt(u, y + 0.8, v) && !(V.orbs ?? []).some((f) => f.dome > 0 && Math.hypot(f.at[0] - u, f.at[2] - v) < f.R + 0.5)) return [u, at, v, k > d];
  }
  return null;
}
const across = (b, x, z) => Math.abs(x * Math.cos(b.a) - z * Math.sin(b.a)); // m to one side of it
const along = (b, x, z) => x * -Math.sin(b.a) + z * -Math.cos(b.a);

// It's stopped: this is where they are. [a: which way, thick]
export function lock(world, V, L, i, up) {
  const h = world.horde;
  L.beams = looks(up.map((p) => ({ id: p.id, x: p.m.x, z: p.m.z })), world.players.size).map((o) => ({ a: Math.atan2(-(o.x - h.x[i]), -(o.z - h.z[i])), thick: o.thick, n: o.ids.length }));
  (L.lit = new Set()), (L.hurt = {}), (L.got = new Map()), (L.was = 0);
  say(world, 'gaze', { id: L.id, long: G.lock, b: L.beams.map((b) => [Math.round(b.a * 1000) / 1000, b.thick ? b.n : 0]) });
}
// And it's let go. It doesn't go through anything: it goes off on the first thing it gets to, whether that's one of you, a Chaperone, a bubble, or what there is to hide behind (the Groom, Jan 2). Only the rest of his own lot don't stop a joined one
export function burn(world, V, L, i, dt, up) {
  const h = world.horde;
  const [x0, y0, z0] = [h.x[i], h.y[i] + 5.55, h.z[i]];
  const front = Math.min(G.far, (G.fire - L.t) * G.v), was = L.was;
  L.was = front;
  for (const [n, b] of L.beams.entries()) {
    if (b.done) continue;
    const K = b.thick ? G.thick : G.thin, big = bigOf(b);
    const at = (d) => { const [x, z] = [x0 - Math.sin(b.a) * d, z0 - Math.cos(b.a) * d]; return [x, heightAt(y0, d, z, big), z]; };
    let first = null;
    const meet = (d, what, who) => { if (d <= front && d > was - 1.5 && (!first || d < first.d)) first = { d: Math.max(0.5, d), what, who }; };
    for (const p of up) {
      const [u, v] = [p.m.x - x0, p.m.z - z0], d = along(b, u, v);
      if (d > 0.5 && across(b, u, v) < K.wide + 0.35 && Math.abs(p.m.y + 1 - at(d)[1]) < 1.1 + 0.55 * big && !domeOver(V, p.m.x, p.m.y + 1, p.m.z)) meet(d - 0.4, 'you', p);
    }
    for (const f of V.f.all.values()) {
      const k = f.kind === CHAPERONE && !f.ally && f.do !== 'out' ? slot(h, f.id) : -1;
      if (k < 0 || domeOver(V, h.x[k], h.y[k] + 1, h.z[k])) continue;
      const [u, v] = [h.x[k] - x0, h.z[k] - z0], d = along(b, u, v);
      if (d > 0.5 && across(b, u, v) < K.wide + HER) meet(d - 0.5, 'her', f);
    }
    for (const f of V.orbs ?? []) if (f.dome > 0) meet(reaches(b, f.at[0] - x0, f.at[2] - z0, f.R), 'orb', f);
    for (let d = Math.max(1, was); d <= front; d += 0.3) if (walled(x0, z0, y0, b, d)) { meet(d, 'wall'); break; }
    // (on its way: whoever's his, and in the way of a joined one)
    if (b.thick) each(V, h, L, (id, k, tall) => { const [u, v] = [h.x[k] - x0, h.z[k] - z0], d = along(b, u, v); if (d > 0.5 && d < Math.min(front, first?.d ?? 99) + 0.6 && across(b, u, v) < K.wide + 0.5 && clearLine(x0, y0, z0, h.x[k], h.y[k] + tall, h.z[k])) scorch(world, h, L, id, k); });
    if (first) goesOff(world, V, L, b, n, first, at(first.d), up, K);
  }
}
const r2 = (v) => Math.round(v * 100) / 100;
const scorch = (world, h, L, id, k) => { if (!L.lit.has(id)) L.lit.add(id), damageHotdog(h, k, G.them, h.x[k], h.z[k] + 0.01, 0, 0, world.events, null, 'boom', world.time); };
// Everybody of his it does for: not a bubble's heart, a Chorister, or a Chaperone; nor whoever's shut up in a bubble
function each(V, h, L, fn) {
  for (const f of [...V.f.all.values()]) { const k = [WATCHER, SINGER, CHAPERONE].includes(f.kind) ? -1 : slot(h, f.id); if (k >= 0) fn(f.id, k, 1.1); }
  for (let k = 0; k < h.used; k++) if (h.on[k] && !V.f.all.has(h.id[k]) && h.id[k] !== L.id) fn(h.id[k], k, 0.8);
}
function goesOff(world, V, L, b, n, { d, what, who }, [x, y, z], up, K) {
  const h = world.horde;
  b.done = d;
  say(world, 'facehit', { n, id: L.id, on: what, big: b.thick ? b.n : 0, x: r2(x), y: r2(y), z: r2(z) });
  for (const p of up) {
    const far = Math.hypot(p.m.x - x, p.m.y + 1 - y, p.m.z - z);
    const dmg = p === who ? K.dmg : far < K.blast + 0.4 ? Math.round(K.dmg * 0.5) : 0;
    // (in a bubble, you're out of it; and not twice over, if two of them get you: whichever's worse)
    if (dmg <= (L.hurt[p.id] ?? 0) || (p !== who && (domeOver(V, p.m.x, p.m.y + 1, p.m.z) || !clearLine(x, y, z, p.m.x, p.m.y + 1.1, p.m.z)))) continue;
    ouch(world, p, dmg - (L.hurt[p.id] ?? 0), x, z, true), (L.hurt[p.id] = dmg);
  }
  if (b.thick) each(V, h, L, (id, k, tall) => { if (Math.hypot(h.x[k] - x, h.y[k] + tall - y, h.z[k] - z) < K.blast + 0.5) scorch(world, h, L, id, k); });
  if (what === 'her') {
    // (however many of them have gone off on her, this time he looked. Enough, and that's the end of her; and if it isn't, you can see it's done something)
    const many = (L.got.get(who.id) ?? 0) + b.n, want = need(world.players.size, up.length), k = slot(h, who.id);
    L.got.set(who.id, many);
    if (!tied(V, who)) damageHotdog(h, k, 1e6, x, z, 0, 0, world.events, null, 'gaze', world.time);
    else if (many >= want) say(world, 'undone', { id: who.id }), L.got.delete(who.id), damageHotdog(h, k, 1e6, x, z, 0, 0, world.events, null, 'gaze', world.time), (L.undone = (L.undone ?? 0) + 1);
    else say(world, 'singed', { id: who.id, k: Math.round((10 * many) / want) / 10 });
  }
  if (what === 'orb' && b.thick) burst(world, who, true), once(world, V, 'look7');
  // (what there is to hide behind's good for one joined one)
  if (what === 'wall' && b.thick) BURNS.forEach(([a, c, e, f], k) => { if (world.gates[BURN_GATES[k]] && x > a - 1.4 && x < c + 1.4 && z < Z(e) + 1.4 && z > Z(f) - 1.4) (world.gates[BURN_GATES[k]] = 0), say(world, 'smash', { n: 100 + k, id: L.id }); });
}
// Where to stand so that it goes through her, and not through a bubble: [x, y, z]. For whoever's only pretending to be somebody
export function aimAt(world, V, L, f) {
  const h = world.horde;
  const [i, n] = [slot(h, L.id), slot(h, f.id)];
  if (i < 0 || n < 0) return null;
  return standFor(V, h.x[i], h.z[i], h.x[n], h.z[n], h.y[n], cleanly(V, h.x[i], h.z[i], h.x[n], h.z[n]).a);
}
