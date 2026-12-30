// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[13, 14], [16, 16], [9, 20]], boss: [0.885, 2.058, 1.156] },
  2: { foes: [[21, 21], [21, 21], [7, 16]], boss: [0.934, 1.358, 1.336] },
  3: { foes: [[35, 35], [30, 28], [9, 21]], boss: [1.275, 1.425, 1.246] },
  4: { foes: [[51, 51], [37, 36], [28, 63]], boss: [1.356, 1.539, 0.955] },
  5: { foes: [[70, 66], [45, 44], [37, 82]], boss: [1.319, 1.685, 0.899] },
  6: { foes: [[77, 75], [53, 53], [46, 103]], boss: [1.291, 1.222, 0.847] },
  7: { foes: [[83, 81], [56, 56], [52, 120]], boss: [1.253, 1.186, 0.705] },
  8: { foes: [[82, 81], [52, 52], [58, 134]], boss: [1.246, 1.34, 0.642] },
};
export const EASE = { least: 0.5, by: 5 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
