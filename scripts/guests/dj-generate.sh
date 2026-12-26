#!/usr/bin/env bash
# The Wedding DJ's first-person hands, from the same scripts as the Photographer's and Caterer's. Run from the repository root with a
# Python that has Pillow and bpy (pip install bpy pillow; made with bpy 5.0.1): PY=path/to/python scripts/guests/dj-generate.sh
set -eu
"${PY:-python3}" scripts/guests/trio-atlas.py dj
"${PY:-python3}" scripts/guests/trio.py -- dj
cp additions/DJHands.glb models/roster/
