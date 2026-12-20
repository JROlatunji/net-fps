# Instructions

Read this whole file before doing anything. Part 1 is how to build; Part 2 is the game. If they conflict, or anything is unclear, ask the Groom; don't guess.

## Part 1: How to build

You're building "Til Death Do Us Part-y", a co-op horde drinking game for the Groom's bachelor party on February 14, 2027.

**Getting started:**
- The repo is JROlatunji/net-fps, the Groom's fork of net-fps.
- If it isn't in the session, attach it.
- If GitHub refuses a clone or a push, tell the Groom straight away and stop.

### The rule that matters most: build on net-fps

net-fps is a three.js browser FPS with peer-to-peer co-op over NET (WebRTC, one browser hosts). It was chosen so you would not write a game engine. Every feature goes into net-fps's existing files:

| File | What it is | What happens to it |
| --- | --- | --- |
| `js/main.js` | entry point, game states, pointer lock | extend |
| `js/game.js` | scene, camera, controls, rifle, targets, co-op rendering | extend; the rifle and targets get swapped |
| `js/sim.js` | arena layout and player movement, shared by solo, host and prediction | extend; the arena gets swapped for the level |
| `js/net.js` | lobbies, host/join, netcode | keep; extend for horde snapshots |
| `js/ui.js`, `js/servers.js`, `index.html`, `css/style.css` | menus, server browser, HUD markup | keep and extend |
| `js/hud.js`, `js/audio.js`, `js/toast.js`, `js/netdebug.js` | HUD, sounds, toasts, debug panel | keep and extend |
| `scripts/build.mjs`, `scripts/dev.mjs` | build and dev server | keep |

### Hard rules

1. **No parallel game:**
   - No second entry point, second page, or folder of replacement systems (no `js/l1/`, `js/newgame/` or similar).
   - Never rename, move or replace `index.html`, and never move net-fps's menus to another page.
2. **New files only as modules that existing files import.** Each must be in the reuse map the Groom approved.
3. **Ask the Groom before deleting or rewriting more than about a third of any existing file.** Swapping net-fps's arena, rifle and targets is already approved.
4. **Single player is net-fps's solo mode, on the same code path a co-op host runs.**
   - Hotdogs live in the shared sim, so adding players later is wiring, not a rewrite.
   - If something can't go through that path, stop and say why before working around it.
5. **Ask before every design decision Part 2 doesn't settle.** Examples: boss moves, solo adaptations, numbers that aren't in it. Give the options and wait; never invent one and report it afterwards.
6. **Git:**
   - Work on a `claude/<topic>` branch. Never touch `master`.
   - Commit at the end of each milestone. Push only after the Groom says the milestone is OK.
   - If a hook or tool says to push before then, tell the Groom instead.
7. **Stop at every checkpoint and wait for the Groom.** He playtests each milestone.
8. **Wording:** never call anything fun; the Groom decides that. Bots are only for testing.
9. **Code:** keep it modular, with a short comment at the top of each file and on anything non-obvious, so a smaller local model can help later. Keep a short `PROGRESS.md`.

### Testing

Test everything yourself before each checkpoint:
- headless runs with Playwright
- screenshots
- console errors
- frame rate with 250 hotdogs
- a test bot playing through

