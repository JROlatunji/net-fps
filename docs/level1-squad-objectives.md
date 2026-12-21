# Level 1 squad objectives

Dec 20, 2026 · @Jamal Olatunji · for Jamal (the Groom), a design to pick from. Nothing here is built yet.

## The problem and the idea

With 16 players on one objective, 12 of them have nothing to do but hit hotdogs. The fix: split the party into **four squads of 3 or 4**, give each squad its own job at the same time, and make the jobs depend on each other, so a squad that slacks lets the whole room down and everyone can see who it was.

This replaces the first brief’s “all on one big team with no squads”. Everything else in DESIGN.md stays: safe house to safe house, the same route, the same horde and roster.

**What I checked it against** (the game as it is on `claude/m2-level1`, Dec 19): Broadway as the block, the seven playable characters, the roster without the Sniper, Foot-long or Sizzle (Bruisers and Lassos took their places), The Dog Father, and the safe rooms (apartment, laundromat, dim sum place, ferry cabin, ticket booth). Co-op is still capped at 4 players in the code, so 16 players (Milestone 3) has to land before or alongside any of this.

## First beat: the cart run and the Franken-Mass

Jamal’s design, Dec 21, for 2 or more players. The team pushes one cart, carrying the wedding cake, about 80 m from the cart guy up Broadway. The Franken-Mass blocks the way onto Canal Street, and it can only be killed once the team lures away the hotdogs that feed it.

### The cart

- **One cart**, carrying the cake. Hotdogs climb it and damage it as they do now, and every seventh of its health lost knocks a tier off the cake.
- **Pushing it means you can’t fire.** The player pushing is its operator.
- **Sauce checkpoints:** when the cart reaches one, it covers its operator in sauce. A Sauced player can’t operate the cart again, so someone clean takes over.
- **Even spacing:** with S Sauced players by the end, the checkpoints are at 80 × j / S m, and the last is at the end of the street.

### Sauce

- **Sauce draws hotdogs.** A hotdog within about 12 m of a Sauced player of its kind goes for them over anything else, the Groom included.
- **It works from the first splash**, so the team sees it pull hotdogs during the push, well before the boss.
- **Up to 5 players:** one sauce, tomato, which draws every Frank. Half the players, rounded up, end up Sauced.
- **From 6 players:** tomato and mustard. Ketchup-topped Franks chase tomato, and mustard-topped Franks chase mustard. Each sauce goes to a third of the players, rounded down, and the rest stay clean. The checkpoints alternate tomato, then mustard.
- **It stays on** through going down and getting back up, and washes off at the next safe room, the laundromat.

| Players | Tomato | Mustard | Clean | Checkpoints |
| --- | --- | --- | --- | --- |
| 2 | 1 | 0 | 1 | 80 m |
| 3 | 2 | 0 | 1 | 40 m, 80 m |
| 4 | 2 | 0 | 2 | 40 m, 80 m |
| 5 | 3 | 0 | 2 | about 27 m, 53 m, 80 m |
| 6 | 2 | 2 | 2 | every 20 m |
| 7 | 2 | 2 | 3 | every 20 m |
| 8 | 2 | 2 | 4 | every 20 m |
| 9 | 3 | 3 | 3 | about every 13.3 m |
| 10 | 3 | 3 | 4 | about every 13.3 m |
| 11 | 3 | 3 | 5 | about every 13.3 m |
| 12 | 4 | 4 | 4 | every 10 m |
| 13 | 4 | 4 | 5 | every 10 m |
| 14 | 4 | 4 | 6 | every 10 m |
| 15 | 5 | 5 | 5 | every 8 m |
| 16 | 5 | 5 | 6 | every 8 m |

With 2 players, one pushes the whole street and is Sauced at the end while the other guards. At the boss, one is the bait and the other does the killing. Solo is parked: the game isn’t meant for one player, and bot teammates are there for solo playtesting.

### The Franken-Mass

An eldritch elite and mini-boss, from Jamal’s concept sheet.

![The Franken-Mass concept sheet](images/franken-mass-concept.jpg)

- **850 health**, moves at **2.2 m/s**.
- **Tentacle lash:** sweeps several sausage tentacles in wide arcs, 25 damage.
- **Cannibalic devour:** grabs smaller hotdogs and eats them, +150 health each. It eats hotdogs only, never players.
- **Acid spit:** spews burning acid that slows and damages. It’s plain acid, not mustard, so nobody mistakes it for mustard sauce, and it never sauces anyone. (The sheet still says mustard.)
- Model: 1,420 tris, a 128 × 128 texture, PSX look.

### Beating it

1. **It blocks the path onto Canal Street.**
2. **It feeds.** During the fight, hotdogs spawn continuously from behind the players, down the street the way they came, and run to the Franken-Mass. Every one it eats heals it 150.
3. **The Sauced lead them away.** They flee back down the street, and hotdogs drawn by their sauce follow them instead. From 6 players both groups have to be leading at once, or the other kind keeps feeding it.
4. **The clean players kill it.** They hit the Franken-Mass and cut down any hotdog that slips past the Sauced.
5. **If a whole sauce group goes down,** its kind feeds the boss freely until clean players revive them, still Sauced.
6. **When it dies,** the spawning from behind stops, the way onto Canal Street opens, and the cart rolls on to the laundromat, where the sauce washes off.

