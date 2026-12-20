// Shared by the host sim, remote avatars and HUD. The groom flag still identifies the actual groom for seating.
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

export const descriptions = {
  groom: 'Bottle smash → Champagne Pop',
  bestman: 'Bottle smash → Champagne Pop',
  manager: 'Shield shove → Disapproving Glare freezes enemies',
  crasher: 'Bottle swing → Beer grenade',
  photo: 'Light rings → Film reel trap',
  dj: 'Microphone swing → Bass Drop in all directions',
  caterer: 'Tomato bottle strike → Mustard squirt',
};
