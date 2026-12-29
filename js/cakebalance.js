// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively. Make this encounter winnable in 3 minutes 50 seconds on average between
// 2 and 8 players”). Two things and no more: how many of them, part by part (times what gunfight.js writes), and how much the three bosses have (times what bosses.js and vurst.js write). The numbers come out of thousands of games
// played by bots (scripts/balance.mjs), so they're only as good as the bots are at being your guests.
// Playing alone's in it too (Dec 29), but it's all right if that one can't often be won. More than eight, as for eight.
//   foes: [the bottom, with Vurst, the middle, with Fûtlong, the hill]    boss: [Vurst, Fûtlong, Ghrill]
export const BALANCE = {
  1: { foes: [1, 1, 1, 1, 1], boss: [1, 1, 1] }, // (on your own it's all right if it's very hard: his, Dec 29)
  2: { foes: [0.45, 0.45, 0.45, 0.45, 0.35], boss: [0.6, 0.6, 0.35] },
  3: { foes: [0.45, 0.45, 0.45, 0.45, 0.35], boss: [0.6, 0.6, 0.35] },
  4: { foes: [0.65, 0.65, 0.65, 0.65, 0.42], boss: [0.65, 0.65, 0.45] },
  5: { foes: [0.65, 0.65, 0.65, 0.65, 0.42], boss: [0.6, 0.6, 0.45] },
  6: { foes: [0.65, 0.65, 0.65, 0.65, 0.42], boss: [0.6, 0.6, 0.45] },
  7: { foes: [0.68, 0.68, 0.68, 0.68, 0.45], boss: [0.62, 0.62, 0.45] },
  8: { foes: [0.68, 0.68, 0.68, 0.68, 0.45], boss: [0.62, 0.62, 0.45] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
