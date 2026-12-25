"""The Maid of Honour's, the Flower Girl's and the Ex's 128 x 128 textures, painted here: large, in light and shade, then brought down.

Each part's painted in its own units (figures.py: the boxes), so what's here lines up with the mesh.
"""
import math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from figures import CELL, DRESS, FACE_BOX, FRINGE_BOX, SIDE_BOX

BIG = 16
LOOKS = {
    'maid': dict(skin=(240, 188, 154), shade=(196, 118, 92), light=(255, 224, 196), blush=(230, 122, 108), lip=(198, 92, 92), brow=(122, 82, 48), iris=(82, 122, 146),
                 hair=[(96, 66, 34), (150, 110, 60), (198, 158, 96), (236, 206, 142)], cloth=(226, 158, 160), dark=(172, 98, 106), pale=(246, 198, 196), line=(120, 58, 66), sash=(236, 172, 174),
                 shoe=(226, 214, 200)),
    'flower': dict(skin=(246, 200, 172), shade=(202, 128, 102), light=(255, 232, 210), blush=(234, 136, 118), lip=(214, 98, 98), brow=(140, 70, 34), iris=(86, 136, 122),
                   hair=[(92, 34, 14), (150, 62, 24), (200, 98, 42), (238, 150, 80)], cloth=(238, 226, 200), dark=(186, 168, 136), pale=(253, 246, 228), line=(112, 96, 70), sash=(244, 234, 210),
                   shoe=(224, 210, 184)),
    'ex': dict(skin=(232, 178, 146), shade=(182, 106, 84), light=(252, 214, 186), blush=(214, 104, 92), lip=(176, 34, 52), brow=(52, 28, 24), iris=(128, 92, 48),
               hair=[(28, 14, 14), (62, 34, 30), (92, 52, 42), (138, 84, 64)], cloth=(158, 36, 56), dark=(98, 16, 34), pale=(196, 70, 84), line=(48, 10, 22), sash=(92, 20, 38), shoe=(46, 22, 32)),
}


def curve(pts, n=12):  # a smooth line through them
    p = [pts[0], *pts, pts[-1]]
    out = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for k in range(n):
            t = k / n
            out.append(tuple(0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3) for i in (0, 1)))
    return out + [tuple(pts[-1])]


class Part:
    """One part of the atlas, big. Everything's in its own units; blur's in finished px."""

    def __init__(self, name, box, base):
        self.name, self.box = name, box
        x0, y0, x1, y1 = CELL[name]
        self.w, self.h = (x1 - x0) * BIG, (y1 - y0) * BIG
        self.im = Image.new('RGB', (self.w, self.h), tuple(int(v) for v in base))
        self.sx, self.sy = self.w / (box[2] - box[0]), self.h / (box[3] - box[1])

    def at(self, p):
        return (p[0] - self.box[0]) * self.sx, (p[1] - self.box[1]) * self.sy

    def lay(self, draw, c, a=1.0, blur=0.0, inside=None):
        m = Image.new('L', (self.w, self.h), 0)
        draw(ImageDraw.Draw(m))
        if blur:
            m = m.filter(ImageFilter.GaussianBlur(blur * BIG))
        m = np.asarray(m).astype(np.float32) / 255 * a
        if inside is not None:
            m = m * inside
        px = np.asarray(self.im).astype(np.float32)
        self.im = Image.fromarray((px + (np.array(c, np.float32) - px) * m[..., None]).clip(0, 255).astype(np.uint8))

    def mask(self, pts, blur=0.25):
        m = Image.new('L', (self.w, self.h), 0)
        ImageDraw.Draw(m).polygon([self.at(p) for p in pts], fill=255)
        return np.asarray(m.filter(ImageFilter.GaussianBlur(blur * BIG))).astype(np.float32) / 255

    def area(self, pts, c, a=1.0, blur=0.15, inside=None):
        self.lay(lambda d: d.polygon([self.at(p) for p in pts], fill=255), c, a, blur, inside)

    def oval(self, x, y, rx, ry, c, a=1.0, blur=0.0, inside=None):
        (x0, y0), (x1, y1) = self.at((x - rx, y - ry)), self.at((x + rx, y + ry))
        self.lay(lambda d: d.ellipse((x0, y0, x1, y1), fill=255), c, a, blur, inside)

    def line(self, pts, w, c, a=1.0, blur=0.0, inside=None, smooth=True):  # w: finished px
        q = [self.at(p) for p in (curve(pts) if smooth and len(pts) > 2 else pts)]
        r = w * BIG / 2

        def go(d):
            d.line(q, fill=255, width=max(1, int(2 * r)), joint='curve')
            for x, y in (q[0], q[-1]):
                d.ellipse((x - r, y - r, x + r, y + r), fill=255)
        self.lay(go, c, a, blur, inside)

    def taper(self, pts, ws, c, a=1.0, blur=0.0, inside=None):  # a stroke that swells and thins
        q = [self.at(p) for p in curve(pts)]
        n = len(q) - 1

        def go(d):
            for k, (x, y) in enumerate(q):
                r = np.interp(k / n, np.linspace(0, 1, len(ws)), ws) * BIG / 2
                d.ellipse((x - r, y - r, x + r, y + r), fill=255)
        self.lay(go, c, a, blur, inside)

    def done(self, atlas):
        x0, y0, x1, y1 = CELL[self.name]
        atlas.paste(self.im.resize((x1 - x0, y1 - y0), Image.BOX), (x0, y0))


