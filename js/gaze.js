// Fûtlong's stare, in level 3's last fight (the Groom, Jan 1: “he stares at everyone simultaneously and we have to group up to direct his beam where we want it”; “It should track us all individually perfectly, but start not damaging and
// telegraph when it will become a damaging beam”). He looks at every one of you at once, a thread of light each, and it does nothing but follow you; then it stops dead where you are, and marks the deck; and then it burns, along that.
//   The rule: a thin one hurts you, and a joined one breaks things. Stand together, half of you, and the threads are one beam: and that's what breaks a Chaperone of his (“It takes more than one beam to break a shield, I'd say at least half of
//   all players”), and it goes through whatever's there to hide behind, his own lot, and any bubble it touches. What she's got round her is the colour his eye is when it burns, and nothing else is (“Their shields have to be the same color as
//   his eye beam when damaging”); what she's got round him is still gold.
//   So it's where you all stand that says what it breaks. He's only after you: he never picks a bubble out for himself. The numbers are Claude's, NOT approved. No three.js.
import { BURN_GATES, BURNS, TIERS, Z } from './tiers.js';
import { CHAPERONE, SINGER, WATCHER, damageHotdog } from './horde.js';
import { clearLine, groundUnder, solidAt } from './geo.js';
import { burst, domeOver, ouch, say, slot } from './foes.js';

