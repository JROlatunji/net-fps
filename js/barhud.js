// What it says at the top of the screen in the wedding's bar (chem.js): what you, in particular, can do about it now. (game.js)

import { CHEM } from './level2.js';

// m: chem.js packChem; c: your own combat (and mu, sd, un: sim.js worldEntities); at: where you are; mine: you've got it; bars: you're stood where you
// can pour it; who: the name of whoever's got it, and under: they're under the rats. No c: it's the TV, for everybody
export function barLine(m, c, { at, mine, bars, who, under }) {
  const other = ['bride', 'groom'][1 - (c?.sd ?? 0)];
  const shut = Boolean(m.tb & 15); // (the rest of it's the tables themselves: tables.js packTables)
  if (mine) return c.un ? 'Somebody has to get them off you' : bars ? 'Melt the bars' : shut ? `Throw it over for a ${other}` : `Throw it down for a ${other}`;
  if (under) return `Get the rats off ${who}`;
  // (it's on the floor. m.s: whose side threw it)
  if (m.a === 4) return !c ? `A ${['groom', 'bride'][m.s]} has to pick it up` : c.mu ? 'Don’t touch it' : c.sd === m.s ? `Leave it for a ${other}` : 'Pick it up';
  if (m.a === 0) return `Everybody pull a tap • ${m.sw.reduce((a, b) => a + b, 0)} of ${m.sw.length}`;
  if (m.a === 1) {
    if (!shut) return 'Pick up the concoction';
    if (!c) return 'Somebody over every table';
    if (c.mu) return 'Keep the rats off everybody else';
    return Math.hypot(at.x - CHEM.stand.x, at.z - CHEM.stand.z) < 3.4 ? 'Pick up the concoction' : 'Get over the tables and catch it';
  }
  return `Get it to the door • ${m.p} of ${m.n}`;
}
