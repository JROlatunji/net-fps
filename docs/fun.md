# Is it any fun? A number for level 3's last fight

**His (Dec 28):** “create a ‘fun’ metric for playtesting your bots”, before the level's redesigned. `node scripts/fun.mjs 4 10`: four pretend people, ten games, about 35 seconds. (Another five go to pretend people who just shoot whatever's nearest, for “Being clever”.)

**It was badly wrong the first time, and he said so** (Dec 28, of a fight it had given 79): “painfully boring. You just point and shoot and nothing does much damage to you ever… There is zero reason to use the sides because everything just dies by being shot… 95% Franks and kneelers, who as melee characters aren't scary to someone with a gun. Your ‘fun’ metric is way off.” It had never asked whether you were in any danger. Now that counts for more than anything, and with no danger in it nothing else saves it. That fight gets **5**. (It's been fitted to that one opinion, so it's sure to agree with it. The next one's the test.)

**It can't tell you a fight's fun.** Nobody in it's having any. It measures twelve things that go with fun, so that two versions can be compared, and so you can see which part sags. **When he says one thing and the number says another, he's right,** and the number wants changing.

| | It's good when |
|---|---|
| **Danger** | Two people who never move, and only shoot what's nearest, are dead in 20 seconds. Used to be, they beat Vurst and Fûtlong. And you're hurt a lot, by several of them at once |
| **Who it is** | No more than a third of them are only after you with their hands |
| **Punch** | You shoot something and it dies: a second at the most |
| **Tension** | It goes from calm to frightening and back, and you nearly die and don't |
| **Choices** | There are two to four sorts of enemy in sight, and the nearest often isn't the one to shoot |
| **Change** | Every 20 seconds is different from the last |
| **Room** | The fight takes you over a lot of the deck, and off the middle of it |
| **Big moments** | Something to tell somebody about, every 10 to 15 seconds. The fifth in a minute of the same thing hardly counts |
| **In it** | You're never stood with nothing to shoot, or lying on the floor |
| **Fair** | What hurt you was in front of you, and you didn't die all at once |
| **Close finish** | One or two goes, and under a minute left |
| **Being clever** | Thinking gets you there quicker than shooting whatever's nearest |

Each is 0 to 100. The number's all twelve multiplied together, with the two worst counting extra: one bad thing can't hide behind eleven good ones. What counts as good (`BANDS`) is Claude's guess.

## Does it know a bad fight when it sees one?

**These are from before he put it right,** and haven't been done again.

`CHECK=1`: the fight, broken on purpose. Three games each, so a few points either way is luck.

| | Score |
|---|---|
| Twice as many of them | 80 |
| **As it was, Dec 28** | **69** |
| Hardly anybody comes | 64 |
| Much too hard | 65, but anything from 42 to 88 |
| Bullet sponges | 63, give or take 15 |
| Only the ones on all fours | 42 |
| Nothing hurts | 39 |

Then two it had never seen while it was being put together:

| | Score | |
|---|---|---|
| Bosses that go on for ever | 22 | It knew |
| It's all snipers | 70 | **It didn't.** Being picked off from a long way away isn't in the number at all |

**So: trust it for big differences, not small ones.** Under about 8 points is nothing. It's weak on being sniped, on bullet sponges, on anything that's funny or looks good, and on the Boom, because bots never jump a gap.

## What it's said

Since it was put right: four good ones, four games each.

| | Fun | Stood still, you last | Only after you with their hands |
|---|---|---|---|
| What he played (Dec 28) | 5 | 150 s, and that's only when it stops looking | 84% |
| The rework after it | 69 ±9 | 14 s | 24% |
| Chaperones, fire, bells, and out in space | 75 ±10 | 12 s | 25% |
| His changes up to Vurst (no fireworks on Franks, so more of them are only hands) | 76 ±3 | 10 s | 49% |

Before that:

| | Fun | Tension | Room | Being clever | Left on the clock |
|---|---|---|---|---|---|
| Dec 28, as it was | 70 ±3 | 41 | 88 | 59 | 64 s |
| Dec 28, the climb redesigned (`js/holes.js`) | 79 ±3 | 46 | 100 | 100 | 45 s |

Four ordinary ones, ten games each. (A tear slamming shut was added to the list of big moments for the second. The bots were taught to go round, too, so some of “Being clever” is that.)

## Making it better

He scores a fight out of ten just after he's played it, and it goes here. With five or six of those, `BANDS` can be set by what he likes, in place of what Claude thinks he will.

| When | What he played | His score | The number |
|---|---|---|---|
| Dec 28 | The climb with the tears, sealed tiers, no checkpoints | No number: “painfully boring” | 79 then, 5 now |