## The story: pick up the cake

Grace gives Jamal one job, picking up the wedding cake, and the whole party has to push it across a city of zombie hotdogs.

1. **One job.** Grace, on the radio: “Pick up the cake. Take Bryce. Don’t stop for a hotdog.”
2. **The unusual.** Jamal stops at his regular cart anyway. “The usual?” “Not tonight.” The regular has made the cake himself as his wedding gift: seven tiers of hotdogs in buns, iced in mustard and ketchup, with two hotdogs on top in a suit and a veil. It rides on his cart.
3. **The family.** The Dog Father runs the city’s carts like a crime family, and he sends the regular a crate “from the family”. The franks in it climb out, the power goes, and every hotdog in New York wakes up. They all want the biggest pile of hotdogs in the city: the cake.
4. **The run.** The whole party pushes the cart, cake and all, across town to Grace on Liberty Island: up Broadway, down Canal Street, through the subway and over on the ferry. Every hit on the cart knocks a tier off.
5. **The Dog Father** waits on Liberty Island. He wants the cake for the family.
6. **The ending.** The cake arrives with whatever tiers survived. With all seven, Grace says: “You had one job, and you did it.” With fewer: “I asked for one thing.”

### The cake on the cart

- **Seven tiers.** The cart’s health is split into seven, and each seventh it loses knocks a tier off, for everyone to see. Losing the last tier fails the objective: everyone sips, and it’s back to the checkpoint with the tiers the cake had there.
- **The horde wants it.** Some hotdogs climb the cart to eat a tier, so the people holding the cart pull them off as well as fighting round it.
- **The detours** below stay as they are: everyone pushes the cake, and one squad at a time peels off to open the way.
- **Drinks:** at the end of the level, the Groom sips once for every tier lost. If the topper is lost, it’s a shot.

**Invented here, for your OK:** the regular making the cake, the topper, the horde going for the cake, the tiers as the cart’s health, and Grace waiting on Liberty Island, since that’s where the level ends (Level 6 is the wedding itself). Grace’s lines are drafts for her to rewrite. The 365th hotdog and the cure have dropped out; the Dog Father and his crate stay.

## Earlier options (kept for reference)

The sections below are the ideas before the story: the three directions, the twists and the marks.

## The shape: escort together, peel off for detours

Everyone escorts the cart through the whole level. At set points the cart stops in front of something it can’t pass, and one squad peels off to deal with it (open a gate, throw a switch, beat a boss) while everyone else holds the cart. When the squad is done, the way opens and they run back. The cart carries the wedding cake.

**How a detour plays**

1. **The cart stops** at the blocked spot, and Grace calls the next squad by name: “Mustard, the bodega’s yours.”
2. **That squad peels off.** Their screens show the detour and a beam to it; everyone else sees the squad’s bar on their HUD.
3. **The rest hold the cart.** The horde surges at the stopped cart, so holding it is a fight, not a wait.
4. **The squad finishes**, the way opens with a big moment, and they run back to rejoin.
5. **The next detour goes to the next squad**, so with four squads every squad gets two detours a level.

If the detour squad wipes, the next squad in line goes in after them. Detours pull hotdogs too, so a squad on its own feels it.

### The detours, section by section

| Section | Where the cart stops | The detour (one squad) | The rest, at the cart |
| --- | --- | --- | --- |
| **The block** | At the gate onto Canal Street, shut since the power went | **Throw the breaker:** into the bodega and down to the basement, by the front door or over the roofs and down the fire escape. Hold E for 14 s | Hold the cart on Broadway, with taxis and peaks coming down the street |
| **Canal Street** (first) | Outside the covered market, where Lassos on its roof keep dragging the cart back | **Clear the roof:** up the market’s back stairs and beat its boss, a giant Bruiser (new, from the Bruiser model) | Hold the cart in the road |
| **Canal Street** (second) | At the top of the subway stairs | **Call the elevator:** down into the dark station first, alone, and hold E at the elevator’s panel | Hold the cart at the top until it comes up |
| **Canal St subway** | On the platform: everyone holds 90 s for the train | **Reach the cab:** when the train arrives, fight from the last car to the front and hold E in the cab | Push the cart into the last car and hold the doors |
| **Staten Island Ferry** (first) | The ferry is stalled mid-harbour | **Restart the engines:** below decks to the engine room (new) | Hold the cake on deck; soggy hotdogs climb the hull |
| **Staten Island Ferry** (second) | Hotdogs pile up the hull faster than you can push them off | **Sound the horn:** up to the wheelhouse (new) and hold the horn; the blast shakes every climber off | Hold the deck |
| **Liberty Island** | At the foot of the fort, with the Dog Father up on the balcony | **Bring him down:** two squads (8 players) take the north and south stairs to the balcony and knock him off it | Hold the cart on the plaza until he lands, then everyone fights him at the cart |

