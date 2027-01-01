// How long it takes to lose level 3's last fight, and when everything in it happens: for the rules (gunfight.js) and for what you see (doom.js). No three.js. How long is Claude's, NOT approved.
// s: over your heads; from the station, as it falls away; alongside it, while it catches fire; the harbour, and a light in the sky; the Statue of Liberty; the avenue; it goes into the road; and then that goes up; the harbour
// again; the far side of the Earth; it comes out there; from the station; your faces; the cake's light goes out of what you've got on; down you go; from behind you again; and that's all
export const D = { over: 1.5, ride: 7, sky: 13.1, liberty: 16.2, pierce: 17.1, street: 18.6, hit: 20.4, cave: 21.1, wave: 22, under: 24.2, out: 24.8, space: 25.7, faces: 29.2, lost: 29.6, knees: 31.2, last: 33.1, end: 36.1 };
// What's said, and when (grace.js): she tells you you've failed; the cake, as it falls; and her again, from home. Only the first time
export const SAYS = [[0.5, 'doom1'], [7.6, 'doom2'], [14, 'doom3']];
// (the second time, and after, it's only it hitting New York, and off: the Groom, Jan 2. SHORT: what it skips, s; BOOM: how far it gets)
export const SHORT = D.street - D.over;
export const BOOM = D.wave - 0.25;
export const lasts = (n) => (n > 1 ? BOOM - SHORT : D.end);
export const DARK = 1.5; // s of the screen switching off, like an old TV, and nothing on it (switchoff.js shut); and then you're back
