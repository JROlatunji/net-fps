// Grace's lines for Level 1. She's on a phone call to the team: her portrait
// (images/grace/<mood>.jpg, cut from her emotion sheet) shows in the call panel
// and the line as a subtitle (no voice yet). All DRAFT: written by Claude for
// the Groom and Grace to rewrite. The director (director.js) fires them by id
// for everyone in the game; hud.js shows them. Any line with "hotdog" in it is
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
  start1: ['Grace', 'Pick up the cake. Take Bryce. Don’t stop for a hotdog.', 'calm'],
  start2: ['Grace', 'Warm up on the boxes if you like. Click to swing, hold it for a big one. Right click blocks.', 'calm'],
  start3: ['Grace', 'Your cart guy is out the front door. Go meet him.', 'calm'],
  // out front, at the regular cart guy's cart (the intro, played)
  walk1: ['Grace', 'There he is. Same spot as always.', 'calm'],
  cart1: ['Cart guy', 'The usual?'],
  intro1: ['Grace', 'The Dog Father sent a crate? From the family?', 'shocked'],
  intro2: ['Grace', 'Power’s out! They’re after the cake!', 'panicked'],
  reply: ['Jamal', 'Not tonight.'],
  gift: ['Cart guy', 'Seven tiers of hotdogs. My wedding gift!'],
  perfect: ['Grace', 'You had one job, and you did it.', 'relieved'],
  // the block
  block1: ['Grace', 'Get that cake to the Canal Street gate!', 'determined'],
  block2: ['Grace', 'The gate needs power. Get to the breaker in the bodega basement and hold it down!', 'determined'],
  jay: ['Cabbie', 'JAYWALKER!'],
  breaker1: ['Grace', 'Keep holding it. Every hotdog in Chinatown heard that.', 'panicked'],
  breaker2: ['Grace', 'Lights on! The Empire State has gone mustard and ketchup. Romantic.', 'relieved'],
  safe2: ['Grace', "There's a laundromat at the top of the block. Red door. Get in and it shuts behind you.", 'determined'],
  // Canal St
  canal1: ['Grace', 'Push the cake along Canal Street. Watch the market roof.', 'determined'],
  roof1: ['Grace', 'What was that noise?! A giant on the market roof. Take him down!', 'shocked'],
  roof2: ['Grace', 'He’s down! Back to the cake and keep pushing.', 'relieved'],
  lift1: ['Grace', 'Subway lift, end of the street. Call it, and hold the button down!', 'determined'],
  canal3: ['Grace', "They're eating the cart!", 'panicked'],
  canalFail: ['Grace', 'You let them eat the cart. Again, from the top.', 'angry'],
  canal4: ['Grace', 'Lift’s here! Meet the cake on the platform.', 'relieved'],
  safe3: ['Grace', 'The dim sum place across the street. Red door. Catch your breath, then the subway.', 'calm'],
  // the subway
  sub1: ['Grace', 'Down to the platform. The train is coming. Probably.', 'determined'],
  sub2: ['Grace', 'Ninety seconds. Hold the platform.', 'determined'],
  sub3: ['Grace', 'Thirty seconds!', 'panicked'],
  sub4: ['Grace', 'Train! Get off the tracks!', 'panicked'],
  sub5: ['Grace', 'Push the cake aboard, then fight through to the cab and drive!', 'determined'],
  train2: ['Grace', 'You’re driving a subway train. Of course you are. Ferry next!', 'relieved'],
  // the ferry
  ferry1: ['Grace', 'Dead in the water. Get below deck, west of the cabin, and restart the engines!', 'determined'],
  ferry2: ['Grace', 'We’re moving! Keep them off the cake.', 'relieved'],
  ferry3: ['Grace', 'Hit that horn! Top deck, and lean on it!', 'determined'],
  ferryFail: ['Grace', 'The cake is gone!', 'panicked'],
  ferry4: ['Grace', 'Next stop, Liberty Island!', 'relieved'],
  // Liberty Island
  island1: ['Grace', "Push the cake up to the fort. Lady Liberty deserves better than this.", 'determined'],
  stair1: ['Grace', 'He’s on the fort balcony! North stairs, shove him off!', 'determined'],
  boss1: ['Grace', 'The Dog Father wants that cake for the family. Take him down!', 'determined'],
  boss2: ['Grace', "The Don called a hit! Get out of the circle!", 'shocked'],
  boss3: ['Grace', "He's sweating. Keep going.", 'determined'],
  done1: ['Grace', 'I asked for one thing.', 'angry'],
  // any time: going down (and in solo, a wipe), the last one up, a wipe, the cake lost, a horde
  down1: ['Grace', 'Get up. You promised me a first dance.', 'calm'],
  last1: ['Grace', 'You’re the last one up! Get them back on their feet!', 'panicked'],
  wipe1: ['Grace', 'All of you? Really? Back to the checkpoint. Stay together this time.', 'angry'],
  wipe2: ['Grace', 'Everyone down?! Back to the checkpoint, and look after each other.', 'angry'],
  wipe3: ['Grace', 'Honey! Back to the checkpoint. Careful this time.', 'angry'],
  cakeFail: ['Grace', 'What do you mean they ate the cake?! Back to the checkpoint.', 'angry'],
  horde1: ['Grace', 'There’s a horde heading your way! Keep them off the cake!', 'panicked'],
  horde2: ['Grace', 'Watch your backs, they’re coming from everywhere!', 'shocked'],
  horde3: ['Grace', 'Here they come! Stay together around the cake!', 'panicked'],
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
  tipBlock: ['Grace', 'Block when they swing at you. It stops anything coming from the front.', 'determined'],
  tipHeld: ['Grace', 'Mash the button to break free! Hurry!', 'panicked'],
  tipDown: ['Grace', 'You’re down! Hang on, one of them can pick you up.', 'panicked'],
  tipRevive: ['Grace', 'Someone’s down! Stand over them and hold the button to get them up.', 'panicked'],
  tipCake: ['Grace', 'They’re climbing the cake! Get right next to it and pull them off!', 'panicked'],
  tipStay: ['Grace', 'The cake only moves with one of you right next to it. Get back to it!', 'determined'],
  tipDetour: ['Grace', 'While you’re on a job the cake waits, safe. Everyone back to it after.', 'calm'],
  tipCheckpoint: ['Grace', 'Checkpoint. If you all go down, you start again from here.', 'calm'],
  tipSafe: ['Grace', 'Safe room. Nothing gets in here. Catch your breath, then out the door together.', 'calm'],
};
Object.assign(LINES, TIPS);

// The line Grace gives when a detour stops the cake (team.js jobs, by index)
export const JOB_LINES = ['block2', 'roof1', 'lift1', 'sub5', 'ferry1', 'ferry3', 'stair1'];

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';
