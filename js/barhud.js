// What it says at the top of the screen in the wedding's bar (chem.js): what you, in particular, can do about it now. (game.js)

import { CHEM } from './level2.js';
import { ROWS } from './walls.js';

// m: chem.js packChem; c: your own combat (and mu, un: sim.js worldEntities); at: where you are; mine: you've got it; bars: you're stood where you
// can pour it; who: the name of whoever's got it, and under: they're under the rats; down: who's got to be got up (it won't fill till everybody is). No c: it's the TV, for everybody
export function barLine(m, c, { at, mine, bars, who, under, down }) {
  // (the rows, walls.js packWalls: are there any to come, and is one on its way over)
  const shut = m.wl?.some((k) => k >= 0 && k <= 100);
  const going = m.wl?.findIndex((k) => k > 0 && k < 85) ?? -1;
  if (mine) return c.un ? 'Somebody has to get them off you' : bars ? 'Melt the bars' : shut ? 'Throw it over the tables' : 'Throw it on ahead';
  if (under) return `Get the rats off ${who}`;
  // (it's on the floor)
  if (m.a === 4) return !c ? 'Somebody has to get to it' : c.mu ? 'Keep off it' : 'Get to it';
  if (m.a === 0 && down) return `Get ${down} up`;
  if (m.a === 0) return `Everybody stand by a tap • ${m.sw.reduce((a, b) => a + b, 0)} of ${m.sw.length}`;
  if (m.a === 1) {
    if (!shut) return 'Pick up the concoction';
    if (!c) return 'Somebody get past each robot';
    if (c.mu) return 'Keep the rats off everybody else';
    return Math.hypot(at.x - CHEM.stand.x, at.z - CHEM.stand.z) < 3.4 ? 'Pick up the concoction' : 'Get past the robots before it’s picked up';
  }
  if (m.a === 2 && c && !c.mu && going >= 0 && at.z > ROWS[going].z) return 'Get through before it shuts';
  return `Get it to the door • ${m.p} of ${m.n}`;
}
