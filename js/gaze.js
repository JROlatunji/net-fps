// Fûtlong's stare, in level 3's last fight (the Groom, Jan 1: “he stares at everyone simultaneously and we have to group up to direct his beam where we want it”; “It should track us all individually perfectly, but start not damaging and
// telegraph when it will become a damaging beam”). He looks at every one of you at once, a thread of light each, and it does nothing but follow you; then it stops dead where you are, and marks the deck; and then it burns, along that.
//   The rule: a thin one hurts you, and a joined one breaks things. Stand together, half of you who're up, and the threads are one beam: it's all that gets through to his Chaperones, and it goes through whatever's there to hide behind, his own
//   lot, and any bubble it touches. So it's where you all stand that says what it breaks. He's only after you: he never picks a bubble out for himself. The numbers are Claude's, NOT approved. No three.js.
import { BURN_GATES, BURNS, TIERS, Z } from './tiers.js';
import { CHAPERONE, SINGER, WATCHER, damageHotdog } from './horde.js';
import { clearLine, groundUnder } from './geo.js';
import { burst, domeOver, ouch, say, slot } from './foes.js';

export const G = {
  track: [2.7, 2.3, 2], lock: 0.6, fire: 0.85, // s: following you, doing nothing; stopped, and the deck's marked; and burning. (each third of him)
  near: 3.1, // m: that close to the middle of you, and you're one of them
  thin: { wide: 0.4, dps: 62 }, thick: { wide: 1.15, dps: 150 }, // m either side
  far: 62, them: 420,
};
// How many of you it takes
export const need = (up) => (up < 2 ? 1 : Math.max(2, Math.ceil(up / 2)));
// Who's stood together: all: [{ id, x, z }]. Gives [{ ids, x, z, thick }]: one for the biggest lot of you, if it's big enough, and one each for everybody else. (The host, and what you see, both ask this: so they always agree)
export function looks(all) {
  let best = null;
  for (const p of all) {
    let of = all.filter((q) => Math.hypot(q.x - p.x, q.z - p.z) < G.near);
    const mid = (a) => of.reduce((t, q) => t + q[a], 0) / of.length;
    const at = { x: mid('x'), z: mid('z') };
    of = all.filter((q) => Math.hypot(q.x - at.x, q.z - at.z) < G.near);
    if (!best || of.length > best.of.length) best = { of };
  }
  const one = best && best.of.length >= need(all.length) ? best.of : [];
  const mid = (a) => one.reduce((t, q) => t + q[a], 0) / one.length;
  return [...(one.length ? [{ ids: one.map((q) => q.id), x: mid('x'), z: mid('z'), thick: 1 }] : []), ...all.filter((q) => !one.includes(q)).map((q) => ({ ids: [q.id], x: q.x, z: q.z, thick: 0 }))];
}
// A Chaperone of his: he's looking after her as much as she's looking after him, along the same line. So there's only his own eye gets through it
export const tied = (V, f) => f.kind === CHAPERONE && Boolean(f.ward) && f.ward === V.boss?.id && !f.ally;

// Where they stand: on the middle tier, each in between the bubbles and not far off one. [x, z]
export const POSTS = [[7.5, 33.9], [-7.5, 33.9], [-10.2, 45.2], [0, 40.6]];
const across = (b, x, z) => Math.abs(x * Math.cos(b.a) - z * Math.sin(b.a)); // m to one side of it
const along = (b, x, z) => x * -Math.sin(b.a) + z * -Math.cos(b.a);

