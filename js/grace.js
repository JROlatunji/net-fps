// Grace's lines for Level 1. She's on a phone call to the team: her portrait
// (images/grace/<mood>.jpg, cut from her emotion sheet) shows in the call panel
// and the line as a subtitle, with her recorded voice. All DRAFT: written by Claude for
// the Groom and Grace to rewrite. The director (director.js) fires them by id
// for everyone in the game; hud.js shows them. A line earns its place by
// saying what the screen doesn't: a rule, a warning, a way to go, or a joke
// (the Groom's rule, Dec 22). Any line with "hotdog" in it is
// a sip (drinks.js), so the words matter.
//
// Her voice: a recording at audio/grace/<id>.mp3 (or .m4a, .wav) plays with
// the line, and nothing plays where there's none (the build lists what's
// there: scripts/build.mjs). The spoken words name no keys, since the same
// recording plays on a keyboard and on a phone; the HUD's prompts say which.
//
// [who, text, mood]. Grace's moods are the six on her sheet:
// calm (idle / loving), panicked (urgent), determined (strategic),
// angry (exasperated), shocked (surprised), relieved (triumphant).

export const DRAFT = true;

export const MOODS = ['calm', 'panicked', 'determined', 'angry', 'shocked', 'relieved'];

export const LINES = {
  // the apartment (a safe room): the brief's line first
  start1: ['Grace', 'Hi everyone, it’s Grace! Thank you for coming to our wedding. Sorry about the boxes, we only just moved to New York.', 'calm'],
  start2: ['Grace', 'Warm up on the boxes. A quick swing, or hold it for a big one.', 'calm'], // (each guest hears their own: START2)
  start3: ['Grace', 'Jamal’s hotdog guy made our cake, and it has to be on Liberty Island tonight. Jamal can’t be trusted with it alone, so you’re all going.', 'calm'],
  // out front, at the regular cart guy's cart (the intro, played)
  walk1: ['Grace', 'That’s his cart, same corner as always. Be nice, he made the cake himself.', 'calm'],
  cart1: ['Cart guy', 'The usual?'],
  intro1: ['Grace', 'Did that hotdog just move? Jamal, step away from the cart!', 'shocked'],
  intro2: ['Grace', 'They’re crawling out of the manholes! Get the cake out of here!', 'panicked'],
  reply: ['Jamal', 'Not tonight.'],
  gift: ['Cart guy', 'Seven tiers of hotdogs. My wedding gift!'],
  perfect: ['Grace', 'You had one job, and you did it.', 'relieved'],
  // the block
  block1: ['Grace', 'Push the cake up the street. Whoever’s pushing can’t fight, so cover them!', 'determined'],
  cab1: ['Grace', 'That cab just drove into my cake! Get it out of the road!', 'angry'], // a cab hits the cart (now and then)
  tier1: ['Grace', 'They ate a whole tier! Stay close and keep them off it!', 'angry'], // the first tier hotdogs eat
  jay: ['Cabbie', 'JAYWALKER!'],
  safe2: ['Grace', 'The laundromat, red door. Go and wash that sauce off.', 'calm'],
  // the cart run and Shub-Dogoth (Dec 21): fired by the director at the
  // points named here; each teaches a rule just before it matters
  sauce1: ['Grace', 'Why is the cart rattling? Keep pushing, the checkpoint’s just ahead.', 'shocked'], // nearing the first sauce checkpoint. (Being Sauced is the cart malfunctioning: the Groom, Dec 22)
  sauced: ['Grace', 'The cart’s malfunctioning! Whoever it just hit can’t push any more. Someone clean, take over!', 'panicked'], // the first player Sauced in a run
  turn1: ['Grace', 'See them turn? They’re chasing the sauce. If you’re wearing it, lead them away from the cart!', 'shocked'], // a hotdog first goes for a Sauced player
  mustard1: ['Grace', 'Now it’s mustard! Ketchup hotdogs chase tomato, mustard hotdogs chase mustard.', 'shocked'], // from 6 players, the first time the cart blows mustard
  mass0: ['Grace', 'Why is the street bubbling? Get my cake off there!', 'panicked'], // Shub-Dogoth's cutscene: the acid opens up, before anything's come out of it
  mass1: ['Grace', 'No. No, no, no! It ate my cake! It ate my whole wedding cake!', 'shocked'], // it's thrown the cart away and swallowed the cake
  mass1b: ['Grace', 'No. No, no, no! That was the last of my wedding cake!', 'shocked'], // the same, when there wasn't much left of it
  mass2: ['Grace', 'It heals by eating them! Sauced, lead them away, but keep them alive. Everyone clean, hit it in the gut!', 'determined'], // the fight starts
  massPuke: ['Grace', 'Oh no. It’s going to be sick! Get off that corner!', 'panicked'], // the first time it rears up
  massAcid: ['Grace', 'Acid’s good for it! Keep the hotdogs out. Grab a mustard bottle and throw it in that pool!', 'determined'], // the first flood
  massMustard: ['Grace', 'Mustard makes it sick! Sauced, drag your hotdogs through the yellow. Everyone clean, lure it away from that pool!', 'determined'], // the first pool turned to mustard
  massThrow: ['Grace', 'That pool’s still green! Somebody throw some mustard in it!', 'panicked'], // 20 s of acid and nobody's turned any
  massMiss: ['Grace', 'Missed! Get another bottle, and get closer to the pool!', 'angry'], // a bottle breaks on the road (now and then)
  massBack: ['Grace', 'It’s going back to the mustard! Somebody clean, get its attention!', 'panicked'], // nobody clean near it: it's off to turn a pool back
  massSour: ['Grace', 'It turned the pool back to acid! Throw more mustard, and keep it away this time.', 'angry'], // it got to one
  massYellow: ['Grace', 'They’re yellow! Run them into its mouth!', 'relieved'], // the first hotdogs through the mustard
  massGag: ['Grace', 'It’s gagging! Keep the yellow ones coming!', 'relieved'], // it eats its first yellow one
  massGreen: ['Grace', 'It ate a green one! That heals it even more!', 'angry'], // it eats one that's been through the acid (now and then)
  massSick: ['Grace', 'It’s sick! Everyone, hit it now!', 'shocked'], // it doubles over, the first time
  massSick2: ['Grace', 'It’s sick again! Hit it!', 'shocked'], // and after that
  massUp: ['Grace', 'It’s getting up. Back off!', 'panicked'], // the first time it’s about to come up swinging
  massRally: ['Grace', 'See the orange on its health? That’s how much it can heal back. Starve it till the orange runs out!', 'determined'], // it's up again, the first time
  massLow: ['Grace', 'It’s nearly dead! Finish it!', 'determined'], // under a fifth of its health
  massAlone: ['Grace', 'You’re all on your own? Then just keep hitting it!', 'panicked'], // solo, or nobody clean, or nobody Sauced
  massEyes: ['Grace', 'It floods the way it’s looking. If you can see its face, shout the other corner!', 'determined'], // round 2, before it rears up
  massTrick: ['Grace', 'It’s learning. Don’t trust the first look!', 'determined'], // round 3: its eyes change their minds
  massHungry: ['Grace', 'It’s starving! Feed it something yellow, or it’ll find its own dinner!', 'panicked'], // about 10 s before it eats a bit of itself
  massSelf: ['Grace', 'It’s eating itself?! And it’s healing! Feed it yellow next time!', 'angry'], // it wasn't fed in time
  mass3: ['Grace', 'That one wasn’t yellow! It’s healing. Sauced, keep them back!', 'angry'], // it eats a plain hotdog (now and then)
  massDown: ['Grace', 'All our Sauced are down! Get them up, or nobody can feed it.', 'panicked'], // a whole sauce group is down during the fight
  // the safe corner, only when everyone clean is a bot (playtesting alone); by level1.js CORNERS
  massTo0: ['Grace', 'Laundromat! Go to the laundromat!', 'panicked'],
  massTo1: ['Grace', 'Bodega! Go to the bodega!', 'panicked'],
  massTo2: ['Grace', 'Karaoke! Go to the karaoke place!', 'panicked'],
  massTo3: ['Grace', 'Pizza! Go to the pizza place!', 'panicked'],
  mass4: ['Grace', 'It’s dead! That was for my cake!', 'relieved'], // it dies
  // Canal St
  canal1: ['Grace', 'Push the cake along Canal Street. Watch the market roof.', 'determined'],
  roof1: ['Grace', 'What was that noise?! A giant on the market roof. Take him down!', 'shocked'],
  roof2: ['Grace', 'He’s down! Back to the cake and keep pushing.', 'relieved'],
  lift1: ['Grace', 'Subway lift, end of the street. Call it, and hold the button down!', 'determined'],
  canal4: ['Grace', 'Lift’s here! Meet the cake on the platform.', 'relieved'],
  safe3: ['Grace', 'The dim sum place across the street. Red door. Catch your breath, then the subway.', 'calm'],
  // the subway
  sub1: ['Grace', 'Down to the platform. The train is coming. Probably.', 'determined'],
  sub4: ['Grace', 'Train! Get off the tracks!', 'panicked'],
  sub5: ['Grace', 'Push the cake aboard, then fight through to the cab and drive!', 'determined'],
  train2: ['Grace', 'You’re driving a subway train. Of course you are. Ferry next!', 'relieved'],
  // the ferry
  ferry1: ['Grace', 'Dead in the water. Get below deck, west of the cabin, and restart the engines!', 'determined'],
  ferry2: ['Grace', 'We’re moving! Keep them off the cake.', 'relieved'],
  ferry3: ['Grace', 'Hit that horn! Top deck, and lean on it!', 'determined'],
  // Liberty Island
  island1: ['Grace', "Push the cake up to the fort. Lady Liberty deserves better than this.", 'determined'],
  stair1: ['Grace', 'See him on the fort balcony? That’s the Dog Father, boss of every hotdog cart in New York. North stairs, shove him off!', 'determined'],
  boss1: ['Grace', 'He wants our cake for his family. Not tonight. Take him down!', 'determined'],
  boss2: ['Grace', "The Don called a hit! Get out of the circle!", 'shocked'],
  done1: ['Grace', 'I asked for one thing.', 'angry'],
  // the first of each kind that has a trick to it
  bomber1: ['Grace', 'See the swollen one? It bursts into acid, even when you kill it. Hit it and get clear!', 'shocked'],
  lasso1: ['Grace', 'That one’s got a lasso! If it drags someone off, kill it and they’re free.', 'shocked'],
  wiener1: ['Grace', 'Wiener dog! If it pins someone, get it off them!', 'shocked'],
  shield1: ['Grace', 'You can’t hit through that shield. Get round behind it!', 'determined'], // the first hit one blocks
  // any time: going down (and in solo, a wipe), the last one up, a wipe, the cake, a horde
  down1: ['Grace', 'Get up. You promised me a first dance.', 'calm'],
  last1: ['Grace', 'You’re the last one up! Get them back on their feet!', 'panicked'],
  wipe1: ['Grace', 'All of you? Really? Back to the checkpoint. Stay together this time.', 'angry'],
  wipe2: ['Grace', 'Everyone down?! Back to the checkpoint, and look after each other.', 'angry'],
  wipe3: ['Grace', 'Honey! Back to the checkpoint. Careful this time.', 'angry'],
  cakeLow: ['Grace', 'That’s more than half my cake gone! Protect what’s left!', 'angry'], // down to three tiers, once a game
  cakeFail: ['Grace', 'What do you mean they ate the cake?! Back to the checkpoint.', 'angry'],
  horde1: ['Grace', 'There’s a horde heading your way! Keep them off the cake!', 'panicked'],
  hordeRun: ['Grace', 'There’s a horde heading your way! Get to the red door!', 'panicked'],
};

