# Level 2 · The Lab / Quarantine

S1 is Intern. S2 comprises TopHat, Veil, BowTie, Flowers, PartyHat and Balloons. The design brief calls for six arms on all seven characters. Each has three pairs of arms, six digits per hand, two split skull plates, a separate eye and a shared 69-joint layout. Every character has one skinned mesh, one material and an embedded 128 × 128 PNG.

## Using the files

Import the GLB at unit scale in metres. Forward is +Z in glTF and up is +Y. The Blender sources face −Y with +Z up. The Intern is 2 m in its neutral stance. Use animated bounds for the headwear, grab and balloon strings. The hats, bow and veil are mesh geometry. Flowers use cutout textures around a crown. The six silver balloons use crossed cutout planes on a wrist-following joint to keep the horde inexpensive. Respect alpha testing at 0.5 on Flowers and Balloons. Keep double-sided rendering, flat normals and nearest filtering. The laboratory coat, metal staples and small teeth use painted details.

## Motion at 24 fps

All clips are in place. Drive movement, damage and targeting in the game.

| Clip | Blender frames | Playback |
| --- | --- | --- |
| Idle | 1–49 | Loop, 2 seconds |
| Walk | 1–27 | Loop at 1.2 m/s |
| Run | 1–13 | Loop at 5.5 m/s |
| Grab | 1–25 | Play once, contact at frame 12 or 0.458 s |
| Hit | 1–13 | Play once, 0.5 seconds |
| Death | 1–37 | Play once, hold the final pose |

The shared combat reference is 100 HP and 8 damage per successful grab. Resolve one hit per grab even if several hands overlap. Hand names begin with High, Middle and Low and end in .L or .R. Petal.L and Petal.R open the skull. Eye is available for runtime look targeting.

In Blender 4.3, enable overlays for the armature, select it and enter Pose Mode. Switch actions in the Action Editor and set the playback end from the table. The GLB clips start at zero. Blender's pose markers stay in the source.

## Rebuild

In a fresh folder with the Source directory, use Blender 4.3, Python 3 with Pillow, and Bash. Run bash Source/generate.sh from the package root. This regenerates GLB, Blender and Textures and will replace edits in those folders. The source is optional for engine import.
