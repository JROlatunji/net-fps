// The last fight as a shooting battle (the Groom, Dec 28): everybody's got armour and a gun of their own for it, off the end of the jumps. **There's got to be a coherent way from finishing the
// jumps to turning into that (his: “but don't make that yet. For now Characters just transform”).** ?guns=0 is how it was, with bottles.
// Whose is which, how many it holds, how fast it goes and how long it takes to load are the other agent's Wedding Arsenal's (arsenal.js; `ARMS` is its list, in its order). What a shot does,
// and how many of the crowd there are, is Claude's, NOT approved. The attack button fires, for as long as you hold it; R loads it, and it loads itself when it's empty. No specials with it.
// The host's side, no three.js: gunfire.js draws what goes past, sidearm.js what's in your hands.
import { CLIMBING, KINDS, KNEELER, damageHotdog } from './horde.js';
import { rayWall } from './geo.js';

export const GUNS = !/[?&]guns=0/.test(globalThis.location?.search ?? '');
export const DRESSING = 6.3; // s that the transformation takes (ceremony.js), in place of nearly.js
// holds: shots; rate: a second, while it's going; burst: how many it goes off for at a press; pellets: at once; reload: s; colours: main, second, pale, metal, light
export const ARMS = [
  { who: 'groom', name: "Royal Vows", holds: 42, rate: 9, burst: 1, pellets: 1, reload: 1.86, colours: [0x552393, 0x7338bc, 0x99a7c8, 0xf1ad32, 0xcd72ff] },
  { who: 'bestman', name: "The Toast", holds: 30, rate: 13, burst: 3, pellets: 1, reload: 1.59, colours: [0x301321, 0xc1790c, 0xffd685, 0xfbb62a, 0xffab31] },
  { who: 'manager', name: "First Dance", holds: 18, rate: 4, burst: 1, pellets: 1, reload: 2.06, colours: [0x182949, 0x284c82, 0xe5d9ac, 0xe9b550, 0x5ddcff] },
  { who: 'crasher', name: "Uninvited", holds: 8, rate: 2, burst: 1, pellets: 5, reload: 2.12, colours: [0x40202a, 0x5a2021, 0xd7bf91, 0xefd7b4, 0xef6656] },
  { who: 'caterer', name: "À la Flamme", holds: 48, rate: 12, burst: 1, pellets: 1, reload: 1.71, colours: [0x241b28, 0x80361b, 0x635363, 0xf37b29, 0xff6e15] },
  { who: 'ex', name: "Parting Gift", holds: 24, rate: 15, burst: 2, pellets: 1, reload: 1.38, colours: [0x22162a, 0x47364e, 0x989aae, 0xdb4152, 0xff2436] },
  { who: 'ring', name: "Perfect Orbit", holds: 36, rate: 16, burst: 3, pellets: 1, reload: 1.56, colours: [0x091a48, 0x183988, 0x7fd9fb, 0xcec3aa, 0x25caff] },
  { who: 'bartender', name: "Last Call", holds: 6, rate: 2.6, burst: 1, pellets: 1, reload: 2.21, colours: [0x3a1e21, 0x784133, 0x936047, 0xe9b775, 0xff7942] },
  { who: 'photo', name: "Long Exposure", holds: 7, rate: 1.6, burst: 1, pellets: 1, reload: 2.08, colours: [0x241236, 0x4b3060, 0xe4dbbb, 0xffd182, 0xe598ff] },
  { who: 'dj', name: "Floor Filler", holds: 54, rate: 14, burst: 1, pellets: 1, reload: 1.48, colours: [0x063043, 0x087881, 0xddb569, 0xfac858, 0x1effcc] },
  { who: 'mother', name: "Objection", holds: 9, rate: 2.8, burst: 1, pellets: 7, reload: 1.97, colours: [0x261538, 0x633f9b, 0xb9aaf9, 0xe35491, 0xff48ab] },
  { who: 'maid', name: "Silk Oath", holds: 33, rate: 12, burst: 3, pellets: 1, reload: 1.63, colours: [0x8a6f99, 0xd4bccf, 0xffeacc, 0xf3b13c, 0xf6bafe] },
  { who: 'mother', name: "Home Fire", holds: 12, rate: 3, burst: 1, pellets: 1, reload: 1.99, colours: [0x370d19, 0x8d1521, 0xedbf89, 0xf3864a, 0xff4c1c] },
  { who: 'flower', name: "Winter Bouquet", holds: 40, rate: 10, burst: 1, pellets: 1, reload: 1.72, colours: [0x302251, 0x59498a, 0xe5edf9, 0xd6c2f2, 0x9edfff] },
];
// (the Mother of the Groom's is the second of hers. The first, for her rage, isn't used: no specials in here, his. It's left in so that everybody's number's still the one arsenal.js goes by)
export const gunOf = (role) => ARMS.findLastIndex((a) => a.who === role) + 1;
export const G = {
  hp: [34, 100, 50], boss: 75, range: 44, pad: 0.24, fan: 0.07, gap: 0.29, // what one does to the crowd: quick guns', slow ones', each of a lot of pellets; to the three, a second; m; m wider than they are; rad; s between bursts
  knock: 0.12, stagger: 1.6,
  // the crowd: knelt there when you come in, and m in from the way in the first of them are; at once; s between a few more, and how many that is; all but `close` of them keep `room` m back
  crowd: { pray: 24, from: 16, most: (n) => 14 + 3 * n, every: 1.2, some: 3, room: 4.8, close: 1 },
};
const EYE = 1.6;
const r2 = (v) => Math.round(v * 100) / 100;
// What each does to one of the three, so that they're all as good against them
const heavy = (a) => (G.boss * (a.burst > 1 ? ((a.burst - 1) / a.rate + G.gap) / a.burst : 1 / a.rate)) / a.pellets;

