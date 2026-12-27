// What each guest's attack and special are called, and what they do, as the
// character select and the HUD say it (no three.js). Funny, and you can still tell what it does (the
// Groom, Dec 27: “drink”, not “skull”, but keep the comedy). The plain word's on the button. The numbers come from the
// rules, so they can't fall out of step. The words on the phone's button and
// beside the meter are `roles` in party.js; what Grace says is START2 in grace.js.
import { charge } from './party.js';
import { FIZZ, FURY, specialStats } from './combat.js';

const most = (id) => Math.round(specialStats(id).duration); // (s, with the meter full)
const bottle = (id, name, does) => [name, does,
  'Pop Goes the Bubbly', `Blasts back everything in front of you. Go past ${charge(id).max} bubbles and it blows up in your hand: ${FIZZ.replaceTime} seconds with no bottle.`];

// [attack, what it does, special, what it does]. Keep each to about 130 letters: phones are small.
// They're for the whole game, so nothing that's only in one level (the cart, the acid)
export const ABILITIES = {
  groom: bottle('groom', 'Bottle Service', 'Serve whoever’s in front of you a bottle, thick end first.'),
  bestman: bottle('bestman', 'A Toast to Your Face', 'Raise a bottle to whoever’s in front of you. Then bring it down.'),
  manager: ['Bounced Cheque', 'Shoves a crowd back, but barely hurts them. A heavy stuns them too, like the bill did him.',
    'Covered by Dad', `He’s paid for everything else. Nothing can hurt you, or anyone near you, for up to ${most('manager')} seconds.`],
  crasher: ['BYO Bottle', 'Wasn’t invited, brought his own. Hit whoever’s in front of you with it.',
    'Explosive Round', 'Drinks are on them. Throw a beer and it blows up everything near where it lands. Look up to throw it further.'],
  photo: ['Say Cheese', 'Shoot a ring of light. It hits one enemy, even a long way off. Nobody blinks.',
    'Caught on Film', `Throw a roll at their feet. It holds and hurts everything near it for up to ${most('photo')} seconds. No retakes.`],
  caterer: ['Sauce Boss', 'Hit whoever’s in front of you with the sauce. Bottle included.',
    'Keen as Mustard', 'Squirts everything close in front of you. It hurts, and it can make one of them change sides and fight for you.'],
  dj: ['Mic Check, One Two', 'One: the microphone. Two: whoever’s in front of you.',
    'Drop the Bass', 'Hurts everything around you and knocks it back, behind you too. No requests.'],
  maid: ['Bouquet Bash', 'Hit whoever’s in front of you with the flowers. She’s caught enough of them.',
    'Get Well Bouquet', 'Throw it to heal everyone near where it lands. Enemies stop to fight over it. Look up to throw it further.'],
  flower: ['Oops-a-Daisy', 'Throw a flower. It hits one enemy, even a long way off. Completely by accident.',
    'Bloomin’ Better', 'A faceful of petals heals you and everyone around you, and blows enemies back.'],
  // (he's Frodo: the Groom, Dec 27)
  ring: ['Sting Operation', 'Slash whoever’s in front of you. The sword’s glowing blue, which is never good news.',
    'Hobbit of Vanishing', `One ring to hide you, and only you, for up to ${most('ring')} seconds. Enemies lose you, so go and get somebody up.`],
  bartender: ['Corked', 'Hit whoever’s in front of you with the wine. The biggest hotdogs sometimes tip in health.',
    'Drink on the Job', 'Heals you. The drunker you get, the faster you swing and the worse you see.'],
  ex: ['Claws Out', 'Scratch whoever’s in front of you. The more you’re hurt, the faster you go. She’s been hurt before.',
    'Frosty Reception', 'Scream, and everything in front of you freezes and gets hurt. She’s fine. Honestly.'],
  mother: ['Handbags at Dawn', 'Hit whoever’s in front of you with the handbag. Nobody knows what’s in it.',
    'Mother of All Rages', `She’s not angry, she’s disappointed. For up to ${most('mother')} seconds you run faster and hit ${FURY.hit === 2 ? 'twice' : FURY.hit + ' times'} as hard.`],
};
export const specialName = (role) => ABILITIES[role]?.[2] ?? 'Special';
// It's charged: what to press, and what it does
export const readyText = (role, touch) => `${touch ? 'Ready' : 'Press R'} · ${specialName(role)}`;

// Over the special on the character select: a light hit on one enemy charges it by one
export const chargeText = (id) => {
  const { min, max } = charge(id);
  return `Special · ${min} hits, full at ${max}`;
};

// Pressed too soon: why it didn't go off (c: their combat state, as the snapshot has it)
export function notYet(c) {
  if (c?.cloak > 0) return 'You’re still hidden';
  if (c?.rage > 0) return 'You’re already furious';
  const left = Math.max(1, charge(c?.role).min - (c?.fizz ?? 0));
  return `${left} more hit${left === 1 ? '' : 's'} first`; // (it's in huge letters: keep it short)
}

// Beside the meter: what it's full of, or what to press. `words`: roles[c.role]
export function meterText(c, [meter, button], ready, danger, touch) {
  if (c.sw) return `New bottle in ${Math.ceil(c.sw / 1000)}s`;
  if (c.cloak > 0) return 'Hidden ' + c.cloak.toFixed(1) + 's';
  if (c.rage > 0) return 'Furious ' + c.rage.toFixed(1) + 's';
  if (danger) return touch ? 'Pop now!' : 'R · Pop now!';
  const now = ready && !touch ? 'R · ' + button : meter;
  return c.drinks > 0 ? ['', 'Tipsy', 'Buzzed', 'Drunk', 'Wasted'][Math.ceil(c.drinks)] + ' · ' + now : now;
}
