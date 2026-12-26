// What's going on inside the bride, as rules with no three.js, for bride.js; js/belly.js draws it (the Groom, Dec 25).
//
//   in    everything in there comes down her oesophagus, which hangs out of the ceiling where you can see it: it swallows, and then it lets go
//         (while Dr Quench is stuck in the pump they never land: fluxpump.js)
//   out   nobody's thrown out any more, unless they're dead. When the punch goes off in her back, the way out opens; and whoever's in there has to walk
//         out of it. She doesn't start again till they have
//
// The state, on w.dir.c: guts, who's in there, and for each of them exit, the way out's open, and leave, s into going out of it; made, the punch has been (so it
// counts, even if they die in there now); lump, what's on its way down: { kind, fit: what it's got on, t: s till it lands }; worn, who's in there in costume: [id, what it's got on, …]

import { BELLY as B, GLASS, UP, inBelly } from './level2.js';
import { DRESSED, INTERN, PSYCHO, RAT, ROBOT, spawnHotdog } from './horde.js';

export const LUMP = 0.75; // s it bulges for, before anything drops out
export const LEAVE = 2.6; // s, out through her
const NAG = 14; // s before Grace asks what they're waiting for, and again

// Who else is in there, besides the three in costume (the Groom, Dec 25: they fight you, and that's all they're for), by how many cables are gone. In the practice, nobody. Claude's, NOT approved
export const OTHERS = [[], [INTERN, RAT], [INTERN, RAT, PSYCHO], [INTERN, RAT, PSYCHO, ROBOT]];
// One more, if there's room: fits, the three costumes that are in there; others, who else can be; most, how many at once; every, s between them
export function swallowing(w, c, dt, fits, others, most, every) {
  const h = w.horde;
  if (!c.worn) h.wear?.clear();
  if (c.lump) {
    if ((c.lump.t -= dt) > 0) return;
    const [x, z] = B.gullet;
    const i = spawnHotdog(h, c.lump.kind, { kind: 'drop', x, y: UP, z, from: B.lip - 0.4, spread: 0.3 }, true, w.rand);
    if (i >= 0 && c.lump.fit) (h.wear ??= new Map()).set(h.id[i], c.lump.fit);
    c.lump = null;
    return;
  }
  const about = fits.map(() => 0);
  let [n, plain, big] = [0, 0, 0];
  c.worn = [];
  for (let i = 0; i < h.used; i++) {
    if (!h.on[i] || !inBelly({ z: h.z[i] })) continue;
    n++;
    const fit = h.wear?.get(h.id[i]);
    if (fit) about[fits.indexOf(fit)]++, c.worn.push(h.id[i], fit);
    else plain++, (big += h.kind[i] === ROBOT ? 1 : 0);
  }
  c.nextIn -= dt;
  if (c.nextIn > 0 || n >= most) return;
  // (there's always one in each of the three to see: that comes first. Then anybody; but only the one robot)
  const least = Math.min(...about);
  const more = others.filter((k) => k !== ROBOT || !big);
  if (least && more.length && plain < most - fits.length) c.lump = { kind: more[Math.floor(w.rand() * more.length)], fit: 0, t: LUMP };
  else c.lump = { kind: DRESSED, fit: fits[about.indexOf(least)], t: LUMP };
  c.nextIn = n < 2 ? 0.1 : Math.max(0.1, every - LUMP);
  w.events.push({ k: 'gullet', x: B.gullet[0], y: UP + 3, z: B.gullet[1] });
}

// The way out's open, and p's in there (g: their bit of guts). Returns true once they're out of it. nag: say something
export function leaving(w, g, p, dt, nag) {
  g.exit += dt;
  if (g.leave === undefined) {
    if (Math.floor(g.exit / NAG) > Math.floor((g.exit - dt) / NAG)) nag();
    if (Math.hypot(p.m.x - B.out[0], p.m.z - B.out[1]) > 1.15) return false;
    g.leave = 0;
    w.events.push({ k: 'leaving', p: p.id, x: B.out[0], y: UP + 1, z: B.out[1] });
  }
  Object.assign(p.m, { x: B.out[0], y: UP, z: B.out[1], vx: 0, vy: 0, vz: 0 });
  return (g.leave += dt) >= LEAVE;
}
// Where you come out: behind her
export const behindHer = (b) => [Math.max(2, Math.min(2 * GLASS - 2, b.x - Math.sin(b.yaw) * 2.6)), Math.max(-279.5, b.z - Math.cos(b.yaw) * 2.6)];
