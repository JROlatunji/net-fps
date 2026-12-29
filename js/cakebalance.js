// How level 3's last fight is balanced, for each number of you (the Groom, Dec 29: “Balance is number of enemies in the encounter and boss health exclusively. Make this encounter winnable in 3 minutes 50 seconds on average between
// 2 and 8 players”; and then “until a 70% win rate is achieved”, for every number of you). Two things and no more: how many of them, part by part (times what gunfight.js writes), and how much the three bosses have (times what bosses.js and vurst.js write). The numbers come out of thousands of games
// played by bots (scripts/balance.mjs), so they're only as good as the bots are at being your guests.
// Playing alone's in it too (Dec 29), but it's all right if that one can't often be won. More than eight, as for eight.
//   foes: [the bottom, with Vurst, the middle, with Fûtlong, the hill]    boss: [Vurst, Fûtlong, Ghrill]
export const BALANCE = {
  1: { foes: [0.29, 0.23, 0.26, 0.28, 0.22], boss: [0.51, 0.63, 0.36] }, // (on your own it'd have been all right if it couldn't be done: his, Dec 29. It can)
  2: { foes: [0.39, 0.38, 0.39, 0.39, 0.21], boss: [0.37, 0.4, 0.19] },
  3: { foes: [0.79, 0.79, 0.79, 0.79, 0.31], boss: [0.63, 0.63, 0.2] },
  4: { foes: [1.22, 1.22, 1.22, 1.22, 0.37], boss: [0.61, 0.61, 0.27] },
  5: { foes: [1.48, 1.48, 1.48, 1.48, 0.49], boss: [0.61, 0.61, 0.32] },
  6: { foes: [1.43, 1.43, 1.43, 1.43, 0.49], boss: [0.63, 0.63, 0.35] },
  7: { foes: [1.49, 1.53, 1.52, 1.51, 0.51], boss: [0.49, 0.49, 0.25] },
  8: { foes: [1.4, 1.4, 1.4, 1.4, 0.54], boss: [0.58, 0.58, 0.28] },
};
export const balanceFor = (many) => BALANCE[Math.max(1, Math.min(8, many))];