Environment notes:
- Playwright is installed globally. Run scripts with `NODE_PATH=/opt/node22/lib/node_modules` and use `createRequire`.
- Chromium flags for WebGL: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`
- `npm start -- --local-anchor` runs net-fps's local NET anchor for co-op tests.
- The network allowlist includes `anchor.ai2070.net` and `api.vercel.com`.

Each milestone ends with a Vercel deploy from the fork and a link for the Groom.

### Order of work

**Checkpoint 0 (no code): the reuse map.**
- Read Part 2 and every file in net-fps. Then send the Groom a table, one row per existing file:
  - keep, extend, or swap part of it
  - exactly what changes
  - which feature from Part 2 lands there
- Add every new module and which existing file imports it.
- Add the list of design questions you need answered.
- Stop and wait for approval. Writing code before approval fails the task.

**Milestone 1, solo combat in net-fps's solo mode.** Do it in this order:
1. Swap the arena in `sim.js` for a test street.
2. Swap the targets for Franks, then Foot-longs, on the shared sim.
3. Swap the rifle in `game.js` for the melee kit: light, heavy, block, push, dodge, plus the cork gun.
4. Add the PS1 look in `game.js`.
5. Test it.
6. Deploy, send the link, stop.

**Milestone 2, the rest of Level 1 solo.**
- Build the whole route in Part 2: walk-up, block and bodega, Canal St, subway, ferry, Liberty Island.
- Add the full enemy roster, the director, drink calls, Grace's lines and checkpoints, all in net-fps's modules.
- Test, deploy, stop.

**Milestone 3, co-op with the horde.**
- Host plus 15 players in a star, with the horde sent in net-fps's snapshots.
- Test with 16 headless browsers and 250 hotdogs.
- Test, deploy, stop.

**After that,** confirm the order with the Groom: phone controls, selfies and classes, then the other levels.

---

# Part 2: The game

# Til Death Do Us Part-y: game design document

Dec 13, 2026 · @Jamal Olatunji

## Overview

Til Death Do Us Part-y is a drinking game first: a chaotic co-op horde game in PS1-style low-poly 3D, played in the browser by the groom and up to 15 friends, played once, live, at the bachelor party on February 14, 2027.

- **Drinking:** the game tells people when to drink. Deaths, friendly fire, failed objectives and the end-of-level awards all hand out drinks, and drinking gives you an in-game power-up.
- **Format:** six objective-driven levels of 8–10 minutes each against hordes of hundreds, about an hour of play in total, spread across the night one or two levels at a time.
- **Players:** the groom plus about 15 friends in one room. Some will be drinking and many don't play games.
- **Hook:** each chapter is a real moment from the groom's life. Every character wears a player's own selfie as its face.
- **Success looks like:** the room yelling at each other, screenshots of friends' squashed faces in the group chat the next day, the groom roasted with affection and Grace coming off as the hero.
- **Hard deadline:** it must run with 15 people on February 14, so there are 9 weeks from today.

## Design pillars

Every feature is tested against these eight rules, and the first one wins any tie. If it doesn't serve at least one of them, it's cut.

1. **It's a drinking game.** Drinking is built into the rules: the game decides who drinks and when, and drinking makes you stronger. Every mechanic is judged on whether it produces a moment where the room yells "DRINK."
2. **PS1 low-poly 3D.** Real 3D models with few polygons, low-res textures, vertex wobble and fog, like a 1998 PlayStation game. No sprites.
3. **Hordes in the hundreds.** 200–400 enemies on screen at peak. One swing or blast should send dozens flying.
4. **Classes that need each other.** Each class is fun alone but strongest in combos. A team of mixed classes beats a team of one class.
5. **Friends' faces are the joke.** Selfie faces are big, always visible on teammates, and they squash, stretch and ragdoll.
6. **Chaos over skill.** Someone who doesn't game, holding a drink, can still matter. Friendly knockback and slapstick are features.
7. **Every level is an inside joke, and Grace is the hero.** Each level needs a real detail only this group would get. The groom gets roasted; Grace is never the butt of the joke.

8) **Always an objective.** Every moment the team has one clear goal on screen: escort it, carry it, defend it, reach it or destroy it. Levels are routes from goal to goal, never open areas to wander.

## Core gameplay

All players run one co-op mission at a time. They push through a horde to finish a chain of objectives, and each level ends in a set-piece finale.

1. **Join (1 min):** scan a QR code, take a selfie, then pick a class and a drink strength (sips or gulps).
2. **Starting area (2–3 min):** a safe, closed-off block where everyone walks around before any action. There are training dummies to try attacks and abilities on, a cooler to practise a Cheers, and a photo booth that shows your own selfie face in the game. The level starts when everyone stands in the yellow circle.
3. **Intro cutscene (30 s, skippable):** Grace sets up the level in a voiced scene. It ends on the squad's faces and a title card.
4. **Mission (6–8 min):** three objectives in a row, such as escorting, carrying, defending, reaching or destroying something. The horde keeps coming the whole time, with surges at each objective.
5. **Finale (1–2 min):** a boss or last stand themed on the level's inside joke.
6. **Results (30 s):** a Cheers break, then silly awards like Most Friendly Fire, Revived the Groom 6 Times or First to Die. Then on to the next level.

**Players:** up to 16 in one mission, all on one big team with no squads. Enemy count, objective health and boss health scale with player count.

**Solo (for building and testing):** net-fps's solo mode, played as the Groom, on the same sim as co-op. How solo handles going down, specials grabbing you and horde size is for the Groom to decide; Claude proposes options and doesn't pick.

**Dying:** a downed player can be revived by anyone. If nobody does, they respawn after 15 seconds at the team's location, so nobody sits out long at a party.

**Controls (laptop):** WASD to move, mouse to look, left click to attack (hold for a heavy), right click to block (block and click to push), R to swap to your ranged weapon, Q for the class ability, E to interact or revive, Space to dodge.

**Six levels at 8–10 minutes each** is about an hour of play, played one or two levels at a time across the night. The game saves progress, upgrades and drinks owed between sessions.

## Combat

Fights are first person and melee-first, and built to overwhelm: every two or three minutes the team should be close to wiping, and only teamwork gets them out. The yardstick is Darktide's horde, not a shooting gallery.

**Melee is the main weapon.** Every class carries a melee weapon and a ranged one. Melee never runs out; ammo does.

- **Light attack** (tap): fast, staggers one or two hotdogs.
- **Heavy attack** (hold 0.6 s): a wide cleave through up to five hotdogs, breaks armour.
- **Block** stops blockable hits from the front. **Push** (block + attack) shoves back every hotdog in front of you and buys space.
- **Dodge** has three charges, each with a short invulnerable window.
- **Weight:** every hit has 60–90 ms of hit-stop, knockback and a stagger animation. Heavies add screen shake. Kills burst into bun, sausage and condiment chunks.
- **Phones:** tapping Attack lunges you to the nearest hotdog in a 60° cone within 3 m, so drunk thumbs still land hits. Guns get strong aim assist.
- **Ranged:** limited ammo, topped up at holdouts and from crates on side routes. Mainly for specials and elites at range.

**Enemy roster.** Each special pins, splits up or punishes a team that bunches or wanders off, so mates have to save each other.

| Enemy | Type | What it does | How to beat it |
| --- | --- | --- | --- |
| Frank | Horde | Shambles until it spots you, then sprints at 6 m/s, faster than you jog. Climbs out of manholes, windows and fire escapes | Two light hits or one heavy; push when swarmed |
| Foot-long | Horde | Faster, longer reach, comes in packs of five | Heavy cleaves |
| Bratwurst Bruiser | Elite | Armoured bun; slow overhead slam that downs you in two hits | Heavies to crack the bun, then focus it |
| Corn Dog Shieldbearer | Elite | Blocks every hit from the front with a stick-shield | Flank it or push it off balance |
| Link Lasso | Special | Throws a chain of sausage links, ties up a player and drags them away | A mate hits the chain to free you |
| Wiener Dog | Special | A dachshund-sausage that pounces and pins you to the ground | A mate pushes it off |
| Sauerkraut Bomber | Special | Waddles into the group and bursts in a sauerkraut cloud that hurts everyone inside | Shoot it at range or scatter |
| Mustard Sniper | Special | Sits on rooftops, shows a yellow laser line, then knocks you down from range | Take cover and send someone up |
| Sizzle | Mini-boss | Flaming hotdog that sets the floor alight around it | Whole team focus, from the sides |
| The Chili Dogfather | Boss | Level 1 boss on Liberty Island | See Level 1 in detail |

**Horde director.** The game paces the fight like Left 4 Dead's AI director, not as fixed waves.

- It builds pressure, peaks, then gives a 20–40 second lull, in cycles of two to three minutes.
- At a peak, a horde of 60–120 arrives from two or three directions at once, never only from in front, plus one or two specials.
- Specials keep coming between peaks: at most 3 at once, 5 with 10 or more players.
- Up to 250 hotdogs on screen. Numbers, specials and elites scale with how many players are in.
- Lulls come before the Cheers breaks, so the drinking happens while nobody is under attack.

**Difficulty target.** Each player gets downed at least once a level. A team wipe sends everyone back to the last checkpoint, and everyone drinks. Bots are only for testing; they never carry a fight.

**New drink calls (proposed, to add to the trigger table):** getting grabbed or pinned by a special is a sip; the mate who frees you hands out a sip.

## Level layout

Every level is a route through a small neighbourhood, never a single road: four or five sections, each with branching paths, at least one interior, some height, and at least one holdout.

- **Branching:** each section has a main path plus one or two side routes (alleys, shopfronts you cut through, a fire escape). Side routes hold ammo, health, drink tokens and the odd secret.
- **Interiors:** at least one per level. Tight corridors and stairwells where hordes squeeze in from both ends.
- **Height:** stairs, fire escapes and rooftops. Snipers sit up high and hordes climb up and drop down.
- **Holdouts:** at least one per level: a spot you barricade and hold until something happens (power back on, train arrives, cure cooks).
- **Spawns:** hordes come out of side streets, windows and manholes, behind and beside the team, never only from in front.
- **Pace:** each section takes 3–5 minutes with fighting; a level takes 20–25 minutes. Longer levels are fine.

**Level 1 route (reworked).** The story, objectives and boss stay; the maps change.

| Section | Layout | Objective |
| --- | --- | --- |
| 1. The walk-up | Interior: four floors of stairwell and apartments, then out across the roof and down the fire escape | Get out of the building; first horde pours up the stairs |
| 2. The block | Branching: main street plus two alleys; the bodega and its basement | Restore power at the breaker in the bodega basement |
| 3. Canal Street | Branching: market street, side alleys and a shortcut through a covered market; Mustard Snipers on rooftops | Escort the hot dog cart; hordes flank from the alleys |
| 4. Canal St subway | Interior and holdout: stairs down to the platform | Hold the platform until the train to South Ferry arrives, then fight through the carriages |
| 5. Staten Island Ferry | Height and holdout: lower deck, upper deck and the cabin | Defend the cart while the cure cooks; hotdogs climb up the hull |
| 6. Liberty Island | Boss arena: the plaza, the pedestal stairs and the balcony | Beat the Chili Dogfather |

## Drinking rules

The game is the referee. It calls drinks out loud and shows them on every screen with the player's face, so nobody has to keep track and everybody sees who owes.

**Drink calls.** Each drink shows up as a banner with the player's face and a sound cue. The drinks are beer and shots. A normal call is a sip of beer. The big moments call a shot: the Groom going down, a boss's signature attack and the finale toast.

| Event | Who drinks | Amount |
| --- | --- | --- |
| You go down | You | Sip |
| You hit a teammate with friendly fire | You, once per level per victim | Sip |
| The Groom goes down | Everyone except the Groom | Shot |
| An objective fails or its timer runs out | The whole team | Sip |
| A boss hits you with its signature attack | You | Shot |
| End-of-level awards (Most Friendly Fire, First to Die, Did Nothing) | The award winner | Sip |
| Top damage for the level | Hands out 3 sips to anyone | 3 sips |
| The groom says "I Do" (his ultimate) | Everyone: a toast | Sip |
| The vows land in the finale | Everyone | Shot |

**Liquid Courage.** Each player has a Cheers button. Press it, drink, and get 20 seconds of double damage and faster movement. It works on the honour system, and the screen announces who used it. Drinking becomes a tactic as well as a penalty.

**Cheers breaks.** After every objective there's a 10-second pause where the horde freezes and the whole room drinks together, so nobody dies mid-sip.

**No sober option.** Everyone playing drinks.

**Make the Groom drink.** Friends get two in-game ways to force extra drinks on the Groom, capped at 3 forced drinks per level. Ordinary calls, like going down, don't count toward the cap.

- **Drink Tokens shop.** Players earn tokens in play: 1 for every 10 kills, 2 for a revive and 2 for finishing an objective. Spend 3 tokens to send the Groom a sip or 10 to send a shot. Everyone's screen shows "SENT BY DAVE" with the sender's face. Once the cap is hit, the shop closes for that level.
- **End-of-level vote.** On the results screen everyone votes on a punishment wheel: sip, shot, finish your beer, or give a toast. The Groom spins it, and the result counts toward the cap.
- **The Groom can deflect one per level.** An incoming token drink flashes "INCOMING" for 3 seconds. If the Groom dodges in that window, it bounces back and the sender drinks instead.

**Per-level rules.** Each level adds one twist on top of the base rules.

| Level | Level drink rule |
| --- | --- |
| Hotdog Apocalypse | Hit by chili, or Grace says "hotdog": drink |
| Hēki | The magnet quenches: everyone drinks. Pulled into the magnet: you drink |
| Team Rocket: Reunion Tour | Drink every time the chorus of a band song kicks in |
| Escape from Palmerston North | Blown over by the wind: drink. Trampled by sheep: double |
| The Ex-Files | Every red flag that hits you: drink |
| The Altar | Final toast to Grace and the groom when the vows land |

**Pacing.** About 15 drink calls per player per hour of play, mostly sips, with no more than 3–5 shots an hour for anyone but the Groom. Calls stay mostly sips so everyone lasts the whole night.

## Classes and characters

There are 16 friend classes, wedding and Kiwi themed, in four roles, plus the Groom. Classes in the same role share a base kit and an upgrade tree. Each class has its own look, weapon and one signature ability. Anyone can pick any class at login, so five Bogans is allowed.

| Role | Health | Speed | Main attack | Role passive |
| --- | --- | --- | --- | --- |
| Tank | 170 | Slow | Wide melee swing with big knockback | Takes 30% less damage; nearby enemies go for him first, after the Groom |
| Damage | 100 | Fast | Long-range, high single-target damage | Triple damage on stunned or marked enemies |
| Control | 115 | Medium | Mid-range area attack that slows or knocks back | Abilities recharge 25% faster |
| Support | 125 | Medium | Short-range attack | Revives in 1 s instead of 1.5 s; heals friends nearby by 2 health a second |

| Class | Role | Look and weapon | Signature ability |
| --- | --- | --- | --- |
| Father of the Bride | Tank | Suit and tie, a giant chequebook used as a shield | Disapproving Glare: freezes every hotdog in front of him for 4 s |
| Tradie | Tank | Hi-vis, stubby shorts, steel-cap boots, sledgehammer | Smoko Barricade: builds a timber wall that holds the horde for 8 s |
| Bogan | Tank | Mullet, singlet, jandals, swings a chilly bin | Ute Burnout: drives through the horde leaving a smoke cloud that slows it. Liquid Courage lasts twice as long for him |
| Jock | Tank | Black rugby jersey, throws rugby balls | Hit-Up: charges in a straight line, launching everything in the way |
| Bushwhacker | Damage | Bush shirt and gumboots, hunting rifle | Pig Dogs: two pig-hunting dogs maul hotdogs for 10 s |
| Photographer | Damage | Vest, camera on a strap, piercing camera shots | Flash: blinds the horde in front and marks enemies for double damage |
| Drunk Uncle | Damage | Loosened tie, throws bottles | Dance Floor: a 5 s spinning flail. Gets 10% stronger per drink taken this level, up to 50% |
| Surfer | Damage | Wetsuit, boogie-board boomerang | Big Wave: a wave washes one lane clear, knocking the horde back 15 m |
| Wedding Planner | Control | Headset and clipboard, throws place cards | Seating Chart: drops three rope pens that trap hotdogs for 6 s |
| Wedding DJ | Control | Headphones and a speaker, bass blasts | Bass Drop: pulls nearby hotdogs into a pile, then launches it |
| Scientist | Control | Lab coat and goggles, tesla gun that chains to 3 targets | Big Magnet: pulls the horde into one pile and holds it for 4 s |
| Farmer | Control | Swanndri and gumboots, throws gumboots | Sheepdog: his dog herds the horde into a pile away from the team |
| Best Man | Support | Rented suit, champagne bottle | The Speech: a cringe stun on enemies in front, plus healing and +25% damage for friends nearby for 8 s |
| Caterer | Support | Chef whites, hot soup grenades | Canapé Round: trays of food that heal everyone in a circle |
| Celebrant | Support | Robes and a ring binder | Speak Now: everything within 10 m freezes for 3 s and friends can't be hurt |
| Fisherman | Support | Oilskin and bucket hat, a net that slows | Reel In: hooks a downed or cornered friend, pulls them over and revives them |

**Upgrades.** After each level, every player picks 1 of 2 upgrades from their role's tree. The Groom can pick from any role.

| After level | Tank | Damage | Control | Support |
| --- | --- | --- | --- | --- |
| 1 | Wider swings, or +25% health | Shots pierce 2 more, or +20% fire rate | Bigger area, or longer stuns | Bigger heals, or faster revives |
| 2 | Swings launch enemies, or take 40% less damage | Ricochet shots, or explosive final shot | Ability recharges 25% faster, or a second charge | Bigger healing aura, or friends deal +15% damage |
| 3 | Taunt shout pulls aggro, or heal on kills | Crits on marked enemies, or longer range | Abilities also damage, or also slow | Revived friends get a shield, or self-revive once |
| 4 | Shrug off one knockdown, or bigger knockback | Double-tap, or reload-free burst | Pulls are stronger, or last longer | Signature ability twice as big, or recharges twice as fast |
| 5 | Signature ability lasts longer, or recharges faster | Signature ability lasts longer, or hits harder | Signature ability lasts longer, or hits harder | Team-wide heal on level start, or a revive aura |
| 6 | Last stand: can't go down for 10 s, once | Final-act damage +50% | Freeze the whole screen for 2 s, once | Revive everyone at once, once |

**The Groom** (groom only) sits outside the four roles. He swings at anything close and pops champagne corks at anything further away. His ability, I Do, is one huge screen-clearing blast per level, and the horde targets him first, so everyone has to guard him.

**Attack feedback:** every attack shows on screen even when it hits nothing, such as a swoosh arc for melee or a tracer for shots. The crosshair flashes red on a hit and phones vibrate. On touch screens, a light aim assist pulls toward the nearest enemy.

**Selfie faces:** each selfie becomes a low-res texture on a big low-poly head, in keeping with the PS1 look. Faces squash when hit and wobble when ragdolled. Each class has its own body and outfit, but every head is the player's face.

**Grace:** she's the voice of mission control in every level, in the style of Darktide's briefer, and the hero who meets the team at the altar in the finale. Her lines (about 60) are generated with Qwen3-TTS voice cloning from a reference recording of her voice, then exported as audio files the game plays. Grace can see the game before the party and help with the jokes.

**The ex:** a fictional villain with an invented name and look. A few general in-jokes the group will get are fine, but no real name, photo or identifying details.

## Levels

Six levels, each a linear route through three objectives to a finale. The later levels reuse enemies from the earlier ones, and the Altar throws everything at once. Each level still needs real details from the groom, listed in the last column. His details are raw material, not script: they get exaggerated, combined and reshaped into objectives, enemies and jokes, and he approves each level's design.

| # | Level | Objectives | Finale | Horde | Real detail needed |
| --- | --- | --- | --- | --- | --- |
| 1 | **Hotdog Apocalypse** (New York) | Restore power at the bodega → escort your regular cart down Canal Street → defend it on the Staten Island Ferry while it cooks the cure | The Chili Dogfather on Liberty Island, backed up by Sausage Sizzles from home | Zombie hotdogs, cocktail weenies, footlongs, Sausage Sizzles | Done: moved from New Zealand to Manhattan in 2025 with Grace and Bryce; street-hotdog addict |
| 2 | **Hēki** (Lower Hutt to the ISS) | Keep the magnet cold in the Lower Hutt lab → carry "the egg" to the rocket at Cape Canaveral → hold the line on a spacewalk while the flux pump ramps up | The egg hatches: a magnetic beast that drags players and debris around | Heat gremlins, space junk, stray-field sparks | Done: the groom was lead thermal and EM design engineer on Hēki |
| 3 | **Team Rocket: Reunion Tour** (a gig) | Carry the gear through the crowd → defend the stage while the set plays → crowd-surf the Groom to the mic | The Sound Guy, who has cranked every amp to 11 | Zombie moshers, crowd surfers, security guards | Band members, songs and the worst gig story |
| 4 | **Escape from Palmerston North** (New Zealand) | Pack the car → escort it through a gale and a sheep stampede → reach the departure gate before boarding closes | A mountain of sheep that merges into one giant sheep | Sheep, tumbleweeds, gusts that blow players around | Why he left and which local landmarks to use |
| 5 | **The Ex-Files** | Get the Groom's stuff back from her place → dodge a storm of red flags → delete the old texts at three terminals | The ex (fictional), who throws red flags and guilt trips | Red flags, exes' exes, passive-aggressive voicemails | General in-jokes the group would get (no real details) |
| 6 | **The Altar** | Find the rings → escort the Groom down the aisle through every enemy so far → hold the line while he says his vows | All the bosses at once, with Grace fighting alongside the team | Everything from levels 1–5 | Venue, wedding date and any vow in-jokes |

### Level 1 in detail: Hotdog Apocalypse

This is the groom's first year in New York. He's a Kiwi who moved to Manhattan in 2025 with Grace and his best mate Bryce, and fell hard for street hotdogs. The Empire State Building sits on the skyline for the whole level.

| Part | Where | What happens |
| --- | --- | --- |
| Starting area | Your Manhattan walk-up on moving day | Moving boxes marked JANDALS, MARMITE and DO NOT OPEN (GRACE) are the training dummies. A New Zealand flag hangs in the window and Bryce's couch sits on the sidewalk. Bryce plays himself. |
| Intro | The street at midnight | Grace: you've had a hotdog every day since we landed, so go get one, and bring Bryce. Your regular cart guy says "The usual?", then his cart starts shaking. |
| Objective 1 | The bodega on your block | Restore power. When the lights come back, the Empire State Building lights up mustard yellow and ketchup red. |
| Objective 2 | Canal Street | Escort your regular guy's cart, the last clean one in the city, past knock-off bag and fake-watch stalls. Its punch card is one stamp off a free hotdog. |
| Objective 3 | Staten Island Ferry | Defend the cart on the crossing while it cooks the cure, as hotdogs climb aboard from the water. |
| Finale | Liberty Island | The Chili Dogfather has swapped the Statue of Liberty's torch for a chili dog. Halfway through, Sausage Sizzles that followed the groom from New Zealand join the fight. |

**Kiwi-in-New-York gags:**

- The HUD calls ketchup "tomato sauce", and New Yorkers keep correcting you.
- A jaywalking bonus for crossing against the lights.
- Taxis honk at you constantly.
- Level drink rule: drink whenever Grace says "hotdog".

### Level 2 in detail: Hēki

This is the groom's career highlight. He was the lead thermal and electromagnetic design engineer on [Hēki](https://www.wgtn.ac.nz/robinson/research/space-research/applications/heki-mission), Robinson Research Institute's high-temperature superconducting magnet. It's about the size of a small doughnut and launched to the ISS on 15 September 2025. Hēki means "egg" in te reo Māori, and the level is built on that.

| Part | Where | What happens |
| --- | --- | --- |
| Starting area | The lab in Lower Hutt | Bunny suits, test rigs and a cryostat, with the magnet on the bench. |
| Objective 1 | The lab | Keep it cold: heat gremlins swarm the cryostat, and every touch raises the temperature gauge. If it passes the critical temperature, the magnet quenches and the objective fails. |
| Objective 2 | Launch pad, Cape Canaveral | Carry the payload, "the egg", to the rocket through the horde and get it aboard. |
| Objective 3 | Outside the ISS | A zero-gravity spacewalk to the mounting point. Hold the line while the flux pump ramps up the magnet's current, as space junk swarms in. |
| Finale | Outside the ISS | The egg hatches into a magnetic beast whose field drags players and debris around the arena. |

- **Roast the nerd:** only the Groom can run the final thermal and EM checks. The team defends him while he does maths under fire, and the HUD shows his "calculations" as nonsense equations.
- **Level drink rules:** everyone drinks if the magnet quenches, and you drink if you get pulled into the magnet.
- **Jokes must land without lab context:** friends don't know the project team, so no colleagues are named. Every bit of science gets one plain line on screen, like "quench: the magnet stops being super and gets very hot".
- **Te reo names** (Hēki, Kōkako) are used as the mission uses them, and never as the joke.

## How every level opens

Every level opens the same way: login, a starting area to walk around, an intro cutscene, then a first wave with one objective.

**Starting area.** Each level opens in a safe area where players walk around before the action; in Level 1 it's the groom's Manhattan walk-up on moving day (see Level 1 in detail). Every starting area holds three training dummies, a cooler for practising a Cheers (it counts as a drink), a photo booth that turns the camera onto your own face, and the yellow ready circle. Grace welcomes the squad on the radio.

**Intro cutscene (30 s, Space to skip).**

1. A crane shot over the street at midnight. Grace: you went out for ONE hotdog.
2. Low on a hotdog cart that shakes, glows green and lets a zombie hotdog climb out.
3. The power cuts out, the street goes dark, and hotdogs rise out of the manholes.
4. Facing the squad behind the barriers, showing every selfie face. Grace sets the objective.
5. A title card: Hotdog Apocalypse, Objective 1: restore power at the bodega. The barriers fly off and the wave begins.

**First wave: restore power at the bodega.**

| Moment | What the horde does |
| --- | --- |
| Barriers drop | 150 hotdogs spread down the block and 30 rush the gate |
| Pushing down the street (about 60 m) | Constant spawns from alleys, manholes and the infected cart, up to 230 alive |
| Every 24 s | Horde rush: 70 pour out of one alley, with a "Horde incoming" warning and a Grace call-out |
| Holding the breaker (14 s of holding E) | Surge: up to 460 alive, with more footlongs |
| Power back on | An electric shockwave clears the block, then the 10 s Cheers break and the awards |

## Art direction and tone

The look is PS1-era low-poly 3D: a game that could have come on a 1998 demo disc, gritty and realistic, and played straight. The humour comes from the contrast: grimy, realistic people with their friends' real faces, fighting zombie hotdogs.

- **Render:** about 320×240 internal resolution, scaled up with hard pixels, with optional dithering.
- **PS1 artefacts on purpose:** vertices that snap and wobble, warping textures, and distance fog that hides the far end of the horde.
- **Models:** 500–900 triangles for player characters, built as shaped low-poly people (see Characters below). 40–150 triangles for horde enemies, so hundreds fit on screen.
- **Textures:** 64×64 or 128×128 pixels with a limited palette. Selfie faces get crushed to the same resolution so they match the world.
- **Colour:** each level has its own grimy, desaturated palette with saturated accents, for example mustard yellow and taxi yellow for New York, chrome and purple for space, and green and grey for Palmerston North.
- **Tone:** a proper roast: savage about the Groom, kind about Grace and both families. Slapstick and physical comedy come first, and jokes are seen or heard, never read in text boxes. Grace's voiced lines carry the story.
- **Camera:** first person, like Darktide; you see your own hands and weapon. Your own face shows in the HUD portrait, the intro line-up, the photo booth, mirrors, the results screen, and when you go down (the camera swings round to your face).

### Characters: gritty, realistic PS1

The target is Resident Evil 2 or Metal Gear Solid, not Minecraft or Roblox: low-poly, but shaped like real people.

- **Bodies:** realistic proportions with tapered limbs, hands, shoulders and necks. No cube heads or box limbs.
- **Heads:** modelled with a jaw, brow, nose and ears, about 150–250 triangles.
- **Textures:** hand-painted, 128×128 pixels, with baked shading, creased clothes, grime, and blood and mustard stains.
- **Animation:** stiff, keyframed PS1 motion, with a run cycle, attack swings, a flinch when hit, and a dramatic fall when downed.
- **Class silhouettes:** readable at a distance. That means each class has one prop you can spot from across the street, like the Tradie's hi-vis, the Bogan's mullet and chilly bin, the Celebrant's robes, the Fisherman's bucket hat, and the Groom's suit and veil.
- **Zombie hotdogs:** the same realistic treatment, with sausage-and-bun textures, glossy grease and grime, so they look a little grotesque.

### Selfie faces: wrapped on the head

Each selfie becomes the head's face texture at 128×128, like a PS1 create-a-player.

- At login the player lines the photo up on a guide for eyes, nose and mouth, with zoom and drag, so the features land on the head's face geometry.
- The face is colour-matched to the head's skin tone and reduced to the PS1 palette, so it belongs in the world.
- Every player's real face shows on their figure for everyone else. Placeholder faces are only for test bots.

**Art reference:** the sample mock-up of Hotdog Apocalypse. It shows the PS1 look, the horde scale, the class silhouettes and the drinking HUD. The faces and names are placeholders.

&#91;image: Sample PS1-style mock-up of the Hotdog Apocalypse level\]

## Tech and party logistics

The game is built on **net-fps** (https://github.com/JROlatunji/net-fps, a fork of ai-2070/net-fps). It's a three.js browser FPS with peer-to-peer co-op over NET (WebRTC). There is no custom engine and no game server.

- **One codebase:** every feature extends net-fps's existing modules. New files are allowed only as modules those files import. No second game, page or entry point sits beside it. Single player is net-fps's solo mode, running on the same shared sim a co-op host runs.

| Feature | Where it goes |
| --- | --- |
| Level geometry and the horde sim | `sim.js` |
| Rendering and combat | `game.js` |
| Menus | `ui.js`, `index.html` |
| HUD | `hud.js` |
| Sound | `audio.js` |
| Networking | `net.js` |

- **Hosting the game:** the host laptop's browser hosts the game, using net-fps's host-authoritative netcode. It runs the horde, objectives and damage, and sends snapshots to players over WebRTC. Players predict their own movement with the shared `sim.js` rules.
- **Hosting the page:** a static site on Vercel, deployed from the fork. No server to run or pay for, beyond NET's anchor for finding and connecting peers.
- **Rendering:** three.js, with PS1 shaders added in net-fps's renderer:
  - vertex snapping
  - warping textures
  - fog
  - about 320×240 internal resolution with 15-bit dithering

  Horde enemies are instanced meshes, up to 250 on screen.
- **Players:** up to 16 browsers in a star, with the host at the centre. 250 hotdogs at most.
- **Joining:** a QR code on the host's screen opens the game and joins the host's lobby. Selfies come from the phone or laptop camera and are processed in the browser.
- **Devices:** most players will be on phones, so touch controls come first, tested on real iPhones and Android phones. Laptops with a mouse also work.
  - Phones play full screen, held sideways. The left thumb drags to move and the right thumb to look.
  - Buttons: Attack (tap for a light hit, hold for a heavy), Block, Dodge, Skill, Use and Cheers.
  - Melee locks on to the nearest hotdog in front of you, and guns have strong aim assist.
  - In portrait, the game asks you to rotate the phone.
- **Venue:** the venue has solid Wi-Fi and a big TV or projector. The TV shows the lobby and the QR code to join, a spectator view during play, and the Drinks Owed board between levels. Still bring a phone hotspot as backup, and run a 16-device test before February 14.

## Open questions

These need the groom's answers.

- [x] Review the Combat and Level layout sections: enemy roster, the director's pacing, and the reworked Level 1 route. Signed off.
- [ ] The real story behind each level (see the last column of Levels).
- [ ] Grace's 60-line voice script, to write with her.

## Schedule to February 14

*Chart: The game is finished a week before the February 14 party (build plan · 6 phases to February 14)*

Every later phase depends on this doc being agreed by December 20.
