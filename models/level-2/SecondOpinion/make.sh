set -eu
python3 atlas.py
mkdir -p Detailed
cp SecondOpinion.png Detailed/
blender -b -t 4 --python-exit-code 1 -P build.py -- --low
python3 pack.py SecondOpinion.glb
cd Detailed
blender -b -t 4 --python-exit-code 1 -P ../build.py
python3 ../pack.py SecondOpinion.glb
