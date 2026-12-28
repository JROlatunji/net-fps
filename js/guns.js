// The last fight as a shooting battle (the Groom, Dec 28). For whoever's playing Jamal, for now: the transformation's in place of the scene after the jumps (his: “replace the cut scene”; the
// story's his to put back), and then he's got his rifle. Nobody playing him, and it's all as it was. ?guns=0 is as it was, too. The attack button fires, for as long as you hold it; your
// special's as it was, and hits fill it up. There are a lot more of the crowd to shoot at, and two shots does for one. The host's side, no three.js: decksview.js draws what goes past,
// sidearm.js what's in your hands. Every number's Claude's, NOT approved.
import { CLIMBING, KINDS, KNEELER, damageHotdog } from './horde.js';
import { rayWall } from './geo.js';
import { charge } from './party.js';

export const GUNS = !/[?&]guns=0/.test(globalThis.location?.search ?? '');
export const DRESSING = 9.2; // s that his transformation takes (ceremony.js), straight after nearly.js
export const gunOf = (role) => (role === 'groom' ? 1 : 0);
export const G = {
  every: 0.24, dmg: 50, boss: 17, range: 44, spread: 0.007, pad: 0.24, knock: 0.12, stagger: 2, fizz: 0.25, // s; health, and off the three; m; rad; m wider than they are; m; s; of a special, for each hit
  // the crowd: knelt there when you come in, and m in from the way in the first of them are; at once; s between a few more, and how many that is
  crowd: { pray: 24, from: 16, most: (n) => 14 + 3 * n, every: 1.2, some: 3, room: 4.8, close: 1 },
};
const EYE = 1.6;
const r2 = (v) => Math.round(v * 100) / 100;

// The attack button (combat.js stepCombat). ready: nothing else under way (a special)
export function stepGun(world, p, input, ready) {
  const { c } = p;
  c.gunT = Math.max(-input.dt, (c.gunT ?? 0) - input.dt);
  if (!ready || !input.atk || c.gunT > 0) return;
  c.gunT += G.every;
  const { m } = p;
  const h = world.horde;
  const yaw = input.yaw + (world.rand() - 0.5) * 2 * G.spread;
  const pitch = input.pitch + (world.rand() - 0.5) * 2 * G.spread;
  const d = [-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
  const o = [m.x, m.y + EYE, m.z];
  const wall = rayWall(...o, ...d, G.range);
  const hit = aimed(h, o, d, wall);
  const t = hit ? hit.t : wall;
  c.shots = ((c.shots ?? 0) + 1) % 100000;
  const dmg = hit && KINDS[h.kind[hit.i]].hp > 500 ? G.boss : G.dmg;
  const dead = hit && h.hp[hit.i] <= dmg;
  world.events.push({ k: 'deck', what: 'shot', p: p.id, from: [r2(o[0]), r2(o[1] - 0.25), r2(o[2])], ...(hit ? { id: h.id[hit.i] } : {}), to: o.map((v, i) => r2(v + d[i] * t)), hit: hit ? (dead ? 2 : 1) : wall < G.range ? 0 : -1 });
  if (!hit) return;
  const was = h.hp[hit.i];
  if (damageHotdog(h, hit.i, dmg, m.x, m.z, G.stagger, G.knock, world.events, p.id, 'gun', world.time)) c.kills++, world.kills++;
  if (h.on[hit.i] && h.hp[hit.i] >= was) return;
  if (!c.role || c.rage > 0) return;
  const { min, max } = charge(c.role);
  const full = c.fizz >= min;
  // (a whole one at a time)
  if ((c.gunFizz = (c.gunFizz ?? 0) + G.fizz) < 1) return;
  c.gunFizz -= 1, (c.fizz = Math.min(max, c.fizz + 1));
  if (!full && c.fizz >= min) world.events.push({ k: 'fizzready', p: p.id });
}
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
