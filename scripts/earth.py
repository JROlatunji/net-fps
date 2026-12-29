#!/usr/bin/env python3
"""The real Earth, for wherever the game shows it (js/earth.js): images/earth.png, the whole of it laid out flat, 180 W to 180 E.
    python3 scripts/earth.py
The coasts and lakes are Natural Earth's and the colours are NASA's Blue Marble (both public domain), brought down to a handful of the game's own colours.
Fetches both the first time, into the system's temporary folder."""
import io, json, subprocess, tarfile, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
W, H = 2048, 1024
BIG = 3
TMP = Path(tempfile.gettempdir()) / 'net-fps-earth'
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
MARBLE = 'https://registry.npmjs.org/three-globe/-/three-globe-2.31.0.tgz'


def fetch(url):
    TMP.mkdir(exist_ok=True)
    f = TMP / url.split('/')[-1]
    if not f.exists(): subprocess.run(['curl', '-fsSL', '-o', str(f), url], check=True)
    return f.read_bytes()


def shapes(name, least=0):
    """Its outlines, filled in, as a mask. least: only what's that wide or more (in degrees)"""
    im = Image.new('L', (W * BIG, H * BIG))
    d = ImageDraw.Draw(im)
    for f in json.loads(fetch(NE + name + '.geojson'))['features']:
        g = f['geometry']
        for poly in g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]:
            if max(x for x, *_ in poly[0]) - min(x for x, *_ in poly[0]) < least: continue
            for n, ring in enumerate(poly): d.polygon([((x + 180) / 360 * W * BIG, (90 - y) / 180 * H * BIG) for x, y, *_ in ring], fill=0 if n else 255)
    return np.asarray(im.resize((W, H), Image.BOX)) > 110


land = shapes('ne_10m_land') & ~shapes('ne_50m_lakes', 1.2)
marble = tarfile.open(fileobj=io.BytesIO(fetch(MARBLE))).extractfile('package/example/img/earth-blue-marble.jpg').read()
rgb = np.asarray(Image.open(io.BytesIO(marble)).convert('RGB').resize((W, H), Image.LANCZOS)).astype(float)

# the ground: whichever of these it's nearest to (what it is in the photograph, what it is in the game)
GROUND = [((18, 42, 14), '#2f6b32'), ((38, 58, 24), '#3f7a3a'), ((62, 78, 36), '#4c8a3c'), ((92, 98, 52), '#6c9444'), ((120, 108, 66), '#94894a'), ((160, 128, 84), '#b0925a'), ((200, 164, 116), '#cda86c'), ((228, 200, 156), '#e0c488'), ((110, 104, 96), '#7d7a66'), ((200, 205, 208), '#dfe9ee'), ((245, 247, 250), '#f6fbff')]
hexes = lambda c: [int(c[k:k + 2], 16) for k in (1, 3, 5)]
far = np.stack([((rgb - np.array(a)) ** 2 * [1, 1.2, 1]).sum(-1) for a, _ in GROUND], -1)
out = np.array([hexes(b) for _, b in GROUND])[far.argmin(-1)]

# the sea: three blues, and the lightest is what's right up against the land
near = lambda r: np.asarray(Image.fromarray((np.pad(land, ((0, 0), (40, 40)), 'wrap') * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)))[:, 40:-40]
sea = np.where((near(3) > 40)[..., None], hexes('#2f74b8'), np.where((near(9) > 26)[..., None], hexes('#235a9c'), hexes('#1c4a86')))
out = np.where(land[..., None], out, sea).astype('uint8')
Image.fromarray(out).quantize(32, dither=Image.Dither.NONE).save(ROOT / 'images' / 'earth.png', optimize=True)
print((ROOT / 'images' / 'earth.png').stat().st_size, 'bytes')
