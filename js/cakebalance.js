// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively. Make this encounter winnable in 3 minutes 50 seconds on average between
// 2 and 8 players”; and then “until a 70% win rate is achieved”, for every number of you). Two things and no more: how many of them, part by part (times what gunfight.js writes), and how much the three bosses have (times what bosses.js and vurst.js write). The numbers come out of thousands of games
// played by bots (scripts/balance.mjs), so they're only as good as the bots are at being your guests.
// Playing alone's in it too (Dec 29), but it's all right if that one can't often be won. More than eight, as for eight.
//   groups: a number for each lot (below)    boss: [Vurst, Fûtlong, Ghrill]
// The lots they come in (“separate multipliers per enemy group”, his, Dec 29; what sorts are in each stays as written: “Lock enemy types”): the opening's Kneelers; six more at the bottom; who comes while you're at Vurst; five in the
// middle; who comes while you're at Fûtlong; and on the hill, one for each quarter of the charge
export const LOTS = ['opening', 'bottom1', 'bottom2', 'bottom3', 'bottom4', 'bottom5', 'bottom6', 'vurst', 'middle1', 'middle2', 'middle3', 'middle4', 'middle5', 'futlong', 'hill1', 'hill2', 'hill3', 'hill4'];
// (in LOTS' order)
const lots = (...v) => Object.fromEntries(LOTS.map((q, i) => [q, v[i]]));
export const BALANCE = {
  1: { groups: lots(0.17, 0.17, 0.23, 0.25, 0.21, 0.2, 0.17, 0.13, 0.18, 0.15, 0.13, 0.16, 0.19, 0.17, 0.16, 0.12, 0.11, 0.15), boss: [0.5, 0.61, 0.35] },
  2: { groups: lots(0.23, 0.26, 0.23, 0.19, 0.2, 0.28, 0.22, 0.24, 0.32, 0.23, 0.34, 0.26, 0.22, 0.33, 0.15, 0.14, 0.15, 0.11), boss: [0.36, 0.39, 0.19] },
  3: { groups: lots(0.81, 0.82, 0.81, 0.82, 0.81, 0.8, 0.81, 0.82, 0.81, 0.81, 0.82, 0.81, 0.81, 0.81, 0.32, 0.32, 0.33, 0.32), boss: [0.58, 0.58, 0.19] },
  4: { groups: lots(1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 1.32, 0.41, 0.41, 0.41, 0.41), boss: [0.54, 0.54, 0.24] },
  5: { groups: lots(1.42, 1.62, 1.64, 1.54, 1.51, 1.52, 1.57, 1.51, 1.62, 1.64, 1.59, 1.61, 1.64, 1.65, 0.49, 0.46, 0.47, 0.49), boss: [0.45, 0.45, 0.23] },
  6: { groups: lots(1.43, 1.39, 1.49, 1.43, 1.53, 1.41, 1.45, 1.47, 1.5, 1.42, 1.43, 1.42, 1.47, 1.53, 0.45, 0.43, 0.45, 0.47), boss: [0.48, 0.48, 0.27] },
  7: { groups: lots(1.48, 1.49, 1.5, 1.47, 1.51, 1.51, 1.5, 1.54, 1.51, 1.5, 1.54, 1.54, 1.54, 1.53, 0.51, 0.5, 0.51, 0.52), boss: [0.44, 0.44, 0.22] },
  8: { groups: lots(1.42, 1.41, 1.42, 1.42, 1.42, 1.42, 1.42, 1.42, 1.42, 1.43, 1.43, 1.43, 1.41, 1.43, 0.55, 0.54, 0.55, 0.54), boss: [0.48, 0.48, 0.23] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