// How each guest's special works, said to each player for their own guest in
// place of start2 (game.js picks it; the recording is start2_<guest>)
export const START2 = {
  groom: 'Honey, swing that bottle to shake up bubbles. Pop the cork at three or more, before ten or it bursts!',
  bestman: 'Bryce, swing the bottle to shake up bubbles. Pop it at three or more, before ten or it bursts!',
  maid: 'Hit them to grow your blooms. At three or more, toss the bouquet and it heals whoever it lands near.',
  flower: 'Hit them to fill your petals. At three or more, a petal burst heals everyone around you.',
  ring: 'Hit them to build your magic. At three or more, the ring hides you from them for a few seconds.',
  bartender: 'Hit them to fill your wine. At three or more, skull the bottle to heal yourself.',
  ex: 'Hit them to build your tears. At three or more, scream and stun everything in front of you.',
  manager: 'Hit them to build your glare. At three or more, glare and freeze everything in front of you.',
  crasher: 'Hit them to fill your beer. At three or more, throw the bottle and blow them apart.',
  photo: 'Hit them to build your film. At three or more, throw a reel that traps them where they stand.',
  caterer: 'Hit them to fill your mustard. At three or more, squirt a long line of it at them.',
  dj: 'Hit them to build your bass. At three or more, drop the bass and knock everything back.',
};

