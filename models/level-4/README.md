# Level 4 models

**`Grace.glb`** is Grace, at the heart of Bridezilla (js/bridezilla.js, through js/grace-figure.js). [scripts/guests/grace/build.py](../../scripts/guests/grace/build.py) makes her: the mesh and rig the Maid of Honour, the Flower Girl and the Ex are built from, her hair, gown, crown, veil and earrings, and a 256 × 256 texture whose face is cut from her photos (`images/grace/*.jpg`). 937 triangles, 41 bones, one material (alpha cut at 0.5 for the veil's tulle and the crown's flowers). 1.78 m, feet at 0, facing +Z.

Her clips, at 24 a second: `Idle`, `Anchor` and `Cheer` loop; `Summon` (2 s), `Command` (1.5 s), `Reveal` (2.5 s) and `Brace` (0.75 s) play once.

**`GraceFaces.png`** is her six faces, 96 px each, in `MOODS` order (js/grace.js). The game paints one over the top-left of her texture when her mood changes.

To make them again (Python 3.13):

```sh
python3 -m venv /tmp/bpyenv && /tmp/bpyenv/bin/pip install bpy==5.3.1 pillow numpy
/tmp/bpyenv/bin/python scripts/guests/grace/build.py
```