def mix(a, b, k):
    return tuple(p + (q - p) * k for p, q in zip(a, b))


def face(who, L, atlas):
    f = Part('face', FACE_BOX, L['skin'])
    S, lit, dk = L['shade'], L['light'], (112, 56, 46)
    both = lambda pts: [pts, [(-x, y) for x, y in pts]]
    # the big planes: lit in the middle, turning away at her temples and jaw
    for q in both([(330, 230), (330, 1180), (150, 1180), (215, 1060), (262, 900), (276, 700), (262, 480), (225, 330)]):
        f.area(q, S, 0.42, 2.2)
    f.oval(0, 400, 150, 80, lit, 0.55, 2.4)
    for s in (-1, 1):
        f.oval(s * 166, 590, 118, 52, S, 0.42, 1.2)                  # sockets
        f.oval(s * 176, 548, 84, 16, lit, 0.35, 0.8)                 # the bone under her brow
        f.oval(s * 172, 716, 84, 34, lit, 0.5, 1.4)                  # tops of her cheeks
        f.oval(s * 222, 782, 84, 52, L['blush'], 0.42, 1.8)
        f.line([(s * 58, 560), (s * 44, 640), (s * 50, 740), (s * 66, 800)], 1.8, S, 0.34 if s < 0 else 0.5, 0.9)
    f.line([(0, 590), (0, 700), (0, 792)], 1.7, lit, 0.65, 0.6)
    # the end of her nose
    f.oval(0, 797, 34, 20, lit, 0.6, 0.5)
    f.line([(-64, 806), (-46, 836), (0, 850), (46, 836), (64, 806)], 1.0, mix(S, dk, 0.35), 0.75, 0.35)
    for s in (-1, 1):
        f.oval(s * 27, 836, 17, 8, dk, 0.75, 0.2)
        f.oval(s * 20, 885, 9, 24, S, 0.25, 0.5)
    f.oval(0, 1090, 66, 34, lit, 0.45, 1.2)

    if who == 'ex':  # she's slept in it, and cried in it
        rnd = random.Random(2)
        for s in (-1, 1):
            f.oval(s * 170, 628, 124, 66, (54, 28, 42), 0.8, 1.0)
            for k, (x, y) in enumerate(((104, 770), (146, 842 if s > 0 else 800), (186, 790), (222, 850 if s < 0 else 774))):
                f.taper([(s * x, 650), (s * (x + 6), 710), (s * (x - 2), y)], [1.2, 0.9, 0.4], (44, 22, 34), 0.8, 0.2)

    # eyes
    wide = 1.0 if who == 'maid' else 1.05
    for s in (-1, 1):
        X = lambda x: s * (166 + (x - 166) * wide)
        top = [(X(78), 642), (X(112), 606), (X(166), 586), (X(222), 596), (X(264), 624)]
        low = [(X(264), 624), (X(226), 654), (X(166), 670), (X(112), 660), (X(78), 642)]
        almond = curve(top) + curve(low)
        ins = f.mask(almond, 0.12)
        f.area(almond, (240, 230, 222), 1, 0.12)
        f.oval(X(168), 626, 43, 45, mix(L['iris'], (20, 24, 30), 0.55), 1, 0.05, ins)
        f.oval(X(168), 630, 34, 36, L['iris'], 1, 0.15, ins)
        f.oval(X(168), 648, 24, 14, mix(L['iris'], (255, 255, 255), 0.4), 0.7, 0.2, ins)
        f.oval(X(168), 626, 16, 18, (22, 18, 22), 1, 0.05, ins)
        f.line([(X(80), 634), (X(166), 592), (X(260), 616)], 1.2, (90, 60, 58), 0.45, 0.4, ins)          # the lid's shade on it
        f.oval(X(168) + 14, 612, 11, 10, (255, 255, 255), 1, 0.05)
        f.taper([(X(74), 644), (X(112), 604), (X(166), 583), (X(224), 593), (X(262), 616), (X(278), 604)], [0.3, 0.85, 1.1, 1.25, 1.0, 0.2], (52, 32, 30), 0.95, 0.06)
        f.line([(X(100), 588), (X(166), 560), (X(236), 574), (X(272), 598)], 0.55, mix(S, dk, 0.4), 0.6, 0.2)
        f.taper([(X(264), 628), (X(224), 658), (X(166), 674), (X(112), 664)], [0.7, 0.5, 0.4, 0.2], dk, 0.55, 0.12)
        # brows: thick by her nose, thin at the tail
        up = [(64, 556), (130, 532), (206, 514), (262, 526), (304, 556)] if who != 'ex' else [(56, 578), (124, 546), (204, 508), (262, 506), (304, 530)]
        f.taper([(s * x, y) for x, y in up], [1.0, 1.45, 1.25, 0.8, 0.3], L['brow'], 0.9, 0.18)
    lip, deep = L['lip'], mix(L['lip'], (70, 20, 26), 0.62)
    if who == 'maid':  # a real smile
        f.area(curve([(-146, 900), (0, 916), (146, 900)]) + curve([(146, 900), (92, 962), (0, 980), (-92, 962), (-146, 900)]), deep, 1, 0.15)
        f.area(curve([(-120, 910), (0, 922), (120, 910)]) + curve([(120, 910), (82, 948), (0, 962), (-82, 948), (-120, 910)]), (250, 242, 232), 1, 0.12)
        f.line([(-110, 914), (0, 926), (110, 914)], 0.6, (190, 150, 140), 0.45, 0.25)
        f.area(curve([(-150, 900), (-84, 888), (-26, 876), (0, 884), (26, 876), (84, 888), (150, 900)]) + curve([(150, 900), (84, 910), (0, 918), (-84, 910), (-150, 900)]), lip, 1, 0.15)
        f.area(curve([(-108, 936), (0, 962), (108, 936)]) + curve([(108, 936), (72, 990), (0, 1010), (-72, 990), (-108, 936)]), mix(lip, L['skin'], 0.12), 1, 0.2)
        f.oval(0, 984, 46, 9, lit, 0.55, 0.3)
        for s in (-1, 1):
            f.line([(s * 76, 836), (s * 136, 868), (s * 172, 926)], 0.8, S, 0.4, 0.6)
            f.oval(s * 158, 900, 14, 12, mix(S, dk, 0.3), 0.55, 0.4)
    elif who == 'ex':  # and hers has been wiped across her face
        f.area([(60, 912), (232, 866), (246, 900), (90, 976)], lip, 0.42, 0.5)
        f.area(curve([(-122, 950), (-60, 920), (-22, 906), (0, 915), (22, 906), (60, 920), (122, 950)]) + curve([(122, 950), (60, 950), (0, 948), (-60, 950), (-122, 950)]), lip, 1, 0.12)
        f.area(curve([(-108, 950), (0, 950), (108, 950)]) + curve([(108, 950), (66, 998), (0, 1012), (-66, 998), (-108, 950)]), mix(lip, L['light'], 0.12), 1, 0.15)
        f.taper([(-132, 960), (-60, 948), (0, 946), (60, 948), (132, 960)], [0.4, 0.8, 0.7, 0.8, 0.4], deep, 0.95, 0.1)
        f.oval(0, 978, 40, 8, lit, 0.4, 0.3)
        for s in (-1, 1):  # she's thirty: a line there, and under her eyes
            f.line([(s * 74, 838), (s * 124, 880), (s * 146, 936)], 0.8, S, 0.55, 0.45)
    else:  # hers is small, and she keeps it to herself
        f.area(curve([(-112, 936), (-58, 922), (-22, 910), (0, 917), (22, 910), (58, 922), (112, 936)]) + curve([(112, 936), (56, 948), (0, 950), (-56, 948), (-112, 936)]), mix(lip, deep, 0.05), 1, 0.15)
        f.area(curve([(-100, 944), (0, 950), (100, 944)]) + curve([(100, 944), (62, 988), (0, 1002), (-62, 988), (-100, 944)]), mix(lip, L['light'], 0.18), 1, 0.2)
        f.oval(0, 974, 42, 9, lit, 0.55, 0.3)
        f.taper([(-128, 926), (-60, 944), (0, 948), (60, 944), (128, 926)], [0.4, 0.7, 0.6, 0.7, 0.4], deep, 0.9, 0.1)
        for s in (-1, 1):
            f.oval(s * 140, 926, 14, 14, S, 0.5, 0.5)
        rnd = random.Random(3)
        for _ in range(22):
            x = rnd.choice((-1, 1)) * rnd.uniform(28, 262)
            f.oval(x, 742 + rnd.uniform(-44, 58) - abs(x) * 0.05, 8, 7, (184, 106, 70), 0.75, 0.1)
    f.oval(0, 1032, 70, 13, S, 0.45, 0.8)
    # her hair, and what it throws on her forehead
    edge = curve([(-330, 600), (-306, 480), (-250, 370), (-150, 288), (0, 262), (150, 288), (250, 370), (306, 480), (330, 600)])
    f.area(edge + [(330, 200), (-330, 200)], S, 0.55, 1.5)
    f.area([(x, y - 22) for x, y in edge] + [(330, 200), (-330, 200)], L['hair'][1], 1, 0.4)
    f.done(atlas)


