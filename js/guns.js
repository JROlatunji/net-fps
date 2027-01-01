// The last fight as a shooting battle (the Groom, Dec 28): everybody's got armour and a gun of their own for it, off the end of the jumps. (How you get from the jumps to that: ambush.js.) ?guns=0 is how it was, with bottles.
// Whose is which, how many it holds, how fast it goes and how long it takes to load are the other agent's Wedding Arsenal's (arsenal.js; `ARMS` is its list, in its order). What a shot does,
// and how many of the crowd there are, is Claude's, NOT approved. The attack button fires, for as long as you hold it; R loads it, and it loads itself when it's empty; it comes up to your eye while you're firing; F's the gauntlet. No specials.
// The host's side, no three.js: gunfire.js draws what goes past, sidearm.js what's in your hands.
import { CLIMBING, KINDS, KNEELER, damageHotdog } from './horde.js';
import { flying } from './feral.js';
import { rayWall } from './geo.js';
import { ELEMENT, element, footOf, lidded, lightOf, shield, tallOf } from './foes.js'; // (the last fight as a gunfight: what stops a shot, where their light is, and what three of the guns do)

export const GUNS = !/[?&]guns=0/.test(globalThis.location?.search ?? '');
export const ARMING = 6; // s of it, at the end, that what you were carrying takes to turn into your gun (arming.js)
export const DRESSING = 6.3 + ARMING; // s that the transformation takes (ceremony.js), in place of nearly.js
// type: what sort of gun, by their list; holds: shots; rate: a second, while it's going; burst: how many it goes off for at a press; pellets: at once; reload: s; colours: main, second, pale, metal, light
export const ARMS = [
  { who: 'groom', name: "Royal Vows", type: "Auto rifle", holds: 42, rate: 9, burst: 1, pellets: 1, reload: 1.86, colours: [0x552393, 0x7338bc, 0x99a7c8, 0xf1ad32, 0xcd72ff] },
  { who: 'bestman', name: "The Toast", type: "Pulse rifle", holds: 30, rate: 13, burst: 3, pellets: 1, reload: 1.59, colours: [0x301321, 0xc1790c, 0xffd685, 0xfbb62a, 0xffab31] },
  { who: 'manager', name: "First Dance", type: "Heavy rifle", holds: 18, rate: 4, burst: 1, pellets: 1, reload: 2.06, colours: [0x182949, 0x284c82, 0xe5d9ac, 0xe9b550, 0x5ddcff] },
  { who: 'crasher', name: "Uninvited", type: "Scattergun", holds: 8, rate: 2, burst: 1, pellets: 5, reload: 2.12, colours: [0x40202a, 0x5a2021, 0xd7bf91, 0xefd7b4, 0xef6656] },
  { who: 'caterer', name: "À la Flamme", type: "Auto rifle", holds: 48, rate: 12, burst: 1, pellets: 1, reload: 1.71, colours: [0x241b28, 0x80361b, 0x635363, 0xf37b29, 0xff6e15] },
  { who: 'ex', name: "Parting Gift", type: "Burst carbine", holds: 24, rate: 15, burst: 2, pellets: 1, reload: 1.38, colours: [0x22162a, 0x47364e, 0x989aae, 0xdb4152, 0xff2436] },
  { who: 'ring', name: "Sting Operation", type: "Pulse rifle", holds: 36, rate: 16, burst: 3, pellets: 1, reload: 1.56, colours: [0x1e1e27, 0x2f5f2c, 0xd8f0ff, 0xb9c8d8, 0x4dbcff] },
  { who: 'bartender', name: "Last Call", type: "Hand cannon", holds: 6, rate: 2.6, burst: 1, pellets: 1, reload: 2.21, colours: [0x3a1e21, 0x784133, 0x936047, 0xe9b775, 0xff7942] },
  { who: 'photo', name: "Long Exposure", type: "Precision rifle", holds: 7, rate: 1.6, burst: 1, pellets: 1, reload: 2.08, colours: [0x241236, 0x4b3060, 0xe4dbbb, 0xffd182, 0xe598ff] },
  { who: 'dj', name: "Floor Filler", type: "Auto rifle", holds: 54, rate: 14, burst: 1, pellets: 1, reload: 1.48, colours: [0x063043, 0x087881, 0xddb569, 0xfac858, 0x1effcc] },
  { who: 'mother', name: "Objection", type: "Scattergun", holds: 9, rate: 2.8, burst: 1, pellets: 7, reload: 1.97, colours: [0x261538, 0x633f9b, 0xb9aaf9, 0xe35491, 0xff48ab] },
  { who: 'maid', name: "Silk Oath", type: "Pulse rifle", holds: 33, rate: 12, burst: 3, pellets: 1, reload: 1.63, colours: [0x8a6f99, 0xd4bccf, 0xffeacc, 0xf3b13c, 0xf6bafe] },
  { who: 'mother', name: "Home Fire", type: "Lever rifle", holds: 12, rate: 3, burst: 1, pellets: 1, reload: 1.99, colours: [0x370d19, 0x8d1521, 0xedbf89, 0xf3864a, 0xff4c1c] },
  { who: 'flower', name: "Winter Bouquet", type: "Auto rifle", holds: 40, rate: 10, burst: 1, pellets: 1, reload: 1.72, colours: [0x302251, 0x59498a, 0xe5edf9, 0xd6c2f2, 0x9edfff] },
];
// (the Mother of the Groom's is the second of hers. The first, for her rage, isn't used: no specials in here, his. It's left in so that everybody's number's still the one arsenal.js goes by)
export const gunOf = (role) => ARMS.findLastIndex((a) => a.who === role) + 1;
// Shots: hp: what one does to the crowd: a quick gun's, a slow one's, each of a lot of pellets; crit: times that, in the face; boss: to the three, a second; m; m wider than they are; s between bursts
export const G = {
  hp: [34, 100, 50], crit: 1.65, face: 0.3, boss: 75, range: 44, pad: 0.24, gap: 0.29, knock: 0.12, stagger: 1.6,
  reel: 0.8, // (s one of the crowd's stopped for: not long)
  lower: 1.1, // s after your last shot till it's back at your hip
  // the crowd: knelt there when you come in, and m in from the way in the first of them are; at once; s between a few more, and how many that is. What they do to you: feral.js
  crowd: { pray: 24, from: 16, most: (n) => 16 + 4 * n, every: 1, some: 4 },
};
// The gauntlet (F): a palm, an arc, and a nova. When each lands and how soon you can go on to the next, how far it reaches, how wide, and how many of them: the other agent's (arsenal/combat.js)
export const M = { again: 0.73, chain: 1.68, lands: 0.217, busy: 0.7, reach: [6, 6.6, 8], wide: [1.94, 3.24, 99], most: [3, 6, 13], dmg: [140, 180, 220], boss: [60, 75, 110], knock: 2.2, stagger: 1.8 };
export const KNEELER_AT = KNEELER;
const EYE = 1.6;
const r2 = (v) => Math.round(v * 100) / 100;
// What each does to one of the three, so that they're all as good against them
const heavy = (a) => (G.boss * (a.burst > 1 ? ((a.burst - 1) / a.rate + G.gap) / a.burst : 1 / a.rate)) / a.pellets;