**Drinks:** a detour squad that wipes sips. One that finishes inside 60 s hands out a sip to anyone.

**Invented here, for your OK:** the giant Bruiser on the market roof, the stalled ferry and its engine room, the wheelhouse horn, and knocking the Dog Father off the balcony. The breaker, the subway elevator, the platform hold and the cab are already in the level.

**Fewer players:** with 2 or 3 squads, squads take more detours each. With one squad (solo), the cart waits by itself while you do the detour, safe until you’re back.

## The escort, wedding related

Jamal’s latest steers: the escort is wedding related, and the objectives aren’t simultaneous. So the whole party escorts one thing together, one step at a time, and each stop on the way is one job everyone works on. I suggest **the ring**, because it turns the 365th hotdog into the proposal and gives “Don’t you dare eat it” a second meaning.

|  | 1. The ring (my pick) | 2. The cake | 3. Just Married |
| --- | --- | --- | --- |
| **What you escort** | The regular’s cart, with the engagement ring hidden in the 365th hotdog. Jamal set it up with him, and “The usual?” is the code | A seven-tier wedding cake made of hotdogs, the regular’s gift, on his cart | The regular’s cart dressed as the getaway car: a JUST MARRIED sign and cans tied on behind |
| **Where to** | Liberty Island, where Grace is waiting in the crown for Jamal to propose | The reception, with Liberty Island as the venue | The ferry, and away |
| **What’s different in play** | The horde can smell the 365th: Lassos try to snatch it off the cart, and everyone chases it down | Hits knock tiers off the cake, and how many tiers arrive is the level’s score | The cans rattle: the faster the cart goes, the louder it is, and the more hotdogs come |
| **Grace** | Mission control from the crown: she can see the whole city, so she calls where the horde is coming from | On the radio, as now | On the radio, as now |
| **The ending** | Jamal on one knee holding a hotdog. Grace: “Don’t you dare eat it.” If he eats it, he eats the ring, and everyone else drinks a shot | Cutting the cake | Waving it off from the ferry |
| **Fits Level 1** | Level 1 is their first year in New York, so a proposal fits, if that’s close to how it really happened | Better at the Altar (Level 6) | Better at the Altar (Level 6) |

### The ring, step by step

Everyone works the same step at once. Where a step happens at one spot (the breaker, the cab), the squads take it in turns while the rest defend, so the spotlight moves one squad at a time and never splits the party.

| Section | The steps, in order | The big moment |
| --- | --- | --- |
| **The sidewalk** | “The usual?” The cart guy taps the 365th: the ring is in. Then the dosed crate bursts and the power goes | Bryce works out what’s in the bun |
| **The block** | 1. Push the cart up Broadway. 2. Park it at the bodega’s door and hold it while a squad throws the breaker in the basement; the next squad takes over whenever it trips. 3. With the power back, the gate onto Canal Street opens: push on | The Empire State Building lights up mustard and ketchup, and Grace, in the crown, sees it: “I can see you from here” |
| **Canal Street** | 1. Push past the stalls, including a stall of knock-off engagement rings. 2. A Link Lasso snatches the 365th and runs into the covered market: everyone chases it down. 3. Push on to the subway elevator | The chase through the market, the whole party after one hotdog |
| **Canal St subway** | 1. Ride the elevator down with the cart. 2. Hold the platform for 90 s. 3. Push the cart onto the train and fight through to the cab | The train ploughs through the hotdogs on the track |
| **Staten Island Ferry** | Hold the deck for 2 minutes while the cart cooks the cure, with the 365th kept warm on the grill | Soggy hotdogs climbing the hull |
| **Liberty Island** | 1. Push the cart up the plaza, with the Dog Father in the way. 2. Beat him with the cure. 3. Get the cart to the foot of the pedestal, where Grace comes down | Jamal on one knee, and the room yelling at him not to eat it |

**What changes from the 365th hotdog story above:** Grace isn’t at the apartment sending him out. She’s waiting on Liberty Island, and she runs mission control from the crown. The cart still carries the clean stock and still cooks the cure; the ring is what it’s really for.

**Invented here, for your OK:** the proposal in New York, the ring in the hotdog, “The usual?” as the code, Grace in the crown, and the stolen-hotdog chase.

## The story: the 365th hotdog

Jamal’s love of street hotdogs starts the apocalypse, and Grace ends it by telling him no.

1. **Day 365.** Jamal has had a hotdog from the same cart every day since he, Grace and Bryce landed in Manhattan. Tonight is day 365, and his punch card is one stamp off a free one. Grace sends him out for it, and tells him to take Bryce.
2. **The family.** The Dog Father runs every hotdog cart in New York like a crime family. Jamal’s regular is the last cart that won’t join, and it stays in business because of one customer: Jamal.
3. **The usual?** Tonight the regular got a crate “from the family”. He opens it as Jamal walks up. The franks inside are dosed with the Dog Father’s secret sauce: they climb out, the power goes, and every frank in the city gets up and walks.
4. **Grace’s plan.** On the radio from the apartment, Grace works it out. The regular’s own franks are clean, and cooked his way, with everything on, they’re a cure. She has the recipe. The clean stock is in the bodega’s freezer, and it’s thawing.
5. **Across town.** Load the clean stock onto the regular’s cart and push it the whole way: up Broadway, down Canal Street, onto the train to South Ferry, onto the ferry to cook the cure on the water, where hotdogs can’t follow, and up Liberty Island. (They can. They just arrive soggy.)
6. **Liberty Island.** The Dog Father has put a hotdog in Liberty’s torch to call every frank in the city. The cure has to go down his throat, and the only frank good enough is Jamal’s 365th, the free one. Grace’s last line: “Don’t you dare eat it.”

