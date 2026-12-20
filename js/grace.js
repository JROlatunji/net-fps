// Grace's lines for Level 1, shown as subtitles (no voice yet). All DRAFT:
// written by Claude for the Groom and Grace to rewrite. The director
// (director.js) fires them by id; the HUD shows the text with the speaker. Any line with
// "hotdog" in it is a sip (drinks.js), so the words matter.

export const DRAFT = true;

export const LINES = {
  // the apartment (a safe room): the brief's line first
  start1: ['Grace', 'Pick up the cake. Take Bryce. Don’t stop for a hotdog.'],
  start2: ['Grace', 'Warm up on the boxes if you like. Click to swing, hold it for a big one. Right click blocks.'],
  start3: ['Grace', 'Your cart guy is out the front door.'],
  // out front, at the regular cart guy's cart (the intro, played)
  walk1: ['Grace', 'There he is. Same spot as always.'],
  cart1: ['Cart guy', 'The usual?'],
  intro1: ['Grace', 'The Dog Father sent a crate? From the family?'],
  intro2: ['Grace', 'Power’s out! They’re after the cake!'],
  reply: ['Jamal', 'Not tonight.'],
  gift: ['Cart guy', 'Seven tiers of hotdogs. My wedding gift!'],
  perfect: ['Grace', 'You had one job, and you did it.'],
  // the block
  block1: ['Grace', 'Get that cake to the Canal Street gate!'],
  block2: ['Grace', 'The breaker is in the bodega basement. Get the lights back on.'],
  jay: ['Cabbie', 'JAYWALKER!'],
  breaker1: ['Grace', 'Keep holding it. Every hotdog in Chinatown heard that.'],
  breaker2: ['Grace', 'Lights on! The Empire State has gone mustard and ketchup. Romantic.'],
  safe2: ['Grace', "There's a laundromat at the top of the block. Red door. Get in and it shuts behind you."],
  // Canal St
  canal1: ['Grace', 'Stay with the cake. Watch the market roof.'],
  canal3: ['Grace', "They're eating the cart!"],
  canalFail: ['Grace', 'You let them eat the cart. Again, from the top.'],
  canal4: ['Grace', 'Lift’s here! Meet the cake on the platform.'],
  safe3: ['Grace', 'The dim sum place across the street. Red door. Catch your breath, then the subway.'],
  // the subway
  sub1: ['Grace', 'Down to the platform. The train is coming. Probably.'],
  sub2: ['Grace', 'Ninety seconds. Hold the platform.'],
  sub3: ['Grace', 'Thirty seconds!'],
  sub4: ['Grace', 'Train! Get off the tracks!'],
  sub5: ['Grace', 'Push the cake aboard while the crew reaches the cab!'],
  // the ferry
  ferry1: ['Grace', 'Dead in the water. Get below deck, west of the cabin!'],
  ferry2: ['Grace', 'We’re moving! Keep them off the cake.'],
  ferry3: ['Grace', 'Hit that horn!'],
  ferryFail: ['Grace', 'The cake is gone!'],
  ferry4: ['Grace', 'Next stop, Liberty Island!'],
  // Liberty Island
  island1: ['Grace', "He's up by the statue. Lady Liberty deserves better than this."],
  boss1: ['Grace', 'The Dog Father wants that cake for the family.'],
  boss2: ['Grace', "He's throwing the torch! Get out of the circle!"],
  boss3: ['Grace', "He's sweating. Keep going."],
  done1: ['Grace', 'I asked for one thing.'],
  // when you go down, now and then
  down1: ['Grace', 'Get up. You promised me a first dance.'],
};

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';
