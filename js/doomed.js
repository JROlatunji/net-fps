// How long it takes to lose level 3's last fight, and when everything in it happens: for the rules (gunfight.js) and for what you see (doom.js). No three.js. How long is Claude's, NOT approved.
// s: over your heads; the street, and a light in the sky; the same street, looking up; from the air; it lands; the ground goes; the street again; from space; gone; and that's all
export const D = { over: 1.5, sky: 1.5, street: 4.5, air: 7.5, hit: 8.5, cave: 8.75, wave: 11.4, space: 13.1, fold: 15.8, gone: 18.3, end: 20 };
// (the second time, and after, it's from just before it lands: you've seen the rest)
export const SHORT = D.air - D.over;
export const lasts = (n) => (n > 1 ? D.end - SHORT : D.end);
