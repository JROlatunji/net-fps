#!/usr/bin/env bash
# The Mother of the Groom's two bodies, and her first-person hands. Run from the
# repository root with a Python that has Pillow and bpy (pip install bpy
# pillow; made with bpy 5.3.1): PY=path/to/python scripts/guests/mother/generate.sh
set -eu
out=$(mktemp -d)
"${PY:-python3}" scripts/guests/mother/body.py "$out"
"${PY:-python3}" scripts/guests/mother/hands.py "$out"
cp "$out"/MotherOfTheGroom.glb "$out"/MotherHands.glb models/roster/
