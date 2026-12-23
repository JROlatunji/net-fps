# The Second Opinion

Level 2 · Operating theatre · Elite heavy · 400 HP · 3 m/s · Emergency Surgery deals 75 damage

![Game mesh above and close-up mesh below, showing idle, exposed core, walk, slam and collapse](Preview.png)

[Watch the six animations side by side](SecondOpinion.mp4)

| Version | Triangles | Source and export |
| --- | ---: | --- |
| Game | 640 | [GLB](../SecondOpinion.glb) · [Blender](../SecondOpinion.blend) |
| Close-up | 2,424 | [GLB](Detailed/SecondOpinion.glb) · [Blender](Detailed/SecondOpinion.blend) |

Use the top-level GLB in gameplay. The detailed version exceeds the game budget and adds hinge barrels, cable runs, finger loops and shutter slats. Both use a 40-joint skeleton, a single skinned mesh and the same packed [128 × 128 atlas](SecondOpinion.png). The second material lights the cracked operating lamp, core, sparks and syringe. The rest height is 3 m, forward is +Z and up is +Y in glTF.

## Operating theatre

The game owns patient checks, timers, movement and damage. When the tables are occupied, play Operate and transition to Open. Enable the weak point on the Core joint when the shutter clears it. Hold Open for the vulnerability window, ten seconds in the design. Return to Idle or Walk with a short blend to close the shutter. For a failed round, aim the robot at the chosen patient and play Slam. Use Death once and hold the last pose.

| Clip | Duration | Playback |
| --- | ---: | --- |
| Idle | 4 s | Loop the scanning lamp, tool twitches and spark flickers |
| Walk | 0.5 s | Loop diagonal pairs of legs in place |
| Operate | 1.25 s | Lean forward and raise the hinged shutter |
| Open | 2 s | Loop with exposed pulsing core |
| Slam | 1.5 s | Raise tools and drive the saw forward |
| Death | 2 s | Splay the legs, lower the tools and stop the rotor |

Use clip time for events. The Blender markers Exposed and Contact are on frames 26 and 18 respectively. The equivalent GLB times are 25/24 s in Operate and 17/24 s in Slam. The clips are sampled at 24 fps. Preserve the Shutter and Hips translations and the scale tracks on Core, Bulb and the two Arc joints.

## Rebuild

Run in a scratch copy with Blender 4.3.2, Python 3 and Pillow. The commands overwrite local generated assets and check that loop endpoints match.

```sh
sh make.sh
python3 verify.py
```

Place the regenerated game GLB and blend one directory above this folder. The close-up files stay in Detailed.
