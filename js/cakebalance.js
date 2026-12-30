// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[13, 14], [16, 16], [9, 20]], boss: [0.885, 2.058, 1.156] },
  2: { foes: [[21, 21], [21, 21], [7, 16]], boss: [0.934, 1.358, 1.336] },
  3: { foes: [[35, 35], [30, 28], [9, 21]], boss: [1.275, 1.425, 1.246] },
  4: { foes: [[51, 51], [37, 36], [28, 63]], boss: [1.356, 1.539, 0.955] },
  5: { foes: [[67, 63], [43, 42], [35, 78]], boss: [1.283, 1.64, 0.875] },
  6: { foes: [[73, 71], [50, 50], [43, 97]], boss: [1.248, 1.182, 0.819] },
  7: { foes: [[77, 75], [52, 52], [48, 111]], boss: [1.197, 1.133, 0.673] },
  8: { foes: [[78, 77], [50, 50], [55, 128]], boss: [1.212, 1.304, 0.625] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
