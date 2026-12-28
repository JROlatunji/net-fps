// Between the jumps and the last fight (the Groom, Dec 28: the way from one to the other that was missing): the cake's burning up; the doors fly open, and there's the module, and all of them in between; they look round, and
// they've got you, and they're scratching the hotdog into you, as they did to the crew; and the cake, a long way off, puts a stop to it, because there's nobody else to save her. Out of that you transform
// (ceremony.js), and there they still are (gunfight.js `ringed`). What happens is his. The shots, the words, the sounds and every number are Claude's, NOT approved.
// When everything is, and no three.js: director.js runs it, ambushview.js draws it.
import { Z } from './tiers.js';

// s in: the cake; all of you, at the doors; they go; one of them looks round; so have the rest; here they come; and you're down; the hotdog; what it does; the cake; what's on you is a cake; and up
export const A = { burn: 0, shut: 4.9, doors: 8, bang: 8.8, look: 13.6, all: 16.2, rush: 20.2, hit: 22.2, mark: 24.4, change: 28.4, glow: 33, turn: 38.8, lift: 41.3, end: 43.9 };
// [when, which line] (grace.js)
export const AMBUSH_SAYS = [[0.9, 'amb1'], [5.2, 'amb2'], [7.4, 'amb3'], [9.9, 'amb4'], [16.8, 'amb5'], [18.9, 'amb6'], [29.4, 'amb7'], [34.6, 'amb8']];
// [when, what to hear] (audio.js SPACE)
export const AMBUSH_NOISES = [[0.1, 'burn'], [2.8, 'burn'], [A.bang, 'switch'], [A.bang + 0.05, 'reveal'], [A.look + 0.1, 'hush'], [A.look + 0.55, 'neck'], [A.all - 0.4, 'wake'], [A.rush - 0.15, 'seen'], [A.rush + 0.2, 'hunt'], [A.hit + 0.35, 'caught'], [A.hit + 0.5, 'allscream'],
  [A.mark + 0.5, 'scratch'], [A.mark + 1.5, 'scratch'], [A.mark + 2.5, 'scratch'], [A.mark + 1.2, 'allscream'], [A.mark + 3.6, 'lit'], [A.change + 0.7, 'snap'], [A.change + 1.3, 'allscream'], [A.change + 1.8, 'snap'], [A.change + 2.5, 'swell'], [A.change + 3.1, 'snap'], [A.change + 3.7, 'howl'],
  [A.glow + 0.1, 'hush'], [A.glow + 0.35, 'angel'], [A.turn + 0.3, 'lit'], [A.turn + 0.5, 'angel'], [A.lift + 0.15, 'angel'], [A.lift + 0.5, 'reveal']];

export const FRONT = [0, Z(9)]; // where they've got you: x, z. (It's where you come to, too: gunfight.js)
