// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[12, 13], [14, 14], [6, 13]], boss: [0.795, 0.642, 1.324] },
  2: { foes: [[22, 22], [26, 26], [15, 33]], boss: [0.596, 0.449, 0.882] },
  3: { foes: [[33, 33], [27, 26], [17, 38]], boss: [0.728, 0.668, 0.882] },
  4: { foes: [[54, 54], [40, 39], [25, 58]], boss: [0.662, 0.587, 1.037] },
  5: { foes: [[52, 50], [42, 41], [26, 58]], boss: [0.55, 0.52, 0.9] },
  6: { foes: [[64, 62], [50, 50], [30, 68]], boss: [0.55, 0.5, 1] },
  7: { foes: [[74, 72], [54, 54], [35, 80]], boss: [0.52, 0.5, 1] },
  8: { foes: [[82, 80], [56, 56], [40, 92]], boss: [0.52, 0.5, 1] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
