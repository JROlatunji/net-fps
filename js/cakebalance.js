// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[13, 14], [14, 14], [6, 13]], boss: [0.85, 0.62, 1.35] },
  2: { foes: [[16, 16], [19, 19], [9, 19]], boss: [1.33, 0.208, 0.831] },
  3: { foes: [[29, 29], [31, 29], [11, 26]], boss: [1.374, 1.189, 0.772] },
  4: { foes: [[47, 47], [40, 39], [22, 50]], boss: [1.475, 1.331, 1.015] },
  5: { foes: [[57, 54], [50, 48], [28, 63]], boss: [1.479, 1.298, 0.968] },
  6: { foes: [[62, 60], [57, 57], [32, 72]], boss: [1.487, 0.933, 1.183] },
  7: { foes: [[67, 65], [56, 56], [38, 88]], boss: [1.367, 0.993, 1.058] },
  8: { foes: [[75, 74], [59, 59], [47, 108]], boss: [1.38, 1.076, 0.748] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
