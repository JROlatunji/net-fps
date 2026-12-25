"""Moves the mouth she was drawn with up to where her modelled one opens (build.py MOUTH), in Bride.png. Once: a mark in the corner says it's done.
    python mouth.py            (needs Pillow and numpy)"""
import os
import numpy as np
from PIL import Image

P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'Bride.png')
a = np.asarray(Image.open(P).convert('RGB')).astype(np.float32).copy()
if tuple(a[255, 255]) != (1, 2, 3):
    box = a[54:67, 16:46].copy()
    # clear it: the skin above and below, run together
    for y in range(52, 66):
        k = (y - 51) / 15
        a[y, 16:46] = a[51, 16:46] * (1 - k) + a[66, 16:46] * k
    h, w = box.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    soft = np.clip(np.minimum(np.minimum(xx, w - 1 - xx) / 4, np.minimum(yy, h - 1 - yy) / 2.5), 0, 1)[..., None]
    a[50:63, 17:47] = a[50:63, 17:47] * (1 - soft) + box * soft
    a[255, 255] = (1, 2, 3)
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(P)