// The attack button, R and F: what goes off, and when. c: how it stands (am: left in it; rl: s of loading to go; left: of this burst; ca: s since your last strike; co: which that was). It's
// the host's, and your own screen's too, so that you don't wait for the host to hear your own gun (sidearm.js). Gives what's happened: 'shot', 'load', 'cast', 'land'
export function stepTrigger(c, input) {
  const { dt } = input;
  const a = ARMS[c.gun - 1];
  const out = [];
  // (a different gun's a full one)
  if (c.gunWas !== c.gun) { if (c.gunWas) (c.am = a.holds), (c.rl = c.left = 0); c.gunWas = c.gun; }
  (c.am ??= a.holds), (c.mlSeen ??= input.ml), (c.swSeen ??= input.sw);
  c.ca = Math.min(9, (c.ca ?? 9) + dt);
  const load = () => { if (c.am < a.holds && !(c.rl > 0)) (c.rl = a.reload), (c.left = 0), out.push('load'); };
  // (a strike stops the rest of a burst, and gets you out of loading: that's lost, and there's only what was left in it. The Groom, Jan 1)
  if (input.ml !== c.mlSeen) {
    c.mlSeen = input.ml;
    if (c.ca >= M.again) (c.rl = 0), (c.co = c.ca < M.chain ? ((c.co ?? 0) + 1) % 3 : 0), (c.ca = 0), (c.landed = false), (c.left = 0), out.push('cast');
  }
  if (!c.landed && c.ca >= M.lands && c.ca < M.busy) (c.landed = true), out.push('land');
  const busy = c.ca < M.busy;
  if (input.sw !== c.swSeen) (c.swSeen = input.sw), busy || load();
  // (it comes up when you fire, and goes back down once you haven't for a bit: his, Dec 28)
  c.up = c.rl > 0 || busy ? 0 : input.atk || c.left > 0 ? G.lower : Math.max(0, (c.up ?? 0) - dt);
  c.fo = c.up > 0 ? 1 : 0;
  c.gunT = Math.max(-dt, (c.gunT ?? 0) - dt);
  if (c.rl > 0) {
    if ((c.rl -= dt) <= 0) (c.rl = 0), (c.am = a.holds);
    return out;
  }
  if (busy || !(input.atk || c.left > 0) || c.gunT > 0) return out;
  if (!c.am) return load(), out;
  if (!(c.left > 0)) c.left = a.burst;
  c.left--, c.am--;
  c.gunT += a.burst > 1 && !c.left ? G.gap : 1 / a.rate;
  out.push('shot');
  return out;
}
// Which way each pellet goes: [yaw, pitch] off where you're looking (combat.js there has it across the screen)
export const fan = (n, fo) => { const k = 0.637 * (0.042 + 0.016 * (n % 3)) * (fo ? 0.54 : 1); return n ? [-Math.sin(n * 2.4) * k, Math.cos(n * 2.4) * k] : [0, 0]; };
export const along = (yaw, pitch) => [-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
// Where one of the cult's face is, on its hands and feet
export const faceOf = (x, y, z, yaw) => [x - Math.sin(yaw) * 0.62, y + 1.07, z - Math.cos(yaw) * 0.62];

// Every step of yours (combat.js stepCombat)
export function stepGun(world, p, input) {
  const { c } = p;
  for (const what of stepTrigger(c, input)) {
    if (what === 'shot') shoot(world, p, input);
    else if (what === 'land') strike(world, p, input);
    else world.events.push({ k: 'deck', what, p: p.id, ...(what === 'cast' ? { n: c.co, g: c.gun } : {}) });
  }
}
function shoot(world, p, input) {
  const { c, m } = p;
  const a = ARMS[c.gun - 1];
  const h = world.horde;
  c.shots = ((c.shots ?? 0) + 1) % 100000;
  const o = [m.x, m.y + EYE, m.z];
  const to = [];
  for (let n = 0; n < a.pellets; n++) {
    const [y, u] = fan(n, c.fo);
    const d = along(input.yaw + y, input.pitch + u);
    const V = world.dir.dk?.f ? world.dir.dk : null;
    let wall = rayWall(...o, ...d, V ? 80 : G.range);
    const stop = V && shield(V, h, o, d, wall);
    if (stop) wall = stop.t;
    let hit = aimed(h, o, d, wall, V);
    // (they're wider than the lid's in front of them: it's where the middle of them is that counts)
    if (stop && hit && hit.mid > stop.t) hit = null;
    const t = hit ? hit.t : wall;
    const at = o.map((v, i) => r2(v + d[i] * t));
    if (!hit) { to.push([...at, stop ? 3 : wall < G.range ? 0 : -1, stop?.id ?? 0]); continue; }
    const { i } = hit;
    const id = h.id[i];
    const eye = V && lightOf(V, h, i);
    const crit = eye ? offRay(o, d, eye) < eye[3] + (a.pellets > 1 ? 0.12 : 0) : h.kind[i] === KNEELER && offRay(o, d, faceOf(h.x[i], h.y[i], h.z[i], h.yaw[i])) < G.face;
    const dmg = KINDS[h.kind[i]].hp > 500 ? heavy(a) : G.hp[a.pellets > 1 ? 2 : a.rate < 5 ? 1 : 0] * (crit ? G.crit : 1);
    // (once it's leapt there's no stopping it, short of killing it)
    const [halt, shove] = h.kind[i] !== KNEELER ? [G.stagger, G.knock] : flying(h, id) ? [0, 0] : [G.reel, G.knock];
    const what = V && ELEMENT[a.who];
    if (V) V.f.last = { by: p.id, crit, gun: what };
    // (killed by its light, with one of those: it happens to it. Mustard, and it's not dead at all: it's yours)
    if (what && crit && dmg >= h.hp[i] && !(V.f.all.get(id)?.shell > 0) && KINDS[h.kind[i]].hp < 500 && element(world, V, i, p.id, what)) { to.push([...at, 2, id, Math.round(dmg), 1]); c.kills++, world.kills++; continue; }
    if (V) V.f.nope = 0;
    const dead = damageHotdog(h, i, dmg, m.x, m.z, halt, shove, world.events, p.id, 'gun', world.time);
    if (dead) c.kills++, world.kills++;
    // (none of it got through: somebody's shielding it. So it says so, and not how much it would have been: the Groom, Jan 1)
    to.push([...at, dead ? 2 : 1, id, V?.f.nope === id ? NOPE : Math.round(dmg), crit ? 1 : 0]);
  }
  world.events.push({ k: 'deck', what: 'shot', p: p.id, g: c.gun, am: c.am, b: c.left, from: [r2(o[0]), r2(o[1] - 0.25), r2(o[2])], to });
}
// It lands: the nearest few of them in front of you, once each, and nothing through a wall
function strike(world, p, input) {
  const { c, m } = p;
  const h = world.horde;
  const o = [m.x, m.y + EYE, m.z];
  const d = along(input.yaw, input.pitch);
  const near = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING || h.side[i]) continue;
    const K = KINDS[h.kind[i]];
    const V = world.dir.dk?.f ? world.dir.dk : null;
    const at = V ? lightOf(V, h, i)?.slice(0, 3) ?? [h.x[i], h.y[i] + 1.2, h.z[i]] : h.kind[i] === KNEELER ? faceOf(h.x[i], h.y[i], h.z[i], h.yaw[i]) : [h.x[i], h.y[i] + Math.min(1.4, K.height * 0.6), h.z[i]];
    const v = at.map((q, k) => q - o[k]);
    const far = Math.hypot(...v) - Math.max(0, K.radius - 0.42);
    if (far > M.reach[c.co]) continue;
    const ahead = v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
    if (c.co < 2 && (ahead < -0.4 || offRay(o, d, at) > M.wide[c.co] + Math.max(0, K.radius - 0.42))) continue;
    const l = Math.max(0.01, Math.hypot(...v));
    if (rayWall(...o, ...v.map((q) => q / l), l) < l - 0.3) continue;
    const lid = V && shield(V, h, o, v.map((q) => q / l), l);
    if (lid?.what === 'dome') continue;
    near.push([far, i, at, V && (lid?.what === 'lid' || lidded(V, h, i, m.x, m.z))]);
  }
  const V = world.dir.dk?.f ? world.dir.dk : null;
  const to = [];
  for (const [, i, at, lid] of near.sort((a, b) => a[0] - b[0]).slice(0, M.most[c.co])) {
    const id = h.id[i];
    // (it's got a lid in front of it: that's all you've hit)
    if (lid) { to.push([r2((at[0] + m.x) / 2), r2(at[1]), r2((at[2] + m.z) / 2), 3, id, 0]); continue; }
    const dmg = KINDS[h.kind[i]].hp > 500 ? M.boss[c.co] : M.dmg[c.co];
    if (V) V.f.nope = 0;
    const dead = damageHotdog(h, i, dmg, m.x, m.z, M.stagger, M.knock, world.events, p.id, 'cast', world.time);
    if (dead) c.kills++, world.kills++;
    to.push([...at.map(r2), dead ? 2 : 1, id, V?.f.nope === id ? NOPE : dmg]);
  }
  world.events.push({ k: 'deck', what: 'blast', p: p.id, g: c.gun, n: c.co, to });
}
function offRay(o, d, at) {
  const v = at.map((q, k) => q - o[k]);
  const t = Math.max(0, v[0] * d[0] + v[1] * d[1] + v[2] * d[2]);
  return Math.hypot(v[0] - d[0] * t, v[1] - d[1] * t, v[2] - d[2] * t);
}
export const NOPE = -1; // in place of how much: it can't be hurt, as it is (gunfire.js says “invulnerable”)
// For the snapshot: whose, how many it's fired, how many are left, how far through loading it is, s since a strike and which, and if you're looking down it
export const packGun = (c) => (c.gun ? { gun: c.gun, shots: c.shots ?? 0, am: c.am ?? ARMS[c.gun - 1].holds, ...(c.rl > 0 ? { rl: Math.round((1 - c.rl / ARMS[c.gun - 1].reload) * 1000) / 1000 } : {}), ...(c.ca < 1.7 ? { ca: Math.round(c.ca * 1000) / 1000, co: c.co } : {}), ...(c.fo ? { fo: 1 } : {}) } : {});
// The nearest of them along it, each a bit wider than it is (on a phone, mostly)
function aimed(h, [ox, oy, oz], [dx, dy, dz], range, V = null) {
  const flat = Math.max(1e-6, dx * dx + dz * dz);
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING || h.side[i]) continue;
    const k = KINDS[h.kind[i]];
    const r = k.radius + G.pad;
    const [cx, cz] = [h.x[i] - ox, h.z[i] - oz];
    const mid = (cx * dx + cz * dz) / flat;
    const off = Math.hypot(cx - dx * mid, cz - dz * mid);
    if (mid < 0 || off > r) continue;
    const t = Math.max(0, mid - Math.sqrt((r * r - off * off) / flat));
    if (t > range || (best && t > best.t)) continue;
    const y = oy + dy * t;
    if (y > h.y[i] - 0.3 + (V ? footOf(h, i) : 0) && y < h.y[i] + (V ? tallOf(V, h, i) : k.height) + 0.3) best = { i, t, mid };
  }
  return best;
}
