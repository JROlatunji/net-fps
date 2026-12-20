// Shared by the host sim, remote avatars and HUD. The groom flag still identifies the actual groom for seating.
// Temporary roster slot shared by solo and both co-op transports.
export const PLAYTEST = true;
export const guestRole = (id) => id === 'playtest' ? 'groom' : id;
export const roles = {
  groom: ['Bubbles', 'Pop'],
  bestman: ['Bubbles', 'Pop'],
  manager: ['Glare', 'Glare'],
  crasher: ['Beer', 'Throw'],
  photo: ['Film', 'Trap'],
  dj: ['Bass', 'Drop'],
  caterer: ['Mustard', 'Squirt'],
};
export const champagne = (id) => id === 'bestman' || id === 'groom';
export const throws = (id) => id === 'photo' || id === 'crasher';
export const flight = 0.55;
