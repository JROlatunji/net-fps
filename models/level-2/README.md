# Level 2 models go here

What the game needs from each one. What they look like is in the concept art; what they do is in [the plan](../../docs/level-2.md).

## The Intern and Test Subjects

[View the lineup](Originals/Lineup.png) · [Animation reference](Originals/README.md) · [Clip timings and bounds](Originals/AnimationData.json)

**`Intern.glb` was made again on Dec 25** from the Groom's new concept (four arms, 407 triangles): `Intern/atlas.py` cuts the texture, `Intern/build.py` makes the mesh, the rig and the clips. The accessories still fit. The older six-armed one is kept in [Originals](Originals/).

Its clips, at 24 a second: `Idle`, `Walk`, `Run`, `Crawl`, `Fall` (out of a duct) and `Bound` (strapped to a machine) loop. `Claw` (lands at 0.458 s), `CrawlClaw` (0.5 s), `Land`, `Hit` and `Death` play once.

**`Person1.glb` to `Person4.glb`** are the young people strapped down in the biolab: two women, two men, nobody real. `People/build.py` makes all four, each with a whole Intern folded up inside. `Strapped` loops. `Turning` plays once (4 s): the lower arms come out of the ribs, then the claws, then the head splits. It ends on the Intern's own `Idle`, so the game can swap in a real one. Rebuild the Intern first.

**`Psycho.glb`** is the one that jumps, from the second wave on. `Psycho/build.py` makes it out of the Intern (rebuild that first). `Idle`, `Run`, `Leap`, `Crawl` and `Fall` loop; `Claw` (lands at 0.3 s), `Land`, `Hit` and `Death` play once.

Load `Intern.glb` for the plain horde. To dress one for Quarantine, parent **one** accessory scene to the socket below. The socket supplies the placement. Keep the accessory at local position zero, identity rotation and scale one. Each socket is an unweighted joint on the Intern rig.

| Socket | Files |
|---|---|
| `HeadSocket` | `TopHat.glb`, `Veil.glb`, `FlowerCrown.glb`, `PartyHat.glb` |
| `NeckSocket` | `BowTie.glb` |
| `HandSocket` | `Balloons.glb` (upper left wrist, compensated for wrist rotation) |

Use the GLB material settings, including alpha cutoff 0.5 on the crown and balloons. The rigid accessories add 24 triangles each, or 42 for the balloon bunch. The veil follows the head as a rigid prop in this version.

[Originals](Originals/) preserves the complete, already dressed 420-triangle variants with their own skin weights, including the moving veil. In that folder the flower crown character is named `Flowers`. The original rigs do not need attachments. Use either a dressed model or the modular version above.

To regenerate the accessories from their Blender sources, run these commands from this directory in a working copy. They overwrite the top-level model files, **the new Intern too, so put that one back after**.

```sh
blender -b -t 4 --python-exit-code 1 -P Originals/Source/export-modular.py
for name in Intern TopHat Veil BowTie FlowerCrown PartyHat Balloons; do
  python3 Originals/Source/pack.py "$name.glb"
done
```

## Every model

