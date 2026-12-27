// Level 3's guns (the Groom, Dec 27: “giving characters plasma auto rifles and pulse rifles”, on level 3 only and not on the jumps). On the decks, from the room before the first of
// them to the altar, everybody's bottle is put away and they've got a rifle: the attack button fires it. Specials (R) are as they were, and hits fill them up as hits always have.
//   The plasma auto rifle: hold to fire. Quick, a bit wild, and it falls off with distance. For the crowd, up close.
//   The pulse rifle: a press fires three, close together. Steady, and as hard at forty metres as at four. For the Choir on the ledges, and the Watchers.
// Who has which goes by who you are: the ones who'd be in the thick of it get the auto rifle, the rest the pulse rifle. Every number, and who has which, is Claude's, NOT approved.
// The host's side, no three.js: decksview.js draws what goes past, rifleview.js what's in your hands.
import { KINDS, CLIMBING, damageHotdog } from './horde.js';
import { rayWall } from './geo.js';
import { charge } from './party.js';

export const AUTO = 1;
export const PULSE = 2;
// (Dec 27, when he'd played it: “the gunplay is dogshit”. So they hit harder: the crowd goes down in four from the auto rifle, or one burst from the pulse rifle, as the bottle took two swings;
// a hit high up, in the head, does half again; and each hit knocks them back, so you can see it land)
export const RIFLE = {
  [AUTO]: { cause: 'spray', every: 0.1, dmg: 26, range: 30, far: 0.7, spread: 0.028, pad: 0.3, knock: 0.35, stagger: 0.09, fizz: 0.12 },
  [PULSE]: { cause: 'cork', every: 0.42, burst: 3, gap: 0.06, dmg: 36, range: 50, far: 1, spread: 0.006, pad: 0.22, knock: 0.7, stagger: 0.28, fizz: 0.26 },
};
export const HEAD = { from: 0.78, by: 1.5 }; // (how far up them it has to be, and how much more it does)
const PULSED = new Set(['maid', 'flower', 'ring', 'photo', 'dj', 'ex']);
export const gunOf = (role) => (PULSED.has(role) ? PULSE : AUTO);
const EYE = 1.6;
const r2 = (v) => Math.round(v * 100) / 100;

// The attack button, with a rifle in your hands (combat.js stepCombat). ready: nothing else under way (a special); pressed: it's only just gone down
export function stepGun(world, p, input, ready, pressed) {
  const c = p.c;
  const A = RIFLE[c.gun];
  c.gunT = (c.gunT ?? 0) - input.dt;
  if (!ready) return void ((c.burst = 0), (c.gunT = Math.max(0, c.gunT)));
  if (c.gun === AUTO) {
    if (!input.atk) return void (c.gunT = Math.max(0, c.gunT));
    for (let n = 0; n < 3 && c.gunT <= 0; n++) fire(world, p, input, A), (c.gunT += A.every);
    return;
  }
  if (c.burst > 0) {
    c.burstT -= input.dt;
    if (c.burstT <= 0) fire(world, p, input, A), c.burst--, (c.burstT += A.gap);
    return;
  }
  c.gunT = Math.max(0, c.gunT);
  if (pressed && c.gunT <= 0) fire(world, p, input, A), (c.burst = A.burst - 1), (c.burstT = A.gap), (c.gunT = A.every);
}

// One shot: along your view, a little off it, till it hits something or a wall
function fire(world, p, input, A) {
  const { m, c } = p;
  const h = world.horde;
  const yaw = input.yaw + (world.rand() - 0.5) * 2 * A.spread;
  const pitch = input.pitch + (world.rand() - 0.5) * 2 * A.spread;
  const [dx, dy, dz] = [-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
  const [ox, oy, oz] = [m.x, m.y + EYE, m.z];
  const wall = rayWall(ox, oy, oz, dx, dy, dz, A.range);
  const hit = aimed(h, ox, oy, oz, dx, dy, dz, wall, A.pad);
  const t = hit ? hit.t : wall;
  c.shots = (c.shots ?? 0) + 1;
  const crit = hit && oy + dy * t > h.y[hit.i] + KINDS[h.kind[hit.i]].height * HEAD.from;
  world.events.push({ k: 'deck', what: 'shot', p: p.id, g: c.gun, from: [r2(ox), r2(oy - 0.25), r2(oz)], to: [r2(ox + dx * t), r2(oy + dy * t), r2(oz + dz * t)], hit: hit ? 1 : 0, ...(crit ? { crit: 1 } : {}) });
  if (!hit) return;
  const dmg = A.dmg * (1 - (1 - A.far) * (t / A.range)) * (crit ? HEAD.by : 1);
  // (it's aimed, so it counts for whatever a hit has to be aimed to count for; but the auto rifle's spray doesn't set the Choir off: lords.js guard)
  const was = h.hp[hit.i];
  if (damageHotdog(h, hit.i, dmg, m.x, m.z, A.stagger, A.knock, world.events, p.id, A.cause, world.time)) (c.kills++, world.kills++);
  if (!h.on[hit.i] || h.hp[hit.i] < was) fill(world, p, A.fizz);
}
// The nearest of them along it: each one stood up straight, a bit wider and taller than it is, so a shot that's nearly on it is on it (on a phone, mostly)
function aimed(h, ox, oy, oz, dx, dy, dz, range, pad) {
  const flat = dx * dx + dz * dz;
  let best = null;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || h.state[i] === CLIMBING || h.side[i]) continue;
    const k = KINDS[h.kind[i]];
    const r = k.radius + pad;
    const [cx, cz] = [h.x[i] - ox, h.z[i] - oz];
    const along = flat > 1e-6 ? (cx * dx + cz * dz) / flat : 0;
    const off = Math.hypot(cx - dx * along, cz - dz * along);
    if (off > r) continue;
    const t = Math.max(0, along - Math.sqrt(Math.max(0, r * r - off * off)) / Math.sqrt(Math.max(flat, 1e-6)));
    if (t > range || (best && t > best.t)) continue;
    const y = oy + dy * t;
    if (y < h.y[i] - 0.3 || y > h.y[i] + k.height + 0.4) continue;
    best = { i, t };
  }
  return best;
}
// What a hit does for your special: as a swing does, a bit at a time (and it never breaks your bottle: it's put away)
function fill(world, p, n) {
  const c = p.c;
  if (!c.role || (c.role === 'ring' && c.cloak > 0) || c.rage > 0) return;
  const { min, max } = charge(c.role);
  const was = c.fizz;
  c.fizz = Math.min(max, c.fizz + n);
  if (was < min && c.fizz >= min) world.events.push({ k: 'fizzready', p: p.id });
}
