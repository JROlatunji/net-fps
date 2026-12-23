#!/usr/bin/env bash
# The Venue Manager's, Photographer's and Caterer's first-person hands. Run from
# the repository root with a Python that has Pillow and bpy (pip install bpy
# pillow; made with bpy 5.0.1): PY=path/to/python scripts/guests/trio-generate.sh
set -eu
for who in manager photo caterer; do
  "${PY:-python3}" scripts/guests/trio-atlas.py $who
  "${PY:-python3}" scripts/guests/trio.py -- $who
done
cp additions/{Manager,Photo,Caterer}Hands.glb models/roster/
