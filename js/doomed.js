// How long it takes to lose level 3's last fight, and when everything in it happens: for the rules (gunfight.js) and for what you see (doom.js). No three.js. How long is Claude's, NOT approved.
// s: over your heads; the harbour, and a light in the sky; alongside the cake; the Statue of Liberty; the avenue; it goes into the road; and then that goes up; the harbour again; the far side of the Earth; it comes out there;
// from the station; your faces; the cake's light goes out of what you've got on; down you go; from behind you again; and that's all
export const D = { over: 1.5, sky: 1.5, ride: 3.7, liberty: 5.1, pierce: 6, street: 7.5, hit: 9.3, cave: 10, wave: 10.9, under: 13.1, out: 13.7, space: 14.6, faces: 18.1, lost: 18.5, knees: 20.1, last: 22, end: 25 };
// (the second time, and after, it's from the avenue on: you've seen the rest)
export const SHORT = D.street - D.over;
export const lasts = (n) => (n > 1 ? D.end - SHORT : D.end);
