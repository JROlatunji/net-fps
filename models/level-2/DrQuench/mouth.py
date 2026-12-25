"""Paints a clean patch of his lower face (no mouth: that's modelled, build.py) into an empty bit of DrQuench.png, and his lips' colour.
    python mouth.py            (needs Pillow and numpy; safe to run again)"""
import os
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, 'DrQuench.png')
im = np.asarray(Image.open(P).convert('RGB')).astype(np.float32).copy()
# the mouth he was drawn with: rows 38 to 44 of his face, filled in from just above and just below
face = im[34:49, 13:33].copy()
top, low = face[4].copy(), face[11].copy()
for y in range(5, 11):
    k = (y - 4) / 7
    face[y, 2:18] = (top * (1 - k) + low * k)[2:18]
skin = np.median(face[2:13, 4:16].reshape(-1, 3), 0)
dark = face.mean(2) < 105  # (and the odd line of ink)
face[dark] = face[dark] * 0.3 + skin * 0.7
big = np.asarray(Image.fromarray(face.clip(0, 255).astype(np.uint8)).resize((26, 20), Image.NEAREST)).astype(np.float32)
im[58:78, 102:128] = big
im[80:88, 104:112] = (164, 104, 90)  # his lips
im[80:88, 112:120] = (232, 222, 190)  # his teeth
im[80:88, 120:128] = (206, 192, 154)  # and every other one
Image.fromarray(im.clip(0, 255).astype(np.uint8)).save(P)
