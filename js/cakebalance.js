// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[11, 12], [12, 12], [5, 11]], boss: [0.6, 0.72, 1] },
  2: { foes: [[26, 26], [31, 31], [17, 38]], boss: [0.45, 0.5, 1] },
  3: { foes: [[39, 39], [30, 29], [20, 45]], boss: [0.55, 0.55, 1] },
  4: { foes: [[60, 60], [42, 41], [27, 64]], boss: [0.5, 0.5, 1] },
  5: { foes: [[83, 83], [60, 59], [37, 85]], boss: [0.45, 0.45, 1] },
  6: { foes: [[90, 89], [65, 64], [36, 85]], boss: [0.45, 0.45, 1] },
  7: { foes: [[99, 99], [68, 68], [46, 108]], boss: [0.45, 0.45, 1] },
  8: { foes: [[102, 101], [68, 68], [52, 120]], boss: [0.48, 0.48, 1] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
