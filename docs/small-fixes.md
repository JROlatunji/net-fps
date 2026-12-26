# Small things worth fixing

Found on Dec 26, going through `main` at `7eaa29a`: the code read, the tests run, simulated games logged, and the game looked at in a browser. **It's all built (Dec 26), but for #13, which the Groom said to leave as it is.** None of it changes how the game plays. This is what was found; every suggestion and every new word is Claude's, NOT approved.

**Seen** means it was made to happen. **Read** means it's plain in the code but wasn't watched happening. Sizes: S is a line or a few, M is up to an hour or so of care and testing.

## Do these first

| # | What's wrong | Why | Fix | |
|---|---|---|---|---|
| 1 | **Most of what Grace and Dr Quench say in the bride's fight is never heard.** In two games with four pretend guests, “They’re inside her! Listen for what the guests have got on, and hit those three!” was queued 23 times and said none. That's the line that tells you what to do | A waiting line is dropped after 4 s unless it's in `STILL` (`js/director.js`), and `stopped()` in `js/bride.js` queues up to eight at once | List them in `STILL`, each with when it stops being true, and shorten the queue. `shout2` should go before the jokes | Seen, S |
| 2 | **“Don’t ask! Just GO, before she fluxes on you again!” (`out2`) can't ever be said** | `STILL` asks for `c.exit`, which is gone: it's on each of `c.guts` now | `w.dir.c?.guts?.some((g) => g.exit)` | Seen, S |
| 3 | **The rehearsal can get stuck for good when only bots are on a side.** One of the five games tried did: the bot stands there and never hits its button | It stops 1.55 m from the button, and `buttons()` in `js/ward.js` wants it within 1.5 | 1.8, say | Seen, S |
| 4 | **Your bots start inside you.** All of them, on exactly your spot, for the first 20 s, so the first thing you see is pink polygons | `BotTeam.add` (`js/bot.js`) puts them where the host is. Real guests are spread out properly | At the start of a section, leave them where `addPlayer` put them | Seen, S |
| 5 | **The Ex's scream hangs up on Grace.** She's cut off mid-sentence, voice and all, every time the Ex uses her special | It goes through `hud.say`, which closes the call | Don't show it while anybody's talking | Seen, S |

The lines #1 loses, from three logged games: `shout2`, `flux11`, `who1` to `who3` and `dance2` every time they came up; `dance1`, `fort1` to `fort3`, `spat1` to `spat4`, `sweep2`, `bad2` and `melt2` most or some of the time.

## Things that look wrong

| # | What you see | Why | Fix | |
|---|---|---|---|---|
| 6 | **In level 2, blood, bits and confetti fall through the floor.** After a second, half of a burst was under it | Bits land at 0.045 m (`updateChunks`, `js/game.js`), and the lab's floor is at 3.2 | Give each its own floor: `y + 0.045` | Seen, S |
| 7 | **The splash when a drunk Intern's sick is never seen** | `splash()` always starts at 0.1 m, three metres under the bar | Pass it a height | Seen, S |
| 8 | **A white half-moon on the ground at the train door**, the first thing you see in level 2 | The rocket's 60 puffs of steam (`js/rocket.js`) sit at 0, 0, 0 till the rocket's first drawn | `visible = false` when they're made | Seen, S |
| 9 | A rat pokes about 40 cm out through the bar's east wall, for a moment | A leap isn't kept inside the room. `test-swarm` fails on it | Keep x and z in the room while it's in the air | Seen, S |
| 10 | The bunting hangs across the top of the STORES sign | Both are at the same height: `js/wedding.js` line 364, `js/maze.js` | Move one or the other | Seen, S |
| 11 | “Bubbles 0/8” and the like are hard to read over a white cuff | No backing on a laptop. Phones have one | The same dark panel | Seen, S |
| 12 | The DJ still has the old blocky hands | Known (`HANDOFF.md`) | New ones, like the others' | Known, bigger |

## Words on the screen