export const G = {
  track: [2.7, 2.3, 2], lock: 0.5, fire: 1.3, v: 36, tail: 4, // s: following you, doing nothing; stopped, and the deck's marked; and it's let go: a face, off down each of them at v m/s, and you don't want to be there as it goes by, nor for so many m behind it (gazefaces.js). (each third of him)
  near: 3.1, // m: that close to the middle of you, and you're one of them
  thin: { wide: 0.45, dmg: 46 }, thick: { wide: 1.15, dmg: 105 }, // m either side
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
const POSTS = [[7.5, 33.9], [-7.5, 33.9], [-10.2, 45.2], [0, 40.6]]; // (and if there isn't a bubble left: wherever)
const HER = 0.6; // m, of her, either side
// Which ways he can look, to get somebody stood at (x, z), and no bubble: { part: how much of them that is, a: the middle of it }
export function cleanly(V, hx, hz, x, z) {
  const d = Math.hypot(x - hx, z - hz);
  const to = Math.atan2(-(x - hx), -(z - hz)), most = Math.asin(Math.min(1, (G.thick.wide + HER) / d));
  let run = [], best = [];
  const N = 40;
  for (let k = 0; k <= N; k++) {
    const b = { a: to + most * ((2 * k) / N - 1) * 0.98 };
    const free = !(V.orbs ?? []).some((f) => { if (!(f.dome > 0)) return false; const [u, v] = [f.at[0] - hx, f.at[2] - hz]; return along(b, u, v) > 0.5 && across(b, u, v) < G.thick.wide + f.R * 0.8; });
    if (free) run.push(b.a); else run = [];
    if (run.length > best.length) best = [...run];
  }
  return { part: best.length / (N + 1), a: best.length ? best[best.length >> 1] : to };
}
// A place for one more of them: [x, y, z]
export function postFor(world, V, L, n) {
  const h = world.horde, i = slot(h, L.id);
  const [hx, hz] = i < 0 ? [0, Z(52.4)] : [h.x[i], h.z[i]];
  const others = [...V.f.all.values()].filter((f) => tied(V, f)).map((f) => slot(h, f.id)).filter((k) => k >= 0);
  const orbs = (V.orbs ?? []).filter((f) => f.dome > 0 && Math.abs(f.at[1] - 2) < 1);
  const may = [];
  for (const f of orbs) for (let r = 1.3; r < 3.4; r += 0.35) for (let q = 0; q < 40; q++) {
    const a = (q / 40) * Math.PI * 2;
    const [x, z] = [f.at[0] + Math.sin(a) * (f.R + r), f.at[2] + Math.cos(a) * (f.R + r)];
    if (z > Z(TIERS[1][2] + 2) || z < Z(TIERS[1][3] - 1.6) || Math.abs(x) > TIERS[1][1] - 1.5 || Math.abs(groundUnder(x, z, 3) - 2) > 0.1 || [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].some(([u, v]) => solidAt(x + u, 2.8, z + v))) continue;
    if (orbs.some((o) => Math.hypot(o.at[0] - x, o.at[2] - z) < o.R + 1.1) || others.some((k) => Math.hypot(h.x[k] - x, h.z[k] - z) < 7)) continue;
    const c = cleanly(V, hx, hz, x, z);
    if (c.part >= CLEAN[0] && c.part <= CLEAN[1] && standFor(V, hx, hz, x, z, 2, c.a)) may.push([x, 2, z]);
  }
  if (may.length) return may[Math.floor(world.rand() * may.length)];
  const [x, z] = POSTS[n % POSTS.length];
  return [x, 2, Z(z)];
}
// Somewhere all of you can stand, for him to be looking that way: a bit nearer him than she is, or a bit further off
function standFor(V, hx, hz, x, z, y, a) {
  const d = Math.hypot(x - hx, z - hz);
  for (const k of [d - 3.4, d + 3.2, d - 5, d + 5, d - 7, d + 7]) {
    const [u, v] = [hx - Math.sin(a) * k, hz - Math.cos(a) * k];
    const at = groundUnder(u, v, y + 1);
    if (k > 5 && Math.abs(at - y) < 0.4 && v > Z(TIERS[1][3] - 0.8) && v < Z(TIERS[1][2] + 1) && !solidAt(u, y + 0.8, v) && !(V.orbs ?? []).some((f) => f.dome > 0 && Math.hypot(f.at[0] - u, f.at[2] - v) < f.R + 0.5)) return [u, at, v];
  }
  return null;
}
const across = (b, x, z) => Math.abs(x * Math.cos(b.a) - z * Math.sin(b.a)); // m to one side of it
const along = (b, x, z) => x * -Math.sin(b.a) + z * -Math.cos(b.a);

// It's stopped: this is where they are. [a: which way, thick]
export function lock(world, V, L, i, up) {
  const h = world.horde;
  L.beams = looks(up.map((p) => ({ id: p.id, x: p.m.x, z: p.m.z })), world.players.size).map((o) => ({ a: Math.atan2(-(o.x - h.x[i]), -(o.z - h.z[i])), thick: o.thick, n: o.ids.length }));
  (L.lit = new Set()), (L.hurt = {}), (L.gone = []);
  say(world, 'gaze', { id: L.id, long: G.lock, b: L.beams.map((b) => [Math.round(b.a * 1000) / 1000, b.thick ? b.n : 0]) });
}
// And it's let go: whoever it's going by
export function burn(world, V, L, i, dt, up) {
  const h = world.horde;
  const at = [h.x[i], h.z[i]];
  const eye = (b) => [at[0] - Math.sin(b.a) * 0.6, h.y[i] + 5.5, at[1] - Math.cos(b.a) * 0.6];
  const front = Math.min(G.far, (G.fire - L.t) * G.v);
  const on = (b, x, z, more = 0, before = 0) => { const [u, v] = [x - at[0], z - at[1]]; const d = along(b, u, v); return d > 0.5 && d < front + before + 0.6 && d > front - G.tail - before && across(b, u, v) < (b.thick ? G.thick : G.thin).wide + more; };
  // (whatever you were behind took it for you, and it's only good for one: so you're all right for as long as it's going by)
  const behind = (b, x, z) => L.gone.some((o) => { const [u, v] = [x - at[0], z - at[1]]; const d = along(b, u, v); return o.b === b && d > o.d && d < o.d + 5 && Math.abs(across(b, u, v)) < o.half + 1.5; });
  for (const p of up) for (const b of L.beams) {
    const { dmg } = b.thick ? G.thick : G.thin;
    // (not twice over, if there are two of them on you: whichever's worse)
    if (dmg <= (L.hurt[p.id] ?? 0) || !on(b, p.m.x, p.m.z, 0.35) || behind(b, p.m.x, p.m.z) || !clearLine(...eye(b), p.m.x, p.m.y + 1.1, p.m.z) || domeOver(V, p.m.x, p.m.y + 1, p.m.z)) continue;
    ouch(world, p, dmg - (L.hurt[p.id] ?? 0), at[0], at[1], true), (L.hurt[p.id] = dmg);
  }
  // (his Chaperones: however many of them are on her, one way or another. Enough, and that's the end of her; and if it isn't, you can see it's done something)
  for (const f of [...V.f.all.values()]) {
    const n = tied(V, f) && !L.lit.has(f.id) ? slot(h, f.id) : -1;
    if (n < 0) continue;
    const many = L.beams.reduce((t, b) => t + (on(b, h.x[n], h.z[n], HER) ? b.n : 0), 0);
    if (!many) continue;
    L.lit.add(f.id);
    if (many >= need(world.players.size, up.length)) say(world, 'undone', { id: f.id }), damageHotdog(h, n, 1e6, at[0], at[1], 0, 0, world.events, null, 'gaze', world.time), (L.undone = (L.undone ?? 0) + 1);
    else say(world, 'singed', { id: f.id, k: Math.round((10 * many) / need(world.players.size, up.length)) / 10 });
  }
  for (const b of L.beams) {
    if (!b.thick) continue;
    // (any bubble it touches)
    for (const f of V.orbs ?? []) if (f.dome > 0 && on(b, f.at[0], f.at[2], f.R * 0.8)) burst(world, f, true);
    // (and whoever else is his, once each)
    const got = (id, n, r, up_) => { if (!L.lit.has(id) && on(b, h.x[n], h.z[n], r) && clearLine(...eye(b), h.x[n], h.y[n] + up_, h.z[n])) L.lit.add(id), damageHotdog(h, n, G.them, at[0], at[1], 0, 0, world.events, null, 'boom', world.time); };
    for (const f of [...V.f.all.values()]) { const n = f.kind === WATCHER || f.kind === SINGER || f.kind === CHAPERONE ? -1 : slot(h, f.id); if (n >= 0) got(f.id, n, 0.5, 1.1); }
    for (let n = 0; n < h.used; n++) if (h.on[n] && !V.f.all.has(h.id[n]) && h.id[n] !== L.id) got(h.id[n], n, 0.4, 0.8);
    // (and what there is to hide behind)
    BURNS.forEach(([x0, x1, z0, z1], n) => {
      if (!world.gates[BURN_GATES[n]]) return;
      const [x, z] = [(x0 + x1) / 2 - at[0], Z((z0 + z1) / 2) - at[1]];
      const half = Math.abs(((x1 - x0) / 2) * Math.cos(b.a)) + Math.abs(((z1 - z0) / 2) * Math.sin(b.a));
      const d = along(b, x, z);
      if (d > 0 && d < front && across(b, x, z) < half + G.thick.wide * 0.6) (world.gates[BURN_GATES[n]] = 0), L.gone.push({ b, d, half }), say(world, 'smash', { n: 100 + n, id: L.id });
    });
  }
}
// Where to stand so that it goes through her, and not through a bubble: [x, y, z]. For whoever's only pretending to be somebody
export function aimAt(world, V, L, f) {
  const h = world.horde;
  const [i, n] = [slot(h, L.id), slot(h, f.id)];
  if (i < 0 || n < 0) return null;
  return standFor(V, h.x[i], h.z[i], h.x[n], h.z[n], h.y[n], cleanly(V, h.x[i], h.z[i], h.x[n], h.z[n]).a);
}
