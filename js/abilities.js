// What each guest's attack and special are called, and what they do, as the
// character select and the HUD say it (no three.js). Plain words that say what it does (the Groom,
// Dec 27: “drink”, not “skull”), and no puns. The numbers come from the
// rules, so they can't fall out of step. The words on the phone's button and
// beside the meter are `roles` in party.js; what Grace says is START2 in grace.js.
import { charge } from './party.js';
import { FIZZ, FURY, specialStats } from './combat.js';

const most = (id) => Math.round(specialStats(id).duration); // (s, with the meter full)
const bottle = (id) => ['Bottle Swing', 'Hit whoever’s in front of you with the bottle.',
  'Pop the Champagne', `Blasts back everything in front of you. Go past ${charge(id).max} bubbles and the bottle blows up: ${FIZZ.replaceTime} seconds with no weapon.`];

// [attack, what it does, special, what it does]. Keep each to about 130 letters: phones are small
export const ABILITIES = {
  groom: bottle('groom'),
  bestman: bottle('bestman'),
  manager: ['Cheque Shove', 'Shoves a crowd back without hurting it much. A heavy stuns them too.',
    'Shield Everyone', `Nothing can hurt you, or anyone near you, for up to ${most('manager')} seconds.`],
  crasher: ['Beer Bottle Swing', 'Hit whoever’s in front of you with your beer.',
    'Beer Bomb', 'Throw a beer. It blows up everything near where it lands. Look up to throw it further.'],
  photo: ['Camera Flash', 'Shoot a ring of light. It hits one enemy, even a long way off.',
    'Film Trap', `Throw a roll of film at their feet. It holds everything near it for up to ${most('photo')} seconds, and hurts.`],
  caterer: ['Sauce Bottle Swing', 'Hit whoever’s in front of you with a bottle of sauce.',
    'Mustard Squirt', 'Hurts everything close in front of you. The toughest one it can turn fights for you, and acid turns to mustard.'],
  dj: ['Microphone Swing', 'Hit whoever’s in front of you with the microphone.',
    'Bass Drop', 'Hurts everything around you, behind you too, and knocks it back.'],
  maid: ['Bouquet Swing', 'Hit whoever’s in front of you with the flowers.',
    'Healing Bouquet', 'Throw it to heal everyone near where it lands. Enemies stop to scramble for it. Look up to throw it further.'],
  flower: ['Flower Throw', 'Throw a flower. It hits one enemy, even a long way off.',
    'Healing Petals', 'Heals you and everyone around you, and blows enemies back.'],
  ring: ['Sword Slash', 'Slash whoever’s in front of you with your sword.',
    'Turn Invisible', `Hides you, and only you, for up to ${most('ring')} seconds. You can still get people up and push the cart.`],
  bartender: ['Wine Bottle Swing', 'Hit whoever’s in front of you with the wine. With you here, Bruisers and Corn Dogs can drop health.',
    'Drink the Wine', 'Heals you. The drunker you get, the faster you swing and the worse you see.'],
  ex: ['Nail Scratch', 'Scratch whoever’s in front of you. The more you’re hurt, the faster you go.',
    'Freezing Scream', 'Freezes and hurts everything in front of you.'],
  mother: ['Handbag Swing', 'Hit whoever’s in front of you with your handbag.',
    'Lose Your Temper', `For up to ${most('mother')} seconds you run faster and hit ${FURY.hit === 2 ? 'twice' : FURY.hit + ' times'} as hard.`],
};
export const specialName = (role) => ABILITIES[role]?.[2] ?? 'Special';
// It's charged: what to press, and what it does (so a special's name is best as something you do)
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
