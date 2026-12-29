// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[12, 13], [14, 14], [6, 13]], boss: [0.795, 0.642, 1.324] },
  2: { foes: [[22, 22], [26, 26], [15, 33]], boss: [0.596, 0.449, 0.882] },
  3: { foes: [[33, 33], [27, 26], [17, 38]], boss: [0.728, 0.668, 0.882] },
  4: { foes: [[54, 54], [40, 39], [25, 58]], boss: [0.662, 0.587, 1.037] },
  5: { foes: [[66, 66], [52, 51], [32, 73]], boss: [0.595, 0.576, 0.882] },
  6: { foes: [[78, 77], [61, 60], [33, 78]], boss: [0.584, 0.521, 1.09] },
  7: { foes: [[88, 88], [62, 61], [40, 94]], boss: [0.52, 0.5, 1] },
  8: { foes: [[92, 91], [62, 62], [45, 105]], boss: [0.52, 0.5, 1] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
