// Shared by the host sim, remote avatars and HUD. The groom flag still identifies the actual groom for seating.
// Temporary roster slot shared by solo and both co-op transports.
export const PLAYTEST = true;
export const guestRole = (id) => id === 'playtest' ? 'groom' : id;
// Maximum HP and base walking speed in metres per second.
export const profiles = {
  maid: [120, 5.2], flower: [115, 5.5], ring: [95, 5], bartender: [140, 4.8], ex: [110, 5.4],
};
export const roles = {
  maid: ['Blooms', 'Toss'], flower: ['Petals', 'Burst'], ring: ['Magic', 'Hide'],
  bartender: ['Wine', 'Skull'], ex: ['Tears', 'Scream'],
  groom: ['Bubbles', 'Pop'],
  bestman: ['Bubbles', 'Pop'],
  manager: ['Glare', 'Glare'],
  crasher: ['Beer', 'Throw'],
  photo: ['Film', 'Trap'],
  dj: ['Bass', 'Drop'],
  caterer: ['Mustard', 'Squirt'],
};
export const champagne = (id) => id === 'bestman' || id === 'groom';
export const throws = (id) => id === 'maid' || id === 'photo' || id === 'crasher';
export const flight = 0.55;