**Invented here, for your OK:** the Dog Father as boss of the carts; the crate from the family; the freezer of clean franks; the cure as “the usual, with everything”; soggy hotdogs; the 365th hotdog in the finale. Everything else is already in the design: the regular, “The usual?”, the power, the Empire State Building, the cart, the subway, the ferry, the cure and Liberty Island.

**The squads come from the recipe:** “with everything” is four toppings, so the four squads are **Ketchup** (the Groom’s squad, labelled TOMATO SAUCE), **Mustard**, **Relish** and **Onion**. Each squad’s topping matters on the ferry and in the finale.

## The cart: escort it through the whole level

Jamal’s hook: the regular’s cart is Level 1’s one objective, from the sidewalk to Liberty Island. It carries the clean stock, it cooks the cure, and the 365th hotdog rides on it. If it’s wrecked, the objective fails, everyone sips and it’s back to the checkpoint, as today.

**Four jobs round the cart, one per squad.** The squad on the cart is in the spotlight. At each handoff point the jobs rotate, so every squad pushes the cart in every section.

| Job | What the squad does | Suits |
| --- | --- | --- |
| **On the cart** (spotlight) | The cart only rolls while this squad is within 6 m, and only at walking pace. They repair it (hold E) and fight right round it | Support (Caterer heals), Tank |
| **Ahead** | Clear the road before the cart gets there: barriers, parked cars, stalls, gates, alley shutters. The cart stops dead at anything left in the road | Tank, Wedding Crasher |
| **Flanks** | Kill the specials that go for the cart: Lassos hook it and drag it backwards, Bombers waddle up and burst on it | Photographer, DJ |
| **Fuel** | Keep the grill lit. It burns propane, and if it goes out the clean stock starts to spoil (a bar on screen). Fetch tanks from the side routes and carry them back (the carrier is slow and can’t attack) | Anyone fast |

**Handoffs and the punch card.** Each handoff point is a lamp post where the cart stops for 5 s. The next squad in the rotation has to be standing there to take the cart, and the cart guy punches the card. The last stamp, on Liberty Island, is the free hotdog: the 365th.

**The Groom** is in the Ketchup squad and does every job in turn. The horde goes for him first, so when he’s on the cart, the cart is the hottest place in New York.

### Where the cart goes, section by section

| Section | The cart’s route | What each job does here | Handoffs |
| --- | --- | --- | --- |
| **The sidewalk** (intro) | Out front of the walk-up. The crate bursts, the power goes, and the cart guy starts pushing north | The intro as today. Squads form in the apartment before it | None |
| **The block** | Up Broadway to the bodega, then on to Canal Street | **On the cart:** park it at the bodega’s door and hold it there. **Ahead:** knock the police barriers flat and clear the street to Canal. **Flanks:** the alleys either side. **Fuel:** down to the basement, throw the breaker so the freezer runs, then carry the clean stock up to the cart, box by box | At the bodega, and at the turn onto Canal Street |
| **Canal Street** | West along the road to the subway | **On the cart:** push. **Ahead:** pull the alley shutters down before the cart passes and clear the stalls in the road. **Flanks:** Lassos on the market roof. **Fuel:** propane from the market’s side alleys | At each alley: three or four |
| **Canal St subway** | Down the elevator to the platform, then onto the train | **On the cart:** ride the elevator down and hold the cart on the platform. **Ahead:** call the elevator (hold E) and clear the platform. **Flanks:** the stairs and the track bed. **Fuel:** the signal booth, so the train comes. When it comes, push the cart into the last car; the others clear the cars to the cab | At the elevator, and at the train doors |
| **Staten Island Ferry** | Up the ramp at South Ferry, onto the deck, where it cooks the cure for 2 minutes | **On the cart:** cook: Grace reads out the recipe, and each topping has to go on in time. **Ahead:** the bow. **Flanks:** soggy hotdogs climbing both sides of the hull. **Fuel:** propane from the lower deck and the upper deck | Every 30 s, at the stove: a new squad cooks |
| **Liberty Island** | Off the ferry, across the plaza to the foot of the pedestal | **On the cart:** push it to each of four sauce points round the plaza, where its squeeze bottles fire that squad’s topping at The Dog Father. **Ahead:** the plaza. **Flanks:** his Franks. **Fuel:** keep the grill hot for the cure. With all four toppings on him, the Groom takes the 365th off the grill and feeds it to him, without eating it | At each sauce point: four |

