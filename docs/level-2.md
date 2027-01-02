# Level 2: The Lab

The plan for the second level, as agreed with Jamal on Dec 23, 2026. **The arrival and Quarantine are built** (`?level=2`, and `&cp=11` for Quarantine alone).

What he's asked for or agreed to is stated plainly. **Everything marked 🔸 is Claude's suggestion and hasn't been approved**, and so is every number, until it's been played.

**In one line:** break into your old lab for a magnet, find out that a colleague you didn't invite to your wedding is having his own, and take the ring off his bride.

| | |
|---|---|
| **Players** | 4 to 16. Bots fill in below that |
| **Length** | 🔸 About 12 minutes |
| **Starts** | Getting off the subway at the end of level 1 |
| **Ends** | Launching into space with the magnet. Then the scorecard |
| **Feels like** | A Destiny 2 raid inside a 1990s survival horror game |

![The whole level from above](images/level-2/1-map.png)

## What it has to do

1. **Horde killing, all the time.** The tricks happen in the middle of a fight, never instead of one.
2. **Teamwork you can't skip.** Every room has one trick, like a raid encounter, and nobody can do it alone.
3. **Science first.** The rooms and the jobs are a laboratory. The wedding's only the decoration.
4. **Scary.** Eldritch mad-scientist horror, and the monsters are never funny. No blood.
5. **Sad.** Dr Quench is hurt, not evil.

**The rule that holds it together:** the bride and the last run use only what the four rooms taught. Nobody has to learn anything new in the middle of the final fight.

## The story

**Why you're there.** A monster burped the wedding cake into orbit at the end of level 1. Grace sends everyone to the **Paihau-Robinson Research Institute**, where Jamal used to work, for the space magnet he built. With that, they can get the cake back.

**What's happened.** The place has been wrecked from the inside, and it's full of monsters.

**Who did it.** Dr Quench worked with Jamal. Nobody ever invites him to anything, and Jamal didn't either. So he's having his own wedding, and he's used his science to turn everyone at the institute into guests who can't say no. The interns were Jamal's. He had no bride, so he made one of those.

**What he used.** The magnet is her wedding ring. (Its power supply used to be her heart, and you pulled it out of her. The Groom took it out, Dec 25: the magnet's all you're after. The 10 kA ones along the walls, that she throws, stay.)

**How it ends.** You take it. He's got his bride, she's got him, and you leave them to it.

**The rocket** belongs to the institute and has nothing to do with his wedding.

## Dr Quench

He talks to you through the **speakerphones** on the walls, so his voice is thin and crackly until you meet him. **He doesn't think he's killed or hurt anybody** (the Groom, Dec 25). In his head he's the host, everyone's come, and they're all much happier than they were. So he never says what he did to them, he only lets it slip, and he's hurt that you don't see it. He means every word, and he's never sarcastic.

**Every stage starts with him.** 🔸 The words are a first go:

| Where | When | What he says |
|---|---|---|
| **Arrival** | The first of you steps off the train (not a word from him before that: the Groom, Dec 25) | “Jamal! It’s Dr Quench. You’re just in time.” |
| | Once Grace has asked who that is | “Everyone at work was talking about your wedding. I kept waiting for my invitation.” |
| | Once she's asked if he was invited, and Jamal's said no | “It’s all right. Nobody ever does. So I’m having my own wedding, and this time nobody gets to say no.” |
| | Last of all, and then the Interns come for you | “Remember your interns, Jamal? They didn’t want to come either. They’re much better now.” |
| **The front doors open** | The Interns outside are dead | “Come in, come in! Half of you through each door. I’ve saved everyone a seat.” |
| **1. Quarantine** | The front doors shut behind you, both sides even | “Go through and find a seat. We’ll be starting soon.” |
| | You're in, and they've all got their backs to you | “One side of the room’s mine, and one’s the bride’s. She hasn’t got any friends yet, so my best man’s her maid of honour too!” |
| | Straight after | “You know who I picked, don’t you, Jamal? I sent you an email.” |
| | Both sides have hit a button, right or wrong | “Ooh, you’ve decided! Come in, all of you, and I’ll tell you if you’re right.” |
| | (The rehearsal before it is `reh1` to `reh6`, `in3`, `right3` and `wrongC` in `js/grace.js`) | |
| | The airlock shuts behind the last of you | “There. It’s so much nicer when everybody comes. Now, who did you say it was?” |
| | It's right | “It was them! You did read it!” |
| | It's wrong | “Them? You didn’t read it, did you?” |
| | And there's no floor | “You’d better stay, Jamal. We’ll get to know each other properly.” |
| | They've turned | “They were all shy as well, to begin with. Look at them now!” |
| | You start again | “Back already? I’ve moved everyone round since you left.” |
| | The second wave's on its way | “The next lot have been at the champagne since this morning. They’re so excited to meet you!” |
| | The third | “Is everybody up? It’s time for the dancing!” |
| **1b. The stores** | Before the doors open | “Mind your step! It’s bad luck to see the bride before the wedding, so I’ve turned all the lights off.” |
| | You're in the corridor | “It isn’t legal without two witnesses, so I’ve asked two people to stand on both sides.” · “I sent you their names, Jamal. You must have seen that one!” |
| | The airlock shuts | “There, that’s everybody. Now, who did you say my witnesses were?” |
| | Right | “Both of them! That makes it legal!” |
| | Wrong | “Them? They weren’t even watching!” (then the floor, as in the first room) |
| **2. The chemistry lab** | You walk in | “I had my suit cleaned for yours, you know. I’d booked the day off. It seemed a shame to waste it.” |
| **3. The operating theatre** | The lamps come on | “If your name comes up, lie down. They all made a fuss at first. You should see them now.” |
| **4. The high current lab** | Just before the lights go out | “We’ve been practising the first dance in here. Some of them couldn’t get the steps, so we kept going till they could.” |
| **5. The church** | The wedding | “You all made it! I’m so pleased. Not everybody does. Now, this is the best bit!” (All of it's in `js/grace.js`: `wed1` to `fly3`) |
| | From inside her | “I’m all right, everybody! It’s very roomy in here!” · “She hasn’t eaten all day, you know. She gets like this.” |
| **Launch** | You're in space | “Have a lovely wedding, Jamal. Will you send me a picture?” |

**How it plays:** the horde holds back until he's finished, so people can hear him. Subtitles show the whole time, because a party's loud. The little red light on the speakerphone comes on when he's talking. If you restart a room, he doesn't say it again.

### The tone (the Groom, Dec 25: “SO much better. Remember this tone throughout!”)

Match the opening and the “no magnet yet” lines. What makes them work:

- **People answer each other.** “Did you invite him?” “No.” “It’s all right. Nobody ever does.” Each line needs the one before it.
- **He lets it slip, he never says it.** “They didn’t want to come either. They’re much better now.” Whoever's listening works out the horrible part.
- **He's a happy host with something badly wrong,** hurt underneath. Never a villain's speech, never a confession, never a threat.
- **Grace says what the players are thinking,** short and out loud: “Those things are your interns?!”
- **Jamal hardly speaks,** and it's flat: “No.” “I used to work with him.”
- **The joke comes from the situation,** not from a one-liner: “Why has it got an operating theatre?!”
- **Every line moves you on** or tells you something new. Nobody explains what everyone already knows.

### What everybody knows, so nobody contradicts it

Check a new line against this before it goes in.

| | |
|---|---|
| **Dr Quench and Jamal** | They worked together. Both remember it |
| **Dr Quench knows** | When Jamal's wedding is, and that he wasn't invited. Nobody ever invites him |
| **He thinks** | Everyone's happier now, and that Jamal's come for the wedding, till the first round with the bride |
| **He'd never say** | That he killed, hurt or forced anybody. It comes out sideways: “They didn’t want to come either. They’re much better now” |
| **He's getting married today** | So he never says he's got nobody |
| **His bride** | He doesn't say what she is till you see her. **He built her**, so nobody introduced them, nobody else knows her, and she's got no friends of her own. Before the reactor hall it only slips out sideways: “She hasn’t got any friends yet” |
| **Grace** | Has never heard of him. She works out what he's done to the interns when they come for you. She wants him stopped, and the magnet |
| **The rocket** | It's ready to go. It only needs its cargo: you and the magnet. Nobody mentions a power supply for it |
| **Jamal** | Knows who he is, and that he didn't invite him |

## Everyone else

> **Grace, as you arrive:** “We need a space magnet to rescue our cake in orbit. Pick one up from your old workplace, then get to the rocket!” (In the game.)

> **As you arrive,** in between Dr Quench's lines, so everyone knows who he is before he lets you in:
>
> **Grace:** “Who’s Dr Quench?” · **Jamal:** “I used to work with him.” · **Grace:** “Did you invite him?” · **Jamal:** “No.”

> **Grace, when the Interns come for you:** “Those things are your interns?! Get in there and stop him before he does it to anyone else! And find that magnet!”

> **The first room.** **Jamal,** once he's asked if he knows who: “I didn’t read it.” · **Grace:** “Then work it out! Some of them are dressed up. Shout who’s on your side, and find the one who’s on both!” · “Then hit their button by the way out, both sides. And be sure! I don’t think he likes being ignored.”
>
> Your side's hit a button, any button: “The airlock’s open! Quick, everybody in!” The other side has and yours hasn't: “They’ve made up their minds on the other side! Which one is it?” Somebody's down: “It won’t shut with somebody still down out there! Get them up and bring them in!” Somebody's dawdling: “It won’t shut till everybody’s in! Who are we waiting for?” Under the floor: “What is this place?! Are those people?!”
>
> The third wave: “There’s no end to them! Hit a button and get in that airlock!” One side's sat in the airlock through it: **Dr Quench:** “You’re missing the dancing! Don’t sit there on your own. I’ll send some of them in to you.” Then **Grace:** “They’re in the airlock! Whoever’s still choosing, hurry up, or everybody’s dead!”
>
> **The stores.** **Jamal,** asked if he saw the names: “I blocked you.” · **Grace:** “Then it’s two of them this time! You’ll only meet them one at a time, so remember what every one of them’s wearing!” One side's through first: “The other side’s still coming. Don’t forget who you saw!” Both are: “Right, who did you see? Find the two you’ve both met, and hit their buttons, quick!” One side's picked: “They’ve hit their two on the other side! Have you got yours?”
>
> **Only bots on the other side?** Then there's nobody to shout to you, and it can't be won, so Grace says what they've got: “They say it’s veils, flowers and balloons on the other side!” With somebody real on each side she never does (the Groom's rule, Dec 25).

