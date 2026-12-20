#!/usr/bin/env bash
# Run from repository root with Pillow and Blender 4.3.
set -eu
python3 scripts/guests/ex-atlas.py --crasher
blender -b -t 4 --python-exit-code 1 -P scripts/guests/ex-view.py -- --crasher
cp additions/CrasherHands.glb models/roster/
