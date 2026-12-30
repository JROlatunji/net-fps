// A pretend party, for finding out how a change of rules goes down with people (the Groom, Dec 25: “more realistic bots”). They're the bots' own mind and hands (js/guest.js,
// js/human.js), exactly as you'd meet them in the game, so whatever they can or can't do here is what they can or can't do there. The only difference is that the game doesn't
// know they're bots: they get none of the help it gives one. A guess at people, though: nobody's been measured. scripts/try-bride.mjs plays them.
import { BotTeam } from '../js/bot.js';

// How good they are at it, 0 (never played one) to 1 (plays all the time)
export const PARTIES = {
  new: () => [0.1, 0.25, 0.15, 0.3, 0.2, 0.1, 0.3, 0.2],
  mixed: () => [0.55, 0.3, 0.8, 0.15, 0.6, 0.4, 0.9, 0.25],
  good: () => [0.85, 0.9, 0.8, 0.95, 0.85, 0.8, 0.9, 0.95],
};

export class Party extends BotTeam {
  // cast: who they are; skills: how good each of them is; talk: how well they talk to each other, 0 to 1
  constructor(world, cast, skills, talk = 0.85) {
    const roster = {};
    super({ world, observer: true, isHost: true, myId: null, roster: () => roster });
    this.minds.talk = talk;
    cast.forEach((char, k) => {
      const id = this.add(char);
      const p = world.players.get(id);
      p.bot = false;
      p.guest.skill = skills[k];
      this.bots.get(id).human.quick = 0.8 + 0.4 * skills[k];
    });
  }
  get full() { return false; } // (as many as you like)
}