> **The end of every room: no magnet yet, so further in** (the Groom, Dec 25). Jamal knows where he used to keep it, so everybody's got somewhere to head for:
>
> | After | |
> |---|---|
> | **1. Quarantine** (in the game) | **Grace:** “No magnet in here. Jamal, where did you keep it?” · **Jamal:** “In the high current lab, right at the back.” · **Grace:** “Of course it is. Keep going, then!” |
> | **1b. The stores** (in the game) | **Grace:** “All those shelves, and no magnet?!” · **Jamal:** “I said it was at the back.” · **Grace:** “How far back does this place go?!” |
> | **2. The chemistry lab** (in the game) | **Grace:** “It’s not in here either! When we find it, it’s going straight on that rocket!” · **Jamal:** “It’s at the back.” Then, as the first of you goes through the door: **Grace:** “How much further?” · **Jamal:** “That’s the high current lab, through there.” And the doors open, and it’s a chapel now (the Groom, Dec 25) |
> | **3. The operating theatre** | **Grace:** “Still no magnet. It’s got to be in the next one. Come on, nearly there!” |
> | **4. The high current lab** | **Jamal:** “It’s gone. It was right here.” · **Grace:** “Then he’s got it. Keep going, and find him!” |

> **Grace, when she sees the bride:** “Is that our magnet on her finger?”


> **Grace, after lift-off:** “We should have invited him.”

Grace also explains each trick once, in one sentence, after Dr Quench has finished. Her lines are in each room below. 🔸 All of them are drafts.

---

## The rooms

![The four tricks](images/level-2/2-four-tricks.png)

Every room goes the same way:

1. Dr Quench says something.
2. The horde comes in, and Grace explains the trick.
3. Do the trick. It takes three goes, and each is a bit harder.
4. The door opens. **That's the checkpoint.**

**Getting it wrong never kills the whole team** (except in the first room, where the floor opens). It brings more monsters or costs time. If everyone's down, you restart that room, not the level.

### Arrival

You come out of the subway in front of the wrecked building, with the rocket standing behind it. There are two ways in, side by side, and **each has an airlock behind it**. The front doors stay open until everyone's inside and the two sides are even. Then they shut behind you, Dr Quench has his say, and the inner doors open into the two wards.

- **A panel over each door** shows how many it needs, as little people. They light up as you go in, and go red if there's one too many.
- **Not even?** He asks somebody to swap: “No, the sides aren’t even. Somebody has to swap over. I spent weeks on the seating plan!” Then “It’s still not even. We can’t start till it is.”
- **Somebody still outside?** “There’s still somebody outside. Everyone has to come in. That’s the whole point.”
- 🔸 **Nobody can hold it up for ever:** anyone still outside is brought in after 30 seconds, and after a minute of uneven sides, somebody's moved over.

- **On screen:** `Get the magnet`
- **Enemies:** a few Interns wandering about outside, to warm up on

### 1. The rehearsal

> **The Groom's, Dec 25** (`js/ward.js` `PRACTICE`, drawn by `js/rehearsal.js`; `&cp=21`): the Interns' encounter is three rooms, and the first's for learning it: “Both teams call out the costumes and figure out which is common, without being in danger”. Then the office, “extremely dangerous”, and then the maze. How it's dressed up is Claude's, NOT approved.

Dr Quench is teaching his guests to walk before the big day. There are footprints on the floor to follow, rails of dressing-up clothes, and a list for them on the whiteboard.

| | |
|---|---|
| **They** | Stagger about, moaning. They never go for you |
| **The costumes** | Two a side, one on both. (Three a side in the office, four in the maze) |
| **Kill one that's dressed up** | It's back a few seconds later |
| **The buttons and the airlock** | Exactly as in the next two rooms |
| **Wrong?** | No floor to fall through: he lets you off, they swap clothes, and the doors open again |

**Why:** he could only get one usher, so they're on both sides of the glass.

### 1a. Quarantine: the Interns' office

> **The Groom's design, Dec 25. In the game** (`js/ward.js`, drawn by `js/office.js`). His older plan for this room is in the git history and in his deck, “Level 2 plan”.

The interns used to work in here. Dr Quench has pushed the desks back and put pews in. Whiteboards all round the walls still have their sums on: magnets, orbits, keeping things cold. He's drawn hearts on them.

**Why it works like this:** there's a groom's side and a bride's side. Dr Quench built the bride, so she's got nobody of her own to ask, and one guest is his best man *and* her maid of honour. That's the one on both sides. He sent Jamal an email saying who. Jamal didn't read it, so you have to work it out.

**The trick: who's on both sides?** Glass down the middle, a team each side. Each side has three Interns in costume, and exactly one costume is on both sides.

| | |
|---|---|
| **The fight** | **Waves, each worse than the last** (the Groom). The first is plain Interns. The second has **psychos**, which never stop jumping at you. The third never ends, and nobody's meant to live through it: that's your time limit. There's a breather between waves, once both sides have killed theirs |
| **How hard** | It goes by how you're doing: barely scratched, and the next lot's bigger and quicker; wiped out, and it eases off. Nobody's told. (`HEAT` in `js/level2.js`) |
| **How they come** | Out of the ducts, along the ceiling and the walls and down on you, or up out of the vents. Some never get up off the floor |
| **The dressed-up ones** | One of each, once a wave. Kill them and that's it till the next wave, when the same three come again |
| **The costumes** | Top hat, veil, flowers, party hat, bow tie, balloons. Shuffled every time you start |
| **The buttons** | One for each costume, by the way out, on both sides. Hit **any** of them and your side's door opens. You can change your mind until both sides have hit one |
| **The airlock** | Both doors lead into the same one, with an invisible wall down the middle so nobody changes sides, and nothing can hurt you in it, till the third wave. It only shuts once **everyone** is in and on their feet |
| **Don't dawdle** | From the third wave, a side waiting in the airlock isn't safe any more. He says he'll send some in, and 5 seconds later they come through the ceiling and the door, more and more, till the other side's hit its buttons or somebody's whole side is dead. (The Groom, Dec 25: so “both sides finish quickly or everyone dies”.) In both rooms |
| **Then you find out** | It's shut, the light wavers, and he asks who you said. Both right: green light, and on you go |
| **Either wrong** | The light goes red, and the airlock's floor opens. You're in the lab underneath, with young men and women strapped to his machines. One by one they come apart, and there's an Intern in each. More come than anyone could fight, and you start again |
| **Down?** | Somebody on your side has to get you up. If your whole side's down, you all get up together after 15 seconds. In the third wave, a whole side down is the end of it for everybody |
| **Whose side?** | From when the front doors shut, a little bride or groom over everybody's head, and `Bride’s side` or `Groom’s side` under the objective |
| **Bots** | Hit half as hard as a person in here, and get hurt more. They were winning it for him |
| **On screen** | `Which costume is on both sides?`, then `Everyone into the airlock`, `Waiting for the other side`, and `Everyone into the airlock • 3 of 4` |

