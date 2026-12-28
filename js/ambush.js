// Between the jumps and the last fight (the Groom, Dec 28: the way from one to the other that was missing): the cake's burning up; the doors fly open, and there's the module, and all of them in between; they look round, and
// they've got you, and they're scratching the hotdog into you, as they did to the crew; and the cake, a long way off, puts a stop to it, because there's nobody else to save her. Out of that you transform
// (ceremony.js), and there they still are (gunfight.js `ringed`). What happens is his. The shots, the words, the sounds and every number are Claude's, NOT approved.
// When everything is, and no three.js: director.js runs it, ambushview.js draws it.
import { Z } from './tiers.js';

// s in: the cake; all of you, at the doors; they go; one of them looks round; so have the rest; here they come; and you're down; the hotdog; what it does; the cake; all the way to her; she's right across the sun, and that's when she lights up; what's on you is a cake; and up
export const A = { burn: 0, shut: 4.2, doors: 5.8, bang: 6.7, look: 11.5, all: 14.1, rush: 16.8, hit: 18.8, mark: 21, change: 25, glow: 34.6, near: 37, eclipse: 44, turn: 51, lift: 54, end: 57.4 };
// s in that the last fight's song starts (the Groom, Dec 28): as you see the cake on you. It was with the transformation. A whole number of its bars (2 s) before that, so your gun still comes on the first beat of one (arming.js REVEAL)
export const LEAD = 6;
export const SONG = A.end - LEAD;
// [when, which line] (grace.js)
export const AMBUSH_SAYS = [[0.8, 'amb1'], [8, 'amb4'], [14.9, 'amb9'], [26.8, 'amb10'], [32.2, 'amb11'], [44.7, 'amb8'], [A.turn + 0.15, 'amb13']]; // (which there are is the Groom's, Dec 28. Don't add any)
// And as you transform: s into that. She's done before your gun comes (arming.js REVEAL)
export const DRESS_SAYS = [[3.6, 'amb12']];
// [when, what to hear] (audio.js SPACE)
export const AMBUSH_NOISES = [[0.1, 'burn'], [2.4, 'burn'], [A.bang, 'switch'], [A.bang + 0.05, 'reveal'], [A.look + 0.1, 'hush'], [A.look + 0.55, 'neck'], [A.all - 0.4, 'wake'], [A.rush - 0.15, 'seen'], [A.rush + 0.2, 'hunt'], [A.hit + 0.35, 'caught'], [A.hit + 0.5, 'allscream'],
  [A.mark + 0.5, 'scratch'], [A.mark + 1.5, 'scratch'], [A.mark + 2.5, 'scratch'], [A.mark + 1.2, 'allscream'], [A.mark + 3.6, 'lit'],
  // (what it does: changing.js C)
  [A.change + 0.9, 'swell'], [A.change + 1.7, 'guts'], [A.change + 2.8, 'snap'], [A.change + 2.95, 'allscream'], [A.change + 3.5, 'snap'], [A.change + 4.1, 'snap'], [A.change + 4.8, 'choke'], [A.change + 5.6, 'rip'], [A.change + 5.75, 'howl'], [A.change + 6.6, 'snap'], [A.change + 6.9, 'rip'], [A.change + 7.05, 'burst'], [A.change + 7.3, 'guts'], [A.change + 7.6, 'howl'], [A.change + 8.2, 'snap'], [A.change + 8.5, 'guts'],
  [A.glow + 0.05, 'hush'], [A.near + 0.6, 'swoop'], [A.eclipse - 0.5, 'hush'], [A.turn - 1.6, 'bloom'], [A.turn + 0.2, 'lit'], [A.turn + 0.3, 'suck'], [A.lift + 0.6, 'reveal']];

export const FRONT = [0, Z(9)]; // where they've got you: x, z. (It's where you come to, too: gunfight.js)