// It's stopped: this is where they are. [a: which way, thick]
export function lock(world, V, L, i, up) {
  const h = world.horde;
  L.beams = looks(up.map((p) => ({ id: p.id, x: p.m.x, z: p.m.z }))).map((o) => ({ a: Math.atan2(-(o.x - h.x[i]), -(o.z - h.z[i])), thick: o.thick, n: o.ids.length }));
  (L.lit = new Set()), (L.sore = {});
  say(world, 'gaze', { id: L.id, long: G.lock, b: L.beams.map((b) => [Math.round(b.a * 1000) / 1000, b.thick ? b.n : 0]) });
}
// And it's burning
export function burn(world, V, L, i, dt, up) {
  const h = world.horde;
  const at = [h.x[i], h.z[i]];
  const eye = (b) => [at[0] - Math.sin(b.a) * 0.6, h.y[i] + 5.5, at[1] - Math.cos(b.a) * 0.6];
  const on = (b, x, z, more = 0) => { const [u, v] = [x - at[0], z - at[1]]; const d = along(b, u, v); return d > 0.5 && d < G.far && across(b, u, v) < (b.thick ? G.thick : G.thin).wide + more; };
  for (const p of up) {
    // (not twice over, if there are two of them on you: whichever's worse)
    let dps = 0;
    for (const b of L.beams) { const k = (b.thick ? G.thick : G.thin).dps; if (k > dps && on(b, p.m.x, p.m.z, 0.35) && clearLine(...eye(b), p.m.x, p.m.y + 1.1, p.m.z) && !domeOver(V, p.m.x, p.m.y + 1, p.m.z)) dps = k; }
    if (!dps) continue;
    L.sore[p.id] = (L.sore[p.id] ?? 0) + dps * dt;
    if (L.sore[p.id] >= 5) ouch(world, p, Math.floor(L.sore[p.id]), at[0], at[1], true), (L.sore[p.id] = 0);
  }
  for (const b of L.beams) {
    if (!b.thick) continue;
    // (any bubble it touches)
    for (const f of V.orbs ?? []) if (f.dome > 0 && on(b, f.at[0], f.at[2], f.R * 0.8)) burst(world, f, true);
    // (his Chaperones: that's the end of her; and whoever else is his)
    for (const f of [...V.f.all.values()]) {
      if (f.kind === WATCHER || f.kind === SINGER) continue;
      const n = slot(h, f.id);
      if (n < 0 || !on(b, h.x[n], h.z[n], 0.5) || L.lit.has(f.id)) continue;
      if (tied(V, f)) { L.lit.add(f.id), say(world, 'undone', { id: f.id }), damageHotdog(h, n, 1e6, at[0], at[1], 0, 0, world.events, null, 'gaze', world.time); continue; }
      if (f.kind !== CHAPERONE && clearLine(...eye(b), h.x[n], h.y[n] + 1.1, h.z[n])) damageHotdog(h, n, G.them * dt, at[0], at[1], 0, 0, world.events, null, 'boom', world.time);
    }
    for (let n = 0; n < h.used; n++) if (h.on[n] && !V.f.all.has(h.id[n]) && h.id[n] !== L.id && on(b, h.x[n], h.z[n], 0.4) && clearLine(...eye(b), h.x[n], h.y[n] + 0.8, h.z[n])) damageHotdog(h, n, G.them * dt, at[0], at[1], 0, 0, world.events, null, 'boom', world.time);
  }
}
// It's out. Whatever you were behind, if it was a joined one, was good for one of those
export function out(world, V, L, i) {
  const h = world.horde;
  for (const b of L.beams ?? []) if (b.thick) BURNS.forEach(([x0, x1, z0, z1], n) => {
    if (!world.gates[BURN_GATES[n]]) return;
    const [x, z] = [(x0 + x1) / 2 - h.x[i], Z((z0 + z1) / 2) - h.z[i]];
    const half = Math.abs(((x1 - x0) / 2) * Math.cos(b.a)) + Math.abs(((z1 - z0) / 2) * Math.sin(b.a));
    if (along(b, x, z) > 0 && across(b, x, z) < half + G.thick.wide * 0.6) (world.gates[BURN_GATES[n]] = 0), say(world, 'smash', { n: 100 + n, id: L.id });
  });
}
// Where to stand so that it goes through her, and not through a bubble: [x, y, z]. For whoever's only pretending to be somebody
export function aimAt(world, V, L, f) {
  const h = world.horde;
  const [i, n] = [slot(h, L.id), slot(h, f.id)];
  if (i < 0 || n < 0) return null;
  const a = Math.atan2(-(h.x[n] - h.x[i]), -(h.z[n] - h.z[i]));
  const d = Math.hypot(h.x[n] - h.x[i], h.z[n] - h.z[i]);
  for (const k of [d - 3.4, d + 3.2, d - 5, d + 5]) {
    const [x, z] = [h.x[i] - Math.sin(a) * k, h.z[i] - Math.cos(a) * k];
    const y = groundUnder(x, z, h.y[n] + 1);
    if (Math.abs(y - h.y[n]) < 0.4 && z > Z(TIERS[1][3] - 0.8) && z < Z(TIERS[1][2] + 1) && !domeOver(V, x, y + 0.6, z)) return [x, y, z];
  }
  return null;
}