- **The glass is steamed up.** You can see Interns moving on the other side but not what they've got on, or one side could do it alone. The TV doesn't show costumes either.
- **Guessing is 1 in 9:** one of your own three, times one of theirs.
- **The room:** low, with ducts to duck under, desks up on a platform along the outside wall, pews and columns in the way, and lights that get worse the longer you're there.
- 🔸 All the numbers (`QUARANTINE`, `WAVES`, `HEAT` in `js/level2.js`). The Intern's 100 health is his; his 8 damage and 5.5 m/s went up to 10 and 6.6 when he played it and never got hurt (12 was too hard for four). They lunge, and a light hit doesn't stop one that's already swinging.

### 1b. The stores

> **The Groom's design, Dec 25. In the game** (`js/ward.js` `stepWalk`, drawn by `js/maze.js`; `&cp=15`).

Straight on through the airlock's far doors. Dr Quench has turned the lights off, because it's bad luck to see the bride.

**The trick: remember who you saw.** Two witnesses this time, so **two** costumes are on both sides.

| | |
|---|---|
| **The mazes** | One each, about 14 × 45 m, between storage racks under a low ceiling. **A new pair every time you start** (`js/labmaze.js`: every machine makes the same one out of a number). Dead ends, and a few loops, so they can come at you from both ends. You've got a torch |
| **Who you meet** | Your side's four costumes, **one at a time**, as you get further through, and **each with a horde**: down through the ceiling by you, and round the corners both ways, all at once. Your torch dies for a second. The last two lots have psychos. Kill them all and you get some health back |
| **Hang about** | and a pack finds you |
| **The room at the end** | The shutter's in the corner by the outside wall, with yellow and black over it. It opens once you've met all four. All six buttons, and **no costumes anywhere**: you have to remember |
| **The waves** | From when both sides are through: the same three waves, no costumes, till you've picked |
| **There first?** | (The Groom, Dec 25: he could stand by the buttons “forever with nothing to do”.) The buttons work as soon as your side's in, and a few Interns come for you, again and again (`EARLY`: numbers Claude's, NOT approved). Your door still waits till the other side's through its maze |
| **The buttons** | Hit two and your door opens. The last two you hit are the ones that count, and hitting a lit one puts it out (in the first room too). Then the airlock, exactly as in the first room |
| **On screen** | `Remember every costume you see`, `Which two costumes did both sides see?`, `Hit one more button` |

- **Guessing is 1 in 36.** Four costumes a side, two that match, all six used.
- **Get it wrong** and it's the biolab, then back to the start of this room, not the first one.

🔸 **An idea of his, not built (Dec 25): a third room,** with three that match. With two that don't on each side, that's 5 a side, and **7 costumes** in all: one more than there are.

### 2. The chemistry lab

**Built** (`js/chem.js`, `js/chemlab.js`; on its own: `?level=2&cp=19`). Not played yet, so every number's Claude's.

**The trick: pass it on.** The way out is sealed. There's a concoction that melts it, but it goes off if anyone holds it for more than 8 seconds. **This room teaches passing, and nothing else** (the Groom, Dec 25: Claude had four pipes at the door, and only some people could see which was safe. “This is supposed to be teaching the player to pass the concoction, not pick an intern (that was last room)”).

