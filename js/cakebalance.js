// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively. Make this encounter winnable in 3 minutes 50 seconds on average between
// 2 and 8 players”). Two things and no more: how many of them, part by part (times what gunfight.js writes), and how much the three bosses have (times what bosses.js and vurst.js write). The numbers come out of thousands of games
// played by bots (scripts/balance.mjs), so they're only as good as the bots are at being your guests.
// Playing alone's in it too (Dec 29), but it's all right if that one can't often be won. More than eight, as for eight.
//   foes: [the bottom, with Vurst, the middle, with Fûtlong, the hill]    boss: [Vurst, Fûtlong, Ghrill]
export const BALANCE = {
  1: { foes: [0.3, 0.3, 0.3, 0.3, 0.3], boss: [0.62, 0.7, 0.45] },
  2: { foes: [0.3, 0.3, 0.3, 0.3, 0.2], boss: [0.32, 0.34, 0.17] },
  3: { foes: [0.42, 0.42, 0.42, 0.42, 0.2], boss: [0.56, 0.56, 0.19] },
  4: { foes: [1.25, 1.25, 1.25, 1.25, 0.39], boss: [0.63, 0.63, 0.27] },
  5: { foes: [1.37, 1.37, 1.37, 1.37, 0.46], boss: [0.66, 0.66, 0.35] },
  6: { foes: [1.42, 1.42, 1.42, 1.42, 0.49], boss: [0.66, 0.66, 0.36] },
  7: { foes: [1.4, 1.4, 1.4, 1.4, 0.51], boss: [0.62, 0.62, 0.32] },
  8: { foes: [1.37, 1.37, 1.37, 1.37, 0.53], boss: [0.6, 0.6, 0.29] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
