// Between the jumps and the last fight (the Groom, Dec 28: the way from one to the other that was missing; and again, Jan 1, his: there's nobody there, and it's all too easy): the cake's burning up; the door rolls open, and there's the
// module, and not a soul in between; you run for it with the magnet, and up the tiers, and plug it in, and it's got hold of the cake. Then it goes quiet; and they come up over every edge, and drag you all the way back, and the three of
// them are stood round the magnet, and it's dying (tooeasy.js). And then they're scratching the hotdog into you, as they did to the crew; and the cake, a long way off, puts a stop to it, because there's nobody else to save her. Out of that you
// transform (ceremony.js), and there they still are (gunfight.js `ringed`). What happens is his. The shots, the sounds and every number are Claude's, NOT approved.
// When everything is, and no three.js: director.js runs it, ambushview.js draws it.
import { Z } from './tiers.js';

// s in: the cake; all of you, at the door; it goes; the magnet, in his hand; running; up one; and up another; in it goes; it's got her; it's quiet; here they come; they've got you; all the way back; the hotdog; what it does; the cake; all the way to her; she's right across the sun, and that's when she lights up; what's on you is a cake; and up
export const A = { burn: 0, shut: 4.2, doors: 5.8, bang: 6.7, hand: 10, sprint: 12.4, climb: 17.2, top: 19.8, plug: 22.4, pull: 24.6, quiet: 29, swarm: 31.6, grab: 35.4, drag: 36.8, mark: 43.2, change: 47.2, glow: 56.8, near: 59.2, eclipse: 66.2, turn: 73.2, lift: 76.2, end: 79.6 };
// s in that the last fight's song starts (the Groom, Dec 28): as you see the cake on you. It was with the transformation. A whole number of its bars (2 s) before that, so your gun still comes on the first beat of one (arming.js REVEAL)
export const LEAD = 6;
export const SONG = A.end - LEAD;
// [when, which line] (grace.js)
export const AMBUSH_SAYS = [[0.8, 'amb1'], [A.bang + 1.3, 'five1'], [A.swarm + 1.1, 'amb9'], [A.change + 1.8, 'amb10'], [A.change + 7.2, 'amb11'], [A.eclipse + 0.7, 'amb8'], [A.turn + 0.15, 'amb13']]; // (which there are is the Groom's, Dec 28. Don't add any. And it's the one about getting the magnet up there as you run out: his, Jan 1)
// And as you transform: s into that. She's done before your gun comes (arming.js REVEAL)
export const DRESS_SAYS = [[3.6, 'amb12']];
// [when, what to hear] (audio.js SPACE)
export const AMBUSH_NOISES = [[0.1, 'burn'], [2.4, 'burn'], [A.bang, 'switch'], [A.bang + 0.05, 'reveal'], [A.climb + 0.4, 'dock'], [A.top + 0.5, 'dock'], [A.plug + 1.25, 'shut'], [A.plug + 1.3, 'lit'], [A.pull + 0.1, 'reveal'], [A.quiet, 'hush'], [A.swarm - 0.9, 'wake'], [A.swarm + 0.5, 'seen'], [A.swarm + 0.7, 'hunt'], [A.swarm + 2.6, 'hunt'], [A.grab + 0.2, 'caught'], [A.grab + 0.35, 'allscream'],
  [A.drag + 1.15, 'lords'], [A.drag + 1.75, 'lords'], [A.drag + 2.35, 'lords'], [A.drag + 2.9, 'swoop'], [A.drag + 3.4, 'howl'],
  [A.mark + 0.5, 'scratch'], [A.mark + 1.5, 'scratch'], [A.mark + 2.5, 'scratch'], [A.mark + 1.2, 'allscream'], [A.mark + 3.6, 'lit'],
  // (what it does: changing.js C)
  [A.change + 0.9, 'swell'], [A.change + 1.7, 'guts'], [A.change + 2.8, 'snap'], [A.change + 2.95, 'allscream'], [A.change + 3.5, 'snap'], [A.change + 4.1, 'snap'], [A.change + 4.8, 'choke'], [A.change + 5.6, 'rip'], [A.change + 5.75, 'howl'], [A.change + 6.6, 'snap'], [A.change + 6.9, 'rip'], [A.change + 7.05, 'burst'], [A.change + 7.3, 'guts'], [A.change + 7.6, 'howl'], [A.change + 8.2, 'snap'], [A.change + 8.5, 'guts'],
  [A.glow + 0.05, 'hush'], [A.near + 0.6, 'swoop'], [A.eclipse - 0.5, 'hush'], [A.turn - 1.6, 'bloom'], [A.turn + 0.2, 'lit'], [A.turn + 0.3, 'suck'], [A.lift + 0.6, 'reveal']];

export const FRONT = [0, Z(9)]; // where they've got you: x, z. (It's where you come to, too: gunfight.js)