// Tips: how the game works, each said once a game, to the one player it's
// about, the first time it comes up (game.js tip())
export const TIPS = {
  tipBots: ['Grace', 'On your own? Add bot teammates from the pause menu.', 'calm'],
  tipSpecial: ['Grace', 'Your special is ready! Use it now, or keep hitting them to make it bigger.', 'determined'],
  tipPop: ['Grace', 'Bubbles are up! Pop it now, or shake it more. Past ten it blows up in your hand!', 'determined'],
  tipRevive: ['Grace', 'Someone’s down! Stand over them and hold the button to get them up.', 'panicked'],
  tipCake: ['Grace', 'They’re climbing the cake! Get right next to it and pull them off!', 'panicked'],
  tipAcid: ['Grace', 'You’re standing in acid! Get up on a car!', 'shocked'], // first time Shub-Dogoth's flood burns this player
  tipStay: ['Grace', 'The cart won’t push itself. Somebody grab the handle!', 'determined'], // nobody pushing for a while, on the block
};
Object.assign(LINES, TIPS);

// The line Grace gives when a detour stops the cake (team.js jobs, by index;
// the first, the basement breaker, is gone with the power cut)
export const JOB_LINES = [null, 'roof1', 'lift1', 'sub5', 'ferry1', 'ferry3', 'stair1'];

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';
