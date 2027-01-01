// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: but only the tier you lost it on (his plan, Dec 31: dying a lot on the first had made the other two easy before he ever saw them): “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[15, 10], [7, 13], [5, 12]], boss: [1.619, 1.065, 1.012] },
  2: { foes: [[23, 23], [6, 18], [4, 13]], boss: [1.817, 0.467, 1.221] },
  3: { foes: [[30, 31], [9, 26], [10, 22]], boss: [1.888, 0.736, 1.312] },
  4: { foes: [[38, 39], [12, 36], [22, 48]], boss: [1.755, 0.649, 0.904] },
  5: { foes: [[46, 48], [17, 48], [24, 50]], boss: [2.151, 0.47, 0.794] },
  6: { foes: [[53, 55], [18, 50], [31, 69]], boss: [1.994, 0.387, 0.664] },
  7: { foes: [[61, 62], [20, 60], [40, 89]], boss: [1.855, 0.338, 0.721] },
  8: { foes: [[68, 67], [23, 64], [50, 113]], boss: [1.705, 0.32, 0.65] },
};
export const EASE = { least: 0.5, by: 4 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
