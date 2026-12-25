"""Her face made up for the wedding: BrideFace.png, the face's corner of Bride.png with the stitches and the cuts under
powder, a bit of colour in her cheeks and her lips, and eyes instead of lights. js/bridecut.js puts it on her till she roars.
    python face.py            (needs Pillow and numpy)"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
im = Image.open(os.path.join(HERE, 'Bride.png')).convert('RGB').crop((0, 0, 64, 72))
K = 4
a = np.asarray(im.resize((64 * K, 72 * K), Image.LANCZOS)).astype(float)
H, W = a.shape[:2]
y, x = np.mgrid[0:H, 0:W] / K
# powder: her skin smoothed right out, keeping only the big shapes of it
soft = np.asarray(im.filter(ImageFilter.MedianFilter(9)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(9))).astype(float)
soft = np.maximum(soft, soft[:, ::-1] * 0.98)
lum = soft.mean(2, keepdims=True)
skin = (lum - lum.min()) / (lum.max() - lum.min())
tone = np.array([150, 104, 92]) * (1 - skin) + np.array([250, 222, 206]) * skin
out = np.clip(tone * 1.02, 0, 255)
pic = Image.fromarray(out.astype('uint8'))
d = ImageDraw.Draw(pic, 'RGBA')
p = lambda *q: [(u * K, v * K) for u, v in q]
# hair at her temples and along the top
hair = (52, 40, 40, 255)
d.polygon(p((0, 0), (64, 0), (64, 40), (61, 26), (58, 12), (47, 4), (32, 1.5), (17, 4), (6, 12), (3, 26), (0, 40)), fill=hair)
for s in (-1, 1):
    m = lambda u, v: (32 + s * u, v)
    # brow
    d.line(p(m(6.5, 24.6), m(11, 21.8), m(17, 21.6), m(22, 24.2)), fill=(92, 64, 56, 235), width=5, joint='curve')
    # the shadow of her eyelid, the white, the iris, the light in it, and her lashes
    d.ellipse([*p(m(-0 + (7 if s > 0 else 21.5), 25.6))[0], *p(m((21.5 if s > 0 else 7), 33.4))[0]], fill=(196, 132, 128, 150))
    d.polygon(p(m(7.6, 31.4), m(10.5, 28.8), m(15, 27.9), m(19, 29), m(21.4, 31.2), m(17.5, 33), m(12, 33.2)), fill=(250, 246, 240, 255))
    cx, cy = m(14.4, 30.6)
    d.ellipse([(cx - 3.0) * K, (cy - 3.0) * K, (cx + 3.0) * K, (cy + 2.7) * K], fill=(92, 142, 176, 255))
    d.ellipse([(cx - 1.4) * K, (cy - 1.4) * K, (cx + 1.4) * K, (cy + 1.3) * K], fill=(26, 26, 34, 255))
    d.ellipse([(cx - 1.9) * K, (cy - 2.0) * K, (cx - 0.7) * K, (cy - 0.8) * K], fill=(255, 255, 255, 255))
    d.line(p(m(7.2, 31.2), m(10.5, 28.5), m(15, 27.5), m(19.4, 28.6), m(23, 30.2)), fill=(46, 28, 30, 255), width=6, joint='curve')
    d.line(p(m(9.4, 33.2), m(14, 34), m(19.4, 32.6)), fill=(150, 96, 90, 160), width=2)
    # nose, and the side of it
    d.line(p(m(3.2, 26), m(2.4, 38), m(4.0, 43.6)), fill=(196, 146, 134, 120), width=3, joint='curve')
    d.ellipse([*p(m(1.2 if s > 0 else 3.6, 44.4))[0], *p(m(3.6 if s > 0 else 1.2, 46.2))[0]], fill=(150, 88, 82, 220))
# her lips
d.polygon(p((21.4, 54), (28, 51.2), (32, 52.6), (36, 51.2), (42.6, 54), (36, 57.6), (32, 58.6), (28, 57.6)), fill=(192, 58, 74, 255))
d.line(p((21.4, 53.9), (28, 54.4), (32, 55), (36, 54.4), (42.6, 53.9)), fill=(116, 26, 42, 255), width=3, joint='curve')
d.line(p((29, 56.4), (32, 56.9), (35, 56.4)), fill=(236, 132, 140, 220), width=3)
o = np.asarray(pic).astype(float)
for cx in (13.5, 50.5):  # (colour in her cheeks)
    g = np.exp(-(((x - cx) / 7.5) ** 2 + ((y - 42) / 6) ** 2))[..., None] * 0.42
    o = o * (1 - g) + np.array([238, 138, 138]) * g
Image.fromarray(np.clip(o, 0, 255).astype('uint8')).save(os.path.join(HERE, '..', 'BrideFace.png'), optimize=True)
