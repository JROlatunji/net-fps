#!/bin/bash
set -eu
mkdir -p GLB Blender Textures
python3 Source/texture.py
blender -b -t 4 --python-exit-code 1 -P Source/model.py
for file in GLB/*.glb; do python3 Source/pack.py "$file";done
