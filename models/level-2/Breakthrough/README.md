# The Breakthrough

Level 2 · S3 · Chemistry lab · Walking bomb · 100 HP · 4 m/s

![Idle, Walk, Swell and Burst rendered from the GLB](Preview.png)

[Watch the six-second idle loop from two angles](Idle.mp4)

Use [Breakthrough.glb](../Breakthrough.glb) for the game and [Breakthrough.blend](../Breakthrough.blend) for editing. The rest pose stands 1.90 m tall. The GLB faces +Z with +Y up. It has 1,598 triangles, one skinned mesh, 47 joints and a single opaque material. The packed [128 × 128 atlas](Breakthrough.png) uses nearest filtering. Painted highlights suggest light under the skin. No transparency sorting or bloom is required.

## Animation cues

Clips run in place at 24 fps. Move the actor in game code.

| Clip | Seconds | Playback |
| --- | ---: | --- |
| Idle | 6.000 | Loop the overlapping face and hand movements |
| Walk | 0.667 | Loop the staggering approach |
| Swell | 1.250 | Play once to inflate the abdomen and spread the arms |
| Burst | 1.167 | Start from full inflation, play once and hold the fallen pose |

At 0.25 s in Burst, trigger the release once as playback crosses the cue. This corresponds to the Release marker on frame 7 in Blender. The marker is an authoring aid. Use elapsed clip time in the game. The emerging hands are part of the mesh. Spawning enemies and applying damage are the game's responsibility.

## Skin and rig

The close-up mesh exceeds the checker’s 700-triangle target. For lower detail use the [678-triangle GLB](Lite/Breakthrough.glb) or [lighter Blender file](Lite/Breakthrough.blend). Both exports have identical joint names and animation timings. Choose one per instance.

The face and ten trapped hands deform the abdominal surface. Each Palm joint drives a push and each Digits joint moves its group of fingers. Their timing overlaps across the front, flanks and back. Mask, Brow and Jaw drive the screaming face. Keep the two Mask halves together until Flap opens the seam during Burst. Escape brings the hands out through the opening. Preserve translation channels and the scale tracks on Gut and Escape.

## Rebuild

Run in a scratch copy of this folder with Python 3, Pillow and Blender 4.3.2. These commands overwrite generated files. Run pack.py once per fresh export. After verification, copy the detailed GLB and blend up one directory.

```sh
python3 atlas.py
blender -b -t 4 --python-exit-code 1 -P build.py
python3 pack.py Breakthrough.glb
mkdir -p Lite
cp Breakthrough.png Lite/
(
  cd Lite
  blender -b -t 4 --python-exit-code 1 -P ../build.py -- --lite
  python3 ../pack.py Breakthrough.glb
)
python3 verify.py
```