| | |
|---|---|
| **The room** | A long ruined lab. You make the concoction at the end you come in, and the door's at the other, with a bar across it for every one it takes, about 60 m off by the time you've gone round four long benches. You can throw over them |
| **It's the bar** | (the Groom, Dec 25: “Make this the bar of the wedding and we're mixing "drinks" at the bar to make the concoction, but the drinks are chemicals from the science lab”.) All Dr Quench had to serve was what was in the lab. Nobody goes in without a drink. Grace sees one's gone through a steel trolley, so you use it on the door. A tap each, all pulled at once, because he can't bear to see anybody drinking alone. You get one in for the other side and they get yours, one each. Tom had two: he's the Breakthrough. The rats were the first customers |
| **Walking in** | (The Groom, Dec 30.) A short scene, the first time only (`js/barcut.js`, 12 s): along the bottles over the bar, round the end of it and down the room, to linger on the bars on the door. **Dr Quench:** “Welcome to the bar! Nobody’s going in there without a drink first.” **Grace,** over the bars: “Then we’ll give the door one! His cocktails melt straight through metal. Four bars, so that’s four cocktails!” Then you're back in your own eyes, and she notices the skulls. The camera and Grace's words are Claude's, NOT approved |
| **The bottles** | (His, Dec 30: make it more obvious that the drinks are dangerous chemicals.) Every one's got the sign for it on: a skull and crossbones in a red diamond (`js/hazard.js`) |
| **Four runs, each harder** | (the Groom, Dec 25.) **The first's a practice:** only the drunk ones, but it hurts just as much if it goes off (his). **The second:** some rats. **The third:** more, and the Breakthrough. **The last:** a lot more, and two or three Breakthroughs It's always 8 seconds (his: it's more enemies and more in the way that make it harder, not less time), and the rats keep coming while you're at the taps for the last two |
| **Making it** | A tap for each of you, in a ring round the stand. **Stand by one and yours is going in: nothing to press** (his). It only fills up while **everybody's** at theirs, 3 seconds of it. Again for every one. No new Interns while you do, for the first 25 seconds |
| **It's alive** | (his: “Larger, held with both hands, bubbling, with a face with a personality depending on its state”.) A great round jar, boiling over, looking up at you out of your own hands (`js/goo.js`). Asleep on the stand, and opens one eye if you come near. Then smug, giggly, worried, angry and screaming as the 8 seconds go; and in the air, having the time of its life |
| **How it goes** | Pick it up and your hands are full: no fighting, no running, no jumping. One person gets about 40 m before it goes off. Press E (on a phone, Attack) to throw it down ahead of you for the next person. Get it to the door and pour it on: a bar melts. **Four times** |
| **The throw** | (The Groom, Dec 26, in place of throwing it to somebody: “a short throw that triggers even if no one is there to receive it, and this resets the timer to perhaps 4 seconds and it has to be picked up from the ground by the next person or it explodes”.) E (a phone's Attack) lobs it 5.5 m the way you're looking, 3 to 7 by how far up you look, with a ring on the floor where it'll land; over a table, never on it (`CHEM.lob`, `lobTo` in `js/chem.js`). **The clock stops while it's in the air**, however little was left. Then it's four seconds on the floor (`CHEM.floor`), and whoever gets to it has the whole 8 again (his). **Nothing to press** (his): get within 1.5 m and it's in your hands. **So it can go to the wrong person now:** if somebody green treads on it (0.8 m), it goes off. The right one gets it first if they're both there. In the bar only: with the bride you still throw it to somebody. Distances Claude's, NOT approved |
| **What it says** | (His: “Give the concoction dialogue”.) `js/goochat.js`; the words are `goo…` in `js/grace.js`. It's brand new, thrilled to be there, and he told it it's going to the wedding. There's one for each bar, and each notices a bit more about the last: “There’s a warm patch here. Was somebody sitting in it?” · “How many of us have you had?” **Grace:** “Nobody tell it.” · “Nobody ever comes back from that door. It must be lovely!” It talks when it's picked up, feels ill, is thrown, dropped, picked up again and poured; only when nobody else is talking, and each line once. NOT approved |
| **His rules** | **Once you've passed it on, you're mutated:** it's over your head for everyone to see, and if you touch it again it explodes. (Till Dec 26 it could only go from the bride's side to the groom's and back. He took that out: anybody who hasn't had it can have it, as with the bride) |
| **It explodes if** | you hold it too long, leave it on the floor, go down with it, or somebody mutated touches it. It hurts everybody near (and does for any Interns), and you have to make another one |
| **Green** | You can't have the same one twice. **Everybody's clean again whenever it goes off, or a bar melts** (his). Nobody left who can take it? Nothing special happens: it goes off, and you make another for the same bar |
| **Enemies** | **The Control Group**, balls of lab rats that jump at you, instead of Interns (his), down through the ceiling. And from the third run **the Breakthrough**: he goes for whoever's carrying it, past everybody else, swells up next to them, and bursts. It doesn't set the concoction off (his, Dec 27). Hit him while he's swelling and he stops for a moment. Kill him and he still goes off, after a second, so stand back |
| **They swarm** | (the Groom, Dec 26: they “don't swarm like they should and don't pose much of an obstacle”.) `js/swarm.js`. The rats come in packs out of one bit of ceiling, the first as soon as it's picked up: one between you and the door, the next behind. It's the drink they're after, so they pile onto whoever's got it, and turn round when it's thrown. Stand in their way and they go for you instead. Numbers Claude's, NOT approved |
| **Over, up and at you** | (the Groom, Dec 26: “leap over the tables and also leap at players en mass, and swarm along the walls and ceilings”.) `js/ratrun.js`. They come straight at you, over the bar and the tables. When one jumps, everybody near enough jumps with it. Some packs never touch the floor: they run along the ceiling or a wall till they're near you, and throw themselves off it. Lots of them land on you, so each one hardly hurts |
| **It takes a team** | (the Groom, Dec 26: “improve enemy count and aggressiveness to make cooperation essential to completing the level. You can change the layout between runs”.) How is Claude's, and NOT approved: the next five rows |
| **They hang on** | What the Control Group's model was made to do (its `Pin`). One that lands on you hangs on, slows you down and bites. With your hands free, hit it and it's off. **With the concoction in your hands you can't hit anything, so somebody else has to.** Four on whoever's carrying it and they're on the floor under them, going nowhere and throwing nothing, till somebody gets them off. Throw it and they let go, and go after whoever's got it now (`js/ratrun.js`) |
| **They're eating you** | (The Groom, once he'd played it: they didn't look like they were eating him, and he wants a creepy open mouth, teeth towards the screen.) A rat that's got hold of *you* is its own model, `models/level-2/RatMaw`: a gaping mouth with two rows of teeth pointing down the lens, eyes, a tongue, claws, and smaller rats grown into it that snap as well. It lands, rears back, lunges and worries at you, and never shuts its mouth (`js/maws.js`). Round the edges of the screen, so you can see to throw; all over it when you're buried. Everybody else's rats have longer teeth, and run, leap and hang on with their mouths open. Look NOT approved yet |
| **They slow you down** | (His: “there has to be a slowdown of movement”.) `js/ratrun.js` `HANG.slow`, `WADE`: one on you, a quarter slower; two, nearly half; three, less than half speed; and 6% more for each one round your feet, up to five, whether or not they've got hold of you, and whether or not you're carrying it. It comes on at once and wears off in about a second. Numbers Claude's, NOT approved. So it's still possible: you walk a bit quicker with it when there's nothing on you (5.7 m/s), bites hurt less, and a small team gets more let off each time it goes off |
| **They shut you in** | (The Groom, Dec 26: “tables that slowly come in and block off the player with the concoction from a section so it requires them to throw it”.) `js/walls.js`, `js/wallview.js`. **Waiting:** robots' legs hang out of the ceiling over each row they're going to shut, and the gap's striped on the floor. **Going:** the moment it's picked up the first row comes across, timed to be shut just before whoever's carrying it gets there. Free hands can get through if they go at once. **Shut:** tables stacked too high for anybody to jump (his), but you can throw over them and see through. **Open again** once it's landed on the far side (his), so everybody catches up, and the next one starts. None in the practice, then one, two and three rows; two of you only ever get one, three of you two at most |
| **On your own in there** | Half the rats, no more than two hanging on to you, and the Breakthrough doesn't drop in on you; nor on the last of you who could have it. A shut row stops his blast. All Claude's, NOT approved |
| **The practice** | (The Groom, Dec 26: get rid of the tables for it.) Nothing in there but the bar, so everybody can see where it's going. Still too far for one of you: you walk slower with it, till there are rats after you |
| **The robots bring them** | (His: they come in with the tables, stay, and attack.) Once the first bar's melted, five surgeons come down through the ceiling, each on a whole table (10 damage if one lands on you). Some of them don't go back up: one for two of you, two for four, three for six or more; and some each time the tables move. 170 health, slow, and a saw (18). Melt a bar and they're done for as well. `js/tables.js` `STAFF`. **Dr Quench:** “Nobody ever stays for dinner! Quick, lay the tables!” · **Grace:** “Why have your waiters got saws?!” · **Dr Quench:** “They’re surgeons! Nobody’s ever sent anything back!” · **Grace:** “They’re not going back up! Take them apart, then get to the taps!” Numbers and words NOT approved |
| **The Breakthrough's full of rats** | (His: they need to burst swarms of rats, and a noxious cloud of gas you've got to avoid.) However he goes, out come 5 to 12 rats, thrown clear in a ring, and a bank of green gas 6.4 m across that hangs about for 8 seconds: a moment to get out of it, then 10 damage a second, and you can hardly see (`CHEM.burst`, `js/gas.js`). In the bar only, not with the bride. **Grace:** “He was full of RATS?! Stay out of that gas!” To make up for it there are a few fewer rats and Breakthroughs at once |
| **Who moves them** | (The Groom: a better reason for the tables to be rearranged; robots come in and move things about.) People always leave Dr Quench's dos early, so he has the gaps closed up. All he's got for waiters is his surgeons (the Second Opinion). **Dr Quench:** “You’re still walking straight out! Shut the gaps behind them, quick!” · **Grace:** “They only move once we’ve picked it up! Be past them before we do!” · as the first one goes: “They’re shutting us in! Somebody get through, and we’ll throw it over!” · and before the last, “People always slip out before the speeches. Close all the gaps this time!” Words Claude's, NOT approved |
| **On the stand, and off it** | While it's on the stand the rats are round it, and not many, so there's time to sort out who's going where. The longer you argue the more there are. When it's picked up, they all come |
| **A fresh start** | When a bar melts, every rat in there's done for, and everybody's up again and 75 health better. When it goes off it takes the rats round it too, and hurts whoever had it a lot more than anybody helping them. Each time it goes off on the same bar there are a tenth fewer |
| **Does it work?** | `scripts/test-together.mjs` plays it both ways, for 2 to 16. People who are good at it and **work together** nearly always get through (44 of 46), in 2½ to 4 minutes. **Clumsy ones who work together** do about 4 times in 5 (44 of 54; hardest with six: 5 of 10), inside 7 minutes. People who are good at it but **every man for himself**: none of 38 with three to eight of you, 2 of 10 with sixteen. (Before this it was the wrong way round: on the third run with four of you, 1 in 8 clumsy teams got through together, and 7 in 8 good ones apart.) With bots (`scripts/test-mixed.mjs`), they leave you a place in it, dig you out if you're buried, and mostly can't do it if you don't join in. `scripts/release/bar.cjs` checks it in a browser, with a TV and a guest |
| **What's in it** | `js/weddingbar.js`: a long bar with skull bottles over it, a neon sign and him on the telly; a round mixing table under a cocktail shaker as big as you; tonight's drinks on a blackboard; the rats' burst cage and the melted trolley; cloth across the ceiling; her side pink and his blue, with a carpet of each to the door; photos of his family (all him) and hers (none) |
| **The drunk Interns** | (his) `js/drunk.js`: in the bar and round the tables before you get there, for the practice run only. They stumble about and are sick on each other. They never attack, and you can kill them. They pass out once you've poured one |
| **On screen** | What *you* can do about it (`js/barhud.js`): `Pick up the concoction` if you're by it, `Get past the robots before it’s picked up` if you're not, `Get through before it shuts` as one's going, `Keep the rats off everybody else` if you've had it, `Get the rats off` whoever it is, and if it's you, `Somebody has to get them off you`. The TV says it for everybody (`Somebody past every robot`). `Throw it over the tables` (or `on ahead`) with the seconds left, and once it's on the floor `Get to it` or, if you're green, `Keep off it`, `Melt the bars`: a button of its own by the door, one press (his). Throw it at them from further off and you've still got it, and Grace says to get closer |