**Fewer players:** with fewer squads, the jobs left over do themselves. With 3, the grill doesn’t run out. With 2, the road ahead is already clear. With 1 (solo), it’s the escort as it plays today.

**Invented here, for your OK:** the four jobs, the propane, the lamp-post handoffs, the cart going down the elevator and onto the train and the ferry, and the sauce points on the island. The cart’s numbers (6 m, walking pace, 1000 health, half damage from hotdogs) stay as they are.

## Spotlight relay: three twists

Jamal picked **Spotlight relay**: one objective at a time, one squad working it, three guarding. Each twist changes how the spotlight moves between squads. I suggest **Hot potato**, because the handoffs make all four squads work together every 30 seconds, not only on their own turn.

**What all three share:** the spotlight squad gets a beam over them, their colour on every screen and their name from Grace. Only they can work the objective. The other three guard them. The TV shows whose turn it is.

|  | 1. Hot potato (my pick) | 2. Game show | 3. Dare wheel |
| --- | --- | --- | --- |
| **How the spotlight moves** | It’s a thing someone carries. After about 30 s it gets too hot and has to be thrown to a player from another squad within 8 m. Too slow, and the carrier drops it on the ground with the horde on it | Each squad gets a fixed 30 s turn, in order. The objective’s bar carries over to the next squad | The three guard squads spin a wheel that gives the spotlight squad a dare for its turn (giant heads, bottles only, the Groom carries them) |
| **Coordination** | The next squad has to be there to catch it, so guards keep moving to the right spot. The room yells “PASS IT!” | Guards escort the turn and get ready for theirs | Guards choose the dare and heckle |
| **Drinking** | Drop it: your squad sips. If the Groom is holding it when it boils over, he eats it and everyone else sips | Worst turn in each section sips; best turn hands out a sip | Turn down a dare: sip. Finish a hard one: earn Drink Tokens to send the Groom |
| **Build size** | Medium: one carried item, a throw, a heat bar, a use in each section | Smallest: a turn timer and a scoreboard | Small, and it can sit on top of either of the others |
| **Risk** | A squad too far away can’t catch, so it falls back to the nearest squad | Guards are still mostly hitting things | Some dares (swapped controls) are hard on phones |

### Hot potato, section by section

| Section | The potato | How it plays |
| --- | --- | --- |
| **The block** | The breaker fuse, from the cart guy’s cart | Carried up Broadway into the bodega. The breaker’s 14 s hold only runs in the hands of whoever has the fuse, so squads take shifts at the breaker as it heats |
| **Canal Street** | The cart’s handle | Only the squad on the handle rolls the cart. When it heats, the next squad takes over and the last one runs ahead to guard the next alley |
| **Canal St subway** | The signal key | The 90 s platform countdown runs while the key is in the booth’s slot. Then the key starts the train’s cab |
| **Staten Island Ferry** | The ladle | The cure cooks only while someone stirs. The ladle passes round the pot while the others knock climbers off the hull |
| **Liberty Island** | The big cork | Only the cork carrier can load the cannon that cracks The Dog Father’s armour. It passes between squads at the fort’s two stairs |

**Rules to start from (numbers are mine, for your call):** the carrier can block and push but not attack. Pressing Use throws it to the nearest player from another squad within 8 m. It glows from yellow to red as it heats. Every squad has to hold it at least once a section. A quarter of the horde goes for the carrier, as a fifth goes for the cart today.

## Marked by the hotdogs: who works the objective

The objective team is picked during the fight by the hotdog world itself, never by a wedding moment bolted on. I suggest **Turning**, because it’s a zombie bite, it uses the Wiener Dog the game already has, and the cure the level is about is what saves you.

|  | 1. Turning (my pick) | 2. Dressed | 3. Now serving |
| --- | --- | --- | --- |
| **The mark** | Wiener Dogs bite about a quarter of the team. Bitten players start turning into hotdogs: a bun closes round their selfie face and a mustard stripe runs down their back | A condiment spill in the street (a burst tank, a smashed stall) soaks whoever is standing in it. Covered in mustard, they smell like a hotdog | The regular cart guy keeps working through the apocalypse. Everyone has a deli ticket number over their head, and he shouts “Now serving 4, 9, 12, 15!” |
| **What it does** | Half-hotdog, they can walk through the horde: Franks and Bruisers take them for one of their own. Only they can get to and work the objective. They have about 60 s before they turn all the way | The same disguise: the horde walks past them, so they’re the ones who can slip through to the objective. Attacking blows their cover | Called players get “the usual”: eating it gives them Liquid Courage and a mustard moustache, and puts them on the objective. The horde smells the hotdog and comes for them |
| **The defenders’ job** | Keep the horde busy, and kill the specials that aren’t fooled (Lassos and Bombers go for them) | Hold the horde’s attention, and keep the spill clear for the next soak | Guard the called players all the way to the objective |
| **How it moves on** | Finishing a stage of the objective cures them (the breaker’s shockwave, the cart’s steam, the cure). Then the dogs bite someone new | The disguise wears off after 45 s or when they attack, and the next spill soaks someone else | He calls the next four numbers when a stage is done. Punch card stamps (kills, revives) move your number up the queue |
| **Drinking** | Turn all the way: for 15 s you’re a zombie hotdog that hits your mates, and everyone you hit sips. Your mates bonk you back to human | Blow your cover early: sip | Eat the usual: everyone called drinks with it |
| **Why it fits** | It’s a zombie game, the hotdogs spread by biting, and Level 1 is about the cure | Covering a dog in condiments is how you make a hotdog | It’s his cart, his line (“The usual?”) and a New York queue |
| **Build size** | Medium: the bite wave, the turn timer, the horde ignoring them, the 15 s zombie | Medium: the spill, the disguise, the horde ignoring them | Small: the call, the hotdog, the mark |

