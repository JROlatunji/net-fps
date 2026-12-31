// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: but only the tier you lost it on (his plan, Dec 31: dying a lot on the first had made the other two easy before he ever saw them): “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[7, 10], [6, 12], [5, 12]], boss: [1.408, 1.696, 1.022] },
  2: { foes: [[9, 23], [6, 16], [5, 13]], boss: [1.36, 1.082, 1.291] },
  3: { foes: [[13, 34], [7, 21], [9, 19]], boss: [1.885, 1.178, 1.153] },
  4: { foes: [[16, 46], [10, 31], [23, 51]], boss: [1.9, 1.143, 0.949] },
  5: { foes: [[19, 57], [14, 41], [27, 59]], boss: [2.05, 1.079, 0.921] },
  6: { foes: [[22, 69], [17, 46], [36, 81]], boss: [2.0, 1.017, 0.783] },
  7: { foes: [[24, 79], [16, 49], [43, 97]], boss: [1.758, 0.905, 0.783] },
  8: { foes: [[26, 90], [17, 49], [47, 107]], boss: [1.692, 0.849, 0.612] },
};
export const EASE = { least: 0.5, by: 4 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
