# The Control Group

Level 2 · Operating theatre · Pouncer · 80 HP · 8 m/s · 5 damage per second while pinning

![Game mesh above and detailed mesh below, showing front, profile, leap and pin](Preview.png)

[Watch both versions in motion](ControlGroup.mp4)

| Version | Triangles | Joints | Secondary heads | Tails | Files |
| --- | ---: | ---: | ---: | ---: | --- |
| Game | 420 | 58 | 10 | 5 | [GLB](../ControlGroup.glb) · [Blender](../ControlGroup.blend) |
| Close-up | 2,036 | 109 | 16 | 8 | [GLB](Detailed/ControlGroup.glb) · [Blender](Detailed/ControlGroup.blend) |

Use the top-level game version for the pouncer. The optional close-up version exceeds the runtime budget and adds tubular tails, more rats, claws and steel ear tags. Each version has its own skeleton and embedded clips. Both stand 0.90 m tall in the rest pose, face +Z in glTF, and use one skinned mesh with one double-sided material and a packed [128 × 128 texture](ControlGroup.png).

The central Alpha and Jaw joints drive the bite. Rat joints move independently of the main skull. Scrabble joints animate the small limbs between the four supporting legs. Each Whip chain carries a travelling wave down one tail.

## Playback

Clips are sampled at 24 fps. The game controls world movement, the leap arc, collision and damage. Use the timing cues below to coordinate those systems.

| Clip | Duration | Use |
| --- | ---: | --- |
| Idle | 4 s | Loop the breathing, twitching heads and scrabbling limbs |
| Gallop | 10/24 s | Loop while pursuing |
| Leap | 18/24 s | Play once, from crouch through extension to contact |
| Pin | 1 s | Loop on a successful pin, with two bites per cycle |

Blender action markers Takeoff and Contact occur on frames 5 and 16. Their zero-based GLB times are 4/24 s and 15/24 s. Use elapsed time in the game. On a miss, blend back to locomotion. Count pin damage by elapsed time independently of the visual bites.

## Rebuild

Use a scratch copy with Blender 4.3.2, Python 3 and Pillow. The following commands overwrite local exports, pack the timeline and check loop endpoints for both versions.

```sh
sh make.sh
python3 verify.py
```

After checking the output, copy the game GLB and blend one directory up. Keep the optional version under Detailed.