| | |
|---|---|
| **File** | One `.glb` each, named as below. The `.blend` is welcome next to it |
| **Size** | Real metres, feet at 0, middle of the body at the centre |
| **Facing** | Forwards is +Z in the `.glb` (that's -Y in Blender). Up is +Y |
| **Mesh** | One mesh on one skeleton. One material, plus a second if part of it glows. No more than 4 bones pulling on any point |
| **Texture** | One 128×128 PNG, packed into the file. The bride can have 256×256 |
| **Compression** | None (no Draco, no Meshopt, no KTX2) |
| **Animations** | 24 frames a second, on the spot (the game does the moving), named exactly as below. Loops end on the pose they start on |

**Not animated yet?** Send it anyway, as long as it has a skeleton or is standing in a T-pose.

## The monsters

| File | Height | Triangles, about | Animations: loops | Animations: once |
|---|---|---|---|---|
| `Intern.glb` | 2 m | 400 | `Idle` `Walk` | `Claw` |
| `Breakthrough.glb` | 1.9 m | 450 | `Idle` `Walk` | `Swell` `Burst` |
| `ControlGroup.glb` | 0.9 m | 450 | `Idle` `Gallop` `Pin` | `Leap` |
| `RatMaw.glb` (one of the Control Group with hold of YOU, up against the screen: [RatMaw/build.py](RatMaw/build.py)) | 1.9 m | 3,200 | `Gnaw` `Frenzy` | `Latch` `Off` |
| `PeerReview.glb` | 2.6 m | 400 | `Idle` `Walk` | `Grab` |
| `SecondOpinion.glb` | 3 m | 800 | `Idle` `Walk` `Open` | `Operate` `Slam` `Death` |
| `Bride.glb` (done: [Bride/build.py](Bride/build.py), from the Groom's concept) | 7.3 m | 2,550 | `Idle` `Walk` `Stuck` `Open` | `SitUp` `Sweep` `RingSlam` `Hit` `Death` |
| `DrQuench.glb` (done: made by [DrQuench/build.py](DrQuench/build.py) from the Groom's concept) | 1.8 m | 830 | `Idle` `Phone` `Despair` `Trapped` | `PullLever` |

- **Keep the Intern light.** There can be dozens on screen at once.
- **`Open`** is the robot's chest shutter, or the bride's chest, held open to be hit.
- **`Stuck`** is the bride's ring hand stuck to a table.

## Things

No skeleton needed.

| File | Size | Triangles, about |
|---|---|---|
| `Magnet.glb` (done: [Items/build.py](Items/build.py)) | 12 cm across. It has to fit the bride's finger too | 216, and 1,920 of field lines |
| `PowerSupply.glb` (done: [Items/build.py](Items/build.py)) | 25 cm wide | 256, and 500 of glow |
| `Concoction.glb` | 30 cm tall | 250 |
| `TopHat.glb` `Veil.glb` `BowTie.glb` `FlowerCrown.glb` `PartyHat.glb` `Balloons.glb` | To fit the Intern | 100 each |

**Leave the magnet off the bride's finger and the power supply out of her chest.** They come off her in the fight, so they're separate, and the same two are what players carry. Add an empty bone in each place, called `RingSocket` and `HeartSocket`. The Intern needs `HeadSocket`, `NeckSocket` and `HandSocket` for its clothes.

### Putting them on her

- **The ring:** add `Magnet.glb` to `RingSocket`, turned 90° about X, 4.6 times its size. Its purple field lines are their own object, `Field`.
- **Her heart:** add `PowerSupply.glb` to `HeartSocket`, 3 times its size, and turned to face the way she does (undo the socket's turn in the rest pose).

- **Both glow by themselves:** loop their clip, `Glow`. The magnet's 20 field lines are the real field of a coil that size, traced through the hole and back round, brighter where it's stronger. They swell and shrink (every one has a bone, so copy it with SkeletonUtils, as cast.js does), and the power supply's yellow `Aura` breathes. Hide `Aura` while her chest's shut, or it pokes out.

### Her clips

24 frames a second. `Open`, `Death`: her chest's doors are `Door.L` and `Door.R`, shut in every other clip.

| Clip | What to know |
|---|---|
| `SitUp` | Starts flat on a slab 1.1 m high, her feet towards +Z. A jolt at 0.4 s, sat up by 2.3 s, on her feet at 5 s. Ends in `Idle` |
| `Sweep` | Hits from 0.65 to 1.05 s, from her right to her left, out to about 4 m |
| `RingSlam` | Lands at 0.87 s, her palm on a table 1.1 m high, 3 m ahead and 1.5 m to her right. Goes straight into `Stuck` |
| `Walk` | 2 s a stride. She covers 2.6 m in that |
| `Death` | Starts from `Open`, lands on her front at 2.2 s |

The far ends of her cables hang on their own bone, `Cables`, so they stay on the floor.

## Checking one

```sh
node scripts/check-models.mjs
```

## The Breakthrough

[Model preview, Blender source, animation cues and rebuild instructions](Breakthrough/README.md)

## The Control Group

[Game and close-up models, animation preview, playback cues and rebuild instructions](ControlGroup/README.md)

## The Second Opinion

[Game and close-up models, animation preview, timing cues and rebuild instructions](SecondOpinion/README.md)

## Peer Review

[Game and close-up models, animation preview, grab timing and rebuild instructions](PeerReview/README.md)
