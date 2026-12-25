#!/usr/bin/env bash
# The Father of the Bride's body, and his first-person hands. Run from the
# repository root with a Python that has Pillow and bpy (pip install bpy
# pillow; made with bpy 5.3.1): PY=path/to/python scripts/guests/father-generate.sh
set -eu
"${PY:-python3}" scripts/guests/father-atlas.py
"${PY:-python3}" scripts/guests/father.py
"${PY:-python3}" scripts/guests/trio-atlas.py manager
"${PY:-python3}" scripts/guests/trio.py -- manager
cp additions/FatherOfTheBride.glb additions/FatherHands.glb models/roster/