def strokes(p, rnd, n, path, tones, w=(0.5, 1.3), a=0.8):
    for _ in range(n):
        p.taper(path(rnd), [0.2, rnd.uniform(*w), rnd.uniform(*w), 0.2], tones[min(len(tones) - 1, int(rnd.random() ** 1.1 * len(tones)))], a, 0.12)


def bloom(p, x, y, r, c, eye=(240, 196, 96), ry=None):
    k = (ry or r) / r
    for i in range(5):
        a = math.tau * i / 5 - math.pi / 2
        p.oval(x + math.cos(a) * r * 0.55, y + math.sin(a) * r * 0.55 * k, r * 0.46, r * 0.46 * k, c, 1, 0.08)
        p.oval(x + math.cos(a) * r * 0.36, y + math.sin(a) * r * 0.36 * k, r * 0.16, r * 0.16 * k, mix(c, (110, 60, 80), 0.35), 0.6, 0.15)
    p.oval(x, y, r * 0.24, r * 0.24 * k, eye, 1, 0.08)


BLOOMS = [(214, 160, 210), (250, 224, 150), (158, 172, 232), (250, 206, 176), (232, 164, 190)]
LEAF = (98, 134, 86)


def hair(who, L, atlas):
    H = L['hair']
    rnd = random.Random(who)
    # in front: parted in the middle, swept down and back each side
    p = Part('fringe', FRINGE_BOX, H[1])

    def sweep(r):
        s = r.choice((-1, 1))
        t = r.random()
        return [(s * 6, 20 + 230 * t), (s * (110 + 40 * t), 60 + 200 * t + r.uniform(-14, 14)), (s * (270 + 20 * t), 190 + 190 * t), (s * (380 + 90 * (1 - t)), 400 + 120 * t)]
    strokes(p, rnd, 150, sweep, [H[2], H[1], H[2], H[3], H[0]])
    for s in (-1, 1):
        p.line([(s * 60, 120), (s * 210, 190), (s * 350, 330)], 1.6, H[3], 0.5, 0.7)           # the sheen
        p.taper([(s * 10, 252), (s * 150, 282), (s * 250, 366), (s * 320, 500)], [0.8, 1.6, 1.6, 1.2], H[0], 0.75, 0.4)   # under the edge of it
    p.line([(0, 0), (0, 130), (0, 250)], 0.8, H[0], 0.8, 0.2)
    if who == 'flower':
        for x, y in ((-440, 300), (-330, 190), (-110, 92), (110, 92), (330, 190), (440, 300)):
            p.oval(x, y, 60, 26, LEAF, 1, 0.1)
            p.oval(x + 10, y - 8, 34, 9, mix(LEAF, (255, 255, 220), 0.35), 0.8, 0.15)
        for (x, y), c in zip(((-400, 246), (-220, 130), (0, 78), (220, 130), (400, 246)), BLOOMS):
            bloom(p, x, y, 74, c)
    p.done(atlas)
    # from the side, round to the back: smooth over her crown, then waves
    p = Part('side', SIDE_BOX, H[1])

    def crown(r):
        t = r.random()
        y = 328 + 74 * r.random()
        return [(1672, y), (1625, y + 2 * t), (1570, y + 8 * t), (1504, y + 12 * t)]

    def wave(r):
        x, y, f = r.uniform(1500, 1672), r.uniform(392, 520), r.uniform(0, 1.4)
        return [(x + 5.5 * math.sin(f + (y + k * 26) / 11.5) - k * 1.5, y + k * 26) for k in range(5)]
    strokes(p, rnd, 130, crown, [H[2], H[1], H[2], H[3], H[0]])
    strokes(p, rnd, 210, wave, [H[2], H[1], H[2], H[3], H[0], H[2]], (0.6, 1.5))
    for y in (440, 498, 556):  # light on the turn of each wave
        p.line([(1506, y + 6), (1560, y - 4), (1620, y + 5), (1668, y)], 2.0, H[3], 0.28, 1.2)
    p.line([(1506, 414), (1590, 408), (1668, 392)], 1.6, H[0], 0.7, 0.5)
    if who == 'ex':  # all of it dragged up and back to a knot
        strokes(p, rnd, 210, lambda r: (lambda x, t: [(x, 470 - 60 * t), (x - 30, 430 - 70 * t), (x - 66, 396 - 50 * t)])(r.uniform(1530, 1690), r.random()), [H[2], H[1], H[2], H[3], H[0]], (0.6, 1.4))
    elif who == 'maid':  # the front of it twisted back, and little white flowers in it
        for k in range(9):
            x = 1664 - k * 19
            p.taper([(x + 10, 384 + k * 1.9), (x, 392 + k * 1.7), (x - 11, 400 + k * 1.5)], [0.6, 2.2, 0.7], H[2 + k % 2], 1, 0.12)
            p.line([(x - 1, 383 + k * 1.9), (x - 13, 402 + k * 1.5)], 0.6, H[0], 0.8, 0.15)
        for x, y, r in ((1636, 376, 6), (1618, 382, 7), (1602, 388, 6)):
            bloom(p, x, y, r, (250, 244, 236), (236, 206, 150))
    else:
        for k in range(8):
            p.oval(1662 - k * 21, 366 + k * 4.6, 12, 5, LEAF, 1, 0.1)
        for k in range(6):
            bloom(p, 1654 - k * 28, 368 + k * 6.2, 12.5, BLOOMS[(k + 1) % 5])
    p.done(atlas)
    p = Part('hair', (0, 0, 20, 10), H[1])
    strokes(p, rnd, 46, lambda r: [(lambda x: [(x, 0), (x + 0.2, 4), (x, 10)])(r.uniform(0, 20))][0], [H[2], H[1], H[3], H[0]], (0.4, 1.0))
    p.done(atlas)


