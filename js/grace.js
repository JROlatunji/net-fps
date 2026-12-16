// Grace's lines for Level 1, shown as subtitles (no voice yet). All DRAFT:
// written by Claude for the Groom and Grace to rewrite. The director
// (director.js) fires them by id; the HUD shows the text with the speaker. Any line with
// "hotdog" in it is a sip (drinks.js), so the words matter.

export const DRAFT = true;

export const LINES = {
  // the apartment (a safe room): the brief's line first
  start1: ['Grace', 'You\'ve had a hotdog every day since we landed. Go get one. And bring Bryce.'],
  start2: ['Grace', 'Warm up on the boxes if you like. Click to swing, hold it for a big one. Right click blocks.'],
  start3: ['Grace', 'The cooler is for practice sips only. Your cart guy is out the front door.'],
  // out front, at the regular cart guy's cart (the intro, played)
  walk1: ['Grace', 'There he is. Same spot as always.'],
  cart1: ['Cart guy', 'The usual?'],
  intro1: ['Grace', 'You went out for ONE hotdog.'],
  intro2: ['Grace', 'And there goes the power. They\'re coming up out of the manholes.'],
  // the block
  block1: ['Grace', 'Those barriers were never going to hold. The power\'s out on the whole block.'],
  block2: ['Grace', 'The breaker is in the bodega basement. Get the lights back on.'],
  jay: ['Cabbie', 'JAYWALKER!'],
  breaker1: ['Grace', 'Keep holding it. Every hotdog in Chinatown heard that.'],
  breaker2: ['Grace', 'Lights on! The Empire State has gone mustard and ketchup. Romantic.'],
  safe2: ['Grace', 'There\'s a laundromat at the top of the block. Red door. Get in and it shuts behind you.'],
  // Canal St
  canal1: ['Grace', 'Another cart guy. This one says he can cook a cure. Stay close and he keeps rolling.'],
  canal2: ['Grace', 'Mustard on the rooftops. When you see a laser, block it or get behind something.'],
  canal3: ['Grace', 'They\'re eating the cart!'],
  canalFail: ['Grace', 'You let them eat the cart. Again, from the top.'],
  canal4: ['Grace', 'He made it to the lift. He\'ll meet you on the platform.'],
  safe3: ['Grace', 'The dim sum place across the street. Red door. Catch your breath, then the subway.'],
  // the subway
  sub1: ['Grace', 'Down to the platform. The train is coming. Probably.'],
  sub2: ['Grace', 'Ninety seconds. Hold the platform.'],
  sub3: ['Grace', 'Thirty seconds!'],
  sub4: ['Grace', 'Train! Get off the tracks!'],
  sub5: ['Grace', 'The driver ran off. Get up to the cab at the front and drive it yourself.'],
  // the ferry
  ferry1: ['Grace', 'The cure is in the pot. Press E on the cart to start it cooking.'],
  ferry2: ['Grace', 'Two minutes. Don\'t let a single hotdog near that cart.'],
  ferry3: ['Grace', 'Halfway. Smells awful. That means it\'s working.'],
  ferryFail: ['Grace', 'The pot\'s gone. Start it again.'],
  ferry4: ['Grace', 'It\'s ready. Everybody drinks.'],
  // Liberty Island
  island1: ['Grace', 'He\'s up by the statue. Lady Liberty deserves better than this.'],
  boss1: ['Grace', 'The Chili Dogfather. He looked smaller on the news.'],
  boss2: ['Grace', 'He\'s throwing the torch! Get out of the circle!'],
  boss3: ['Grace', 'He\'s sweating. Keep going.'],
  boss4: ['Grace', 'Oh no. He brought the Sizzles.'],
  done1: ['Grace', 'You did it. See you at the altar, hotdog hero.'],
  // when you go down, now and then
  down1: ['Grace', 'Get up. You promised me a first dance.'],
};

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';