// The attack button, and R (combat.js stepCombat)
export function stepGun(world, p, input) {
  const { c } = p;
  const a = ARMS[c.gun - 1];
  c.am ??= a.holds;
  const load = () => { if (c.am < a.holds && !(c.rl > 0)) (c.rl = a.reload), (c.left = 0), world.events.push({ k: 'deck', what: 'load', p: p.id }); };
  if (input.sw !== c.swSeen) (c.swSeen = input.sw), load();
  c.gunT = Math.max(-input.dt, (c.gunT ?? 0) - input.dt);
  if (c.rl > 0) {
    if ((c.rl -= input.dt) <= 0) (c.rl = 0), (c.am = a.holds);
    return;
  }
  if (!(input.atk || c.left > 0) || c.gunT > 0) return;
  if (!c.am) return load();
  if (!(c.left > 0)) c.left = a.burst;
  c.left--, c.am--;
  c.gunT += a.burst > 1 && !c.left ? G.gap : 1 / a.rate;
  c.shots = ((c.shots ?? 0) + 1) % 100000;
  const { m } = p;
  const h = world.horde;
  const o = [m.x, m.y + EYE, m.z];
  const to = [];
  for (let n = 0; n < a.pellets; n++) {
    const yaw = input.yaw + (n ? Math.sin(n * 4) * G.fan : 0);
    const pitch = input.pitch + (n ? Math.cos(n * 4) * G.fan * 0.7 : 0);
    const d = [-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
    const wall = rayWall(...o, ...d, G.range);
    const hit = aimed(h, o, d, wall);
    const t = hit ? hit.t : wall;
    let what = wall < G.range ? 0 : -1;
    let id = 0;
    if (hit) {
      id = h.id[hit.i];
      const dmg = KINDS[h.kind[hit.i]].hp > 500 ? heavy(a) : G.hp[a.pellets > 1 ? 2 : a.rate < 5 ? 1 : 0];
      const dead = damageHotdog(h, hit.i, dmg, m.x, m.z, G.stagger, G.knock, world.events, p.id, 'gun', world.time);
      if (dead) c.kills++, world.kills++;
      what = dead ? 2 : 1;
    }
    to.push([...o.map((v, i) => r2(v + d[i] * t)), what, id]);
  }
  world.events.push({ k: 'deck', what: 'shot', p: p.id, g: c.gun, from: [r2(o[0]), r2(o[1] - 0.25), r2(o[2])], to });
}
// For the snapshot: whose, how many it's fired, how many are left, and how far through loading it is
export const packGun = (c) => (c.gun ? { gun: c.gun, shots: c.shots ?? 0, am: c.am ?? ARMS[c.gun - 1].holds, ...(c.rl > 0 ? { rl: Math.round((1 - c.rl / ARMS[c.gun - 1].reload) * 1000) / 1000 } : {}) } : {});
// The rest of the crowd keeps back while a couple of them have a go at you, so you can always see what you're shooting at
export function keepBack(world, dt) {
  const h = world.horde;
  for (const p of world.players.values()) {
    const near = [];
    for (let i = 0; i < h.used; i++) if (h.on[i] && h.kind[i] === KNEELER && h.state[i] !== CLIMBING) { const d = Math.hypot(h.x[i] - p.m.x, h.z[i] - p.m.z); if (d < G.crowd.room) near.push([d, i]); }
    near.sort((a, b) => a[0] - b[0]);
    for (const [d, i] of near.slice(G.crowd.close)) { const k = (6.4 * dt * Math.min(1, (G.crowd.room - d) * 3)) / Math.max(0.1, d); (h.x[i] += (h.x[i] - p.m.x) * k), (h.z[i] += (h.z[i] - p.m.z) * k); }
  }
}
// The nearest of them along it, each a bit wider than it is (on a phone, mostly)
function aimed(h, [ox, oy, oz], [dx, dy, dz], range) {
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
    if (y > h.y[i] - 0.3 && y < h.y[i] + k.height + 0.3) best = { i, t };
  }
  return best;
}