def bow(p, L, x, y):
    for s in (-1, 1):  # tails, then loops, then the knot
        tail = [(x + s * 0.02, y), (x + s * 0.10 + 0.02, y + 90), (x + s * 0.13 - 0.02, y + (232 if s < 0 else 190)), (x + s * 0.13 + 0.15, y + (212 if s < 0 else 170)), (x + s * 0.10 + 0.14, y + 90), (x + 0.10, y)]
        p.area(tail, L['line'], 1, 0.2)
        p.area([(a + (0.022 if a < x + s * 0.12 + 0.07 else -0.022), b - (4 if b > y + 100 else 0)) for a, b in tail], L['sash'], 1, 0.12)
        p.line([(x + s * 0.06 + 0.03, y + 24), (x + s * 0.12 + 0.05, y + 170)], 0.7, L['dark'], 0.6, 0.3)
    for s in (-1, 1):
        loop = curve([(x, y), (x + s * 0.20, y - 16), (x + s * 0.36, y + 22), (x + s * 0.30, y + 66), (x + s * 0.14, y + 40), (x, y + 8)])
        p.area(loop, L['line'], 1, 0.15)
        cx, cy = x + s * 0.2, y + 24
        p.area([(cx + (a - cx) * 0.82, cy + (b - cy) * 0.80) for a, b in loop], L['pale'], 1, 0.12)
        p.line([(x + s * 0.05, y + 6), (x + s * 0.18, y + 16), (x + s * 0.28, y + 40)], 0.9, L['dark'], 0.75, 0.3)
    p.oval(x, y + 4, 0.075, 17, L['line'], 1, 0.1)
    p.oval(x, y + 4, 0.052, 13, L['sash'], 1, 0.1)


