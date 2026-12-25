// Shared by the host sim, remote avatars and HUD. The groom flag still identifies the actual groom for seating.
// Temporary roster slot shared by solo and both co-op transports.
export const PLAYTEST = true;
export const guestRole = (id) => id === 'playtest' ? 'groom' : id;
// The wedding party characters (cast.js PLAYER_IDS), as the menus name them
export const CHARACTERS = [
  ['groom', 'Jamal the Groom'],
  ['bestman', 'Best Man'],
  ['manager', 'Father of the Bride'],
  ['crasher', 'Wedding Crasher'],
  ['photo', 'Photographer'],
  ['caterer', 'Caterer'],
  ['dj', 'Wedding DJ'],
  ['maid', 'Maid of Honour'],
  ['flower', 'Flower Girl'],
  ['ring', 'Ring Bearer'],
  ['bartender', 'Bartender'],
  ['ex', 'Ex-Girlfriend'],
  ['mother', 'Mother of the Groom'],
  ...(PLAYTEST ? [['playtest', 'Playtest Groom']] : []),
];
export const guestName = (id) => CHARACTERS.find(([c]) => c === guestRole(id))?.[1] ?? 'Player';
// Nobody plays someone who's taken (the Groom, Dec 22: "there can't be two
// grooms or two flower girls"): who a player asking for `want` gets. `taken`:
// the characters the others have. The groom only goes to someone who didn't ask
// when he's the last one left. With more players than characters, the extras
// double up on whoever's least doubled, never on the groom.
export function freeGuest(want, taken) {
  const count = new Map();
  for (const id of taken) count.set(guestRole(id), (count.get(guestRole(id)) ?? 0) + 1);
  if (!count.has(guestRole(want))) return want;
  const ids = CHARACTERS.map(([id]) => id).filter((id) => id !== 'groom' && id !== 'playtest');
  const free = ids.find((id) => !count.has(id));
  if (free) return free;
  if (!count.has('groom')) return 'groom';
  return ids.sort((a, b) => count.get(a) - count.get(b))[0];
}
// Maximum HP and base walking speed in metres per second.
export const profiles = {
  maid: [120, 5.2], flower: [115, 5.5], ring: [95, 5], bartender: [140, 4.8], ex: [110, 5.4], mother: [135, 4.9],
};
export const roles = {
  maid: ['Blooms', 'Toss'], flower: ['Petals', 'Burst'], ring: ['Magic', 'Hide'],
  bartender: ['Wine', 'Skull'], ex: ['Tears', 'Scream'],
  groom: ['Bubbles', 'Pop'],
  bestman: ['Bubbles', 'Pop'],
  manager: ['Cover', 'Shield'],
  crasher: ['Beer', 'Throw'],
  photo: ['Film', 'Trap'],
  dj: ['Bass', 'Drop'],
  caterer: ['Mustard', 'Squirt'],
  mother: ['Temper', 'Snap'],
};
// Charge a special takes: [least it goes off at, most it holds]. The quick, single-target
// ones fill slowly, so they need less; the ones that clear a street need more.
// (Rebalanced Dec 22 from 3 to 10 for everybody; numbers NOT approved.)
const CHARGE = {
  groom: [3, 10], bestman: [3, 8], manager: [5, 10], crasher: [5, 10], photo: [3, 7], caterer: [3, 8],
  dj: [5, 12], maid: [3, 6], flower: [3, 6], ring: [4, 7], bartender: [3, 6], ex: [4, 9], mother: [5, 10],
};
export const charge = (id) => {
  const [min, max] = CHARGE[guestRole(id)] ?? CHARGE.groom;
  return { min, max };
};
export const DRUNK = 0.25; // faster the Bartender swings, a drink (up to four)
export const champagne = (id) => id === 'bestman' || id === 'groom';
export const throws = (id) => id === 'maid' || id === 'photo' || id === 'crasher';
export const flight = 0.55;
