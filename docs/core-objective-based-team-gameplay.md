# Core objective-based team gameplay

Dec 20, 2026 · @Jamal Olatunji

## Why we’re changing objectives

Today’s objectives are mostly waiting: hold E at the breaker, survive 90 seconds in the subway, cook for 120 seconds on the ferry. With more than 4 players the whole team stands in one spot, the horde can’t get a grip, and the level gets easy.

The new objectives should feel like a team getting to a wedding through a city that’s falling apart: always moving, often split up, and each job clearly about the wedding.

- **Problem 1, waiting:** timed holds turn play into standing still.
- **Problem 2, one blob:** nothing stops 8 or 16 players from moving together, so difficulty collapses.
- **Problem 3, off theme:** a basement breaker and a ferry cook-off say little about getting married.

## Rules every objective follows

Every objective in the game has to pass all six of these before it’s built.

1. **Keep moving:** no objective asks a player to stand still for more than 10 seconds. A hold becomes a carry, an escort or a run.
2. **It’s about the wedding:** each job gets something or someone the wedding needs, like the rings, the cake, the officiant or the guests.
3. **The level splits the group:** with 5 or more players, at least two things must happen in different places at the same time.
4. **Clear in one line:** Grace can say it in one sentence, and the HUD shows where to go.
5. **Failing costs something, not everything:** a missed job makes the ending worse or the next fight harder, but rarely wipes the run.
6. **Works from 1 to 16:** the same objective scales by player count instead of having separate versions.

## Objective types

Six building blocks cover the whole level; each beat combines one or two of them.

| Type | What the team does | Wedding example | How it splits the group | If it fails |
| --- | --- | --- | --- | --- |
| Carry | One player carries an item, moves slower and can’t attack; the rest protect them. Dropped items can be picked up by anyone. | The cake, the rings, the bouquet | Carrier and escort move as a unit while others clear ahead | Hotdogs grab the item and run; the team chases it down |
| Rescue | Free trapped guests, who then follow the nearest player | Grandma in the laundromat, the officiant on a roof | Guests are spread across the map | Fewer guests at the ending |
| Gather | Collect several things scattered around the area | The florist’s flowers, the DJ’s speakers, the dress | Each item sits in a different spot | The ceremony is missing that piece |
| Run | Push through a street that’s closing behind you | Getting to the subway before the gate drops | A gate or barrier lets only a few through at once | The late players take the long way round |
| Pair job | Two switches or valves in different places, used within a few seconds of each other | Power the lift and open the gate together | Forces two groups at once | Nothing happens until both are done |
| Defend on the move | Protect something that moves on its own | The cart guy pushing the hotdog cart, the ferry | Front and back of the moving thing both need people | It stops and takes damage until cleared |

## Scaling with player count

The number of jobs running at once grows with the team, so a bigger team always has to split.

| Players | Jobs at once | Gate or lift capacity | Example in the block |
| --- | --- | --- | --- |
| 1 to 4 | 1 | Whole team | Get the rings from the bodega basement together |
| 5 to 8 | 2 | 4 | Rings in the basement while others rescue Grandma from the laundromat |
| 9 to 12 | 3 | 4 | Add a pair job: two people hold the fire escape ladder down for the roof team |
| 13 to 16 | 4 | 4 | Add a carry: the cake has to cross Broadway at the same time |

- **Clumping costs:** the director counts players within 6 m of each other. Above 4 in one spot, the horde spawns nearby faster and Bruisers come sooner.
- **Grace splits people:** she names who goes where, by character (“Bartender and DJ, the basement”). Following her call gives that group a small reward.
- **Bots:** bots fill jobs that have nobody, so solo testing with bots still splits the team.

## Level 1, beat by beat

The route stays the same (apartment to the island); what the team does at each stop changes. This is a first draft to react to.

