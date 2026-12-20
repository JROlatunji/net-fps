#!/usr/bin/env bash
# Run from repository root with Pillow and Blender 4.3.
set -eu
python3 scripts/guests/ex-atlas.py --bartender
blender -b -t 4 --python-exit-code 1 -P scripts/guests/ex-view.py -- --bartender
cp additions/BartenderHands.glb models/roster/
