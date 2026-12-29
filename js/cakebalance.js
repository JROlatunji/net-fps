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
  1: { groups: lots(0.275, 0.275, 0.407, 0.352, 0.352, 0.33, 0.275, 0.209, 0.275, 0.242, 0.22, 0.264, 0.33, 0.264, 0.242, 0.209, 0.187, 0.264), boss: [0.56, 0.68, 0.38] },
  2: { groups: lots(0.578, 0.774, 0.403, 0.512, 0.545, 0.709, 0.578, 0.741, 0.948, 0.545, 0.948, 0.818, 0.578, 0.818, 0.371, 0.371, 0.436, 0.273), boss: [0.4, 0.43, 0.21] },
  3: { groups: lots(0.896, 0.906, 0.917, 0.948, 0.906, 0.917, 0.896, 0.948, 0.927, 0.937, 0.937, 0.896, 0.927, 0.875, 0.36, 0.36, 0.36, 0.35), boss: [0.55, 0.55, 0.18] },
  4: { groups: lots(1.404, 1.414, 1.414, 1.404, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 0.437, 0.437, 0.437, 0.437), boss: [0.49, 0.49, 0.22] },
  5: { groups: lots(1.565, 1.82, 1.82, 1.721, 1.709, 1.721, 1.765, 1.687, 1.776, 1.82, 1.798, 1.82, 1.843, 1.832, 0.544, 0.5, 0.522, 0.555), boss: [0.41, 0.41, 0.21] },
  6: { groups: lots(1.579, 1.579, 1.669, 1.602, 1.747, 1.613, 1.646, 1.669, 1.714, 1.602, 1.624, 1.635, 1.68, 1.736, 0.515, 0.493, 0.515, 0.538), boss: [0.45, 0.45, 0.26] },
  7: { groups: lots(1.554, 1.565, 1.575, 1.544, 1.586, 1.586, 1.575, 1.617, 1.586, 1.575, 1.617, 1.617, 1.617, 1.607, 0.536, 0.525, 0.536, 0.546), boss: [0.44, 0.44, 0.22] },
  8: { groups: lots(1.477, 1.466, 1.477, 1.477, 1.477, 1.477, 1.477, 1.477, 1.477, 1.487, 1.487, 1.487, 1.466, 1.487, 0.572, 0.562, 0.572, 0.562), boss: [0.48, 0.48, 0.23] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
