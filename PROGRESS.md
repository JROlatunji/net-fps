# Til Death Do Us Part-y: progress

A co-op horde game for the Groom's bachelor party (Feb 14, 2027), built on net-fps.
One page (index.html), one sim (js/sim.js). Solo is the same code path a co-op
host runs, with one player.

## Milestones

- [x] Checkpoint 0: reuse map and design questions (all answered).
- [x] Milestone 1: solo combat on the test street. The Groom approved it on Dec 16, 2026.
- [x] Phone controls (moved ahead of Milestone 2 by the Groom). Approved with Milestone 1.
- [ ] **Milestone 2: the rest of Level 1, solo** (route, full roster, director, drink calls, Grace, checkpoints, intro). Built Dec 16 on `claude/m2-level1` and on gh-pages; waiting for the Groom's playtest.
- Dec 20: drinking is switched off until the main loop is settled (the Groom). `DRINKING` in js/drinks.js: sip and shot calls, the Drinks tally, the Cheers break's drink and banner, and sips to hand out after a fast detour. The 10 s lull after an objective stays. Set it to `true` to bring them all back.
- Dec 21: the cart run and the Franken-Mass (Jamal's design, the "Level 1 squad objectives" doc). Hold E at the cart to push (no swinging while you push). Sauce stands over Broadway are the safe houses and checkpoints: the cart rolling under one Sauces its pusher (tomato; tomato and mustard from 6 players), and a wipe restarts there. Sauce draws Franks of its kind within 12 m. The Franken-Mass (his model) waits at the Canal Street gate, eats every hotdog that reaches it (+150), and hotdogs run up the block to feed it; the Sauced lead them off, the clean kill it, then the laundromat washes the sauce off. Not approved by Jamal: its health, 5,000 a clean player (850, his number, went down in 4 s); solo has no stands and no feeders. `node scripts/test-cartrun.mjs` plays it with 2 to 16 bots.
- Dec 22: being Sauced is the cart malfunctioning (the Groom's canon), not a stand dousing you. Grace's `sauce1`, `sauced`, `mustard1` and `tipSauced` say so, and the cart rattles, blows and splatters its pusher (`js/ex-effects.js`). The HUD no longer names the next sauce, and the stands lost their ketchup and mustard tanks. Steering moves you the way you press.
- Dec 22: the Franken-Mass rebuilt, ROUGH, NOT approved, on `claude/beautiful-gauss-udnott` only (`?cp=9`, `&sauced` to be the Sauced one; bots from the pause menu). It chases the clean, hotdogs chase the Sauced. Hit it till it pukes and floods its corner; hotdogs dragged through the flood turn green; enough green ones make it sick, and only then is it really hurt. From round 2 it also floods the way it looks. Not fed in 26 s, it eats a cake tier. Solo it's a plain fight. The four-corner arena is east of Broadway, shut until the fight. All numbers (`FRANKEN_MOVES`, `FRANKEN_HP`, `FEED`) are Claude's; Grace's `mass*` lines aren't recorded.
- Dec 22: the Franken-Mass's cutscene (`EMERGE` in js/director.js, `cutCamera` in js/game.js): 8 s, once a game, not after a wipe. Grace's lines gone through (NOT approved): 16 cut, the rest shortened, new ones for the boss, the Bomber, Lasso, Wiener Dog, shield and a half-eaten cake. Story lines play once a game (`tell`). Recordings of cut lines stay in `audio/grace/` but don't ship. A Franken-Mass can only eat back half of what a round took off it, and 8 green hotdogs at most make it sick.
- Dec 22: the Franken-Mass animated throughout (`drawMass` in js/game.js). Its own Hit and Death clips are used now; the ones its model lacks (rearing up, puking, chasing, begging, gagging, sick, getting up spinning, eating a tier) are made in code over its Idle and Walk (`MADE` in js/cast.js) and every clip blends into the next. Fixed on the way: the Photographer's film cancelled its moves, and standing still in the flood kept it from ever getting hungry.
- Dec 22: the Franken-Mass is now **Shub-Dogoth** (the Groom's name for it, after Lovecraft's Shub-Niggurath). Only the name changed: the code still says `franken` and `mass`, and entries above keep the old name. It has a death cutscene (`DEATH` and `die` in js/director.js, `Dying` in js/cast.js, `cutCamera` in js/game.js): 10 s, filmed from wherever there's room. The street opens when it's over, but a wipe can't undo the win from the killing blow on.
- Dec 22: Shub-Dogoth's acid and mustard (the Groom's design; rough, numbers and Grace's lines NOT approved; this replaces "green ones make it sick" above). Acid is good for it: a hotdog that's been through it is green and heals it 350 (a plain one 150), or 7% and 3% of a small team's bar. Mustard bottles stand round the arena while there's acid (`BOTTLES` in js/level1.js): walk over one to take it, attack to throw it. The pool it breaks in turns yellow; hotdogs through that go yellow, and enough of them eaten (one a clean player, 2 to 6) make it sick, still the only time it's really hurt. Acid turns yellow hotdogs green again, a Bomber's pool too (the Groom's rule; where pools overlap it's mustard), so every pool wants mustard: Grace says so, and the bots do it. It turns any mustard pool it gets to back to acid, and goes back for one unless someone clean is within 8 m (`sour` in `FRANKEN_MOVES`). It's hungry for 45 s now (was 26), and follows the clean while it is. Solo is still a plain fight, without mustard.
- Dec 22: Shub-Dogoth's health bar has a rally part (the Groom's idea; numbers NOT approved, `rally` in `FRANKEN_MOVES`): 70% of any damage lingers in orange and drains at 0.5% of the bar a second. It can only heal back up to the orange, so the rest is kept for good. This replaces the hidden caps on its healing.
- Dec 22: the mustard fight balanced with bots and animated (NOT approved). 1,250 health a player (less each for 2 to 5), sick 10 s at most (it gets up early once 40% of its bar's gone in one go, so no team skips the rounds), a lash does 20, champagne in the arena that's back out each time it's sick (`fight` in `PICKUPS`), 7 hotdogs at once for each clean player. Mortal bots win 29 of 32 fights at 2 to 16 players, mostly in 1 to 4 minutes and 2 to 4 rounds. New clips `Sour`, `Stalk` and `Gloat` (js/cast.js); a throwing arm, a bottle in a teammate's fist, drips, woozy yellow hotdogs, and a pool's new colour spreading over the old.
- Dec 22: Shub-Dogoth eats the cake, and **the game ends after its fight** (the Groom's calls; details NOT approved). It comes up under the cart, through the last sauce stand, throws the cart over Canal Street, swallows the cake, and hotdog tentacles block the street in place of the gate (`EMERGE` in `js/director.js`; `flingCart` and `updateTentacles` in `js/scenery.js`). With no cake to steal, starved it eats a bit of itself: +15% (`self`). Two players now face 1.05 times the health each. When it dies the stage is `demo`: "Demo over!" stays up and the host can replay. Canal Street and on are still there with a whole cake (`?cp=3`), but nothing leads to them.
- Dec 22: Grace reacts to everything up to the end of the fight (lines NOT approved, not recorded): new are `cab1`, `tier1`, `mass1b`, `massThrow`, `massMiss`, `massGag`, `massSelf`, `massRally`, `massLow`, `massAlone`.
- Dec 22: bot teammates can be picked on the room screen before hosting (the Groom's ask): the pause menu's list, saved with the settings. Not on the `?net=1` host form: that session can't run bots.
- Dec 22: **Host as observer (TV)** on the room screen (the Groom's ask; the camera's picks NOT approved). The TV runs the game with no player of its own (`observer` in `js/p2p.js`; all 16 seats are guests'), shows the address and room code until someone's in (time waits too), then films in third person (`observe` in `js/game.js`: whoever's in the thick of it, at least 7 s each, those not on lately first). Kept awake, not fullscreen unless you make it so (F11; the Groom); Esc or a click opens the menu. Not tested with real phones or on a real TV.
- Dec 22: loose ends tied up before the new cake. The intro no longer waits for every last guest: with half the party at the cart it goes on after 15 s (`STRAGGLERS`, NOT approved), and jumping there counts. If everyone clean, or everyone Sauced, leaves mid-fight, Grace says to just keep hitting Shub-Dogoth. Her lines there wait their turn instead of cutting each other off. The TV keeps whoever it's on in sight and stacks name tags. Stale tests brought up to date (`test-m1`, `test-powerups`, `test-sim`; `--mortal` for a bot that can go down). Still open: about 50 of Grace's lines up to the end of the fight aren't recorded; numbers and lines await the Groom; no run yet with real phones or a real TV.
- Dec 22: the block is a street to cross (the Groom: "block the sidewalks not the road"). Debris (`DEBRIS`, level1.js) shuts one sidewalk and then the other, so the cart crosses Broadway four times. Cabs run straight down both lanes, southbound only so they always come from in front, one every 3.5 s, and between them cover the whole road: staying in it wrecks the cake. The cart is solid now (`rollCart`), can use the sidewalks, and cabs honk at it about 3 s out. Bots wait for a gap (`cartSteer`). Layout, cab numbers NOT approved. Shub-Dogoth's arena has no debris.
- Dec 22: the TV's camera keeps out of walls, awnings, marquees and signs, and never has a wall between it and whoever it's on (`observe` in js/game.js; `scripts/test-observer.mjs`). It moves on to somebody else every 10 s (`OBSERVER.hold`, NOT approved). Pushing the cart into the couch by the start no longer throws you onto the roof, and on the block anyone down for 15 s comes back in the room with the moving boxes (the Groom).
- Dec 22: hotdogs don't chase the Sauced until Shub-Dogoth's fight (the Groom); on the block being Sauced only means you can't push. Grace explains the chase in the fight instead (`mass2`, in place of `turn1` and `mustard1`; NOT approved). The cart only blows tomato now, and the ketchup and mustard hotdogs that went with the two sauces are gone: every Frank goes for anyone Sauced. The bottles you throw at Shub-Dogoth's pools stay.
- Dec 22: the Sauced aren't tinted red any more (the Groom): tomato sauce is drawn over their own textures (`saucedSkin` in js/ex-effects.js) and a tomato sits over their name; in Shub-Dogoth's fight the clean get a sparkle. Your name is your character's until you type one in Settings; two people typing the same one get numbered (`uniqueName` in js/team.js). Nobody plays a character who's taken (the Groom): the host gives the next guest somebody free and tells them, and a bot makes way for a person (`freeGuest` in js/party.js). There are 12 characters and 16 seats, so guests 13 to 16 double up, never on the groom. Hotdogs no longer spawn inside the walk-up: the 15 that open the block (8 for two of you, 12 for three; NOT approved) come from its north end, as they were meant to. Two bots alone get past the block only about half the time, before and after this.
- Dec 22: a bottle shaken past ten bubbles blows up in the hand (the Groom, for himself and the Best Man): glass, foam and champagne on your eyes, a jagged neck in your fist, then a fresh bottle (`bottleBurst`, `brokenBottle` in js/ex-effects.js, `poseBurst` in js/game.js; teammates see it too, `animateGuest`). You're without one for 5 s, was 1 (`FIZZ.replaceTime`, his number); `BURST` times the animation to it. On the working branch only.
- Dec 22: the cake looks like a cake (the Groom: "fewer larger hotdogs"): three white-iced tiers of 6, 5 and 4 big hotdogs stood on end, cherries, a gold board and a bigger couple (`scripts/wedding-cake.py`). It still loses seven pieces from the top: the couple, then icing and hotdogs in turn. So the cart guy says three tiers, and `tier1` is about the little bride and groom. On the working branch only.
- Dec 22: Shub-Dogoth jumps clear when it's stuck (the Groom's ask; `jump` in `FRANKEN_MOVES`, `leap` in js/specials.js; numbers NOT approved): a second of getting nowhere and it leaps over whatever's in the way, 3 m up and at most 9 m off.
- Dec 22: the bodega's gone (the Groom: "it's not used anymore"), with its basement, breaker, back door and health pack. A shut tattoo place stands there: Shub-Dogoth's corner and Grace's call (`massTo1`) go by its sign now. The name is Claude's pick, NOT approved.
- Dec 22: specials rebalanced (the Groom's ask; published at his word, numbers NOT approved one by one). Charge is per character (`CHARGE` in js/party.js) and effects run from least to full (`specialStats` in js/combat.js). R pressed in the middle of a flurry now goes next (it used to wait until you stopped clicking). Measured with bots, one of each beside two plain fighters: everyone's team does better than with no special. Grace's opening lines for the Best Man, Ring Bearer, Ex, Manager, Crasher and DJ, and her bubbles tip, changed: their recordings are gone and need redoing. **A new passive for each was built and held back by the Groom**: it's in 34da3f3, and the commit after it takes it out.
- Dec 23: **Level 2's arrival** (the Groom's concept picture; `?level=2`; `js/level2.js`, `js/lab.js`): the train, the walkway over the sea, the wrecked lab, the rocket, rain and lightning, two of Codex's Interns a player (and two more) to warm up on, Grace's and Dr Quench's first lines. The Interns leave you alone till he's finished, or till somebody hits one, then all come at once (his calls). Dr Quench is a white blob for now (his call). Both doors are shut: nothing's inside yet. The sizes, numbers and weather sounds are Claude's, NOT approved.
- Dec 23: **Quarantine**, level 2's first room (`js/ward.js`, drawn by `js/lab.js`): half of you through each door, glass between, screens showing who the other side has to kill, three goes, then you meet at the far end by a sealed door (the chemistry lab's, not built). The TV's screens only show snow, so it doesn't give it away. All the numbers (`QUARANTINE` in js/level2.js, the Interns' in js/horde.js) are Claude's, NOT approved. The clothes are drawn bigger than the models (`BIG` in js/lab.js), so they read across the ward.
- Dec 23: Quarantine rebalanced after the Groom played it ("almost impossible"): only a couple of Interns after each of you at once, slower, one hit each; the dressed-up ones only take hits aimed at them; no more monsters for a wrong one; a wipe restarts the go. Set by `scripts/test-people.mjs` (clumsy pretend people), where 1, 2, 4 and 8 of them now all get through; before, none did, dying every 13 s. Waiting for him to try it.
- Dec 24: **airlocks into Quarantine** (the Groom's sketch): the front doors shut only once everyone's in and the sides are even, then the inner ones open; panels over them count you in; Dr Quench's lines rewritten round it (`lock1` to `lock4`, `ward1`, `ward7` in js/grace.js, drafts). He's on about 20 screens, on and in the lab only (none on the train or walkway: the Groom), crying, cut from the Groom's two emotion sheets (`buildCrying`, `react` in js/lab.js; which face goes with what is Claude's, NOT approved: `TAKES`, `HEARS`, `IDLE`, and the third thing in each of his lines in js/grace.js). How long it waits (`LOCK` in js/level2.js) is Claude's, NOT approved.
- Dec 24: **Quarantine is a new design, the steriliser** (`js/ward.js`; the Groom: "the design doesn't work of calling out hats", and nothing was attacking): lead a big one nothing hurts onto your grid, and the other team's button fries it. The hats are only for looks now. Interns come in waves. Balanced on `scripts/test-people.mjs`, which now fails if it's too quiet as well as too hard. Every number's Claude's, NOT approved.
- Dec 24: **wedding decorations** (`js/wedding.js`), with the Groom's picture of the happy couple on the front (banners go on the building ONLY, he says). **The bride being a zombie is a surprise**: nothing before the reactor hall may give it away. What the banners say is Claude's, NOT approved.
- Dec 24: **Quarantine is three rooms now** (the Groom: "fight through hordes of these creatures for a few minutes before getting into the heavily mechanic cooperative stuff"): the ceremony, the reception, then the steriliser with the hats back. `&cp=11`, `12`, `13`. Details in `docs/level-2.md`. The lab's 50 m longer. Dr Quench's `hall1` and `hall2` are drafts. NOT approved.
- Dec 24: **placeholder voices** for every line with no recording, read by Kokoro (free, run here: `scripts/placeholder-voices.py`) into `audio/placeholder/`. A real recording in `audio/grace/` always wins. Run it again when lines change. Claude can't hear them.
- Dec 24: the lab's front is rebuilt round the picture of the happy couple, over the two doors (`js/wedding.js`), and **Dr Quench says who he is and why he's getting married outside**: the front doors are shut till he's finished (`lab2` to `lab8`), the Interns are dead, and he's asked you in (`lock1`). `ward1` to `ward5` are gone. Words NOT approved.
- Dec 24: fixed a stuck room: a guest knocked through a shut door could never be killed (`stepHall`); stragglers are fetched into the steriliser, and a grid nobody fires goes off by itself.
- Dec 24: banners and signs on the lab's front use ordinary materials, NOT `game.lambert` (its PS1 bending wrecked them: the Groom, "bugged and warped"); the institute's name is a big sign on the roof. Both have to stay easy to see from the walkway.
- Dec 24: **the steriliser goes in turns** (the Groom chose it): fight, quiet, one team's turn with the other safe, then swap; three rounds (`stepTrap` in `js/ward.js`). **Never put fighting and a trick at the same time in the later rooms either.**
- Dec 24: **only plain Interns in Quarantine, and outside; costumes only in the last room** (the Groom). The ones in costume (`DRESSED` in js/horde.js, `COSTUMES` in js/level2.js) are what the grid's for; the Breakthrough isn't used. `hall2`, `turn2`, `ward9` rewritten, drafts.
- Dec 24: the ones in costume can be killed by hand, but have a lot more health (`tough`); that counts for the right one too. **The Interns are Jamal's old interns** (`lab9`, the Groom's idea, words near his). `lock1` and `ward7` rewritten to fit, drafts.
- Dec 25: **the steriliser is "save the one that's still human"** (the Groom's design: kill every Intern EXCEPT the special one, both sides at once, which does no damage; zapping it with others is a fail). The why (still human, can be changed back, has a staff pass for the doors) is Claude's, NOT approved, and so are `hall2`, `ward6`, `ward8`, `ward9`, `zap1`, `zap2`, `lost1`, `lost2`, `saved1`. The turns are gone. The people who've been changed back are boxes (`buildPeople` in js/lab.js), till there's a model.
- Dec 25: **Quarantine is the Carousel** (his call after "3 linear sections is BORING" and three reasons he didn't like): one hall, rooms that go round it, couples to get back together, hazards only the other side can stop, and a first dance with the glass up. `docs/level-2.md` has all of it. The old rooms, grid and turns are gone. The numbers and words are Claude's, NOT approved. Only 48 Interns were ever drawn at once before (`dogKinds` in js/game.js): fixed.
- Dec 25: Blender runs here (`pip install bpy==5.3.1`, Python 3.13), so Claude can model now Codex is out of credit. He asked for the interns first; not started.
- Dec 25: the banners are off the lab's front. One welcome sign stands between the doors, after his reference (`WELCOME`, js/wedding.js). What it says is Claude's, NOT approved. The picture of the two of them is on it, over the words (his call).
- Dec 25: **Dr Quench is modelled, rigged and animated in Blender** (`models/level-2/DrQuench/`: `atlas.py` cuts his texture out of the Groom's concept, `build.py` makes the mesh, 23 bones and 5 clips) and stands in his window (`this.quench`, js/lab.js), which is a bit bigger. `Phone` while he talks, `Despair` now and then, else `Idle`; `PullLever` and `Trapped` wait for later rooms.
- Dec 25: **the bride, the magnet and the power supply are modelled** in Blender from his concepts (`models/level-2/Bride/`, `models/level-2/Items/`; how to put them on her and when her hits land: `models/level-2/README.md`). 42 bones, 9 clips. NOT in the game yet, on purpose: she's for the reactor hall, and a surprise. The concoction: he said ignore it.
- Dec 25: he played the Carousel: “truly the worst”, no need to talk, doesn't feel like spinning, wants the pews back. **Reset to the FIRST plan (`docs/level-2.md`) to iterate from, in a deck in his Google Drive called “Level 2 plan”: when he says “look at the deck”, read it back from Drive and compare with `docs/decks/`. Still room, pews, glass; nothing spins; the boss should use every room's trick. BUILD NOTHING till he says so.** Any new encounter must be impossible for a team that doesn't talk: test that.
- Dec 25: Dr Quench's lines rewritten so nothing contradicts; the facts are in `docs/level-2.md`, “What everybody knows”.
- Dec 25: **the story changed (the Groom):** Dr Quench KILLED and mutated everyone at the institute, for guests at his own wedding and for revenge on Jamal. Grace sends you in to stop him and get the magnet. Lines rewritten to match; facts in `docs/level-2.md`, “What everybody knows”.
- Dec 25: **all of level 2's dialogue rewritten.** Dr Quench does NOT think he's killed anyone (that line was “awful”): nobody wants him at their wedding, so he's made everyone come to his, and he only lets it slip. How he talks: `docs/level-2.md`, and the note in `js/grace.js`.
- Dec 25: **the first room is the Interns' office** (the Groom's design; the reason why, the lines and the numbers Claude's, NOT approved): still, low, pews and glass, whiteboards. Three Interns in costume each side, one costume on both; hit its button on both sides, or the floor opens into the lab below. New Intern (his concept; 100 health, 8 damage, 5.5 m/s): crawls, and drops out of ducts. The Carousel's gone. The glass is steamed up so you can't see their costumes (Claude's: otherwise nobody has to talk). `js/ward.js`, `js/office.js`. He asked how many costumes two more rooms (match 2, match 3) would need: 7.
- Dec 25: **you find out in the airlock** (the Groom): any button opens your side's door; once everybody's in and up it shuts, he asks who you said, and right or wrong comes then. Wrong: the airlock's floor goes, not the office's. The biolab's under it now, with young men and women on the machines (`models/level-2/People`) who turn into Interns and attack. Nothing can hurt you in the airlock (Claude's: they were hitting through its wall). **`PLAYTEST_HATS` is TEMPORARY, to be taken out (`CLAUDE.md`).**
- Dec 25: nobody introduced Dr Quench to the bride: **he built her** (the Groom). So the guest on both sides is his best man and her maid of honour, and he'd sent Jamal a message saying who. Six lines changed.
- Dec 25: an invisible wall keeps each side to its own half of the airlock (gate `between`). Grace's how-to-play tips are for level 1 only, and wait for whoever's talking (`Game.tip`, `Hud.talking`): the bottle one was cutting Dr Quench off. A story line cut off by Grace gets told again.
- Dec 25: **waves** (the Groom: “still way too easy”): three, each worse; costumed ones once a wave; Interns along the walls and ceiling (`h.cling`); the **psycho** (`models/level-2/Psycho`, his “psychotic jumping bloodthirsty interns”) from the second; the third's meant to be impossible. Bots hit half as hard in there (`BOTS`, js/horde.js; Claude's): they were killing a wave in 8 s. Fixed: after your whole side went down you got up and the bots on it were left dead. All the numbers Claude's, NOT approved.
- Dec 25: **the second room, the stores** (the Groom's design): a dark corridor a side, four costumes met one at a time, then a room with the buttons, waves and nobody in costume. Two of the four are on both sides. The first draft was a maze with a button down each dead end; he changed it before it went out.
- Dec 25: from when the front doors shut, a bride or a groom over everybody's head, the way the tomato and the sparkle were (the Groom). Pathfinding: up against a thin wall it could pick the far side of it (`reachableNear`, js/nav.js).
- Dec 25: he played it: “great but… way too easy. I think I didn't take damage even one time”. It had only been tuned on clumsy players: `scripts/test-skilled.mjs` is the other end. Interns lunge, can't be stopped mid-swing by a light hit, more swing at once; bigger waves; and it adapts (`HEAT`, ward.js `howWas`). The second room is now a **procedurally generated maze** (`js/labmaze.js`), new every go, twice as long, with a horde at each costume (his). Numbers Claude's, NOT approved.
- Dec 25: “the game froze and died” falling through the floor after room 2: `hallOf` (level2.js) read the airlock's head count as the room number, so every frame threw; fixed, with a check in `test-ward.mjs`. The bride and groom over heads are now **his own picture**, square for square (`THEM` in ex-effects.js; three tries of Claude's rejected). Names over heads are now page text over the picture (`js/nametags.js`), so they're sharp at any resolution, his: “no matter what”.
- Dec 25: “too hard 😔 at least for 4 players. Tone it down a bit and have health packs in the room to the second part”. Fewer in every horde and wave, 10 damage, `HEAT.most` 1.45, and packs in the airlock, inside the maze door and by the buttons. The hats stay in: still play testing. (Only the first room: “change the maze hordes back because I haven't playtested that part yet. The first room was difficult”: `WAVES_2`, `HEAT_2` and `hit` in level2.js are the second room's, as they were.) **Level 2's health packs had never been drawn** (lab.js never did, only New York's scenery.js): they worked, but nobody could see them; `buildAid`. And the aisle's red runner no longer stops halfway (short lengths, polygonOffset).
- Dec 25: he's played the second room: “just a little too hard, but really fun. Very softly reduce difficulty”. About a tenth off (`HALLS[1].hit` 1.1, `HEAT_2.most` 1.7, one fewer here and there in `MEETINGS`, `BREATH` 0.5). Don't take much more off it.
- Dec 25: an overfilled bottle no longer hurts whoever's holding it: “not attacking is punishment enough”. The 5 s without one stays. Every level, the Groom and the Best Man.
- Dec 25: **the TV waits.** His: “start the server but not load bots in until: load bots button is pushed, or a player logs in (then the bots load in too)”. The button's under the room code (`BotTeam.hold` and `load` in bot.js); with no bots picked it opens the menu where you pick them.
- Dec 25: **the Venue Manager's special is a shield** (his): 3 to 6 s nothing hurts anyone within 5 to 8 m of him, bubble round each, blue edge and health bar if it's you; and his clipboard sits low so it doesn't block the view (`trio-moves.py`). Second room, his: costumed Interns have twice the health and their bodies lie there 5 times longer, still dressed; **waiting in the airlock through the third wave isn't safe** (`swamp` in ward.js), both rooms; **a lit button hit again goes out** (`mash`: not in the first second).
- Dec 25: **the chemistry lab** (“the concoction. This one I really like but needs more rules”). His rules: bride throws to groom and groom to bride; pass it on and you're mutated (tag), and touching it again explodes; across 3 or 4 times. Claude's four pipes were thrown out before he ever played them: one lesson a room. Docs: level-2.md. Bots do it in about 50 s; nobody real has.
- Dec 25: **the Breakthrough**'s in the chemistry lab (`BREAKER` in horde.js, `breakers` in chem.js), and the room's dressed for the toast (`js/chemtoast.js`): “a total lack of wedding theme in this room”.
- Dec 25: the chemistry lab again, all his: starts with nobody in it; the door's barred for the toast, mwahahaha; everybody holds a switch at once to make the concoction (`mix` in chem.js); and **the concoction's got a face** (`js/goo.js`), big, in both hands, with a mood for how long it's got.
- Dec 25: the concoction's **four runs** (his): a practice with no enemies (it hurts just as much if it goes off: his), then harder, harder and harder (`CHEM.runs`).
- Dec 25: the concoction has **buttons of its own** (`chemButton` in hud.js): hold to pour it in, pick up, throw (Attack turns into Throw), pour it on. **Holding Attack throws**: “holding attack didn't throw the concoction on my playthrough” (it wanted a fresh press, after half a second, with somebody dead ahead; `c.free` in chem.js). The tables' tops don't flicker.
- Dec 25: **rats** in the chemistry lab instead of Interns (his): the Control Group (`RAT` in horde.js).
- Dec 25: **the bride** is in (his design; `js/bride.js`, `js/bridehall.js`, `scripts/test-bride.mjs`; `&cp=20`), straight after the chemistry lab. The operating theatre and the high current lab aren't built. After her: the run to the rocket.
- Dec 25: new words when the link's shared (his): `index.html`.
- Dec 25: the concoction's door has a **Melt** button, one press (his: “Do I have to HOLD the throw button or press it? That's confusing”); throw it from too far and Grace says to pour it on from closer (`far1`). The bars properly melt (`js/melt.js`), and Dr Quench watches on screens either side of the door, with a line for each.
- Dec 25: the chemistry lab is **the wedding's bar** (his), with **drunk Interns** in it for the practice run (`js/weddingbar.js`, `js/drunk.js`). He turned down a "loving cup" story: don't bring it back.
- Dec 25: joining a game that's on a TV asks whether you want the voices on your own device too (his); it's in the pause menu as well (`pickVoices` in main.js).
- Dec 25: fixed monsters losing their places for good on a host that stuttered (`tickWorld` with no time passed).
- Dec 25: **level 2's soundtrack** is the Groom's *The Last Door Locked* (`audio/the-last-door-locked.mp3`; it replaced one he'd come to hate, which is deleted; `MUSIC_2` in audio.js), by the same rules as Titan Maw: in with the fighting, out when there's none. It loops whole: don't trim it.
- Dec 25: **start from any level or phase** (his: “somewhat hidden but not a secret”): the line at the bottom of the main menu (`STARTS` in main.js). It calls the bride's room “The reactor hall”, so as not to give her away.
- Dec 25: the bar's a lot harder (his: “painfully easy. Especially with more than 2 players”): a shorter fuse with every bar and for more of you (`CHEM.fuses`), more rats, who don't stop while you're at the taps, more Breakthroughs. And **the power supply's the magnet's, never the rocket's** (his).
- NEXT (the Groom): get Quarantine right, then the rest, room by room: `docs/level-2.md`. Space is Level 3. (Building a new cake on Canal Street is dropped: they go and get this one back.)
- [ ] Milestone 3: host + 15 players, horde in snapshots, 16-browser test.
- [ ] Then: confirm order (phone controls, selfies/classes, other levels).

## Where things live (Milestone 2)

| File | What |
|---|---|
| js/level1.js | Level 1 as data: every box, ground, stage, checkpoint, spawn, lamp, the cart path, the train, the boss arena |
| js/geo.js | Collision over level1.js's boxes, with gates (barriers, canal gate, subway gate, train) that open and close |
| js/nav.js | Walk graph and flow fields so hotdogs path round buildings, up stairs and down manholes |
| js/horde.js | Every hotdog kind: states, chasing, attack slots (3 on a player at once), the spawner |
| js/specials.js | Lasso, Wiener Dog, Bomber, Sniper, Sizzle and the Chili Dogfather's moves |
| js/director.js | Stages, objectives, peaks and lulls, the cart, taxis, train, ferry, boss, checkpoints, wipes |
| js/drinks.js, js/grace.js | Solo drink calls and their reasons; Grace's lines (all DRAFT), each with a mood for her call portrait (images/grace/, Dec 20) |
| js/combat.js | Groom kit, plus mash-E escapes (block, push, Liquid Courage and I Do cut Dec 21) |
| js/sim.js | Shared world: players, horde, combat, director, hazards, snapshots (solo = a co-op host with one player) |
| js/game.js | Rendering, viewmodel, effects, input, HUD, events → sounds. Hotdog walk clips run at each dog's drawn ground speed (GAIT, Dec 17: not a Groom-approved number) |
| js/audio.js, scripts/sounds.py | Every sound (redone Dec 22, NOT approved: nobody has listened to it yet). scripts/sounds.py makes audio/sounds.bin from free recordings (audio/CREDITS.txt) and synthesis; `EVENTS` in js/audio.js says what each thing sounds like. Music as before (Jamal's audio/titan-maw.mp3, follows the fighting); Grace's recordings untouched, everything dips under her |
| docs/GAME.md | PJ Accetturo's game-dev working brief (reference; how it applies is in DESIGN.md, Working method) |
| js/scenery.js | Level 1 drawn from level1.js (textures, lamps, cars, carts and the cart guy, hazards, safe-room doors) |
| js/models.js | Hotdog kinds, bottle, cork gun, pixel textures |
| js/hud.js | HUD: objective and bar, subtitles, drink banner and tally, title cards, Cheers, letterbox, fade, skills |
| js/touch.js | Phone controls: stick, look, Attack, Special, Jump, pause |
| js/loadout.js | The weapon-pick test (Dec 17): confetti cannon or bouquet in place of the cork gun, taken with a sip at the cooler. Its numbers (`TEST`) are Claude's, NOT approved |
| js/bot.js | Test bot (`?bot=1`) and bot teammates (pause menu, `BotTeam`), testing only | (`?pick=`, `?route=` drive the weapon-pick test)
| scripts/test-sim.mjs | `npm run test:sim`: headless sim test (250-hotdog timing, the bot plays Level 1) |
| scripts/test-m1.mjs | `npm test`: browser checks (needs Playwright Chromium; written for M1) |

## Approved numbers (Milestone 1)

- Groom: 150 HP, jog 5.5 m/s, sprint (Shift) 8.5 m/s, jump on Space. No dodge.
- Stamina 100; block 15 per hit; push 25; regen 20/s after 1 s.
- Light: 0.35 s, up to 2 targets, 70°, 2.2 m, 50 dmg, stagger 0.4 s / 0.5 m.
- Heavy: fires by itself at 0.6 s hold, 0.5 s swing, 120°, 2.6 m, 100 dmg, stagger 0.8 s / 2 m.
- Push and block: cut Dec 21, 2026.
- Hit-stop 75 ms on your own screen only.
- Cork gun: 6 corks, 100 dmg, 1 a second, R swaps, no reload; crate refills once per checkpoint.
- Frank: 100 HP, hits 8. Foot-long: 150 HP, 7 m/s, 1.8 m reach, hits 10. About 1 hit / 1.2 s, wind-up 0.45 s.
- Spot 15 m, shamble 1.2 m/s.
- Solo spawner: steady 30, rush of 30 from one alley every 24 s, Foot-long pack of 5 every second rush, cap 60. Hard cap 250.
- Solo down = wipe: back to the checkpoint.
- PS1: 240 tall at screen width, dithering on (Settings toggle). Target 30 fps.
- Texture warping fades out within 6 m of the camera (none within 1.5 m), so close walls don't smear at the screen edges (Groom's playtest, Dec 16). Settings toggle "PS1 texture wobble".

## Approved for Milestone 2 (Dec 16, 2026)

Questions 1–7 (Bruiser, Shieldbearer) answered one by one; the Groom then said
"use Claude's pick for all remaining questions", so the rest are the picks below.

- Pace: each section 3–5 min, so Level 1 is about 20–25 min (replaces 8–10).
- Intro: replaced by the Groom's change below (Dec 16 playtest).
- Fade to black only for the train → ferry and ferry → Liberty Island; the rest is one walk.
- Checkpoints (9): the start of each section, plus just before the breaker,
  the platform hold, the ferry defence and the boss. Since Dec 16 the section starts are safe rooms (below).
- Cart: rolls at walking pace while you're within 6 m, stops otherwise; 1000 HP;
  destroyed = objective fails, sip, back to the checkpoint.
- Subway: hold the platform 90 s (countdown). Ferry: the cure cooks 2 min.
- Starting area: walk-up on moving day, JANDALS / MARMITE / DO NOT OPEN (GRACE)
  moving boxes as dummies (just boxes, no hotdog statues), cooler. No Bryce in solo (his couch only).
  Photo booth waits for selfies.
- Bratwurst Bruiser: 400 HP, 3 m/s, slam 75 with a 1 s wind-up; two heavies crack
  the bun, light hits do 25% until then.
- Corn Dog Shieldbearer: 250 HP, 5 m/s, hits 12; shield blocks the front 120°;
  a push drops it 1.5 s.
- Link Lasso: 120 HP, throws from 12 m, drags 2 m/s; 6 presses of E (or killing it) frees you.
- Wiener Dog: 80 HP, pounces from 8 m, pins, 5 dmg/s while pinned; 6 presses of E frees you.
- Sauerkraut Bomber: 100 HP; bursts near you or when killed: a bubbling acid pool (Dec 22; it was a cloud; the Franken-Mass's spit is drawn the same) 4 m wide, 6 s, 10 dmg/s.
- Mustard Sniper: 80 HP, rooftops, 2 s laser then 40 dmg and a 1.5 s knockdown (not a down).
- Sizzle: 1200 HP, fire patches 3 m wide, 5 s, 15 dmg/s; only with the boss (2–3 join halfway).
- Enemies by section: walk-up Franks only; block adds Foot-longs, Bombers, Wiener Dogs;
  Canal St adds Snipers, Lassos, Shieldbearers; subway adds Bruisers; ferry has everything.
- Solo director: peaks ~60 from 2–3 directions, 20–40 s lulls, 2–3 min cycles,
  15 alive between peaks, 1 special at a time (2 at a peak), 1 elite a peak from the subway on.
- Breaker (14 s hold of E): surge to 90 in solo; the every-24 s rush is 20 in solo.
- Solo drink calls: you go down = shot (you're the Groom); objective fails, grabbed or
  pinned, Grace says "hotdog" = sip; boss signature attack = shot; 10 s Cheers break
  after each objective. Token shop, vote wheel, awards, friendly fire: co-op (M3).
- Liquid Courage: cut Dec 21, 2026.
- Deflect: decided in Milestone 3 (it needs token drinks).
- Drink banner: placeholder face for now, whistle cue.
- Grace: subtitles; ~25 Level 1 lines drafted by Claude, marked DRAFT, for the Groom and Grace to rewrite.
- I Do: cut Dec 21, 2026.
- Pickups: health packs +50, cork crates on side routes, no health regen.
- Jaywalking: a "JAYWALKER" callout only. Taxis: moving taxis on the block that honk
  and send you and hotdogs flying.
- Modules: level1.js replaced by the route; new director.js, nav.js, drinks.js, grace.js (cutscene.js was removed Dec 16: the intro is played).
- Chili Dogfather moves (Claude's pick): ladle swipe 20 (0.6 s wind-up, every 2.2 s, close), ground slam 35 in 7 m
  with a knockdown (1.2 s wind-up, every 8 s), chili spray of 5 blobs 12 each (every 20 s), and the signature
  hot-sauce torch: a 2 s warning ring, then 80 in 5 m and a shot (every 25 s). Summons 20 Franks every 30 s.
  2 Sizzles at half health. 6000 HP.

## The Groom's changes after his first M2 playtest (Dec 16, 2026)

Beyond the brief (the brief has a safe starting area and holdouts only):

- Safe house to safe house, like Left 4 Dead. Closed safe rooms with red doors;
  a section starts when someone steps out, and the next safe room ends it
  (doors shut, everyone inside is healed and revived). Checkpoints: 0 apartment,
  1 the apartment again (the block; it's on the ground floor since Dec 17), 2 the bodega (before the breaker), 3 laundromat
  (Canal St), 4 dim sum place (subway), 5 the platform (before the hold),
  6 ferry cabin (ferry), 7 ticket booth (Liberty Island), 8 before the boss.
  The safe rooms are 0, 1, 3, 4, 6 and 7. A wipe restarts at the last checkpoint.
- The intro is played, not watched: Grace sends you out for a hotdog, the squad
  walks out the front door to the regular cart guy (no stairs: the
  apartment is on the ground floor, the Groom's call, Dec 17), he says "The usual?", the cart
  shakes, the hotdogs come out of it and up the manholes, the power goes.
  No cutscene, no window view, no Liberty Island exposition. The yellow ready
  circle went too: stepping out of the apartment starts it.

## Solo tuning (Claude's picks while building M2)

- Party size scales the horde: 1 player 0.5×, 2 0.7×, 3 0.85×, 4 1×, 5 1.1×, 6+ 1.2× (peak sizes, boss HP, summons).
- Hits from hotdogs: 0.6× solo, 0.8× for 2, 0.9× for 3, full from 4.
- At most 3 hotdogs wind up on one player at once; the rest circle.
- Cart: hotdogs do half damage to it, and 20% of spawns go for it.
- Solo boss: 3000 HP, 10 Franks a summon, one Sizzle.

## The weapon-pick and two-route test (Dec 17, 2026: built, NOT approved)

The Groom's "Build the test": in the apartment, by the cooler (the start, and again after a wipe on the block), you take a confetti cannon or a bouquet, with a sip; from the apartment there are two ways to the bodega: the street, or through the stairwell door (open from the block on) and up the walk-up's stairs and across the roofs (green neon marks it) and down a fire escape. Every number is in `js/loadout.js` (`TEST`) and `js/level1.js` (`ROOF`, `ROOF_WAVES`) and waits for his OK. Test: `/mnt/project-files/routes/route-test.mjs` (scripted inputs, no browser).

## The readable-horde test (Dec 17, 2026: built, NOT approved)

`?readable=1`: hotdogs waiting for one of the 3 attack slots circle at a shamble; at most one of the 3 swings from out of view (`FLANK`, `VIEW` in `js/horde.js`); a wind-up within 4 m is heard, panned to its side (`windup` in `js/audio.js`). Off by default. Since Dec 17 (default, a fix): a hotdog holds its slot through the whole swing, so a crowd lands about 3 hits per 1.2 s, not 5 a second. Test: `/mnt/project-files/horde/fight.mjs`, `npm run test:sim -- --readable`.

## Phone controls (approved)

- Landscape only; upright shows "Turn your phone sideways". Fullscreen + landscape lock where the browser allows (Android).
- Twin-stick: move stick appears under the left thumb, pushed all the way forward = sprint; full speed past the dead zone (same as keyboard).
- Drag on the right half to look: a swipe across the right half turns about 90° at 1.0× sensitivity (Settings slider scales it).
- Attack like the mouse: tap = light, hold 0.6 s = heavy. Dragging from Attack also turns the view.
- HUD moves to the top on phones; pause button at the top middle; switching apps pauses.

## Testing

```sh
npm install
npm run test:sim    # headless sim: 250-hotdog timing + the bot plays Level 1 (--god, --from N, --seed N, --minutes M)
npm test            # browser checks; needs Playwright + Chromium (not updated for M2)
npm start           # https://localhost:8081/ ; ?bot=1 test bot, ?horde=250 stress horde, ?cp=N start at checkpoint N (0–8)
```

Milestone 2 checks (Dec 16, cloud container, no Chromium): sim tick with 250 hotdogs 0.54 ms average, 4.5 ms worst;
game.js frame (rendering stubbed) with 250 hotdogs 0.44 ms average; the bot finished Level 1 on 8 of 8 seeds when it can't
go down (8–9 min game time after the safe-room change); the real game.js (DOM and WebGL stubbed in Node) ran the whole level with no errors; a mortal bot wiped in Canal St over and over (Dec 17: with Courage and I Do refilling after a wipe and the train scaled to the party, it finishes the level in 31 min with 19 wipes). Not run: browser screenshots, console
errors, real frame rate.

## Notes

- Deployed build: GitHub Pages from the `gh-pages` branch (built site only).
- Dec 16, 2026: NET's public anchor (anchor.ai2070.net) answered "deployment not found", so co-op can't connect through it at the moment.
  Co-op is Milestone 3; the host's snapshot was measured at 2.3 KB with 60 hotdogs and 6.7 KB with 250 (NET frame limit 8 KB).
  16 players will need NET's binary codec.
- Dec 22: rooms by code (`js/p2p.js`): one hiccup with the matchmaking server no longer closes the whole room, a guest whose page is hidden isn't dropped after 8 s, and the host's page keeps full speed when it's covered.
- Dec 23, the random city, on main and master at his word (Jamal: "the map is procedurally generated and the enemies are scarier, faster and more aggressive"; every number Claude's, NOT approved). `setMap(seed)` in js/level1.js grows a city: three avenues, two or three cross streets, alleys, yards, lots, squares, markets, covered passages, tunnel mouths; the cake's way (`ROUTE`) turns one to four corners, 115 to 165 m, to Shub-Dogoth's arena, moved and maybe mirrored. New one each game and each replay; the host sends its number (`d:0` map) and every page grows the same. `?map=7` for city 7, `?map=0` the old block (the bot, frame-rate and older checkpoint tests use it). The roof route is shut there. Corners are checkpoints, and going down brings you back to the last one, not the box room.
  In a city: every hotdog's quicker (`QUICK` in js/horde.js), Franks pounce, a shriek wakes the rest, wrecks and manholes along the way burst (`prowl` in js/director.js), and Burnt Franks (kind 11) move only while nobody's looking. Each wipe at one checkpoint thins the horde by a sixth, to half. Four bots wipe 1 to 4 times on the way (0 or 1 on the block); 8 or more, never. Checks: `node scripts/test-city.mjs`. Grace's `burnt1` isn't recorded.
- Dec 23: Grace's second recording session is in (59 new lines, all in `audio/grace/`, levelled to -16.5 LUFS, -14 for the high-stress voice). Only `burnt1` (the Burnt Frank) has no recording.
- Dec 23: cabs come one at a time (the Groom: two at once can't be dodged). The crosswalk used to bunch them and let them go side by side; two could also meet at a random city's corner. Now one only sets off if it'll be 4 s clear of every other (`clearRun` in js/director.js; `node scripts/test-cabs.mjs`).
- Dec 23: bot teammates stay put for the first 20 s of a game (the Groom), from when there's a person in, or till somebody goes out (`SETTLE` in js/bot.js).
- Dec 23: new first-person hands for the Venue Manager, Photographer and Caterer, to the Groom's standard (his ask; look NOT approved yet): `models/roster/{Manager,Photo,Caterer}Hands.glb`, made by `scripts/guests/trio-generate.sh` (textures trio-atlas.py, models trio.py, moves trio-moves.py). All the hand rigs now lag a turn and dip on a landing as his arm does (`handLag` in js/game.js). The DJ is the only one left on the blocky hands.
- Dec 23: Grace's dialogue rewritten to sound like someone on the phone and to match what works (the Groom's `/loop`; wording NOT approved): 33 lines reworded, `rattle1`, `pounce1` and `burnt1` new; 36 wait for recordings (their old ones are out, so subtitle and voice never disagree). And her timing (`talk` in js/director.js): one line at a time, what can't wait cuts in (`RIGHT_NOW` in js/grace.js), the rest waits only while it's still true (`STILL`). `node scripts/test-grace.mjs` plays four games and checks both.
- Dec 23: the cake matters (the Groom: hotdogs hardly hurt it, and a checkpoint didn't mend it). A third of the horde goes for it, each bite over twice as big: bot parties lose 1 to 4 pieces of 7 on the way, and undefended it lasts about 40 s (`CART_SHARE`, `CART_BITE`; NOT approved). Any restart at a checkpoint is a whole cake.
- Dec 23: the Caterer's mustard (Jamal's design; numbers Claude's, NOT approved): close range (4 to 6.5 m, was 8 to 13), wider; 50 to 110 damage (was 130 to 260); the toughest Frank, Corn Dog or Bruiser it hits changes sides for 8 to 16 s by charge, yellow, and fights the rest (`turnHotdog`, `foeOf` in js/horde.js), one at a time each; and it turns acid it reaches to mustard, Shub-Dogoth's and the Bombers'. The first section's title is 'Moving day'.
- Dec 23: **the scorecard** (the Groom's design; he saw the mock-up and said build it). When Shub-Dogoth's dead, everyone's hotdogs, share of the damage to it, revives and downs come up (4 s in). Gold, the best in a column, gives a drink away from their own screen (from 11 s); red, the worst, drinks; then the TV shows who drinks what, with Play again. Ties all count; from 10 players it's two at each end; bots are left off unless you're the only person. Rules in js/drinks.js (`COLUMNS`, `CARD`, `scoreRows`), screens in js/hud.js (`card`), faces in images/faces. Nobody can be hurt in the demo stage. `node scripts/test-scorecard.mjs`. The older drink calls stay off (`DRINKING`).
- Dec 23: **leaving New York for level 2** (the Groom's plan and Grace's first two lines; the reminders agreed with him; layout and timings Claude's, NOT approved). Shub-Dogoth's last burp fires the cake into orbit (`DEATH.launch`, `launchCake`); stage `leave`: the tentacles go, the subway entrance behind them lights up, Grace sends everyone to the train to the launch pad and reminds whoever hasn't gone (`space1` to `space7`); it goes when every person's aboard, or 20 s after the first, and brings the rest. The doors shut, it pulls out, black, the city's meshes are let go of, and the scorecard comes up on the black. The station is `METRO` in js/level1.js, only in the random cities (the hand-built block goes straight to the card). Still ends at "Demo over!". Next: level 2 itself, loading while the card's up, with "Keep going" in place of "Play again". `node scripts/test-leave.mjs`.
- Dec 23: the ring hides only the Ring Bearer (the Groom: it used to hide whoever was beside him too; hidden, he can still revive and push the cart, which the Groom reckons is strong enough). Bots don't play it that way, and with him their party's now no better off than with no special: three street runs, hurt 493 a minute (370 before), 7 wipes (2 before). `start2_ring` reworded.
- Dec 23: Settings has Native resolution (off to start with): every pixel of the screen, in place of 240 lines. The subway's floors no longer flicker (two were drawn in the same place: `under` in js/level1.js METRO).
- Dec 25: **the bride phase, finished** (his design; plan and why in `docs/level-2.md` 5 and 6). The wedding (48 s, once, hold to skip); her ring drags guests in and she eats them, you hit their buttons for a concoction, the ring can't look away from it, so it has to go to somebody behind her; four cords, harder each time; everybody pulls the magnet's power supply out; she goes through the wall; the magnet, the rocket, the launch, the cake, the scorecard. New: `js/church.js`, `js/bridecut.js`, `js/rocket.js`, `images/guests`. `js/bridehall.js` is gone. `test-bride` checks nobody can do it alone and that 2, 4 and 7 bots can. Play again now starts level 2 again, not a city.
- Dec 25: **level 1 leads into level 2** (his): "Keep going" on the scorecard, once everybody's machine has loaded it behind the black. "Play again" after level 2 starts it properly from nothing (it had remembered the wedding, and three of her cords).
- Dec 25: **the rehearsal** (his: a tutorial room before the Interns' office): two costumes a side, nobody after you, no penalty. Everything after it moved back 38.3 m.
- Dec 25: the office's whiteboards don't flicker (they hung 5 mm off their frames). **Dr Quench and the bride have real mouths** (his: no “weird pasted on smile”): modelled, with teeth, and rigged (`Corner.L/R`, `LipTop`, `Jaw`; `mouth.py` in each folder paints out the drawn one). Nothing's stuck on in `js/church.js` any more.
- `scripts/check-names.mjs`: names used and never defined, which the build lets through. `ship.sh` runs it.
- Dec 25: **he goes into her mouth, and the ring goes on her finger** (his: it clipped). Her jaw unhinges and her cheeks stretch (`STRETCH`, `BITE` in her `build.py`; `BITE` in `js/bridecut.js`), he goes in head first along her `Mouth` bone and a clipping plane takes what's past it. Her ring finger has its own bones and room round it, and the ring's threaded on from the tip. The wedding's 48.5 s. In the fight, the guests go down the same way.
- Dec 25: `PLAYTEST_HATS` is gone. In its place, his rule: Grace says the other side's costumes when every real person's on one side and there are only bots on the other, in all three rooms, and never otherwise.
- Dec 25: Dr Quench doesn't speak till somebody's stepped off the train (his). Grace still says what you're there for on board.
- Dec 25: a game with only bots (the TV) got stuck at level 2's front doors: they were waiting for somebody real to go first. `scripts/test-bots-only.mjs` plays the whole of level 2 with nobody else in it, and the end of level 1.
- Dec 25: "Keep going" presses itself when there are only bots (his), 8 s after the scorecard's settled (`CARD.alone`).
- Dec 25: the wedding's magnet lines are the Groom's own (`wed2` to `wed4`): it was never in Jamal's desk, it's what he and his team worked on for years.
- Dec 25: the Paihau-Robinson sign's drawn at the screen's own resolution (his): the low-res frame marks where it is, and `ps1.js` (`sharpen`) draws it as it scales up. The canvas goes to the screen's own pixels while it's in sight.
- Dec 25: tried the Ex-Girlfriend's scream as text to speech. The Groom: “really bad”. Taken out: it's the sound it was. Don't do screams with a computer's voice.
- Dec 25: **the bride's fight is being replaced** (the Groom: the cutscene and the church are “perfect”, the gameplay's “not good”). What stays: making a concoction out of remembering which enemies. None of the rest of the fight does.
- Dec 25: **the bride's fight, again: “Swallowed”** (his pick, built up with him; `docs/level-2.md` 5). A purple ring opens and one of you has to go in, or a ray kills everybody. Down her throat past magnet puns (his) to Dr Quench's waiting room (`js/belly.js`), where you shout out the three kinds in there with you. The others mix it at a punch station with the picture buttons, which gets you out. Every pair of hands charges the punch, nobody twice; charged, it melts a cable. A cable each, so everybody goes in once. `scripts/test-bride.mjs` is rewritten for it. The numbers are Claude's and nobody real has played it.
- Dec 26: **the vortex and the bent ray** (both his; `js/vortex.js`). No more purple doorway: the ring on her hand drags in everything in the church, you hold on to a pew (`holdBy`), and whoever hasn't been in lets go. She puts them in her mouth. The ray's plasma on the magnet's field lines, swung round from her hand (`rayAt` is an angle now). All of it comes from the hand with the ring on it (his).
- Dec 26: `ship.sh` pushes `main` first, all or nothing, then the site, so two agents publishing at once can't leave each other's work out. The rules for working side by side are in `CLAUDE.md`.
- Dec 26: **the Venue Manager's now the Father of the Bride** (his, from his concept sheet, `docs/images/father-of-the-bride-concept.jpg`). New body, rig, moves and first-person hands, with a cheque from the Bank of Dad strapped to his arm (`scripts/guests/father-generate.sh`); still `manager` in the code. Whoever he's covering has $100 bills spiralling round them (`js/money.js`), in place of the bubble. PSX: 461 triangles, 16 colours a piece of texture (the Groom, on the first go: not low-poly enough). His health and speed are what they were (150, 5.5): the sheet says 170 and 4.6, which he hasn't been asked about.
- Dec 25: **the Maid of Honour, the Flower Girl and the Ex-Girlfriend are made again** (his: more feminine, but low-poly PSX like everybody else). New meshes, faces, rigs and moves: 780 to 870 triangles each (they were about 1,300), every face flat, hard pixels. Heels, hips in the walk, skirts and hair that swing, a hand on the hip; the Ex has lost a shoe. Made by `scripts/guests/women/build.py` (not `model.py` any more); `check.py` there says if a leg comes through a skirt. Arms in the game: `js/poise.js`. Look NOT approved yet.
- Dec 25: **the bride picks things up and throws them** (his; `js/fling.js`, `js/levitate.js`, `docs/level-2.md` 5). Purple field lines round each and back to her ring; it follows one of you, the lines go white, and that's where it's going. Thrown, dropped on you, a pew down the whole church, and one that comes back. The four ways and all the numbers (`FLING`) are Claude's, and nobody real has played it. `scripts/test-fling.mjs`.
- Dec 25: Dr Quench no longer says he'd have sent you an invitation when you walk into the church (the Groom: it doesn't make sense). Now he's glad you made it, and the best bit's about to start (his direction). `wed1` is new, and so is its placeholder voice.
- Dec 25: **TEMPORARY, playtesting only, to be taken out before the party** (his): any one player can skip any cutscene for everybody, with K or a tap. `js/skipscene.js`, which says how to remove it.