### Where the mark comes from in each section

| Section | 1. Turning | 2. Dressed | 3. Now serving |
| --- | --- | --- | --- |
| **The block** | When the power cuts, Wiener Dogs come up the manholes on Broadway. The bitten walk through the horde into the bodega basement to throw the breaker | A taxi rams a mustard delivery truck on Broadway, and its cracked tank sprays the street | At his cart, before the run to the bodega |
| **Canal Street** | Wiener Dogs dart out from under the knock-off stalls. The bitten stay by the cart, whose steam holds their turn | Ketchup bottles burst at the knock-off condiment stall | From the cart as it rolls, at each alley |
| **Canal St subway** | Wiener Dogs come up off the track bed. The bitten hold the signal booth | A dropped relish delivery spills down the stairs | From the cart on the platform |
| **Staten Island Ferry** | Wiener Dogs climb the hull. The bitten stir the cure, which is what cures them | The cure pot boils over onto whoever’s nearest | From the pot, between stirs |
| **Liberty Island** | The Dog Father’s own dogs bite. The bitten walk through his Franks to load the cannon | He slops mustard off his ladle | The last order of the night, at the cannon |

Turning and Dressed can be one idea: a bite marks you and the mustard is what the horde smells. With Turning, the Groom can be bitten too; if he turns, everyone else sips.

## What game-creator brings

game-creator is a set of Claude Code skills for making new browser games. For this game it helps most with testing and polish, not with multiplayer.

- **Useful:** its testing skill (headless Chrome over the DevTools protocol, a text readout of the game state, a clock the test controls) fits checking handoffs with test bots in every squad. Its game-designer skill’s rules for big, silent on-screen callouts fit the spotlight and the pass. Its three.js speed notes match what the horde already does.
- **Not a fit:** its multiplayer skill runs a PartyKit server on Cloudflare and says it isn’t for peer-to-peer games like this one. Its starter projects build a new game with their own structure, which would break the rule to build on net-fps. Its 3D model generators need paid accounts.

| Twist | How game-creator would help |
| --- | --- |
| Hot potato | Test scripts that throw the potato between bot squads and check none is lost; the heat glow and the “PASS!” callout |
| Game show | The TV scoreboard’s look; its recording skill could clip the best turn of each section for the group chat |
| Dare wheel | The wheel and the dare cards |

I can read its skills as references with nothing installed. Installing it (`npx skills add playableintelligence/game-creator`) or running its scripts waits for your yes. Its browser tests need Chrome, which this cloud machine doesn’t have.

## Three directions

|  | 1. Four jobs, one goal (my pick) | 2. Split and rejoin | 3. Spotlight relay |
| --- | --- | --- | --- |
| **How a section plays** | Every section is four linked jobs at once (hold a switch, guard the cart, close the alleys, fetch a sauce). The goal only pays off when the jobs line up | Squads take different routes through a section (street, roofs, alleys, interiors) and meet at the objective. One squad’s route opens another’s gate | One objective at a time, as now. One squad has the spotlight job; the other three hold flanks; then the spotlight passes to the next squad |
| **Coordination** | Constant: squads have to talk across the room (“MUSTARD, THE ROOF IS OFF!”) | At the gates and meeting points; the rest is travel | Light: flank squads mostly fight |
| **What a non-gamer does** | One clear job with a big coloured marker, close by | Follow your squad’s coloured route | Stand where your squad stands and hit things |
| **Fits the map now** | Yes; each job uses a spot that already exists (basement, roofs, alleys, market roof, decks, fort) | Best fit: the block already has two routes and two alleys | Fits as it is |
| **Build size** | Biggest: jobs inside a stage, per-squad HUD, per-squad spawns | Medium: routes, gates and meeting points | Smallest: the director already runs one stage at a time |
| **Risk** | If one squad can’t do its job, three squads wait | Squads arrive at different times and stand around | Still 12 people hitting things most of the time |

I suggest **direction 1**, built in the block first as a test, because it’s the only one that answers “12 people with nothing to do” in every section, and the block already has the four spots it needs. Direction 2’s split routes fold into it where the map branches.

## How squads form

