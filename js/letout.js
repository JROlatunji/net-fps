// What a wrong portal costs you, on level 3's jumps (the Groom, Dec 27: “real consequences”; what they are is Claude's, NOT approved). It's one of the cult's, and now it's open: they come
// up over the edges of the platform, after everybody on it, and don't give up like the others do (creepers.js). While there are any, she stops leading, every portal's shut, and falling off
// doesn't make you any better. If they get you, the magnet has you back at the checkpoint there, good as new, and they're still after you. (It was the checkpoint before that: to the Groom, Dec 29, that was a bug.)
// And once they're dead, home's another portal. So you can't cross them off: you've got to watch her again. No three.js.
import { singing } from './answers.js';
import { leaps } from './leaps.js';

const FEW = [3, 3, 24]; // how many come: that many, and that many more for each of you there, up to that many
const AGAIN = 2; // more, for each more of you that got it wrong at the same time
const ENOUGH = 75; // s, and they've had enough of you
const NOBODY = 8; // s with nobody there for them to come for
export const BITE = 2.25; // times as bad as when it's only one or two of them

// (or out on the ledge of one of the portals: you can't sit it out there)
export const byPortals = (m) => m.z > 38 && m.z < 72 && m.x > 122 && m.x < 175 && m.y > -62 && m.y < -40;
const here = (p) => byPortals(p.m) && !(p.lv?.out > 0) && !(p.lv?.den > 0);
export const raiding = (V, y, z) => Boolean(V.raid) && y > -56 && y < -45 && z > 38 && z < 54;

// Somebody's been through a wrong one
// many: how many, if it isn't by how many of you there are; hold: s before they come, at most
// who: 'choir', the ones who sing at you; 'franks', and they come down on you all at once; or it's the ones on all fours. (creepers.js. big: so many that fewer are up at once)
export function letOut(world, V, all, many, hold = 0, who = 'crawl') {
  if (V.raid) return void (V.raid.gone === undefined && (V.raid.left += AGAIN));
  V.raid = { left: many ?? Math.min(FEW[2], FEW[0] + FEW[1] * Math.max(1, all.filter((p) => !p.bot && p.lv?.rail === 7).length)), hold, who, big: many !== undefined, t: 0, empty: 0, out: 0 };
  world.events.push({ k: 'leap', what: 'letout' });
}

// Every tick. crew: whoever of them's up there now
export function stepLetOut(world, V, T, dt, all) {
  const R = V.raid;
  if (!R) return;
  if (R.hold > 0) return void (R.hold -= dt);
  R.out = [...(V.crew ?? new Map()).values()].filter((c) => c.raid).length;
  if (R.gone === undefined) {
    R.t += dt;
    R.empty = all.some(here) ? 0 : R.empty + dt;
    if (R.t > ENOUGH || R.empty > NOBODY) (R.left = 0), (R.off = true); // (creepers.js: they go back over the edge)
    if (R.left <= 0 && !R.out) R.gone = singing(T).n;
    return;
  }
  // (and she starts again from the top)
  if (singing(T).n <= R.gone) return;
  const n = leaps().PORTAL.length;
  V.way = (V.way + 1 + Math.floor(world.rand() * (n - 1))) % n;
  V.moves = (V.moves ?? 0) + 1;
  V.tried.clear();
  V.raid = null;
  world.events.push({ k: 'leap', what: 'moved' });
}

export const packLetOut = (V) => (V.raid ? { x: V.raid.hold > 0 ? -1 : V.raid.left + V.raid.out } : {}); // (-1: they're not up yet)
