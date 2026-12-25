// What's going on inside the bride, as rules with no three.js, for bride.js; js/belly.js draws it (the Groom, Dec 25).
//
//   in    everything in there comes down her oesophagus, which hangs out of the ceiling where you can see it: it swallows, and then it lets go
//   out   nobody's thrown out any more, unless they're dead. When the punch goes off in her back, the way out opens, next to the desk; and whoever's in
//         there has to walk out of it. She doesn't start again till they have
//
// The state, on w.dir.c: gut, who's in there; made, the punch has been (so it counts, even if they die in there now); exit, the way out's open; leave, s into
// going out of it; lump, what's on its way down: { k: which of the three, t: s till it lands }

import { BELLY as B, GLASS, UP, inBelly } from './level2.js';
import { spawnHotdog } from './horde.js';

export const LUMP = 0.75; // s it bulges for, before anything drops out
export const LEAVE = 2.6; // s, out through her
const NAG = 14; // s before Grace asks what they're waiting for, and again

// One more, if there's room: kinds, what's in there; most, how many at once; every, s between them. Returns true as one starts on its way
export function swallowing(w, c, dt, kinds, most, every) {
  const h = w.horde;
  if (c.lump) {
    if ((c.lump.t -= dt) > 0) return;
    const [x, z] = B.gullet;
    spawnHotdog(h, c.lump.kind, { kind: 'drop', x, y: UP, z, from: B.h + 1.2, spread: 0.5 }, true, w.rand);
    c.lump = null;
    return;
  }
  const about = kinds.map(() => 0);
  let n = 0;
  for (let i = 0; i < h.used; i++) if (h.on[i] && inBelly({ z: h.z[i] })) n++, about[kinds.indexOf(h.kind[i])]++;
  c.nextIn -= dt;
  if (c.nextIn > 0 || n >= most) return;
  // (whichever there's fewest of: there's always one of each to see)
  c.lump = { kind: kinds[about.indexOf(Math.min(...about))], t: LUMP };
  c.nextIn = n < 2 ? 0.1 : Math.max(0.1, every - LUMP);
  w.events.push({ k: 'gullet', x: B.gullet[0], y: UP + 3, z: B.gullet[1] });
}

// The way out's open, and p's in there. Returns true once they're out of it. nag: say something
export function leaving(w, c, p, dt, nag) {
  c.exit += dt;
  if (c.leave === undefined) {
    if (Math.floor(c.exit / NAG) > Math.floor((c.exit - dt) / NAG)) nag();
    if (Math.hypot(p.m.x - B.out[0], p.m.z - B.out[1]) > 1.15) return false;
    c.leave = 0;
    w.events.push({ k: 'leaving', p: p.id, x: B.out[0], y: UP + 1, z: B.out[1] });
  }
  Object.assign(p.m, { x: B.out[0], y: UP, z: B.out[1], vx: 0, vy: 0, vz: 0 });
  return (c.leave += dt) >= LEAVE;
}
// Where you come out: behind her
export const behindHer = (b) => [Math.max(2, Math.min(2 * GLASS - 2, b.x - Math.sin(b.yaw) * 2.6)), Math.max(-279.5, b.z - Math.cos(b.yaw) * 2.6)];