def sprig(p, rnd, x, y, h):
    s = rnd.choice((-1, 1))
    stem = [(x, y), (x + s * 0.03, y - h * 0.5), (x - s * 0.02, y - h)]
    green, blue = (138, 158, 132), (164, 172, 182)
    p.line(stem, 0.45, green, 0.85, 0.12)
    for k, (a, b) in enumerate(curve(stem, 3)[1:-1]):
        q = 1 if k % 2 else -1
        p.area(curve([(a, b), (a + q * 0.05, b - 11), (a + q * 0.115, b - 13), (a + q * 0.07, b - 1), (a, b)], 5), green, 0.85, 0.12)
    if rnd.random() < 0.6:
        bloom(p, stem[-1][0], stem[-1][1], 0.10, rnd.choice((blue, blue, (222, 178, 150))), (232, 200, 140), ry=17)


def dress(who, L, atlas):
    y0, y1 = DRESS
    c, dk, pl, ln, S = L['cloth'], L['dark'], L['pale'], L['line'], L['shade']
    for name in ('front', 'back'):
        rnd = random.Random(who + name)
        back = name == 'back'
        p = Part(name, (-1, y0, 1, y1), c)
        # skirt: folds falling from the sash, each with its light side and its dark one
        n = 9
        for k in range(n):
            u = -1 + (k + 0.5) * 2 / n + rnd.uniform(-0.04, 0.04)
            t = u * 0.92
            w = 0.055 + rnd.uniform(0, 0.03)
            p.area([(t, 716), (u + w, 1080), (u - w * 0.4, 1080)], dk, 0.62, 0.5)
            p.area([(t + 0.05, 740), (u + 0.17, 1080), (u + 0.075, 1080)], pl, 0.75, 0.55)
        p.area([(-1, 714), (1, 714), (1, 752), (-1, 752)], dk, 0.4, 1.2)  # gathered under it
        # bodice
        for s in (-1, 1):
            p.area([(s, 500), (s, 716), (s * 0.70, 716), (s * 0.80, 600)], dk, 0.6, 1.6)
            p.oval(s * 0.40, 606, 0.24, 20, pl, 0.6, 1.6)
            if who == 'flower' or back:
                p.line([(s * 0.50, 606), (s * 0.42, 660), (s * 0.38, 692)], 0.5, dk, 0.9, 0.15)
        if who == 'maid' and not back:
            # it wraps: hers from the left over, drawn in to the bow
            for k in range(7):
                p.taper([(-0.92 + 0.10 * k, 566 + 13 * k), (-0.40 + 0.07 * k, 612 + 8 * k), (0.40, 694 - k)], [0.3, 0.75, 0.5, 0.2], dk if k % 2 else pl, 0.75, 0.25)
            for k in range(4):
                p.taper([(0.90 - 0.05 * k, 590 + 24 * k), (0.62 - 0.06 * k, 628 + 15 * k), (0.34, 676 + 4 * k)], [0.3, 0.7, 0.2], dk if k % 2 == 0 else pl, 0.7, 0.25)
            p.line([(-0.60, 560), (-0.10, 610), (0.24, 660), (0.42, 694)], 0.9, ln, 0.75, 0.2)
        if who == 'flower':
            spots = []
            for lo, hi, m in ((626, 688, 7), (790, 1070, 20 if not back else 15)):
                for _ in range(m):  # each where it's furthest from the rest
                    tries = [(rnd.uniform(-0.9, 0.9), rnd.uniform(lo, hi)) for _ in range(16)]
                    spots.append(max(tries, key=lambda q: min([math.hypot((q[0] - a) * 150, q[1] - b) for a, b in spots] or [999])))
            for x, y in spots:
                sprig(p, rnd, x, y, rnd.uniform(34, 58))
        # what's bare over it, with the straps
        if not back:
            neck = curve([(-0.70, 440), (-0.69, 508), (-0.65, 542), (-0.42, 556), (-0.18, 573), (0, 588), (0.18, 573), (0.42, 556), (0.65, 542), (0.69, 508), (0.70, 440)])
            if who == 'ex':
                neck = curve([(-1.02, 440), (-1.02, 560), (-0.72, 556), (-0.42, 552), (-0.18, 570), (0, 588), (0.18, 570), (0.42, 552), (0.72, 556), (1.02, 560), (1.02, 440)])
        else:
            neck = curve([(-0.62, 440), (-0.62, 540), (-0.60, 582), (0, 588), (0.60, 582), (0.62, 540), (0.62, 440)]) if who != 'ex' else curve([(-1.02, 440), (-1.02, 566), (0, 580), (1.02, 566), (1.02, 440)])
        p.area(neck, L['skin'], 1, 0.1)
        ins = p.mask(neck)
        if not back:
            for s in (-1, 1):
                p.line([(s * 0.08, 512), (s * 0.30, 504), (s * 0.62, 498)], 0.9, S, 0.32, 0.5, ins)
                p.line([(s * 0.10, 505), (s * 0.32, 496), (s * 0.60, 490)], 0.9, L['light'], 0.3, 0.6, ins)
            p.oval(0, 545, 0.40, 26, L['light'], 0.4, 1.6, ins)
            if who != 'flower':  # the ordinary light and shade of a V-neck, no lower cut for it
                for q in (-1, 1):
                    p.oval(q * 0.21, 562, 0.15, 17, L['light'], 0.45, 0.7, ins)
                p.taper([(0, 548), (0, 570), (0, 592)], [0.3, 0.8, 1.1], mix(S, (110, 54, 46), 0.3), 0.62, 0.3, ins)
        else:
            p.line([(0, 480), (0, 588)], 0.9, S, 0.35, 0.7, ins)
        if who != 'flower':
            p.line(neck, 0.7 if who == 'maid' else 1.0, ln, 0.75, 0.15)
            if who == 'ex' and not back:  # one strap's still up
                p.line([(0.60, 440), (0.62, 500), (0.66, 556)], 1.3, ln, 1, 0.1, smooth=False)
            if who == 'maid' and not back:
                for k, (x, y) in enumerate(neck):  # lace, along the front of it
                    if abs(x) < 0.62 and y > 540 and k % 3 == 0:
                        p.oval(x, y - 3, 0.035, 7, (250, 234, 220), 1, 0.1)
        elif not back:
            low = [(x * 1.10, y + 34) for x, y in neck if y > 528]
            top = [(x, y) for x, y in neck if y > 528]
            p.area([(x * 1.03, y + 5) for x, y in low[::-1]] + top, ln, 0.7, 0.2)
            p.area(low[::-1] + top, pl, 1, 0.12)
            for k in range(len(top)):
                if k % 4 == 0:
                    p.line([top[k], low[k]], 0.55, dk, 0.85, 0.2)
            p.line(neck, 0.6, ln, 0.7, 0.15)
            for s in (-1, 1):
                p.area([(s * 0.70, 440), (s * 0.66, 556), (s, 540), (s, 440)], pl, 0.8, 0.3)
                for k in range(4):
                    p.line([(s * 0.72, 470 + 22 * k), (s, 462 + 24 * k)], 0.55, dk, 0.7, 0.25)
        else:
            p.line(neck, 0.6, ln, 0.7, 0.15)
        if back:
            p.line([(0, 590), (0, 690)], 0.45, dk, 0.9, 0.12)
        # the sash
        p.area([(-1, 690), (1, 690), (1, 718), (-1, 718)], L['sash'], 1, 0.1)
        p.area([(-1, 696), (1, 698), (1, 705), (-1, 703)], pl, 0.9, 0.3)
        for y in (690, 718):
            p.line([(-1, y), (1, y)], 0.6, ln, 0.75, 0.15)
        for s in (-1, 1):
            p.area([(s, y0), (s, y1), (s * 0.88, y1), (s * 0.88, y0)], dk, 0.35, 0.9)
        if not back:
            bow(p, L, 0.36, 704)
        if who == 'ex':  # the hem's in ribbons
            p.area([(-1, 1078)] + [(-1 + 2 * k / 26, 1078 - (12 + 44 * rnd.random() if k % 2 else 4)) for k in range(27)] + [(1, 1078)], ln, 0.9, 0.12)
        else:
            p.line([(-1, 1070), (1, 1070)], 0.5, dk, 0.8, 0.15)
        p.done(atlas)


