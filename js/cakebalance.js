// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively”). Two things and no more: how many of them there are, and how much the three
// bosses have. Everybody on a tier's there at once now, so a number's just how many: [out in the open, in the bubbles], for the bottom, the middle, and behind you once the magnet's in (ranks.js says who and where). boss: Vurst, Fûtlong and
// Ghrill, times what bosses.js and vurst.js write. It's hard, and it gets easier every time you've got to go again, a bit at a time and no further than `least`: but only the tier you lost it on (his plan, Dec 31: dying a lot on the first had made the other two easy before he ever saw them): “winnable after about 4-5 tries” (his). More than eight of you, as for eight.
export const BALANCE = {
  1: { foes: [[15, 9], [9, 17], [4, 11]], boss: [1.7, 1.065, 0.61] },
  2: { foes: [[23, 23], [10, 26], [5, 16]], boss: [1.817, 0.467, 0.742] },
  3: { foes: [[30, 31], [13, 36], [10, 22]], boss: [1.888, 0.736, 0.654] },
  4: { foes: [[38, 49], [17, 50], [15, 32]], boss: [2.106, 0.649, 0.529] },
  5: { foes: [[46, 60], [22, 62], [19, 39]], boss: [2.474, 0.47, 0.653] },
  6: { foes: [[53, 69], [25, 70], [20, 45]], boss: [2.393, 0.387, 0.473] },
  7: { foes: [[61, 73], [27, 80], [21, 47]], boss: [2.078, 0.338, 0.452] },
  8: { foes: [[68, 67], [30, 88], [23, 53]], boss: [1.705, 0.32, 0.383] },
};
export const EASE = { least: 0.5, by: 4 }; // how much of all that's left, at the easiest; and after how many goes that is
export const easeOf = (lost) => 1 - (1 - EASE.least) * Math.min(1, lost / EASE.by);
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
