// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively. Make this encounter winnable in 3 minutes 50 seconds on average between
// 2 and 8 players”; and then “until a 70% win rate is achieved”, for every number of you). Two things and no more: how many of them, part by part (times what gunfight.js writes), and how much the three bosses have (times what bosses.js and vurst.js write). The numbers come out of thousands of games
// played by bots (scripts/balance.mjs), so they're only as good as the bots are at being your guests.
// Playing alone's in it too (Dec 29), but it's all right if that one can't often be won. More than eight, as for eight.
//   groups: a number for each lot (below)    boss: [Vurst, Fûtlong, Ghrill]
// The lots they come in (“separate multipliers per enemy group”, his, Dec 29; what sorts are in each stays as written: “Lock enemy types”): the opening's Kneelers; six more at the bottom; who comes while you're at Vurst; five in the
// middle; who comes while you're at Fûtlong; and on the hill, one for each quarter of the charge
export const LOTS = ['opening', 'bottom1', 'bottom2', 'bottom3', 'bottom4', 'bottom5', 'bottom6', 'vurst', 'middle1', 'middle2', 'middle3', 'middle4', 'middle5', 'futlong', 'hill1', 'hill2', 'hill3', 'hill4'];
const PART = [0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 2, 2, 3, 4, 4, 4, 4];
const by = (v) => Object.fromEntries(LOTS.map((q, i) => [q, v[PART[i]]]));
export const BALANCE = {
  1: { groups: by([0.29, 0.23, 0.26, 0.28, 0.22]), boss: [0.51, 0.63, 0.36] }, // (on your own it'd have been all right if it couldn't be done: his, Dec 29. It can)
  2: { groups: by([0.39, 0.38, 0.39, 0.39, 0.21]), boss: [0.37, 0.4, 0.19] },
  3: { groups: by([0.78, 0.78, 0.78, 0.78, 0.31]), boss: [0.62, 0.62, 0.2] },
  4: { groups: by([1.22, 1.22, 1.22, 1.22, 0.38]), boss: [0.61, 0.61, 0.27] },
  5: { groups: by([1.6, 1.6, 1.6, 1.6, 0.49]), boss: [0.59, 0.59, 0.31] },
  6: { groups: by([1.55, 1.55, 1.55, 1.55, 0.49]), boss: [0.6, 0.6, 0.33] },
  7: { groups: by([1.49, 1.53, 1.52, 1.51, 0.51]), boss: [0.49, 0.49, 0.25] },
  8: { groups: by([1.4, 1.4, 1.4, 1.4, 0.54]), boss: [0.56, 0.56, 0.27] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
