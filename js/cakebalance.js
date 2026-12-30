// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[5, 14], [6, 17], [8, 18]], boss: [0.729, 2.293, 1.153] },
  2: { foes: [[11, 33], [8, 24], [6, 14]], boss: [0.966, 1.31, 1.37] },
  3: { foes: [[18, 54], [12, 36], [8, 17]], boss: [1.034, 1.313, 1.343] },
  4: { foes: [[24, 73], [14, 43], [26, 59]], boss: [1.041, 1.565, 0.981] },
  5: { foes: [[32, 95], [19, 56], [36, 79]], boss: [1.105, 1.524, 0.802] },
  6: { foes: [[33, 100], [20, 60], [46, 105]], boss: [1.172, 1.726, 0.779] },
  7: { foes: [[35, 106], [21, 63], [53, 123]], boss: [1.102, 1.524, 0.67] },
  8: { foes: [[39, 118], [22, 66], [58, 134]], boss: [1.156, 1.543, 0.592] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
