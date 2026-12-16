// Grace's lines for Level 1, shown as subtitles (no voice yet). All DRAFT:
// written by Claude for the Groom and Grace to rewrite. The director
// (director.js) fires them by id; the HUD shows the text. Any line with
// "hotdog" in it is a sip (drinks.js), so the words matter.

export const DRAFT = true;

export const LINES = {
  // the apartment, before the intro
  start1: ['Grace', 'Moving day! Have a go on the boxes before they go in the van. Click to swing, hold it for a big one.'],
  start2: ['Grace', 'Right click blocks. Block and click shoves. The cooler is for practice sips only.'],
  start3: ['Grace', 'Stand in the yellow circle when you\'re ready.'],
  // the intro
  intro1: ['Grace', 'Babe. Look out the window.'],
  intro2: ['Grace', 'The whole city is crawling with hotdogs. Actual hotdogs. With legs.'],
  intro3: ['Grace', 'The news says it started on Liberty Island. Some guy with a chili pot. They\'re calling him the Chili Dogfather.'],
  intro4: ['Grace', 'There\'s a cart guy on Canal Street who says he can cook a cure. Get him to the ferry.'],
  intro5: ['Grace', 'The wedding is in a week. I am not getting married in a city full of franks.'],
  intro6: ['Grace', 'And don\'t open the box with my name on it. Til death do us part, remember?'],
  // the walk-up
  walk1: ['Grace', 'They\'re in the lobby. Go up, not down. The fire escape is off the roof, out the front.'],
  walk2: ['Grace', 'Good. Now down the ladder and onto the street.'],
  // the block
  block1: ['Grace', 'Those barriers were never going to hold. The power\'s out on the whole block.'],
  block2: ['Grace', 'The breaker is in the bodega basement. Get the lights back on.'],
  jay: ['Cabbie', 'JAYWALKER!'],
  breaker1: ['Grace', 'Keep holding it. Every hotdog in Chinatown heard that.'],
  breaker2: ['Grace', 'Lights on! The Empire State has gone mustard and ketchup. Romantic.'],
  // Canal St
  canal1: ['Grace', 'That\'s the cart guy. Stay close and he keeps rolling. Leave him and he stops.'],
  canal2: ['Grace', 'Mustard on the rooftops. When you see a laser, block it or get behind something.'],
  canal3: ['Grace', 'They\'re eating the cart!'],
  canalFail: ['Grace', 'You let them eat the cart. Again, from the top.'],
  canal4: ['Grace', 'He made it to the lift. Down to the subway.'],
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

// The intro: [seconds in, line id]. It lasts INTRO_T s unless skipped.
export const INTRO = [
  [1.5, 'intro1'],
  [5, 'intro2'],
  [10, 'intro3'],
  [16, 'intro4'],
  [21, 'intro5'],
  [25, 'intro6'],
];
export const INTRO_T = 30;

// Does this line make everyone sip? (Grace says "hotdog")
export const saysHotdog = (id) => /hotdog/i.test(LINES[id]?.[1] ?? '') && LINES[id]?.[0] === 'Grace';
