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
  1: { groups: lots(0.475, 0.475, 0.703, 0.609, 0.609, 0.57, 0.475, 0.362, 0.475, 0.419, 0.381, 0.456, 0.57, 0.456, 0.524, 0.453, 0.404, 0.57), boss: [0.522, 0.756, 0.44] },
  2: { groups: lots(0.668, 0.895, 0.465, 0.592, 0.63, 0.82, 0.668, 0.856, 1.096, 0.63, 1.096, 0.945, 0.668, 0.945, 0.429, 0.429, 0.504, 0.316), boss: [0.39, 0.42, 0.2] },
  3: { groups: lots(0.896, 0.906, 0.917, 0.948, 0.906, 0.917, 0.896, 0.948, 0.927, 0.937, 0.937, 0.896, 0.927, 0.875, 0.36, 0.36, 0.36, 0.35), boss: [0.55, 0.55, 0.18] },
  4: { groups: lots(1.292, 1.301, 1.301, 1.292, 1.301, 1.301, 1.301, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 1.414, 0.476, 0.476, 0.476, 0.476), boss: [0.475, 0.475, 0.213] },
  5: { groups: lots(1.367, 1.59, 1.59, 1.503, 1.493, 1.503, 1.542, 1.62, 1.705, 1.747, 1.726, 1.747, 1.769, 1.759, 0.585, 0.538, 0.561, 0.597), boss: [0.389, 0.389, 0.199] },
  6: { groups: lots(1.388, 1.388, 1.468, 1.409, 1.536, 1.418, 1.448, 1.578, 1.621, 1.515, 1.536, 1.546, 1.588, 1.642, 0.521, 0.499, 0.521, 0.545), boss: [0.427, 0.427, 0.247] },
  7: { groups: lots(1.554, 1.565, 1.575, 1.544, 1.586, 1.586, 1.575, 1.617, 1.586, 1.575, 1.617, 1.617, 1.617, 1.607, 0.536, 0.525, 0.536, 0.546), boss: [0.427, 0.427, 0.213] },
  8: { groups: lots(1.477, 1.466, 1.477, 1.477, 1.477, 1.477, 1.477, 1.477, 1.477, 1.487, 1.487, 1.487, 1.466, 1.487, 0.572, 0.562, 0.572, 0.562), boss: [0.48, 0.48, 0.23] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