| # | Now | Problem | Suggestion | |
|---|---|---|---|---|
| 13 | “Call: Grace (Wife)” **(stays: the Groom)** | You're on your way to the wedding, and she's still owed a first dance | “Grace (Fiancée)”, or only “Grace”. It came in with the panel he sent a concept for on Dec 20, so it may be his | Seen, S |
| 14 | “Lassoed · mash E”, “Pinned · mash E” | The prompt under it says “Mash Attack”, and a phone has no E | “mash Attack” in both | Read, S |
| 15 | “Push the cake up the block: hold E at the cart” | On a phone it's a Use cart button | “Push the cake up the block”. The button's already there | Seen, S |
| 16 | “Everybody stand by a tap • 3 of 4” | If somebody's down it can't fill, and nothing says so | “Get Bryce up first”, with whoever it is | Read, S |
| 17 | “Somebody past every robot”, on the TV | Doesn't say what to do | “Somebody get past each robot” | Read, S |
| 18 | Controls, on a phone: “All roles · interact or escape” | Our jargon, not a guest's | “Grab, help up, break free” | Seen, S |
| 19 | “Hotdog Apocalypse · test build” | Fine now. Not on the night | Take out “test build” before the party | Seen, S |

## Dialogue

| # | What | Suggestion | |
|---|---|---|---|
| 20 | **Leaving the bar, the lines can come out in the wrong order:** “How much further?”, then “It’s not in here either!” A bot game did it: `mag7` got in before `mag9` had been said | Hold `mag7` till `mag10` has been said, not only queued (`js/chem.js`) | Seen, S |
| 21 | On your own, not as Jamal, you hear the same line every time you die (`wipe4` twice in a row) | A second one: “You’re back on your feet? Good. Have another go.” | Read, S |
| 22 | The same two wipe lines do for the whole game, and neither knows you're at Dr Quench's | Two for level 2. **Grace:** “All of you?! He’ll think you’re staying!” · “Get up, before he finds you all seats!” | Read, S |
| 23 | There's a pause after nearly every placeholder line: 0.9 s on average, 9 s of the 47 in the arrival, 3.5 after “Those things are your interns?!” The answer comes late, and so does the joke | Time each line by its recording, not by counting letters (`lineTime`, `js/grace.js`). The build can write the lengths down | Seen, M |
| 24 | `cut1` to `cut3`, Dr Quench as the cables come off, hardly get a turn: `out1` and `plan1` take the first ones | Say `cut1` after `plan2`, or leave it. They're good ones to lose | Read, S |

## Small gameplay tweaks

| # | What | Suggestion | |
|---|---|---|---|
| 25 | Grace's “the cart won’t push itself” comes by frames, not seconds: more than twice as soon on a 144 Hz screen | Count real time in `updateHud` (`stayT`, and `blackT` with it) | Read, S |
| 26 | A new guest starts as one of the same six characters, so with a crowd a lot of them get moved off who they were shown | Pick from everybody but Jamal (`DEFAULT_SETTINGS`, `js/main.js`) | Read, S |
| 27 | The message with the link to the game has no picture | A picture of the title screen, `images/share.jpg`, and `og:image` in `index.html`. (`docs/social-preview.png` is of something else, from before the game) | Read, S |

## Tests that failed on `main`

Two did, and `ship.sh` let them by. Both pass now.

- `test-swarm`: #9.
- `test-switchoff`: level 3 has no card for a wipe. Nobody can die in it yet. Add `space` to `CARDS` in `js/wiped.js`: “Please Return Your Helmets”, say.

Everything else passes. (`test-m1` failed one check about walking while other tests were running, and passed on its own.)

## Looked for, and not found

- **Shub-Dogoth vanishing as the fight starts** (HANDOFF.md, “Known gaps”). Hosted from a TV with the seven bots and the city it was seen in: 30 s into the fight, still there. That's one try, so it isn't proof it's gone.
- Missing voices, two lines with one name, and page errors: none on any of the screens looked at. (The stores were saying two of the bride's lines. Somebody else fixed that the same day.)

**Not looked at:** a real phone, how anything sounds, and a room full of real people.