- **Four squads, named for hotdog toppings**, each with a big colour: **Ketchup** (red), **Mustard** (yellow), **Relish** (green), **Onion** (purple). The Groom is always in Ketchup, and his squad’s banner reads **TOMATO SAUCE** (New Yorkers keep correcting it, the existing HUD gag).
- **In the apartment**, four coloured rugs replace the yellow ready circle. Stand on a rug to join that squad; a full rug (4) goes grey. Each rug shows role icons (tank, damage, support, control) that light up as they fill, as a nudge to mix roles, never a rule.
- **On the TV**, the squads show as a wedding seating chart: Table 1, Tomato Sauce, and so on, with everyone’s faces.
- Anyone not on a rug after 30 seconds is placed in the smallest squad. 14 players makes 4, 4, 3, 3.
- **Squads stay together for the whole level**, so the room can yell at a table. They can reshuffle at the results screen.
- **Fewer players, fewer squads:** 1 to 4 players is one squad, 5 to 8 is two, 9 to 12 is three, 13 to 16 is four. With fewer squads, jobs merge or run by themselves (each section below says how).

## How players see their squad’s job

- **One line at the top of the HUD:** your squad’s colour chip, its job and a bar (“MUSTARD · Keep the roof switch on”). On phones the job is an icon too (bolt, cart, shutter, pot, cannon), so nobody has to read.
- **Four small pills under it**, one per squad, showing each job’s state. A pill flashes red when that squad is losing its job or wiped, so you know who needs help.
- **In the world:** your job’s spot has a tall beam in your squad’s colour, like the green neon on the roof route. Your squadmates have a coloured outline and their name above them, through walls; other squads only show up close.
- **Grace calls squads by name** on the radio: “Mustard, the roof’s yours.” “Relish, the generator’s down!”
- **The TV** shows four tiles, one per squad, with its job and bar, so the whole room sees who is letting everyone down.
- Going down: anyone can still revive anyone. Respawn after 15 seconds is at **your squad’s** spot, not the team’s.

## The pieces every section is built from

Five kinds of link between squads, reused across the level, so players learn them once:

1. **Live together:** a bar only fills while other squads’ switches are on (power feeds into the breaker).
2. **Pour together:** squads do the same thing within a few seconds of each other (three sauces in the pot, two cannons firing).
3. **Open the way:** one squad clears or opens something another squad needs (shutters, roadblocks, train doors).
4. **Carry and guard:** one player carries something slowly and can’t attack; their squad guards them.
5. **Bait:** the Groom’s squad stands where the horde is pulled, which keeps hotdogs off the others. The horde already goes for the Groom first, so this rule makes that work for the team.

## Direction 1, section by section

The Groom’s squad (Tomato Sauce) always takes the bait job. The other three squads rotate the other three jobs from section to section, so everyone gets the basement, the roof and the alley at some point. In each safe room a job board by the door shows the next jobs; squads can swap by standing on a different job mat before the door opens.

### Section 1. The block: power at the bodega

The breaker in the bodega basement only turns while two feeds are live at the same moment: a transformer on the roofs and a generator in the east alley.

| Job | Where | What the squad does | Suits | Link |
| --- | --- | --- | --- | --- |
| **The breaker** | Bodega basement, down through the shop | Hold E at the breaker. Its bar only fills while both feeds are on. Hotdogs come from the front door and the back door at once | Tank (Glare holds the stairs), Support | Live together |
| **The roof feed** | The roof route: up the walk-up’s stairs, over the roofs and the plank | Flip the transformer and keep it on. Hotdogs climb the fire escape; a Bomber that bursts by it trips it | Damage (Flash marks climbers), Control | Live together |
| **The generator** | The east alley loop | Two players pull-start it together (mash E), then keep it running. It’s loud, so it draws the horde | Control (Bass Drop throws the pile off it), Tank | Live together |
| **The cart guy (Tomato Sauce)** | Broadway, at his cart | Keep the regular cart guy alive through the taxis and the peaks. If he goes down, revive him (hold E 3 s). The Groom pulls the horde down the street, away from the other three | The Groom, anyone | Bait; he’s needed for Canal Street |

**Payoff:** when the breaker fills, the lights come back at all four spots at once, the Empire State Building lights up mustard and ketchup, and the shockwave clears the block.

**Fewer squads:** with three, the generator runs by itself. With two, only the breaker and the roof. With one, it plays as now.

### Section 2. Canal Street: the cart to the subway

| Job | Where | What the squad does | Suits | Link |
| --- | --- | --- | --- | --- |
| **The cart (Tomato Sauce)** | The road | Stay within 6 m so it rolls, and repair it (hold E) when it’s hit. The Groom’s pull keeps the horde on the cart, not the runners | The Groom, Support (Canapé Round) | Bait |
| **Shutters** | The alleys ahead (the two dead-end alleys on the north side, the alley on the south side) | Run ahead and pull each alley’s shutter down (hold E 4 s) before the cart passes. A shut alley stays quiet for 45 s; an open one floods the cart | Fast Damage (Crasher), Tank | Open the way |
| **Market roof** | The covered market’s roof | Take down Link Lassos before they drag anyone off the cart, and corks on Bombers walking at it | Damage (Photographer), Control | Guard |
| **Roadblocks** | Ahead of the cart, to the subway | Smash a knock-off stall, push a parked car out of the road together, then hold the elevator call so it’s waiting when the cart arrives. The cart stops at each block until it’s clear | Tank, Control (DJ) | Open the way |

