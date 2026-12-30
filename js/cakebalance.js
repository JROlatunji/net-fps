// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[5, 12], [5, 13], [7, 17]], boss: [0.525, 2.26, 1.236] },
  2: { foes: [[11, 32], [8, 22], [5, 14]], boss: [0.766, 1.497, 1.596] },
  3: { foes: [[20, 58], [10, 30], [9, 20]], boss: [0.802, 1.543, 1.388] },
  4: { foes: [[26, 77], [12, 37], [24, 53]], boss: [0.722, 1.361, 1.071] },
  5: { foes: [[33, 99], [15, 46], [34, 74]], boss: [0.78, 1.385, 0.795] },
  6: { foes: [[35, 105], [18, 54], [40, 91]], boss: [0.862, 1.307, 0.963] },
  7: { foes: [[40, 122], [20, 61], [50, 117]], boss: [0.691, 1.157, 0.776] },
  8: { foes: [[44, 134], [21, 62], [55, 128]], boss: [0.71, 1.17, 0.792] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
