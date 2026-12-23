# The Breakthrough

Level 2 · S3 · Chemistry lab · Walking bomb · 100 HP · 4 m/s

![Idle, Walk, Swell and Burst rendered from the GLB](Preview.png)

Use [Breakthrough.glb](../Breakthrough.glb) for the game and [Breakthrough.blend](../Breakthrough.blend) for editing. The rest pose stands 1.90 m tall. The GLB faces +Z with +Y up. It has 448 triangles, one skinned mesh, 25 joints and a single opaque material. The packed [128 × 128 atlas](Breakthrough.png) uses nearest filtering. Painted highlights suggest light under the skin. No transparency sorting or bloom is required.

## Animation cues

Clips run in place at 24 fps. Move the actor in game code.

| Clip | Seconds | Playback |
| --- | ---: | --- |
| Idle | 2.000 | Loop the breathing and head roll |
| Walk | 0.667 | Loop the staggering approach |
| Swell | 1.250 | Play once to inflate the abdomen and spread the arms |
| Burst | 1.167 | Start from full inflation, play once and hold the fallen pose |

At 0.25 s in Burst, trigger the release once as playback crosses the cue. This corresponds to the Release marker on frame 7 in Blender. The marker is an authoring aid. Use elapsed clip time in the game. The emerging hands are part of the mesh. Spawning enemies and applying damage are the game's responsibility.

The stomach face is modelled into the skin. Press.L and Press.R drive the brow, eye sockets and nose forward together. Jaw.L and Jaw.R stretch the mouth and drop the chin. Keep their paired translation and rotation tracks in sync until Burst opens the seam. Idle has two small pushes, Walk pulses with the stride, and Swell builds from a short shove to full extension.

Keep the scale tracks on Gut and Escape.L/R. Flap.L/R open the centre seam. The two Escape bones extend the hands through the opening. Reset to Idle before reusing a pooled actor.

## Rebuild

Run from this directory with Python 3, Pillow and Blender 4.3.2. This regenerates the atlas and writes fresh exports here. Copy the verified GLB and blend files up one directory to publish them. Run pack.py once per fresh export.

```sh
python3 atlas.py
blender -b -t 4 --python-exit-code 1 -P build.py
python3 pack.py Breakthrough.glb
```
