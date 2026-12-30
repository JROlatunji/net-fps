// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[11, 12], [15, 15], [8, 20]], boss: [0.731, 1.957, 1.028] },
  2: { foes: [[23, 23], [19, 19], [7, 17]], boss: [1.001, 1.481, 1.282] },
  3: { foes: [[40, 40], [29, 27], [9, 20]], boss: [1.154, 1.442, 1.4] },
  4: { foes: [[57, 57], [36, 35], [30, 68]], boss: [1.306, 1.723, 0.892] },
  5: { foes: [[75, 70], [46, 45], [43, 96]], boss: [1.315, 1.656, 0.887] },
  6: { foes: [[75, 72], [52, 52], [49, 111]], boss: [1.321, 1.609, 0.801] },
  7: { foes: [[84, 82], [50, 50], [57, 131]], boss: [1.28, 1.392, 0.642] },
  8: { foes: [[85, 84], [52, 52], [63, 146]], boss: [1.288, 1.688, 0.56] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