- **What there is to talk about:** who's still clean, who's going ahead to catch it, and who's keeping the Interns off them.
- **His reason for it:** it's a round of drinks. “It’s one each, so have yours and pass it on! Tom had two.”

### 3. The operating theatre

**The trick: lie down.** A haywire robot surgeon is loose, and its armour's too thick to hurt. It only opens up to operate. So names come up on the patient list, and those people have to lie on the tables.

| | |
|---|---|
| **The room** | Round, with tiers of empty seats. Steel tables in a ring, and the robot in the middle |
| **How it goes** | A name and picture light up over each table. When every patient's lying down, the robot leans in and its chest opens. Everyone else has 10 seconds to hit the glowing core |
| **Get it wrong** | If a table's empty after 20 seconds, it stops waiting and goes for somebody who *is* lying down. If you don't do enough damage in time, one patient gets the saw |
| **Enemies** | **The Second Opinion** (the robot), Interns, and **the Control Group**, a ball of rats that leaps on people |
| **On screen** | `Lie on your table` for patients, `Protect the patients` for everyone else |
| **Grace** | “It only opens up when it's got patients. If your name's up, lie down.” |

- **Patients can't fight**, but they can get up whenever they like. That's the point: you have to trust the others.
- **If a patient goes down,** their table goes to somebody else straight away.
- **Three times and it's dead.** Different names each time, and nobody gets picked twice until everyone's had a turn.

| Players | Tables |
|---|---|
| 4 | 1, then 2, then 2 |
| 5 to 8 | 2, then 2, then 3 |
| 9 to 16 | 3, then 4, then 5 |

### 4. The high current lab

**The trick: find a partner.** The power's out. Two people standing together complete a circuit, and light up. Anyone on their own is in the dark with **Peer Review**.

| | |
|---|---|
| **The room** | A huge black hall of coils, with terminals around the edge |
| **How it goes** | Stand at a terminal with a partner and it charges up. When all of them are charged, the big coil fires and lights the whole room for a moment. **Then swap partners.** Three times brings the power back |
| **Get it wrong** | Nothing's lost, but you're alone in the dark. Peer Review grabs you, and somebody has to come and hit it off you |
| **Enemies** | **Peer Review**, and Interns trying to pull couples apart |
| **On screen** | `Find a partner`, then `Swap partners` |
| **Grace** | “Hold on to somebody. It stays away from the light.” |

- **Peer Review won't go into the light,** and can only be hurt by it. So a couple can walk their light into one to let the others hit it.
- 🔸 **The terminals are new since we talked.** Without them, everybody could stand in one big glowing huddle and win. They make you spread out.
- **An odd number?** Three can stand together. The spare person's the one who runs between couples killing things.
- **Swapping:** the same two people don't light up twice in a row. With fewer than four players, they do.
- **The music:** a slow dance crackles out of the speakerphones, and stops when it's time to swap.

| Players | Terminals |
|---|---|
| 4 to 5 | 1 |
| 6 to 7 | 2 |
| 8 to 11 | 3 |
| 12 to 16 | 4 |

---

## 5. The church: the bride

> **The Groom's design, Dec 25** (`js/bride.js`, `js/church.js`, `js/vortex.js`, `js/belly.js`, `js/stomach.js`, `js/gullet.js`, `js/bridecut.js`, and the ones under “The chapel”; `&cp=20`). The cutscene and the church he calls perfect. The first fight he didn't like (“the gameplay is not good”); this is the second one, “Swallowed”, which he picked and built up himself. The numbers are Claude's, and nobody's approved them.

### What it looks like: a white wedding, in the high current lab

> **The Groom, Dec 25:** it's the high current lab, where magnets used to be tested, and Dr Quench has made it into a church, so the equipment's still there and does for something else. He picked this out of three (`docs/images/level-2/church-concepts/` on the branch `claude/church-concepts`): the white one, **with the magnets and the diagnostic screens from the high voltage one**, LN₂ written on the tanks, and high current power supplies instead of fridges. They say “10 kA” (his), not “10000 A”. Looks only: he's enjoying the gameplay.

| In a church | In here (`js/whitewedding.js`) |
|---|---|
| **Columns** | Tanks of LN₂ (77 K) and LHe (4.2 K), a ribbon round each |
| **Rose window** | The big magnet, end on: its copper windings, and sparks |
| **Organ** | A wall of diagnostic screens: the field, the temperature, somebody's heartbeat. They go red when she's got the magnet on |
| **Chandeliers** | Copper field coils, and the gold insides of a very cold fridge, which are really called that |
| **Side chapels** | High current power supplies, cabled up to a screen |
| **The roof** | White cloth, and helium lines with ice on. Cold air along the floor |

### The wedding (the cutscene)

| | You see |
|---|---|
| **1** | In through the church doors and up the aisle. Every guest in every pew turns round to look at you |
| **2** | Dr Quench, in person, at the altar. He's thrilled you came. He's got Jamal's magnet, and it's going to be her ring |
| **3** | The doors open again behind you. Her face, close up, and it's beautiful: “Isn’t she lovely? I did the face first.” |
| **4** | Back, and back, and there's the rest of her. Her make-up splits along the stitches and she roars |
| **5** | Down the aisle, pews and guests flying. She picks him up, and eats him |
| **6** | The magnet comes down by itself onto her finger. The power cords drop out of the roof and it drags them into her back. She points at you |

It plays once. If she kills you all, you start at the fight, with the cables you've melted still gone. Hold Space, or a finger on the screen, to skip it: it takes everybody.

### The fight: somebody has to go in

**The idea in one line:** she's filling up with flux because Dr Quench is stuck in the pump, so one of you has to get inside her, smack him out of it, and shout out what's in there with you.

There are **four power cables in her back, however many of you there are** (the Groom, Dec 25), so there are four stages, and each is one of the rounds below. The first's a practice, as in every other room.

| Stage | What it's like (the Groom's; the numbers are Claude's 🔸) |
|---|---|
| **1. The practice** | Hardly any guests. One of each thing, slowly, with a long time in between: a ring, a power supply, one sweep |
| **2. One cable gone** | As hard as it was before there were stages |
| **3. Two gone** | **Two rings, so jump twice. Twice as many things thrown. The pews go across and come back.** Guests the whole time. Then the wall and the organ |
| **4. The last one** | Three rings, three sweeps, more things in the air and some of them come back, the most guests, and the least time in between |

**Who goes in?** (the Groom, Dec 25: “the players need to learn they only have a limited number of tries”.) **Everybody can go in once, and that's it.** The mark stays on, cable or no cable. If you've all been in and she's still hungry, that's the whole team. **She breathes in all the same, has one of you off a pew however hard you're hanging on, and that's what sets the magnet off** (his, Dec 25: it used to go off with nothing leading up to it, and nobody knew why), and it's back to the checkpoint with nobody marked. What's off her stays off. The screen says how many of you can still go in. **Grace:** “She’s had every one of you! There’s nobody left to go in!” and next time round, “She only eats anybody once, and last time you ran out of people! Grab hold, and don’t waste them!”

**Fewer guests, and none while you're passing** (the Groom, Dec 25: the bride throwing things about is hard enough). About a third as many as `wave` says, and nobody new gets up while the punch is out, so that's only you and her. All of it's in one place, `BRIDE.rules` in `js/level2.js`. Tried out on pretend party guests, who react late, aim off and mishear each other (`scripts/partygoers.mjs`, `scripts/try-bride.mjs`): on Dec 25, 3 of them won 7 times in 8, 4 of them 3 in 8 (6 if they're good at it), 6 of them 6 and 8 of them 7, in 8 to 14 minutes. **Since Dec 30 they've the same mind as the bots in the game** (`js/guest.js`), and know the pump and the way round the pews: 2 to 8 of them win every time, in 5 to 8 minutes, starting again about once.

Every stage:

