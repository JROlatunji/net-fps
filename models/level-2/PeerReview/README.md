# Peer Review

Level 2 · High voltage lab · Stalker · 150 HP · 9 m/s in darkness · 20 damage on grab

![Game model above and close-up model below, showing the halo, glide and two stages of the grab](Preview.png)

[Compare both rigs in motion](PeerReview.mp4)

| Version | Triangles | Files |
| --- | ---: | --- |
| Game | 372 | [GLB](../PeerReview.glb) · [Blender](../PeerReview.blend) |
| Close-up | 1,694 | [GLB](Detailed/PeerReview.glb) · [Blender](Detailed/PeerReview.blend) |

Use the game model at runtime. The optional close-up version exceeds the game budget and adds raised eyes, a thicker halo, pleats and solid fingers. Both use 35 joints and a packed [128 × 128 atlas](PeerReview.png). A second material keeps the eyes visible in low light. The models stand 2.60 m tall and face +Z with +Y up in glTF.

## Animation

Clips play in place at 24 fps. Move the actor in game code. The eyes stay open throughout.

| Clip | Duration | Playback |
| --- | ---: | --- |
| Idle | 2 s | Hold perfectly still or loop |
| Walk | 16/24 s | Loop the glide with the hem trailing along the floor |
| Grab | 38/24 s | Reach with staggered hands, close the fingers and withdraw |

For a sustained capture, pause Grab at the hold cue until the target is freed. Resume at release. Use elapsed clip time for events. The markers below are in the Blender action.

| Cue | Blender frame | GLB seconds |
| --- | ---: | ---: |
| Reach | 8 | 0.292 |
| Contact | 14 | 0.542 |
| Hold | 19 | 0.750 |
| Release | 28 | 1.125 |

Target selection, rescue, illumination checks and damage belong to the [high voltage lab encounter](../../../docs/level-2.md). The mesh has no separate feet. Preserve translations on both Hem joints when importing.

## Rebuild

Use Blender 4.3.2, Python 3 and Pillow. Run in a scratch copy because the build replaces generated files.

```sh
sh make.sh
python3 verify.py
```

Copy the game GLB and blend up one directory. Leave the close-up files in Detailed.