**Payoff:** each squad that finishes its job stamps the cart’s punch card. A full card at the subway is the free hotdog: everyone healed.

**Fewer squads:** with three, no roadblocks. With two, the cart and the shutters. With one, as now.

### Section 3. Canal St subway: hold the platform, then the train

| Job | Where | What the squad does | Suits | Link |
| --- | --- | --- | --- | --- |
| **Signal booth** | The booth at the end of the platform | Hold E to keep calling the train. The 90 s countdown only runs while someone is on it | Support, Tank | Live together |
| **The stairs** | The stairs down from the street | Hold the choke. Bruisers and Shieldbearers come down here | Tank (Glare), Control | Guard |
| **The track bed** | The platform edge | Hotdogs climb up from the track. Push them back down; Wiener Dogs come this way | Control (Bass Drop), Damage | Guard |
| **The cart (Tomato Sauce)** | On the platform | Keep the cart alive; it’s riding the train | The Groom | Bait |

**The train:** all three cars open (today only the last one does). Three squads each clear their own car, front to back. The cab’s hold only starts when all three cars are clear. Tomato Sauce gets the cart aboard and is last on. The train leaves when every squad is inside.

**Fewer squads:** with three, the cart rides in a car. With two, the booth runs by itself.

### Section 4. Staten Island Ferry: cook the cure

The cure needs every topping: tomato sauce, mustard, relish and onions. Each squad’s crate is its own sauce.

| Job | Where | What the squad does | Suits | Link |
| --- | --- | --- | --- | --- |
| **Mustard run** | The bow, lower deck | Fetch the mustard crate and carry it to the cart. The carrier is slow and can’t attack | Anyone | Carry and guard, pour together |
| **Relish run** | The upper deck, up the port stairs | Same, with relish | Anyone | Carry and guard, pour together |
| **Onion run** | The stern, lower deck | Same, with onions | Anyone | Carry and guard, pour together |
| **The pot (Tomato Sauce)** | The cart, by the cabin | Stir and guard the pot. Hotdogs come up the hull for the Groom, which keeps them off the carriers | The Groom, Support | Bait |

**Three rounds in 2 minutes.** Each round the three sauces have to go in the pot within 5 seconds of each other. “POUR TOGETHER!” A miss restarts the round, and the late squad drinks.

**Fewer squads:** each missing squad’s sauce is already in the pot.

### Section 5. Liberty Island: The Dog Father

His moves stay as they are (they’re under review in the asset list). Squads add one weak point.

| Job | Where | What the squad does | Suits | Link |
| --- | --- | --- | --- | --- |
| **Bait (Tomato Sauce)** | The plaza | Keep him facing you, and fire I Do in the window | The Groom, Tank | Bait |
| **East cannon** | The fort’s balcony, up the north stairs | Carry a cork from the plaza crate, load it, and fire on Grace’s count | Anyone | Pour together |
| **West cannon** | The fort’s balcony, up the south stairs | Same, on the other side. Both cannons within 2 s crack his armour for a damage window | Anyone | Pour together |
| **The torch** | Up the pedestal | At half health, climb and knock the hotdog out of Liberty’s torch. It falls on him for a long stun | Fast Damage, Control | Open the way |

**Fewer squads:** with three, one cannon. With two, no cannons; his armour breaks on its own timer.

## Squad drink rules (proposed)

These replace “the whole team sips” for most failures, so blame lands on one table:

- **Your squad’s job fails, or your squad wipes:** your squad sips.
- **The whole objective fails:** everyone sips, and the squad whose job broke it sips again (“RELISH TRIPPED THE GENERATOR”).
- **Late on a together-action** (pour, cannons): the late squad sips.
- **First squad to finish its job in a section** hands a sip to any other squad.

The pacing rule still holds: about 15 calls per player an hour, mostly sips.

## The horde with four squads

- Each job spot gets its own spawns. Peaks hit **two squads at a time**, on alternating timers, so at any moment one or two squads are swamped while the others work, and the pills tell everyone who needs help.
- The cap stays at 250 hotdogs: about 60 a squad at a peak.
- Specials go for the squad that’s bunched up or the player who’s wandered off, as now.

## What building it takes

- **Jobs inside a stage:** the director runs one objective at a time today; each section needs four jobs with their own state, bars and links. Most of the actions exist already (hold E, the cart, gates, doors).
- **Squads in the netcode:** a squad per player, the squad HUD and markers, per-squad respawn.
- **16 players first:** co-op is still capped at 4 in the code (Milestone 3).
- **Order I’d build in:** the squad system and the block, then your playtest, then the other sections one at a time.

## Questions for you

1. Which direction: **1** (four jobs, one goal), **2** (split and rejoin) or **3** (spotlight relay)?
2. Squads: four topping squads of 3 or 4, chosen on rugs in the apartment, kept for the whole level?
3. The Groom’s squad always takes the bait job, or rotates like the others?
4. The squad drink rules above: keep, change or drop?
