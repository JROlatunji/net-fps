# Til Death Do Us Part-y

**A co-op horde game for a bachelor party, vibe coded by [Jamal Olatunji](https://github.com/JROlatunji) with Claude Opus.** Up to 16 wedding guests push a wedding cake across New York while every hotdog in the city tries to eat it. It looks like a PlayStation 1 game and runs in a browser, on laptops and phones.

This is a personal project, made for laughs: key moments from my life, retold as badly as possible for my friends. None of it is meant to be taken seriously.

### [▶ Play it](https://jrolatunji.github.io/net-fps/)

![The title screen: hotdogs with teeth wandering down Broadway at night](docs/images/game/title.jpg)

## What happens

| | |
|---|---|
| ![Pushing the cake cart past the shops with hotdogs closing in](docs/images/game/cake.jpg) | ![Shub-Dogoth rising out of a pool of acid, with the Statue of Liberty behind](docs/images/game/shub-dogoth.jpg) |
| **Push the cake.** Whoever's pushing can't fight, so everyone else covers them. The streets are different every game. | **Beat Shub-Dogoth.** It ate the cake. Lure hotdogs through mustard and into its mouth, and hit it while it's being sick. |
| ![The cake flying over the Statue of Liberty and the Empire State Building](docs/images/game/orbit.jpg) | ![A subway platform with a sign to the launch pad](docs/images/game/subway.jpg) |
| **Lose the cake to space.** One last burp puts it in orbit. | **Take the subway to the launch pad.** The scorecard on the way decides who drinks. |

Next is [Level 2](docs/level-2.md): a wrecked laboratory, a mad scientist who wasn't invited to the wedding, and the one he's holding instead.

## The guests

![The twelve characters](docs/images/game/guests.jpg)

Twelve characters, each with their own weapon and special move. No two players get the same one until they run out. Bots fill in if you're short of friends.

## Playing together

1. One person opens the game and picks **Play → Co-op → Host a game**. On a TV, pick **Host as observer** and it films the action for the room.
2. Everyone else types in the room code.

| | Laptop | Phone (held sideways) |
|---|---|---|
| Move, look | WASD, mouse | Left thumb, right thumb |
| Attack | Click, or hold for a big one | **Attack** |
| Special move | R | The button named after it |
| Push the cart, revive | E | The button that appears |

There's no game server: everyone's browser connects straight to the host's.

## Working on it

```sh
npm install
npm run build    # writes the site to dist/
npm start        # rebuilds as you edit; needs mkcert, for https on localhost
```

| | |
|---|---|
| [HANDOFF.md](HANDOFF.md) | Where things stand and what's next: start here |
| [PROGRESS.md](PROGRESS.md) | What's built, and which file does what |
| [DESIGN.md](DESIGN.md) | How it's built, and the design |
| `scripts/test-*.mjs` | The tests: run one with `node` |
| `scripts/release/ship.sh` | Checks it in a browser and publishes it |

## Credits

**[Jamal Olatunji](https://github.com/JROlatunji)** created the game, wrote the story, designed the gameplay and composed the music. He’s also the groom.

Jamal developed the game with [OpenAI Codex](https://openai.com/codex/) and Claude Opus in [Claude Code](https://claude.com/claude-code). He used Codex for gameplay programming, the user interface, the New York level, and 3D modelling, rigging and animation across Levels 1 and 2. That work includes the playable characters, first-person weapons and [Level 2 enemies](models/level-2/).

It started from [net-fps](https://github.com/ai-2070/net-fps), an open-source browser shooter, and uses [three.js](https://threejs.org/). Its README covers the original netcode.

The code is [MIT](LICENSE). The music and Grace's voice aren't covered by that. Sound credits are in [audio/CREDITS.txt](audio/CREDITS.txt).
