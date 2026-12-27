// What each guest's attack and special are called, and what they do, as the
// character select and the HUD say it (no three.js). The numbers come from the
// rules, so they can't fall out of step. The words on the phone's button and
// beside the meter are `roles` in party.js; what Grace says is START2 in grace.js.
import { charge } from './party.js';
import { FIZZ, FURY, specialStats } from './combat.js';

const most = (id) => Math.round(specialStats(id).duration); // (s, with the meter full)
const bottle = (id) => ['Bottle Smash', 'Hit whoever’s in front of you with the bottle.',
  'Champagne Pop', `Blasts back everything in front of you. Go past ${charge(id).max} bubbles and the bottle blows up: ${FIZZ.replaceTime} seconds with no weapon.`];

// [attack, what it does, special, what it does]. Keep each to about 130 letters: phones are small
export const ABILITIES = {
  groom: bottle('groom'),
  bestman: bottle('bestman'),
  manager: ['Bounced Cheque', 'Shoves a crowd back without hurting it much. A heavy stuns them too.',
    'Fully Covered', `Nothing can hurt you, or anyone near you, for up to ${most('manager')} seconds.`],
  crasher: ['BYO Bottle', 'Hit whoever’s in front of you with your beer.',
    'Beer Grenade', 'Blows up everything near where it lands. Look up to throw it further.'],
  photo: ['Flash Photography', 'Shoot a ring of light. It hits one enemy, even a long way off.',
    'Film Trap', `Throw a roll of film at their feet. It holds everything near it for up to ${most('photo')} seconds, and hurts.`],
  caterer: ['Sauce Boss', 'Hit whoever’s in front of you with a bottle of sauce.',
    'Mustard Squirt', 'Hurts everything close in front of you. The toughest one it can turn fights for you, and acid turns to mustard.'],
  dj: ['Mic Check', 'Hit whoever’s in front of you with the microphone.',
    'Bass Drop', 'Hurts everything around you, behind you too, and knocks it back.'],
  maid: ['Bouquet Bash', 'Hit whoever’s in front of you with the flowers.',
    'Bouquet Toss', 'Heals everyone near where it lands, and enemies stop to scramble for it. Look up to throw it further.'],
  flower: ['Oops-a-Daisy', 'Throw a flower. It hits one enemy, even a long way off.',
    'Petal Burst', 'Heals you and everyone around you, and blows enemies back.'],
  ring: ['Something Sharp', 'Slash whoever’s in front of you with your sword.',
    'Ring of Invisibility', `Hides you, and only you, for up to ${most('ring')} seconds. You can still get people up and push the cart.`],
  bartender: ['Bottle Shock', 'Hit whoever’s in front of you with the wine. With you here, Bruisers and Corn Dogs can drop health.',
    'Skull the Bottle', 'Drink it to heal yourself. The drunker you get, the faster you swing and the worse you see.'],
  ex: ['Claws Out', 'Scratch whoever’s in front of you. The more you’re hurt, the faster you go.',
    'Speak Now', 'Scream. It freezes and hurts everything in front of you.'],
  mother: ['Handbags at Dawn', 'Hit whoever’s in front of you with your handbag.',
    'The Last Straw', `Lose your temper. For up to ${most('mother')} seconds you run faster and hit ${FURY.hit === 2 ? 'twice' : FURY.hit + ' times'} as hard.`],
};
export const specialName = (role) => ABILITIES[role]?.[2] ?? 'Special';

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
  if (danger) return touch ? 'Pop now!' : 'R · Pop now!';
  const now = ready && !touch ? 'R · ' + button : meter;
  return c.drinks > 0 ? ['', 'Tipsy', 'Buzzed', 'Drunk', 'Wasted'][Math.ceil(c.drinks)] + ' · ' + now : now;
}
