// The flux pump in the bride's stomach, as rules with no three.js, for bride.js; js/pumproom.js draws it (the Groom's, Dec 25 and 26).
//
// The pump gets the flux out of her. Dr Quench is stuck in its wheel, so it can't, and she fills up with it: that's what the vortex is, and when she's full
// the magnet quenches. Somebody has to let go of their pew, get in there and smack him out of it (once is enough). Out he goes, up her throat and into the
// church; round it goes, all over whoever's in there; and everybody's let go. Next time she breathes in, he's the first thing she gets.
//
//   while he's stuck   the magnet's holding everything in there up. Whoever comes down her oesophagus goes round the pump, in the air, and can't touch you;
//                      and you jump a long way, slowly
//   once he's out      down they all come, and it's a fight
//
// The state, on w.dir.c: guts, who's in there: [{ id, t: s since she had them, exit, leave }]; doc: { at: 'in' (stuck), 'out' (in the church) or 'back' (on his
// way in again), t: s of that }; flo, who's going round it: Map of their id to [s, where in the ring]

import { BELLY as B, GULP, UP, inBelly } from './level2.js';
import { CLIMBING, DROP } from './horde.js';

// How long she takes to fill up, by how hard it's got; and the first time, with everybody still finding out what a flux pump is. The Groom: long enough for
// somebody to get in there, not so long it's dull. The numbers are Claude's, NOT approved
export const FILL = { every: [30, 29, 27.5, 26], first: 48, blow: 20 }; // (blow: the first time, s till nobody can stand)
export const LIGHT = 0.3; // times as heavy as you usually are, in there, till he's out
export const DOC = { out: 2.6, back: 2.3, spot: [B.x + 3.4, -238.7] }; // s he's in the air, each way; where he comes down: by the buttons
export const WET = 1.6; // s of it coming out of the pump, all over you
const REACH = 2.5;
const RISE = 1.7; // s from the end of her oesophagus into the ring

// How far along the ring n is, s after they came out of the end of it: [x, y, z]
export function ringAt(n, s) {
  const a = 1.57 + n * 2.4 + 0.42 * s;
  const wide = 1 + 0.14 * Math.sin(n * 5.1);
  const [x, y, z] = [B.pump[0] + Math.cos(a) * 4.7 * wide, UP + 4 + Math.sin(a) * 1.95 * wide + 0.2 * Math.sin(s * 1.3 + n), B.pump[1] + 2.6 + 0.8 * Math.sin(n * 1.9 + s * 0.3)];
  const k = Math.min(1, s / RISE);
  const u = k * k * (3 - 2 * k);
  return [B.gullet[0] + (x - B.gullet[0]) * u, UP + B.lip - 1.5 + (y - UP - B.lip + 1.5) * u, B.gullet[1] + (z - B.gullet[1]) * u];
}
// He's stuck: round they go, everybody who's in there
export function float(w, c, dt) {
  const h = w.horde;
  c.flo ??= new Map();
  const now = new Set();
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !inBelly({ z: h.z[i] })) continue;
    const id = h.id[i];
    now.add(id);
    let f = c.flo.get(id);
    if (!f) c.flo.set(id, (f = [0, (c.floN = (c.floN ?? -1) + 1)]));
    f[0] += dt;
    h.frozen[i] = 0.3; // (it's not up to them)
    const [x, y, z] = ringAt(f[1], f[0]);
    h.yaw[i] += 0.5 * dt * (f[1] % 2 ? 1 : -1);
    [h.x[i], h.y[i], h.z[i]] = [x, y, z];
  }
  for (const id of c.flo.keys()) if (!now.has(id)) c.flo.delete(id);
}
// And he isn't: down they come, wherever they'd got to
export function land(w, c) {
  const h = w.horde;
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !c.flo?.has(h.id[i])) continue;
    h.frozen[i] = 0;
    // (not on top of the pump)
    h.z[i] = Math.max(h.z[i], B.pump[1] + 1.9);
    h.drop[i] = h.y[i] - UP;
    h.aux[i] = UP;
    h.state[i] = CLIMBING;
    h.t[i] = DROP.fall + DROP.land;
    h.vy[i] = 0;
  }
  c.flo = null;
}

// Near enough to him to smack him, and facing him?
export const nearPump = (m, r = REACH) => Math.hypot(m.x - B.pump[0], m.z - B.pump[1] - 0.8) < r;
export function atPump(m) {
  if (!nearPump(m) || m.y > UP + 3) return false;
  const [dx, dz] = [B.pump[0] - m.x, B.pump[1] - m.z];
  const l = Math.hypot(dx, dz) || 1;
  return (-Math.sin(m.yaw) * dx - Math.cos(m.yaw) * dz) / l > 0.45;
}
// Has anybody in there got him, this tick?
export function smacked(w, c) {
  for (const g of c.guts) {
    const p = w.players.get(g.id);
    if (!p || p.c.down || g.t < GULP + 0.3) continue;
    // (a bot has to get there, and have a look at him first)
    if (p.bot ? nearPump(p.m, 2.1) && (g.by = (g.by ?? 0) + 1) > 15 : p.c.act && atPump(p.m)) return p;
  }
  return null;
}
