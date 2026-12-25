// The Mother of the Groom's special, as plain rules (no three.js): she loses her temper. While it
// lasts (c.rage, s left) half of what hits her doesn't hurt, her bag hits harder and all the way round
// (combat.js FURY), and what she's saying goes round her like a cyclone, wherever she goes: every
// so often everything in it's hurt, held up a moment and dragged round; and now and then stunned.
// Not invulnerable: the Groom, Dec 26.
// Every number here's Claude's, NOT approved: set so bots playing her in a crowd do as well as the DJ, the best of the rest.
import { deal, specialStats, visibleTargets } from './combat.js';

export const RAGE = {
  every: 0.5, // s between one lash of it and the next
  slow: 0.28, // s each holds them up: they get about half as far
  stunEvery: 4, // every so many of them...
  stun: 1.1, // ...they're stunned, for this long
  drag: 1.4, // m/s round her
};

// Every tick, on the host
export function stepRage(w, p, dt) {
  const { c, m } = p;
  if (!(c.rage > 0)) return;
  const was = Math.floor(c.rageT / RAGE.every);
  c.rageT += dt;
  c.rage = Math.max(0, c.rage - dt);
  const n = Math.floor(c.rageT / RAGE.every);
  if (n === was || c.down) return;
  const { radius, damage } = specialStats('mother', c.ragePower);
  const h = w.horde;
  const stun = n % RAGE.stunEvery === 0;
  for (const i of visibleTargets(h, m, 0, radius, Math.PI)) {
    // (hit from beside them, so it carries them round her and not away)
    const dx = h.x[i] - m.x;
    const dz = h.z[i] - m.z;
    deal(w, p, i, damage, stun ? RAGE.stun : RAGE.slow, RAGE.drag, 'mother', { x: h.x[i] - dz, z: h.z[i] + dx });
  }
  w.events.push({ k: 'tirade', p: p.id, x: m.x, y: m.y, z: m.z });
}
