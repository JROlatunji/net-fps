#!/usr/bin/env bash
# Run from repository root with Blender and Python Pillow. Outputs editable
# Blender scenes, PNGs and GLBs in additions/. Pass indices 0..4 to select rigs.
set -eu
mkdir -p additions
python3 scripts/guests/atlas.py
if [ "$#" = 0 ]; then set -- 0 1 2 3 4; fi
for i in "$@"; do
  blender -b -t 4 --python-exit-code 1 -P scripts/guests/model.py -- "$i"
done
