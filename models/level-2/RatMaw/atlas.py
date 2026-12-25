# The maw's 128×128 texture: fur, bloodied fur, gum, tongue, tooth, throat, ear, nose, paw, eye
from PIL import Image, ImageDraw
from math import sin, cos, hypot
import random as R
R.seed(71)
im = Image.new('RGB', (128, 128), '#d8cfc0')
d = ImageDraw.Draw(im)
def paint(x0, y0, x1, y1, f):
    for y in range(y0, y1):
        for x in range(x0, x1):
            im.putpixel((x, y), tuple(max(0, min(255, int(c) + R.randrange(-6, 7))) for c in f((x - x0) / (x1 - x0), (y - y0) / (y1 - y0))))
def mix(a, b, k):
    k = max(0, min(1, k))
    return tuple(p + (q - p) * k for p, q in zip(a, b))
def hairs(x0, y0, x1, y1, n, cols):
    for _ in range(n):
        a, b = R.randrange(x0, x1 - 4), R.randrange(y0, y1 - 8)
        d.line([(a, b), (a + R.randrange(-2, 4), b + R.randrange(3, 8))], R.choice(cols))
FUR, GREY = (226, 219, 206), (138, 124, 118)
paint(0, 0, 64, 64, lambda u, v: mix(FUR, GREY, v * .55 + .12 * sin(u * 23)))
hairs(0, 0, 64, 64, 330, ['#efe9dd', '#a89a92', '#c6bcb0', '#8d7f7a', '#f6f1e6'])
# round the mouth: v 0 is the lip, matted and bloody; v 1 clean
paint(64, 0, 128, 40, lambda u, v: mix((112, 18, 24), mix(FUR, GREY, .3), v * 1.25 + .16 * sin(u * 41) + .08 * sin(u * 97)))
hairs(64, 14, 128, 40, 90, ['#e9e1d4', '#9b4a48', '#7c2026', '#c9b9ac'])
hairs(64, 0, 128, 18, 60, ['#5a0c14', '#a3262c', '#7c1820'])
# gum: v 0 at the lip, wet and ridged, v 1 where it goes down the throat
paint(0, 64, 64, 96, lambda u, v: mix((206, 84, 88), (96, 16, 32), v + .18 * abs(sin(u * 50)) - .1))
for k in range(13):
    x = 2 + k * 5
    d.line([(x, 66), (x + R.randrange(-1, 2), 74)], '#e89a96')
    d.line([(x + 2, 72), (x + 3, 92)], '#5c0e20')
# throat: into the dark, ringed
paint(0, 96, 64, 128, lambda u, v: mix((92, 14, 28), (8, 2, 6), v * 1.3 + (.18 if int(v * 9) % 2 else 0)))
# tongue, with a groove down it
paint(64, 40, 96, 72, lambda u, v: mix((196, 72, 86), (120, 26, 48), abs(u - .5) * -1.6 + .75 + .12 * sin(v * 60)))
# tooth: v 0 the root, stained; v 1 the point
paint(96, 40, 112, 72, lambda u, v: mix(mix((120, 58, 34), (226, 196, 128), v * 2.6), (255, 248, 222), (v - .35) * 1.6 - abs(u - .5) * .5))
d.line([(99, 41), (99, 52)], '#8a1a20'); d.line([(105, 41), (105, 56)], '#94232a')
# spit
paint(112, 40, 128, 72, lambda u, v: (226, 214, 190))
# ear
paint(64, 72, 96, 104, lambda u, v: mix((224, 150, 142), (128, 62, 66), hypot(u - .5, v - .6) * 1.9))
d.line([(80, 100), (76, 84), (70, 78)], '#a04a50'); d.line([(80, 96), (87, 82)], '#a04a50')
# paw
paint(96, 72, 128, 104, lambda u, v: mix((222, 142, 136), (150, 72, 76), v * .7 + .16 * sin(v * 70)))
# eye: a dead red one, with a hot point in it
paint(64, 104, 88, 128, lambda u, v: mix((255, 74, 46), (74, 4, 14), hypot(u - .5, v - .5) * 2.1))
d.ellipse((74, 109, 77, 122), '#16020a'); d.rectangle((70, 109, 71, 110), '#fff4e0')
# nose
paint(88, 104, 104, 128, lambda u, v: mix((232, 120, 122), (118, 38, 48), v))
# claw
paint(104, 104, 128, 128, lambda u, v: mix((92, 66, 58), (236, 222, 196), v))
im.save('RatMaw.png')
