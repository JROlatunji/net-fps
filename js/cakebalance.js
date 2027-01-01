// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: but only the tier you lost it on (his plan, Dec 31: dying a lot on the first had made the other two easy before he ever saw them): “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[15, 10], [7, 13], [6, 13]], boss: [1.619, 1.866, 1.124] },
  2: { foes: [[23, 23], [6, 18], [5, 15]], boss: [1.817, 1.204, 1.436] },
  3: { foes: [[30, 31], [8, 24], [10, 21]], boss: [1.888, 1.319, 1.268] },
  4: { foes: [[38, 39], [12, 36], [26, 57]], boss: [1.755, 1.314, 1.063] },
  5: { foes: [[46, 48], [18, 50], [33, 71]], boss: [2.151, 1.324, 1.112] },
  6: { foes: [[53, 55], [19, 53], [43, 96]], boss: [1.994, 1.182, 0.931] },
  7: { foes: [[61, 62], [19, 58], [48, 110]], boss: [1.855, 1.064, 0.882] },
  8: { foes: [[68, 67], [21, 60], [55, 126]], boss: [1.705, 1.036, 0.722] },
};
export const EASE = { least: 0.5, by: 4 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
