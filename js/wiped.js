// What the black screen says after a team wipe (switchoff.js), by where you were and what did it. The Groom, Dec 25: one of its own for
// every part of the game, “such as ‘No Quenches Please’”. So they're all what a wedding's little printed cards say, with something badly
// wrong: polite, short, and about what's just happened to you. The quench one's his; the rest are Claude's.

import { HEAP } from './names.js';
import { ACTS as BRIDE_ACTS } from './bride.js';
import { PRACTICE } from './level2.js';
import { ACTS as WARD_ACTS } from './ward.js';

export const CARDS = {
  // level 1
  block: 'Cake Will Be Served Without You',
  franken: `Please Do Not Feed the ${HEAP}`,
  // (its later sections, which nothing leads on to for now)
  breaker: 'Please Do Not Touch the Lights',
  canal: 'Please Use the Crosswalk',
  subway: 'Stand Clear of the Closing Buns',
  hold: 'Please Wait for the Next Train',
  train: 'This Train Is Out of Service',
  ferry: 'No Swimming Before the Ceremony',
  island: 'The Island Is Closed for a Private Event',
  boss: 'The Father Does Not Give His Blessing',
  regroup: 'Please Find Your Seats', // (between them)
  // level 2
  lab: 'Latecomers Will Not Be Seated',
  rehearsal: 'This Was Only the Rehearsal',
  office: 'Please Do Not Disturb the Interns',
  maze: 'Please Stay With Your Party',
  stores: 'All Costumes Must Be Returned',
  pit: 'Please Observe the Dress Code', // (the wrong costume: the floor opened)
  chem: 'Please Drink Responsibly',
  bride: 'Please Remain Seated',
  quench: 'No Quenches Please',
  // level 3 (only its opening, so far)
  space: 'Please Return Your Helmets',
  decks: 'Please Kneel for the Ceremony',
  // level 4's start
  descent: 'Parliament Has Been Dissolved',
  beehive: 'Parliament Has Been Dissolved',
  fluxed: 'All Guests Have Now Been Fluxed On', // (all of you)
};
const SAME = { start: 'block', walkup: 'block', intro: 'block', stroll: 'block', spill: 'block' };

// Which of them. d: the director, as it's sent (director.js packDirector)
export function cardOf(d) {
  if (d?.st === 'bride') return BRIDE_ACTS[d.br?.a] === 'ray' ? (d.br.al ? 'fluxed' : 'quench') : 'bride';
  if (d?.st === 'ward' && d.q) {
    const act = WARD_ACTS[d.q.t];
    return act === 'pit' ? 'pit' : d.q.r === PRACTICE ? 'rehearsal' : !d.q.r ? 'office' : act === 'walk' ? 'maze' : 'stores';
  }
  return SAME[d?.st] ?? d?.st;
}

// [the card, and why, if the magnet's quenched: it isn't plain to see]
export function wiped(d, many) {
  const card = cardOf(d);
  const why = !['quench', 'fluxed'].includes(card) ? '' : d.br.al ? 'There was nobody left who hadn’t been fluxed on' : d.br.tw ? 'Somebody got fluxed on twice' : d.br.lt ? 'Nobody got Dr Quench out of the pump in time' : 'Nobody let go';
  return [CARDS[card] ?? (many ? 'You all died' : 'You died'), why];
}
