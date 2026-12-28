# Is it any fun? A number for level 3's last fight

**His (Dec 28):** “create a ‘fun’ metric for playtesting your bots”, before the level's redesigned. `node scripts/fun.mjs 4 10`: four pretend people, ten games, about 35 seconds. (Another five go to pretend people who just shoot whatever's nearest, for “Being clever”.)

**It can't tell you a fight's fun.** Nobody in it's having any. It measures ten things that go with fun, so that two versions can be compared, and so you can see which part sags. **When he says one thing and the number says another, he's right,** and the number wants changing.

| | It's good when |
|---|---|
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

Each is 0 to 100. The number's all ten multiplied together, with the two worst counting extra: one bad thing can't hide behind nine good ones. What counts as good (`BANDS`) is Claude's guess.

## Does it know a bad fight when it sees one?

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

| | Fun | Tension | Room | Being clever | Left on the clock |
|---|---|---|---|---|---|
| Dec 28, as it was | 70 ±3 | 41 | 88 | 59 | 64 s |
| Dec 28, the climb redesigned (`js/holes.js`) | 79 ±3 | 46 | 100 | 100 | 45 s |

Four ordinary ones, ten games each. (A tear slamming shut was added to the list of big moments for the second. The bots were taught to go round, too, so some of “Being clever” is that.)

## Making it better

He scores a fight out of ten just after he's played it, and it goes here. With five or six of those, `BANDS` can be set by what he likes, in place of what Claude thinks he will.

| When | What he played | His score | The number |
|---|---|---|---|
| | | | |