| | What happens |
|---|---|
| **1. The vortex** | She holds up the hand with the ring on it, and it all goes to it: forks, chairs, presents, guests, **Dr Quench first of all**. After a few seconds nobody can stay on their feet, so **hold on to a pew** (or a post on the wall). **One of you has to let go.** She catches them and eats them. **It doesn't stop** (his, Dec 26): she's still filling up with flux, that's the bar, and everybody else is stuck where they are till he's out of the pump |
| **How long?** | 🔸 About 30 s till she's full, 26 by the last cable, and 48 the first time (`FILL` in `js/fluxpump.js`). It's 10 or so to get in there. **Nobody in there, and nobody left who can go in? Then she has one of you off a pew, and it's all over in 7 or 8 s** (his: it'd be dull to stand and wait for it) |
| **Two of you let go?** | (his) They both go in. It's **never a good idea**: that's two goes gone, and there's fewer of you out there to pass the punch. Bots never do. **Dr Quench:** “You never said you were bringing a plus one!” |
| **She's full?** | **The magnet quenches** (the Groom's name for it, Dec 25; it's `ray` in the code). **It charges up cold, and then bursts out as heat** (his: it's what a superconducting magnet does): 2.6 s of cloud and frost, and then arcs out of the coil, whoever's nearest first (`js/quench.js`). Nobody can dodge it, and everybody dies. **Grace:** “Oh no, not the magnet! It’s QUENCHING!” · **Dr Quench, from inside her:** “Oh, it did that at the rehearsal! They all had a nice lie down.” (The words are Claude's, NOT approved.) Before it goes: “Nobody’s let go! That magnet’s not going to hold!”, or “Not them! They’ve already been fluxed on!”; and after it the screen says which it was |
| **2. Down her throat** | A ride past Dr Quench's signs, all of them bad puns about magnets. Three sets, so everybody reads different ones |
| **3. The pump** | (his, Dec 26. It used to be a doctor's waiting room, which “fell flat”.) Her stomach's built out of the lab: copper for ribs, a grating over the acid, her four cables coming down into **the flux pump**, a wheel of magnets. **Dr Quench is stuck in the wheel.** Till he's out, the magnet's holding everything up: the guests come down her oesophagus and drift round the pump, and can't touch you, and you jump a long way, slowly. **One smack, and out he goes**: up her throat, out of her mouth and into the church, where he says hello to everybody till she breathes in again. It covers whoever's in there in flux, she lets go of everybody, and **it all lands on you** |
| **Who's in there** | **Three costumes are in there this time** (the Groom, Dec 25: it used to be which kind of enemy), and later on there's others in with them, so they're harder to pick out. Shout out what they've got on. **They're who made her cables**, and they really put themselves into it, so that's what melts one |
| **Dead before he's out?** | (his) She's no emptier. The bar keeps going, and somebody else has to go in, there and then |
| **4. The punch station** | Everybody outside hits those three costumes, the same six as in the Interns' office, and it mixes the punch. **The wrong three and it's deformed** (his; below) |
| **5. Hang on in there** | (the Groom's, Dec 25) Making the punch doesn't get anybody out. Whoever's inside keeps fighting while the others get it to her. More guests keep coming, all of them **down her oesophagus**, which hangs out of the ceiling in front of you: it bulges, and drops them |
| **6. The barricades** | (the Groom, Dec 25, instead of passing it round to charge it.) As it's made, the pews go up and come down **across the church, winding up to her** (his drawing, Dec 25; below): two rows in the practice, four after that. **Every row has a way round one end, turn about, whichever cable it is** (his, and he had to ask twice: never one that goes right across). Nobody gets over them. (They're the same pews: what's solid is taller than you can see, and it's only for people, his. The punch goes over, and never through a pew; so do shots; and her guests climb over.) You've 6 seconds to have **somebody in every section**, and there's no punch to touch till they're down: it's still pouring. **It comes out of the three buttons you hit, along glass pipes and into an empty jar, for exactly as long as the pews take** (his, Dec 25: it was sat there finished, saying “Pick up”, when you couldn't). Only one of you out there, so no pews? 1.5 s. `js/pour.js`, `js/pourview.js` |
| **7. Over, and over** | As in the bar: throw it down over the pews, and whoever's there has 4 seconds to get to it. **Nobody touches it twice**, 8 seconds each, and she's still throwing things. The last of you throws it at her, **from any side** (his, Dec 26: it had to be her back): in it goes, a cable melts, and every pew in the place goes up in the air |
| **8. The way out** | (the Groom's) It going off in her back blows the other end open: EXIT, VIA THE COLON, across from the pump. **Nobody's thrown out: they have to walk.** They come out behind her. She doesn't start again till they have, and gives them 4 s to find a pew |

- **Costumes are the only answer** (his). Plain Interns, red ones, robots and rats fight you, in there and outside, and never count. In the practice there's nobody in there but the costumes; then plain Interns and rats, then red ones, then a robot. Outside, nobody's in costume once the fight's on, or it'd put you wrong. The Breakthrough's only a guest at the wedding now. Peer Review isn't in the church at all: Interns have its places (his).
- **Each costume moves its own way,** so you can tell it across the room (`js/costumes.js`, `js/costume-clips.js`; 🔸 Claude's):

| | Comes at you | Hits you | Sat down |
|---|---|---|---|
| **Top hat** | Struts, tipping its hat, then charges | Bows, in your face | Tips its hat |
| **Veil** | Glides, and nothing moves underneath | Throws its arms round you | Cries |
| **Flowers** | Skips from side to side | Overarm, like the bouquet | Sniffs them |
| **Party hat** | Does the conga: three steps and a kick | All its arms at once | Claps |
| **Bow tie** | Waltzes round and round, with nobody | Spins into you | Sways to the music |
| **Balloons** | Long slow hops, legs dangling | Comes down on you | Nearly floats off |

- **It has everybody, no exceptions** (the Groom, Dec 25, with a picture of a man in a gale, flat out in the air with both hands round a lamp post). Any guest on their feet is dragged off backwards and into her mouth. The ones sat down grab the back of their pew, and then they're off their feet too: about half lose their grip, one after another, and go the same way; the rest hang on till it stops (`tear` in `js/pews.js`, `js/hanging-on.js`). 🔸 The half is Claude's.
- **You see your own hand holding on** (his). It's in the room, and it has hold of the real pew, or the real post (“make it grab the existing pew”): your off hand reaches out, lands on the back of it, and your fingers shut over the edge. You're on the end of that arm, so whichever way you look it's there. When it blows, you're over to one side and level with it, and every so often your fingers slip and grab again. All thirteen of you (`js/hold.js`). The Groom and the Best Man have the Father of the Bride's left hand in their own colour, the DJ has the Florist's bare one, and the Bartender's is his right, mirrored.
- **Once you've been in you're covered in flux,** head to foot, with a magnet over your head and its field lines going round you, till a team wipe. Get caught again and it quenches, so hold on. **And you watch it from outside** (the Groom, Dec 25): yourself carried off, into her mouth; her face; and then from behind one of the others as she blasts everybody, till you're all back (`TWICE` in `js/bridecut.js`).
- **You can walk against it till it blows.** After that, holding on is the only thing that works.
- **Flux is what gets on you when the pump's hit: you're “fluxed on”, never “fluxed”, and the magnet “quenches”** (his, Dec 26). **It always sounds rude** (his direction, Dec 26): Grace is appalled, Jamal means it, and Dr Quench thinks it's lovely. One at a time, and never instead of telling people what to do. The words are Claude's (`js/grace.js`).
- **You can tell the quench from the vortex** (his, Dec 25; they were both purple lines from her hand). The vortex is purple and goes in; the quench is blue, then orange, and comes out. He had three concepts (`images/level-2/quench-concepts/`) and put two of them together: the cold, and then the heat (`concept-d-cold-then-heat.jpg` is that, in the game). 🔸 The times, and how it looks, are Claude's.
- **It all comes from the hand with the ring on it** (the Groom, Dec 25): the vortex, the field lines and the quench.
- **You die in there?** She spits you out. That was your go, whenever it happens (the Groom, Dec 25). Before the punch is made, somebody else has to go in; after, the punch is still good.
- **The pews wind, every time** (the Groom's drawing, Dec 25; for the last cable only till Dec 26, when he found himself shut in with three left). Four rows, with a way round one end of each: right, left, right, left, from the punch to her. So anybody can run round to be there for it, but it's too far to run with the punch (11 s, and it lasts 7), and it has to be thrown. A bot runs it round one row and throws it over the next, so three of them can do it; if somebody real has it, there's a bot straight across from them (`js/relayrun.js`, `WINDING` in `js/pewplan.js`). 🔸 Claude's: it lasts a quarter longer when only two of you are out there and on your feet (`BRIDE.two`), and Grace's line, “You’ll never get over those! Send somebody round the end, and throw the punch over to them!” (`fort3`).
- 🔸 **Only one of you left outside?** The punch lasts longer and she turns round slower while you've got it, or you'd never get behind her (`BRIDE.lone`).
- **There are screens inside her,** showing everybody else out in the church, by the TV's own camera (his, Dec 26; `js/outsidetv.js`). 🔸 Four of them, one picture, 12 times a second.
- **The TV never shows the inside of her** while anybody's still outside it. It'd give the answer away.
- **The punch goes off? That's it** (the Groom, Dec 25). Whoever's in there is blown out of her, and somebody else has to go in, for three new costumes. It won't sit in the bowl for ever, either (`BRIDE.sits`, 42 s), or with nobody in there with it you'd be stuck. **Grace:** “It’s gone off, and it’s blown them right out of there! Somebody else has got to go in!”
- **The deformed one** (his: “a deviant color and a deviant face and animations and dialogue”). What you get for the wrong three. Pink and purple, and it can't settle on which; three eyes that don't match, a mouth up one side and a little one of its own; it lurches (`js/goo.js`). It goes off like any other, after 20 s in the bowl if nobody touches it. **Get it into her and she brings up whoever's in there, and the cable's still on:** it's only a way out. **Grace:** “That’s not what they’re wearing! What have you MADE?!” · “That won’t melt anything! Throw it at her, or get well away from it!” · “She can’t keep it down! They’re out, but that cable’s still on, so somebody else is going in!”
- **What the deformed one says** (`BAD` in `js/goochat.js`, `sour…` in `js/grace.js`): it's three people who don't go together, all in there at once, and ever so polite about it. “There’s three of us in here. Nobody said there’d be three.” · “Your hands are lovely and smooth. Mine are on the inside.” · “Are you taking us to her? She’ll know what to do with us.” · “It’s all right. Nobody picks us.” NOT approved
- **Fewer of you?** Two of you outside, and there's only ever one row. One, and there's none.
- **All killed?** You start at the next vortex. Melted cables stay melted, and anybody can go in.
- **Somebody leaves, or joins?** Still four cables.
- **Bots** have a turn too, but only go in once every real person has. They can't shout, so Grace listens and tells you. On your own, one comes to help. They leave the pictures to you for 38 s if you're out there; if you're the one inside, they hit what you've been able to see (`scripts/test-guest.mjs`).
- **It gets harder with every cable:** less time to grab hold and less time to choose, more of them at once inside her, worse guests outside.

### The chapel: everything in the room gets up, or gets thrown

> **The Groom, Dec 25:** she smashed a way through the middle and then stood in it, and the pews and the guests down the sides did nothing, so it was a big empty room. What he wants you doing in there: **fighting, dodging magnetic fields, dodging levitated objects, and jumping over things swept at you.** 🔸 How is Claude's plan, and so are the numbers. Nobody real has played it.

![The chapel](images/level-2/5-the-chapel.png)

(Drawn from the game's own numbers: `node scripts/plan-chapel.mjs` if they change.)

**1. It's never the same room twice** (`js/pewplan.js`, `js/pews.js`). There are twenty pews, and they're hers. Every cable you melt, the magnet kicks: all twenty go up in the air, guests and all, and come down in a new seating plan. There are four, round and round, and its name comes up as they land: The aisle, Round tables, Top table, Musical chairs. A red mark on the floor fills up where each is about to land.

- You can hold on to any of them in the vortex, jump up on one, or jump over it. Up on a pew, a ring of field goes by underneath you. A sweep doesn't.
- **Top table** is the lab's benches over again: long rows across the room, so throw the punch over them.

**2. The congregation gets up** (`js/pews.js`). The guests in the pews are who you fight. A pew at a time, whoever's nearest one of you turns round, gets up and comes for you, and the pews fill up again with every new plan. **Hit one that's sat down, and it's up there and then, and so's everybody next to it.** Nobody left sat down? They come in through the roof. With only one or two of you out there, not so many go for you at once.

**3. She throws the church at you** (`js/order.js` picks what's next; `js/sweeps.js`, `js/field.js` and `js/fling.js` are what they do). Whenever she isn't using the magnet on you, and there's nobody close enough to hit:

| | | You | From |
|---|---|---|---|
| **Rings** | Her fist comes down, ring and all, and the field goes out along the floor. One; later three, one after another | Jump | The first stage |
| **Things** | A high current power supply off the wedding list, a tank of liquid nitrogen. Purple lines all round it, and it follows one of you. **The lines go white and it stops following:** that's where it's going. Later on it's where you'd have got to, so change direction | Move | The first stage |
| **Over your head** | The same, but it hangs there and she lets go | Move | The second stage |
| **The pews** | Five of them line up along the wall, **wherever they'll go through the most of you, behind her included** (the Groom, Dec 25), tip over on their backs, guests and all, and go straight across. They follow you till just before they set off, and look again at every turn. From the third stage they come back, and in the last they go over once more | Jump | The second |
| **The wall** | Field lines from one side of the church to the other, much too high to jump, going down it. There are two gaps, lit up green on the floor. At the end it comes back with the gaps somewhere else, because field lines do | Find a gap | The third |
| **The organ** | Its pipes, off the wall behind her and rolling down to the doors, in one row, or two, or three | Jump | The third |
| **Comes back** | A thing that's still got its lines on. A second on the floor, then home to the ring, through whoever's in between | Get out from between | The last |

- **Behind her is no hiding place** (his). The rings, the things she throws and the pews all reach it. The pews go up and over her. With most of you round there she doesn't bother with the wall or the organ, which only go the other way.
- **Never two things to jump at once:** they'd get to you half a jump apart.
- **One new thing at a time,** and the first time, it waits where you can see it till Grace has said what to do.
- **It all comes from the ring on her hand,** and she stands still while she starts it: that's the time to get round behind her with the punch.
- **You can jump with the punch in your hands** in here. (Not in the lab.)
- **Coming from behind you?** The edge of your screen goes purple with an arrow to it, then white and what to do. If you're looking right at it, you're on your own, unless it's after you in particular.
- **Pews hop over whatever's coming** just before it gets to you, so you can see when.
- **The pews and the pipes have her guests' legs too.** Stand in front of them, and jump.
- **Melt a cable and it all stops.** She never does any of it during the vortex.
- **It's fair, and there's a test that says so** (`scripts/test-chapel.mjs`): stood still, every one of them gets you; and from anywhere in the room, in any seating plan, jumping when it's nearly there or running for the gap half a second after you see it gets you out of it every time.
- **Bots** jump and dodge most of it, and not all.

What gets said, the first time each comes up:

> **They get up.** **Grace:** “Why are they all getting up?!” · **Dr Quench:** “It’s the first dance! They’ve hardly moved all day.”
>
> **Rings.** **Grace:** “What’s that coming out of her fist?! Jump over it!”
>
> **The power supply.** **Grace:** “What IS that?!” · **Dr Quench:** “It’s ten kiloamps! I got everything on our wedding list myself, in the end.” · **Grace:** “Well, she’s about to throw it! When those lines go white, get out of the way!”
>
> **The pews.** **Grace:** “There’s people still SAT on those! Jump!” · **Dr Quench:** “Oh, don’t mind them. They’ve got nowhere else to be.” And the first time they turn round: **Grace:** “They’re coming BACK?!”
>
> **The second new seating plan.** **Dr Quench:** “Is that the pews? That seating plan took me weeks!” · **Grace:** “Never mind the seating plan! Look up!”
>
> **The wall.** **Grace:** “Nobody can jump THAT! There’s a gap in it, so get to the gap!” And the first that comes back: “Has it gone?” · **Jamal:** “No. Field lines always come back.”
>
> **The organ.** **Grace:** “She’s pulling the organ off the wall! Jump the pipes!” · **Dr Quench:** “I did wonder why it had gone quiet.”
>
> **The barricades.** **Grace:** “She’s blocking the way with the pews! Spread out, one of you in every section, quick!” And once it's in there with her: “It’s through! Get round behind her, and throw it at one of those cables!”
>
> **One that comes back.** **Grace:** “She’s not letting go of that one! It’ll come straight back, so don’t stand in between!”

### Her end, and Dr Quench's

**The Groom's own scene (Dec 26).** It used to end with the magnet quenching, and that's how you lose now. The timing's `END` in `js/bridecut.js`, how it looks is `js/herend.js`. The words are Claude's, NOT approved.

1. **The last cable goes, and she thrashes about,** roaring, for a few seconds: longer if somebody's still inside her, so they can get out. After 14 s they're out anyway (🔸). **Grace:** “That’s all her cables! Whoever’s in there, get OUT of her!”
2. **She tries to do it again.** Up goes the ring, and it charges up exactly as it does when she's pulling you all in: the purple lines, and everything flying (his: not the cold, white one). And instead of going off it coughs, peters out, and stops (`chargeAt`). **Grace:** “She’s doing it AGAIN?!” · **Jamal:** “With what? There’s nothing plugged in.”
3. **It goes off in her instead** (his): little explosions, from the ring down her raised arm and into her chest, quicker and quicker, and one big one (`POPS`, `js/pops.js`). **And that sets off the flux, all of it, at Dr Quench.** Nobody else gets any (his), and anybody who'd been fluxed on in the fight is clean again. **Dr Quench:** “Oh, YES, darling!” (Grace had a line here. He's cut it.)
4. **Over she goes, backwards,** flat out with her arms flung wide (his, from a photo), and the magnet drops off her finger, rolls away along the floor, slows down, and topples over flat (`rollAt`). It lies there till somebody has it.
5. **He takes a run at it and lands flat out on top of her** (his), face to face, one hand on her cheek and his feet in the air, and she strokes his back with the hand that never had the ring on. They're in love, and you leave them like that. “There, there. You were wonderful, darling.” · “Oh! Your hands are freezing. All four of them.” · “You go on ahead! We’ve got the thank you cards to write.”
6. **Pick up the magnet,** and it floats over your other hand, for everybody to see. Your own view has your real hand under it, palm up, first finger raised (his, from a photo): `js/palm.js`, on hold.js's arms.
7. **It's what gets you out** (his). **Grace:** “You’ve got it! So where’s the rocket?” · **Jamal:** “Behind that wall. There used to be a door.” · **Grace:** “There’s a giant magnet in it now! Yours is stronger, isn’t it? Pull it out!” Whoever's got it holds it up; the same purple lines as hers reach out from it and wrap round the great one behind the altar (his; `haul` in `js/vortex.js`), and out it comes, wall and all, and rolls aside. **Grace:** “There it is! Quick, everybody on the rocket!” (A wall doesn't open, or stick: his. The words are Claude's, NOT approved.)

### What went before it

Her ring used to drag guests into her mouth, you remembered which, and then the ring followed whoever had the drink. He didn't like playing it. What he kept: the cutscene, the church, and making a concoction out of enemies you remember.

## 6. The rocket

It's ready to go. All it wants is its cargo: you and the magnet.

- **Out through where the great round magnet was,** over the rocks, and into the cargo bay.
- It goes when you're all aboard, or 25 seconds after the first of you: anybody left gets pulled in.
- **The launch** (37 s; again from scratch on Dec 26, since he found the first one “very underwhelming”): the bay shuts on all of you; inside, red lamps and three bells; the engines light; up, from the ground; past the top of the tower; from out at sea; inside, holding on; out of the top of the storm into the sunrise; the boosters come off; and the engine stops. It's quiet, everybody floats, the magnet too, and Dr Quench rings, from where he is. And there's the cake, going round. The shots are Claude's, NOT approved.
- Then the scorecard.

---

## The enemies

| | What it is | Built from |
|---|---|---|
| **The Intern** | What's left of a lab assistant. Four arms, and a head split open like a flower. Runs, crawls, and drops out of ceilings | Frank |
| **The psycho** | An Intern that's lost its mind: red all over, its head split four ways, its ribs out through its back. Jumps at you, claws, springs off and does it again | Intern |
| **The Breakthrough** | A swollen man with hands pushing out from inside his skin. Bursts | Sauerkraut Bomber |
| **The Control Group** | Fifty lab rats fused into one running ball. Leaps on you | Wiener Dog |
| **Peer Review** | Tall, still, covered in eyes. Takes anyone who's alone | Burnt Frank, but it's light that stops it, not looking at it |
| **The Second Opinion** | A robot surgeon, all saws and needles, with a calm bedside voice | New |
| **The bride** | 🔸 7 m tall. Four arms, a dress made of lab coats, the magnet on her finger | New. Shub-Dogoth's fight is the nearest thing |

🔸 Start each one on the numbers of the hotdog it's built from (`KINDS` in `js/horde.js`), then change them after bots have played it.

## How it looks

- **Dr Quench is on screens all over the place, crying** (Jamal, Dec 24): the front of the lab, the airlocks and the wards (not the train or the walkway). The pictures are cut from his two emotion sheets (`images/quench`), and what he's feeling follows what's happening: despair when nothing is, a face for each thing he says, panic when a big one bursts, fury at the last of them, laughing when one of you goes down.
- **A serious laboratory, wrecked.** Burst tanks, bent cages, live cables, claw marks.
- **Sad decorations** that one man put up by himself: crooked paper bells, dead flowers in beakers, white ribbon on the operating tables.
- **Colours mean something:** violet is the magnet, acid green is the concoction, blue-white is two people together.
- **The magnet** has a Māori kōwhaiwhai design engraved round it.
- **Keep it made up:** the institute's name on the building, but not its logo, and nobody real in it.

## Playing with fewer, or without a microphone

| | |
|---|---|
| **Fewer than 4** | Bots make it up to four. 🔸 They need to know how to call out, catch, lie down and find a partner, which is real work |
| **No microphone** | 🔸 Nothing yet for the first room: it can't be done without talking |
| **On a phone** | Every trick is walking somewhere or pressing Use |
| **Somebody drops out** | Tables, partners and teams get worked out again on the spot |

---

## Building it

### What the game needs first
- **A second level.** `js/level1.js` is the only one, and the sim, the paths, the drawing and the stages all read it. `setMap` and `growCity` already swap the world on every machine at once, so start there.
- **Loading behind the scorecard,** with "Keep going" in place of "Play again" once everybody's machine is ready. Built (Dec 25): `layNext` in `js/sim.js`.
- **What happens in each stage** goes in `STAGE_STEP` in `js/director.js`.

### Order
1. **The chemistry lab, in plain grey boxes.** The last run depends on passing being fun, so find that out first.
2. **Quarantine,** in grey, with real people. It only works if frying each other's monsters is fun.
3. The operating theatre, then the high current lab.
4. The bride and the run.
5. **Only then** the looks, the voices and the sound.

If a grey room isn't fun, change the trick before anybody draws anything.

### How we'll know each room works

| Room | It works if |
|---|---|
| **Quarantine** | People are shouting costumes at each other without being told to. `scripts/test-people.mjs`: a clumsy team that talks gets out, one that doesn't is only guessing |
| **The chemistry lab** | At least half the team has held a flask by the end. `scripts/test-together.mjs`: a team gets through, and the same people looking after themselves don't |
| **The operating theatre** | People lie down, and somebody complains about it |
| **The high current lab** | Nobody wants to be the one left alone |
| **The bride** | Nobody asks what they're meant to do |

**And on `scripts/test-skilled.mjs`**, which plays it with people who are *good* (the Groom got through without a scratch, because it had only ever been tuned on clumsy ones). A skilled team should lose about a third of its health in the first wave, get knocked down in the second, and not last in the third.

**Tune it on `scripts/test-people.mjs`, not bots.** It plays a room with clumsy people, who turn slowly, react late and flail. Bots never panic: Quarantine was first tuned on them, and nobody could survive it.

And with bots, for 4, 8 and 16: every room can be won, none takes more than 3 minutes, and nobody gets stuck. Add these to `scripts/test-*.mjs`.

### Models
A dedicated modeller is making them. [What each one needs](../models/level-2/README.md), and `node scripts/check-models.mjs` to check them.

### Voices
Dr Quench needs a voice: an older man, close to tears. Until he has one, he's subtitles, like Grace's new lines.

## Still to decide

1. **Is passing fun?** Biggest risk, first test.
2. **Is it clear whose button does what** in Quarantine, the first time you play it?
3. **Will people lie down** when they'd rather be fighting? Different names each time should help.
4. **How long is too long?** 12 minutes is 🔸. If it drags, each room does two goes instead of three.
5. **Did Dr Quench cause level 1?** An idea that's never been settled: the crate at the hotdog cart was his wedding present.

## Ideas we dropped
So nobody brings them back: crash test dummies and rovers, a monster in a tank between the teams, a cryocooler, carrying the machines in your spare hand, Quenchthulhu, a spotless empty lab, a honeymoon rocket, a dressing room and a bar, dinner and a dance floor as whole rooms, and the space station (that's level 3).
