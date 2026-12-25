// The punch being made, in the bride's church (docs/level-2.md 5): out of the buttons you've hit, along the pipes and down into the jar, for exactly as long as
// the pews take to come down across the church. Till the last of it's in, there's no punch: nothing to pick up, and nothing says there is (the Groom, Dec 25).
// Rules only, no three.js: bride.js asks, and js/pourview.js draws it.

import { FORT } from './pewplan.js';
import { LAID, paceOf } from './pews.js';

export const ALONE = 1.5; // s it takes when there aren't any pews to wait for (only one of you out there: at 3, two bots lost a lot more). Claude's, NOT approved
export const JAR = 1.22; // m up the jar stands, in the bowl
// How much of it's done, 0 to 1. lay, laid: the pews' plan, and their clock; t: s since the buttons
export const pouredBy = (lay, laid, t) => Math.min(1, lay >= FORT ? laid / LAID : t / ALONE);
export const pourRate = (lay) => (lay >= FORT ? paceOf(lay) / LAID : 1 / ALONE); // (of it, a second)
