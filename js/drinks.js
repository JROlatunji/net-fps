// Drink calls (no three.js): the sim calls drink() when a rule says someone
// drinks, it's tallied per player and goes out as a `drink` event, and the
// HUD shows the banner. The solo rules, approved by the Groom (PROGRESS.md):
//   you go down: a shot (you're the Groom)
//   an objective fails, you're grabbed or pinned, Grace says "hotdog": a sip
//   the boss's signature attack (the torch throw) lands: a shot
//   a Cheers break after each objective: everyone drinks

// Off for now (the Groom, Dec 20): sips, shots, the Cheers break's drink, the
// HUD tally and the sips a fast detour earns are all switched off until the
// main loop is settled. Set DRINKING back to true to restore every one of them.
// (The Bartender's Skull the Bottle and its wine sway, and Liquid Courage, are
// combat and stay on either way.)
export const DRINKING = false;

export const WHY = {
  down: 'You went down',
  fail: 'The objective failed',
  lasso: 'Lassoed',
  pin: 'Pinned by a Wiener Dog',
  hotdog: 'Grace said "hotdog"',
  torch: 'Hit by the Don',
  cheers: 'Cheers!',
};

export function createDrinks() {
  return new Map(); // player id → { sips, shots }
}

// who: a player id, or null for everyone in the world
export function drink(world, who, kind, why) {
  if (!DRINKING) return;
  const ids = who == null ? [...world.players.keys()] : [who];
  for (const id of ids) {
    let d = world.drinks.get(id);
    if (!d) world.drinks.set(id, (d = { sips: 0, shots: 0 }));
    if (kind === 'shot') d.shots++;
    else d.sips++;
  }
  world.events.push({ k: 'drink', p: who ?? '*', kind, why });
}

export function packDrinks(world) {
  const out = {};
  for (const [id, d] of world.drinks) out[id] = [d.sips, d.shots];
  return out;
}