| Beat | Today | New objective | Types | With 5+ players |
| --- | --- | --- | --- | --- |
| Apartment | Leave the safe room | Grab the suit, the rings box and the speech cards from three rooms | Gather | Three rooms, three groups |
| Walk-up and cart | Meet the cart guy | The cart guy’s cart breaks down; push it while hotdogs pour out of it | Defend on the move | Front pushers, back guards |
| The block | Hold E at the basement breaker | The rings fell into the bodega basement; get them while others free Grandma from the laundromat | Gather, Rescue | Basement team and laundromat team |
| Roof route | Optional detour | The officiant is stuck on a roof; bring them down the fire escape | Rescue, Pair job | Two hold the ladder, others go up |
| Canal Street | Escort the cart | Carry the cake across the market while the stall roofs collapse | Carry, Run | Cake team below, roof team above clearing |
| Subway | Call the lift, hold 90 seconds | Lift takes 4; others take the stairs. Restore power and open the gate as a pair job | Run, Pair job | Lift group and stairs group meet on the platform |
| Train | Hold E in the cab | Uncouple the burning last car while the front car is defended | Pair job | Front and back of the train |
| Ferry | Cook for 120 seconds | Keep the ferry moving: one group stokes the engine below, one keeps hotdogs off the deck | Defend on the move | Below deck and upper deck |
| Island | Reach the fort | Gather the guests you rescued at the fort; set up the arch, chairs and music | Gather | Spread around the plaza |
| Boss | Fight the Dog Father | Protect the ceremony while the officiant reads the vows | Defend | Front of the arch and the two side stairs |

## Signature mechanic: the Sauced relay

The cart can only move while someone carries it, and every carrier ends up sauced and can’t carry again, so the whole team has to take turns. Inspired by the first encounter of Destiny 2’s Garden of Salvation (a pickup that kills the team if ignored and can’t be taken twice in a row).

1. **Carry:** one player lifts the cart’s handles. They move slowly, can’t attack and take extra damage. Everyone else protects them.
2. **Sauced:** after a set distance the cart splashes the carrier with tomato sauce. They drop the cart and are marked as Sauced for the rest of the encounter: they can’t carry again.
3. **Hand off:** an unsauced player picks the cart up. If nobody does within a few seconds, the cart is swarmed and the run fails, so the team must always have the next carrier ready.
4. **Lockdown:** after enough distance and enough sauced players, the cart jams against a barrier.
5. **Split:** the unsauced players leave to open the gate (a pair job elsewhere on the map). The sauced players stay and defend the cart alone.
6. **Rejoin:** the gate opens, everyone regroups, and the cart rolls on to the next stretch or the beat ends.

| Players | Distance per carry | Sauced before lockdown | Unsauced sent to the gate |
| --- | --- | --- | --- |
| 1 to 3 | Whole route, with a rest stop | Not used | Not used |
| 4 | 25 m | 2 | 2 |
| 6 | 20 m | 3 | 3 |
| 8 | 15 m | 4 | 4 |
| 16 | 10 m | 8 | 8, as two pair jobs |

Ideas to try:

- **Sauce attracts hotdogs:** sauced players smell like dinner, so the horde goes for them. That makes them the natural cart defenders and the bait while the others run to the gate.
- **Sauce has a cost:** sauced players move a little slower or leave a trail the horde follows.
- **Grace calls the next carrier:** she names who should pick it up next.
- **Bots:** a bot steps in only if no human takes the cart in time.

Open points: whether sauce washes off between encounters (a hydrant or the canal), and whether the cart guy rides on the cart and can be lost.

## Build notes

The director already runs one stage at a time; the main change is letting a stage hold several jobs, each with its own place and progress.

- **Jobs, not stages:** a stage becomes a list of jobs (type, place, scaling rule). The stage ends when all required jobs are done.
- **Job count by players:** each stage picks how many jobs run at once from the scaling table.
- **Carry:** a held item slows the carrier and blocks attacks; hotdogs that reach a dropped item pick it up and run.
- **Rescue:** a rescued guest follows the nearest player and can be downed and revived.
- **Pair job:** two use points that must both be used within 3 seconds.
- **Capacity gates:** a door or lift closes after N players pass.
- **Clumping:** the director reads player spacing each tick and raises spawn pressure near clumps.
- **Grace:** each job start and end gets a Grace line, with names for who should go where.
- **Bots:** bots pick the job with the fewest players.

Build order: the job system first, then the block (basement plus laundromat) as the first test, then the rest of Level 1.

## Open questions

- [ ] Should failing a job ever wipe the run, or only make the ending worse?
- [ ] Does the ending change with how many guests and wedding pieces you saved?
- [ ] Should Grace call players by character or by their player name?
- [ ] Is 4 the right lift and gate capacity at every player count?
- [ ] Which beat do we build first as the test: the block, or Canal Street with the cake?

## Decisions

| Date | Decision |
| --- | --- |
| Dec 20, 2026 | Objectives move from timed holds to team jobs that split the group, per this doc. |
| Dec 20, 2026 | The drinking game stays off until this core loop works. |