def rest(who, L, atlas):
    S, lit = L['shade'], L['light']
    for name, joint in (('arm', 0.62), ('leg', 0.10)):
        p = Part(name, (0, 0, 1, 1), L['skin'])
        p.line([(0.42, -0.1), (0.46, 0.5), (0.42, 1.1)], 5, lit, 0.5, 1.8)
        for x in (0, 1):
            p.line([(x, -0.1), (x, 1.1)], 2.6, S, 0.32, 1.4)
        p.oval(0.5, joint, 0.28, 0.035, S, 0.35, 0.9)
        p.oval(0.45, joint - 0.05, 0.2, 0.025, lit, 0.4, 0.8)
        if name == 'leg':
            p.oval(0.62, 0.42, 0.16, 0.2, S, 0.2, 1.4)
        p.done(atlas)
    p = Part('hand', (0, 0, 1, 1), L['skin'])
    p.oval(0.45, 0.3, 0.3, 0.16, lit, 0.45, 1.2)
    for x in (0.27, 0.52, 0.76):
        p.line([(x, 0.52), (x + 0.02, 1)], 0.6, mix(S, (90, 40, 34), 0.35), 0.85, 0.15)
    for x in (0.14, 0.40, 0.64, 0.88):
        p.oval(x, 0.50, 0.06, 0.03, S, 0.45, 0.4)
        p.oval(x, 0.95, 0.055, 0.05, (236, 160, 156) if who != 'ex' else (70, 18, 32), 0.9, 0.12)
    if who == 'ex':
        p.area([(0, 0.72), (1, 0.72), (1, 1), (0, 1)], (74, 20, 34), 0.75, 1.6)
    p.done(atlas)
    # the shoe from the side, heel on the left
    c = L['shoe']
    d = mix(c, (96, 78, 66), 0.5)
    p = Part('shoe', (0, 0, 24, 16), L['skin'])
    p.oval(9, 2, 8, 6, S, 0.2, 1.4)
    p.area(curve([(0, 4.2), (3, 6.0), (6, 9.0), (10, 10.2), (15, 8.6), (19, 7.4), (24, 9)]) + [(24, 16), (0, 16)], c, 1, 0.1)
    p.line([(0, 4.2), (3, 6.0), (6, 9.0), (10, 10.2), (15, 8.6), (19, 7.4), (24, 9)], 0.6, d, 0.9, 0.12)
    p.area([(0, 13.6), (24, 13.6), (24, 16), (0, 16)], d, 0.8, 0.25)
    p.oval(20, 10.5, 3, 1.4, (255, 250, 240), 0.6, 0.6)
    p.line([(11.4, 0), (11.0, 5), (10.4, 10.4)] if who == 'maid' else [(7.4, 3.4), (10.8, 4.6), (13.4, 8.8)], 1.5, c, 1, 0.1)
    if who == 'maid':
        p.line([(1, 3.6), (7, 4.4), (12, 3.2)], 1.3, c, 1, 0.1)
    p.done(atlas)
    # the corsage: a rose, its leaves round it
    p = Part('corsage', (-1, -1, 1, 1), LEAF)
    for k in range(9):
        a = k * 0.7
        p.oval(math.cos(a) * 0.76, math.sin(a) * 0.76, 0.26, 0.2, mix(LEAF, (240, 240, 210) if k % 3 == 0 else (30, 60, 30), 0.6 if k % 3 == 0 else 0.3), 1, 0.2)
    rose = (226, 140, 152)
    p.oval(0, 0, 0.66, 0.62, mix(rose, (110, 40, 60), 0.35), 1, 0.15)
    for k in range(13):
        a, r = k * 2.4, 0.52 * (1 - k / 14)
        p.oval(math.cos(a) * r, math.sin(a) * r, 0.24 - k * 0.008, 0.2 - k * 0.006, mix(rose, (255, 220, 216) if k % 2 else (150, 60, 84), 0.5 if k % 2 else 0.35), 0.95, 0.12)
    if who == 'ex':  # (she's got no corsage: her talons are here, root at the bottom, lit side and dark side)
        p = Part('corsage', (0, 0, 1, 1), (206, 26, 44))
        p.area([(0, 0.62), (1, 0.55), (1, 1), (0, 1)], (34, 10, 18), 1, 1.6)
        p.area([(0, 0), (1, 0), (1, 0.13), (0, 0.17)], (255, 232, 204), 1, 1.0)
        p.area([(0.5, 0), (1, 0), (1, 1), (0.5, 1)], (30, 4, 14), 0.42, 0.2)
        p.line([(0.16, 0.1), (0.2, 0.6)], 1.4, (255, 150, 140), 0.7, 0.4)
    p.done(atlas)
    for name, col in (('cloth', L['cloth']), ('sole', mix(L['shoe'], (90, 74, 62), 0.6)), ('strap', L['shoe'])):
        Part(name, (0, 0, 1, 1), col).done(atlas)
    p = Part('sash', (0, 0, 1, 1), L['sash'])
    p.area([(0, 0.3), (1, 0.3), (1, 0.5), (0, 0.5)], L['pale'], 0.9, 0.5)
    p.area([(0, 0.8), (1, 0.8), (1, 1), (0, 1)], L['dark'], 0.7, 0.5)
    p.done(atlas)
    # her neck: her skin, with the shade of her chin on it
    p = Part('skin', (0, 0, 1, 1), L['skin'])
    p.area([(0, -0.2), (1, -0.2), (1, 0.42), (0, 0.42)], S, 0.38, 1.2)
    p.done(atlas)


def paint(who, path):
    L = LOOKS[who]
    atlas = Image.new('RGB', (128, 128), tuple(int(v) for v in L['skin']))
    face(who, L, atlas)
    hair(who, L, atlas)
    dress(who, L, atlas)
    rest(who, L, atlas)
    # few colours, in steps, and hard edges between them: no blending
    for name, (x0, y0, x1, y1) in CELL.items():
        n = {'face': 40, 'fringe': 20, 'side': 20, 'front': 40, 'back': 24}.get(name, 8)
        c = atlas.crop((x0, y0, x1, y1)).filter(ImageFilter.UnsharpMask(1.2, 70, 0)).quantize(n, kmeans=6, dither=Image.Dither.NONE).convert('RGB')
        atlas.paste(c, (x0, y0))
    px = np.asarray(atlas).astype(np.float32)
    grain = np.random.default_rng(5).uniform(-5, 5, px.shape[:2])  # (the others' grain)
    atlas = Image.fromarray((px + grain[..., None]).clip(0, 255).astype(np.uint8))
    atlas.save(path)


if __name__ == '__main__':
    import sys
    for w in LOOKS:
        paint(w, f'{sys.argv[1]}/{w}.png')
