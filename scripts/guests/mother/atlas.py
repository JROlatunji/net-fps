"""The Mother of the Groom's textures, every pixel of them drawn here, in the other guests' style: hard pixels
and a few stepped tones of each colour. The Groom's concept sheet (docs/images/mother-of-the-groom-concept.jpg)
is what she's meant to look like; nothing's copied off it (his, Dec 25: don't use it as a texture).
One 128x128 for her as she is, one for her in a rage, and a 256x128 of each for her first-person hands.
body.py and hands.py know where every piece is (BOX here)."""
import math, os, random
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

# where each piece is: x0, y0, x1, y1
BOX = dict(face=(0, 0, 48, 48), front=(0, 48, 64, 128), hair=(48, 0, 80, 44), leg=(80, 0, 92, 44), neck=(92, 0, 104, 20), arm=(92, 20, 104, 44),
           sleeve=(104, 0, 128, 44), hand=(64, 44, 84, 58), side=(84, 44, 104, 58), bag=(64, 58, 104, 88), shoe=(104, 44, 128, 60), skirt=(64, 88, 104, 128), back=(104, 88, 128, 128))
# plain patches: a colour each, 6 px square (its middle is what's used)
FLAT = {n: (107 + 6 * (i % 4), 63 + 6 * (i // 4)) for i, n in enumerate(
    ('strap', 'gold', 'pearl', 'trim', 'sole', 'inside', 'strapdark', 'cloth', 'skin', 'wound', 'shirt', 'curl', 'dark', 'pearldark', 'fire', 'shoeflat'))}


def clamp(c):
    return tuple(max(0, min(255, int(round(v)))) for v in c)


def tint(c, v):
    return clamp(k + v for k in c)


def mix(a, b, t):
    return clamp(p + (q - p) * t for p, q in zip(a, b))


def tone(c, n):
    # n steps up (towards a warm light) or down (towards a warm dark)
    return mix(c, (255, 236, 206), 0.17 * n) if n > 0 else clamp(v * m ** -n for v, m in zip(c, (0.87, 0.81, 0.80)))


SKIN = {False: (226, 164, 132), True: (222, 142, 116)}
NAVY = (70, 80, 112)


# her tweed: checks two pixels wide, a pale thread through every fourth
def tweed(x, y, rng, base=NAVY):
    v = (9 if (x // 2) % 2 else -9) + (8 if (y // 2) % 2 else -8)
    c = tint(base, v + rng.randint(-5, 5))
    if y % 6 == 2 and (x + rng.randint(0, 1)) % 3:
        c = mix(c, (176, 170, 158), 0.42)
    if x % 6 == 3 and (y + rng.randint(0, 1)) % 3:
        c = mix(c, (150, 158, 184), 0.34)
    return c


class Sheet:
    def __init__(self, size, seed):
        self.im = Image.new('RGB', size, (40, 42, 48))
        self.d = ImageDraw.Draw(self.im)
        self.rng = random.Random(seed)

    def fill(self, box, f):
        x0, y0, x1, y1 = box
        for y in range(y0, y1):
            for x in range(x0, x1):
                c = f((x + 0.5 - x0) / (x1 - x0), (y + 0.5 - y0) / (y1 - y0), x, y)
                if c is not None:
                    self.im.putpixel((x, y), clamp(c))

    def noisy(self, c, g=3):
        return tint(c, self.rng.randint(-g, g))

    # a rip in the cloth: ragged, dark at the edge, her underneath
    def rip(self, box, x, y, w, h, skin):
        x0, y0, x1, y1 = box
        for j in range(-h, h + 1):
            half = w * (1 - (abs(j) / (h + 0.6)) ** 1.4) + self.rng.choice((-0.7, 0, 0.5))
            for i in range(-w - 2, w + 3):
                X, Y = x + i + j // 3, y + j
                if not (x0 <= X < x1 and y0 <= Y < y1):
                    continue
                if abs(i) <= half - 0.6:
                    self.im.putpixel((X, Y), self.noisy(tint(skin, -8 if i < 0 else 6), 4))
                elif abs(i) <= half + 0.8:
                    self.im.putpixel((X, Y), (24, 24, 38))


BAYER = (0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5)


# the PlayStation's own way with it: hard pixels out of sixteen colours a piece, more contrast, a bit of dither
def crunch(im, pieces):
    for box, dots, punch, colours in pieces:
        q = im.crop(box)
        px = [q.getpixel((x, y)) for y in range(q.height) for x in range(q.width)]
        mid = [sum(c[i] for c in px) / len(px) for i in range(3)]
        for y in range(q.height):
            for x in range(q.width):
                n = (BAYER[(y % 4) * 4 + x % 4] - 7.5) / 7.5 * dots
                q.putpixel((x, y), clamp(m + (v - m) * punch + n for v, m in zip(q.getpixel((x, y)), mid)))
        im.paste(q.quantize(colours, Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB'), box[:2])
    return im.point([v >> 3 << 3 | v >> 5 for v in range(256)] * 3)  # (15-bit colour)


# --- her face, ear to ear: a half at a time, h px out from the middle
# an eye, from beside her nose outwards, a row a string: D lash, W white, I iris, P pupil, G glint, s eyeshadow,
# d under it, r red raw
EYES = {False: (15, ['...sssssss..',
                     '..sssssssss.',
                     '..DDDDDDDD.D',
                     '.DWWIIIWWDD.',
                     '..WWIPIWWD..',
                     '...WIIIWd...',
                     '....dddd....']),
        True: (13, ['.ssssssss...',
                    '.DDDDDDDDD..',
                    '.DWWWWWWWDD.',
                    '.DWWIIWWWWD.',
                    '.DWWIPWWWWD.',
                    '.rWWWWWWWD..',
                    '..rrrrrrr...',
                    '...ddddd....'])}
# (half her mouth: how far out each colour goes, a row at a time. l lip, k dark, u its shine, t teeth, g tongue)
MOUTH = {False: [(34, 'l3 .5 k7'), (35, 'k6 l7'), (36, 'u4 l6'), (37, 'l3')],
         True: [(29, 'l6'), (30, 'l1 t6 l8'), (31, 't7 l9'), (32, 'k8 l9'), (33, 'k8 l9'), (34, 'k8 l9'), (35, 'k8 l9'), (36, 'g4 k8 l9'), (37, 'g5 k7 l8'), (38, 'g5 k7 l8'), (39, 't5 k6 l8'), (40, 't5 l7'), (41, 'l6'), (42, 'l3')]}


def face(s, rage):
    im, d, skin = s.im, s.d, SKIN[rage]
    d.rectangle((0, 0, 47, 47), fill=tone(skin, -1))

    def px(h, v, c):
        for x in (24 + h, 23 - h):
            if 0 <= x < 48 and 0 <= v < 48:
                im.putpixel((x, v), c)

    def half(pts, c):
        d.polygon([(24 + h, v) for h, v in pts], fill=c)
        d.polygon([(23 - h, v) for h, v in pts], fill=c)

    def stroke(pts, c):
        for (h, v), (H, U) in zip(pts, pts[1:]):
            n = max(abs(H - h), abs(U - v), 1)
            for i in range(n + 1):
                px(round(h + (H - h) * i / n), round(v + (U - v) * i / n), c)
    blush = mix(skin, (206, 84, 78), 0.34 if not rage else 0.55)
    half([(0, 0), (20, 0), (20, 22), (17, 33), (10, 44), (0, 47)], skin)
    half([(0, 3), (13, 3), (15, 9), (12, 13), (0, 11)], tone(skin, 1))
    eye0, eye = EYES[rage]
    key = dict(D=(40, 24, 24), W=(250, 242, 232), I=(82, 126, 158), P=(18, 18, 26), s=(168, 116, 112) if not rage else (128, 44, 48), d=tone(skin, -2), r=(190, 60, 58))
    if not rage:
        half([(6, 24), (15, 23), (14, 29), (7, 30)], tone(skin, 1))   # cheekbones, and their colour
        half([(10, 26), (17, 24), (15, 31), (11, 31)], blush)
        half([(0, 41), (5, 41), (4, 45), (0, 45)], tone(skin, 1))     # chin
        stroke([(5, 30), (8, 33), (9, 36)], tone(skin, -1))           # laughter lines. Polite laughter
        stroke([(2, 6), (8, 6)], tone(skin, -0.5))
        stroke([(15, 20), (17, 21)], tone(skin, -1))
        for h, v in ((3, 14), (4, 13), (5, 12), (6, 11), (7, 11), (8, 10), (9, 10), (10, 10), (11, 11), (12, 11), (13, 12), (14, 13)):
            px(h, v, (138, 98, 58))
            if 4 < h < 11:
                px(h, v + 1, (138, 98, 58))
        nose = 29
    else:
        half([(4, 20), (18, 18), (16, 32), (9, 30)], blush)           # purple in the face
        half([(9, 22), (15, 21), (14, 27), (11, 28)], tone(blush, 1))
        for pts in ([(2, 12), (3, 7)], [(0, 10), (1, 6)]):            # her brow, all of it down
            stroke(pts, tone(skin, -3))
        stroke([(2, 4), (10, 2)], tone(skin, -2))
        stroke([(3, 6), (11, 4)], tone(skin, -1))
        for pts in ([(13, 2), (12, 5), (14, 8), (13, 10)], [(17, 24), (15, 27), (17, 31)]):  # veins
            stroke(pts, (150, 70, 92))
        stroke([(5, 24), (9, 28), (12, 34), (11, 40)], tone(skin, -3))  # either side of her mouth
        stroke([(6, 24), (10, 28), (13, 34)], tone(skin, -1))
        for i, (h, v) in enumerate(((1, 14), (2, 14), (3, 13), (4, 12), (5, 12), (6, 11), (7, 10), (8, 9), (9, 9), (10, 8), (11, 7), (12, 7), (13, 7), (14, 8))):
            px(h, v, (74, 44, 26))
            px(h, v - 1, (112, 74, 38))
        nose = 26
    for v in range(14, nose):                                          # down her nose
        px(0, v, tone(skin, 1))
        if v > 18:
            px(2, v, tone(skin, -1))
    for h, v, n in ((0, nose - 1, 2), (1, nose - 1, 1), (0, nose + 1, -2), (1, nose + 1, -1), (2, nose + 1, -3), (3, nose, -2), (3, nose - 1, -1)):
        px(h, v, tone(skin, n))
    if rage:
        for h, v in ((3, 26), (4, 25), (4, 26), (3, 27)):              # nostrils
            px(h, v, (92, 28, 30))
    for v, row in enumerate(eye):
        for n, ch in enumerate(row):
            if ch != '.':
                px(3 + n, eye0 + v, key[ch])
    for x in ((24 + 8, 23 - 7) if not rage else (24 + 8, 23 - 7)):      # one glint each, on the same side: one light
        im.putpixel((x, eye0 + (3 if not rage else 3)), (255, 255, 255))
    lip = (190, 62, 70)
    ink = {'l': lip, 'k': (64, 16, 22), 'u': tone(lip, 2), 't': (250, 242, 222), 'g': (196, 74, 78), '.': None}
    if not rage:
        ink['k'] = tone(lip, -2)
    for v, spec in MOUTH[rage]:
        h = 0
        for part in spec.split():
            for h in range(h, int(part[1:]) + 1):
                if ink[part[0]]:
                    px(h, v, ink[part[0]])
            h += 1
    if not rage:
        px(8, 33, tone(skin, -2))                                      # (the corners, just up)
    else:
        for h in (1, 3, 5):                                            # between her teeth
            px(h, 31, (206, 188, 164))
            px(h, 40, (206, 188, 164))


# --- her jacket's front, 64 across and 80 down: lapels, blouse, pearls, buttons, pockets
def jacket(s, rage):
    d, rng, skin = s.d, s.rng, SKIN[rage]
    x0, y0, x1, y1 = BOX['front']
    P = lambda pts, m=1: [(x0 + 31.5 + m * h, y0 + v) for h, v in pts]
    s.fill(BOX['front'], lambda u, v, X, Y: tint(tweed(X, Y, rng), 8 - 26 * abs(u * 2 - 1) ** 2 - (14 if 0.42 < v < 0.62 else 0) + (10 if 0.2 < v < 0.36 and 0.15 < abs(u - 0.5) < 0.35 else 0)))
    gold, ink = (214, 184, 116), (28, 32, 52)
    d.polygon(P([(-14, 0), (14, 0), (0, 31)]), fill=skin)              # her neck, then the blouse
    d.polygon(P([(-6, 0), (6, 0), (4, 9), (-4, 9)]), fill=tone(skin, -1))
    d.line(P([(-3, 13), (-1, 19)]), fill=tone(skin, -1))
    for m in (1, -1):
        d.polygon(P([(13, 6), (15, 10), (1, 32), (0, 24)], m), fill=(142, 170, 196))
        d.line(P([(12, 8), (0, 25)], m), fill=(96, 122, 152))
        d.line(P([(14, 11), (1, 31)], m), fill=(178, 202, 220))
        lapel = [(14, 0), (21, 2), (25, 11), (18, 14), (23, 18), (1, 38), (0, 34), (13, 10)]
        d.polygon(P(lapel, m), fill=tint(NAVY, 12))
        for X in range(x0, x1):                                        # (the same tweed, catching the light)
            for Y in range(y0, y0 + 40):
                if s.im.getpixel((X, Y)) == tint(NAVY, 12):
                    s.im.putpixel((X, Y), tint(tweed(X, Y, rng), 16))
        d.line(P([(14, 0), (13, 10), (0, 34)], m), fill=ink)
        d.line(P([(22, 1), (26, 12), (20, 14), (25, 18), (2, 39)], m), fill=ink)
        d.line(P([(21, 2), (24, 11), (17, 13), (22, 18), (1, 37)], m), fill=gold)
        d.line(P([(19, 40), (17, 56), (20, 78)], m), fill=tint(NAVY, -34))  # darts
        d.polygon(P([(12, 60), (26, 58), (27, 64), (13, 66)], m), fill=tint(NAVY, 8))  # pockets
        d.line(P([(12, 60), (26, 58)], m), fill=ink)
        d.line(P([(12, 61), (13, 66), (27, 64)], m), fill=gold)
        d.line(P([(12, 67), (27, 65)], m), fill=ink)
        d.line(P([(5, 78), (31, 77)], m), fill=gold)                   # the hem
        d.line(P([(5, 79), (31, 79)], m), fill=ink)
    d.line(P([(1, 38), (1, 66), (7, 79)]), fill=ink)                   # where it does up
    d.line(P([(0, 38), (0, 66), (5, 79)]), fill=gold)
    d.line(P([(-1, 68), (-6, 78)]), fill=gold)
    d.polygon(P([(0.5, 70), (5, 79), (-4, 79)]), fill=tint(NAVY, -30))
    for v in (43, 53, 63)[rage:]:                                      # (the top one's gone)
        a, b = x0 + 26, y0 + v
        d.rectangle((a, b, a + 3, b + 3), fill=(96, 62, 22))
        d.rectangle((a, b, a + 2, b + 2), fill=(222, 172, 74))
        s.im.putpixel((a, b), (255, 236, 170))
    for h, v in ((13, 1), (12, 5), (10, 9), (7, 12), (4, 14), (1, 15), (-2, 15), (-5, 14), (-8, 12), (-11, 9), (-13, 5), (-14, 1)):
        X, Y = x0 + 31 + h, y0 + v
        d.rectangle((X, Y, X + 2, Y + 2), fill=(158, 124, 108))
        d.rectangle((X, Y, X + 1, Y + 1), fill=(244, 234, 220))
        s.im.putpixel((X, Y), (255, 255, 255))
    if rage:
        for x, y, w, h in ((13, 84, 3, 5), (50, 79, 3, 6), (44, 104, 2, 5), (9, 110, 3, 4), (55, 117, 2, 5), (20, 121, 3, 3)):
            s.rip(BOX['front'], x, y, w, h, skin)


# leather, lit from above and to one side
def leather(s, u, v, rage):
    c = tone((196, 112, 54), 1 - 2.4 * v - 1.2 * abs(u - 0.35))
    return s.noisy(tint(c, -12 if rage else 0), 4)


# strands, tied on both edges: light in two bands, dark at the ends
def hair(s, box, rage):
    x0, y0, x1, y1 = box
    a, b, c = (142, 98, 46), (206, 164, 92), (246, 218, 150)
    rng, d = s.rng, s.d
    d.rectangle((x0, y0, x1 - 1, y1 - 1), fill=b)
    for _ in range(44):
        x, y, n = rng.randint(x0, x1 - 1), rng.randint(y0 - 6, y1 - 6), rng.randint(8, 22)
        lean = rng.choice((-1, 0, 0, 1)) * (3 if rage else 1)
        q = rng.choice((a, mix(a, b, 0.5), mix(a, b, 0.5), mix(b, c, 0.6)))
        for i in range(n):
            X, Y = x + round(lean * i / n), y + i
            if x0 <= X < x1 and y0 <= Y < y1:
                s.im.putpixel((X, Y), q)
    for _ in range(24):
        x, y = rng.randint(x0, x1 - 1), rng.choice((rng.randint(y0 + 5, y0 + 10), rng.randint(y0 + 24, y0 + 29)))
        d.line((x, y, x, y + rng.randint(3, 7)), fill=c)
    for x in range(x0, x1):
        for y in range(y1 - rng.randint(3, 6), y1):
            s.im.putpixel((x, y), mix(s.im.getpixel((x, y)), a, 0.7))


def paint(rage, path):
    s = Sheet((128, 128), 11 if rage else 5)
    fill, rng = s.fill, s.rng
    skin = SKIN[rage]
    face(s, rage)
    jacket(s, rage)

    # --- cloth: sleeve, skirt, back
    ax, ay = BOX['sleeve'][:2]
    fill(BOX['sleeve'], lambda u, v, X, Y: tint(tweed(X, Y, rng), 10 - 26 * abs(u - 0.45) - 8 * v))
    if not rage:
        for y, c in ((40, (30, 34, 56)), (41, (196, 172, 112)), (42, (150, 126, 74)), (43, (30, 34, 56))):
            s.d.line((ax, y, 127, y), fill=c)
        for y in (30, 34, 38):
            s.d.rectangle((ax + 1, y - 1, ax + 2, y), fill=(226, 180, 86))
    else:
        for x, y, w, h in ((8, 9, 3, 5), (17, 20, 3, 4), (6, 29, 2, 5), (15, 37, 3, 4)):
            s.rip(BOX['sleeve'], ax + x, y, w, h, skin)
    x0, y0, x1, y1 = BOX['skirt']
    fill(BOX['skirt'], lambda u, v, X, Y: tint(tweed(X, Y, rng, tint(NAVY, -4)), 9 - 30 * abs(u - 0.5) ** 1.5 * 2 - (18 if v < 0.12 else 0)))
    if rage:
        for x, y, w, h in ((9, 17, 3, 6), (28, 26, 4, 5), (18, 34, 3, 4), (34, 10, 2, 4)):
            s.rip(BOX['skirt'], x0 + x, y0 + y, w, h, skin)
    else:
        s.d.line((x0, y1 - 1, x1, y1 - 1), fill=(30, 34, 56))
    x0, y0, x1, y1 = BOX['back']
    fill(BOX['back'], lambda u, v, X, Y: tint(tweed(X, Y, rng), 6 - 20 * v + (-20 if X == x0 else 0)))
    s.d.line((x0, y1 - 3, x1, y1 - 3), fill=(196, 172, 112))
    s.d.line((x0, y1 - 1, x1, y1 - 1), fill=(30, 34, 56))
    s.d.line((x0, y0 + 2, x1, y0 + 2), fill=(196, 172, 112))
    if rage:
        s.rip(BOX['back'], x0 + 14, y0 + 13, 3, 6, skin)
        s.rip(BOX['back'], x0 + 7, y0 + 28, 2, 5, skin)

    hair(s, BOX['hair'], rage)

    # --- skin: legs, neck, forearms, hands
    fill(BOX['leg'], lambda u, v, X, Y: s.noisy(tint(skin, 12 - 40 * abs(u - 0.4) - (16 if 0.32 < v < 0.4 else 0)), 3))
    fill(BOX['neck'], lambda u, v, X, Y: s.noisy(tint(skin, -14 - 30 * abs(u - 0.5) - 20 * (1 - v)), 3))
    fill(BOX['arm'], lambda u, v, X, Y: s.noisy(tint(skin, 8 - 34 * abs(u - 0.45)), 3))
    if rage:
        for box in ('neck', 'arm'):  # veins, and the cords of her neck
            a, b, c, e = BOX[box]
            for x in (a + 3, a + 8):
                for y in range(b + 1, e - 1):
                    xx = x + (y // 4) % 2
                    s.im.putpixel((xx, y), tint(skin, -58))
                    s.im.putpixel((xx + 1, y), tint(skin, 22))

    def hand(u, v, X, Y):
        c = tint(skin, 8 - 22 * abs(u - 0.5))
        if v > 0.45:
            f = (u * 4) % 1
            c = tint(c, -54 if f < 0.2 else 10 if f < 0.55 else -4)
            if v > 0.86:
                c = (196, 60, 70) if 0.25 < f < 0.95 else c
        elif v > 0.32:
            c = tint(c, 16 if (u * 4) % 1 < 0.6 else -14)
        elif rage and (X + Y // 2) % 6 == 0:
            c = tint(c, -44)
        return s.noisy(c, 3)
    fill(BOX['hand'], hand)

    # --- shoes: navy leather, a shine on the toe
    def shoe(u, v, X, Y):
        c = tint((62, 72, 112), 20 - 34 * abs(u - 0.4) * 2 + (26 if 0.55 < v < 0.75 and 0.25 < u < 0.5 else 0))
        if v < 0.4 and 0.2 < u < 0.8:
            c = tint(skin, -8)
        if rage and rng.random() < 0.12:
            c = mix(c, (170, 120, 100), 0.6)
        return s.noisy(c, 4)
    fill(BOX['shoe'], shoe)

    # --- the bag: its front, with the strap and clasp
    x0, y0, x1, y1 = BOX['bag']
    fill(BOX['bag'], lambda u, v, X, Y: leather(s, u, v, rage))
    im, d = s.im, s.d
    lea, dark = (188, 104, 48), (92, 44, 18)
    d.rectangle((x0, y0 + 8, x1 - 1, y0 + 11), fill=lea)
    d.line((x0, y0 + 7, x1, y0 + 7), fill=dark)
    d.line((x0, y0 + 12, x1, y0 + 12), fill=dark)
    d.rectangle((x0 + 16, y0 + 6, x0 + 23, y0 + 15), fill=(120, 80, 20))
    d.rectangle((x0 + 16, y0 + 6, x0 + 22, y0 + 14), fill=(238, 198, 88))
    d.rectangle((x0 + 18, y0 + 8, x0 + 20, y0 + 10), fill=(120, 80, 20))
    d.line((x0 + 16, y0 + 6, x0 + 22, y0 + 6), fill=(255, 238, 170))
    d.line((x0 + 32, y0 + 12, x0 + 32, y0 + 18), fill=dark)  # its tag
    d.polygon([(x0 + 30, y0 + 18), (x0 + 34, y0 + 18), (x0 + 35, y0 + 24), (x0 + 32, y0 + 26), (x0 + 29, y0 + 24)], fill=lea, outline=dark)
    d.line((x0, y0, x1, y0), fill=dark)
    d.line((x0, y1 - 1, x1, y1 - 1), fill=dark)
    for x in (x0, x1 - 1):
        d.line((x, y0, x, y1), fill=dark)
    for y in range(y0 + 2, y1 - 2, 2):  # (saddle stitching)
        for x in (x0 + 2, x1 - 3):
            im.putpixel((x, y), (238, 186, 122))
    if rage:  # scuffed, split, and smouldering
        for pts in (((3, 20), (8, 23), (7, 27), (13, 29)), ((37, 17), (31, 21), (33, 25), (27, 28)), ((10, 14), (13, 18), (11, 21))):
            pts = [(x0 + a, y0 + b) for a, b in pts]
            d.line(pts, fill=(44, 16, 10), width=2)
            for a, b in pts:
                if y0 < b < y1 - 1:
                    im.putpixel((a, b), (255, 128, 40))
        for _ in range(26):
            x, y = rng.randrange(x0 + 2, x1 - 2), rng.randrange(y0 + 13, y1 - 2)
            im.putpixel((x, y), mix(im.getpixel((x, y)), (236, 180, 130), 0.5))
    fill(BOX['side'], lambda u, v, X, Y: s.noisy(mix((150, 76, 30), (92, 44, 18), abs(u - 0.5) * 1.5), 5))

    for n, c in dict(strap=(176, 92, 40), gold=(226, 178, 78), pearl=(250, 242, 228), trim=(196, 172, 112), sole=(30, 30, 40), inside=(52, 26, 14), strapdark=(118, 56, 22),
                     cloth=(58, 70, 108), skin=skin, wound=(170, 60, 50), shirt=(150, 178, 200), curl=(214, 170, 98), dark=(24, 24, 36), pearldark=(196, 180, 164),
                     fire=(255, 126, 38), shoeflat=(58, 68, 106)).items():
        x, y = FLAT[n]
        d.rectangle((x - 3, y - 3, x + 2, y + 2), fill=c)
    d.rectangle((104, 60, 104, 87), fill=(40, 42, 48))

    B = BOX
    im = crunch(im, [(B['face'], 2, 1, 32), (B['front'], 2, 1.05, 72), (B['hair'], 3, 1.05, 10), (B['leg'], 4, 1.1, 10), (B['neck'], 4, 1.1, 10), (B['arm'], 4, 1.1, 10),
                     (B['sleeve'], 3, 1.15, 14), (B['skirt'], 3, 1.15, 14), (B['back'], 3, 1.15, 14), (B['hand'], 3, 1.1, 12), (B['shoe'], 4, 1.15, 10), (B['bag'], 4, 1.15, 16), (B['side'], 4, 1.1, 8)])
    im.save(path)


# ---------------------------------------------------------------- her own hands, seen by her
# skin (0..88) as ../trio-atlas.py lays it out, a sleeve (88..128), and the bag (128..256)
def paint_hands(rage, path):
    s = Sheet((256, 128), 7 if rage else 3)
    fill, rng, d, im = s.fill, s.rng, s.d, s.im
    skin = SKIN[rage]

    def back(u, v, x, y):
        k = 8 - abs(32 - x) * 0.72 - 15 * math.exp(-((y - 17) / 5.5) ** 2) * (0.55 + 0.45 * math.cos((x - 9) * 0.42))
        return s.noisy(tint(skin, k + 6 * math.exp(-((y - 58) / 16) ** 2) - 9 * (y > 86) * min(1, (y - 86) / 20)), 3)
    fill((0, 0, 64, 128), back)
    for i, x in enumerate((9, 24, 39, 54)):
        d.ellipse((x - 6, 11, x + 6, 22), fill=tint(skin, -24 if not rage else -40))
        d.ellipse((x - 4, 12, x + 4, 18), fill=tint(skin, 18 if not rage else 34))
        end = 32 + (x - 32) * 0.5
        d.line([(x - 1, 23), (end - 1, 60)], fill=tint(skin, -13 if not rage else -34), width=2)
        d.line([(x + 1, 23), (end + 1, 59)], fill=tint(skin, 12), width=2)
    if rage:  # every vein she's got
        for pts in (((14, 26), (20, 42), (16, 58), (24, 78), (20, 100), (27, 124)), ((46, 24), (40, 44), (47, 60), (40, 84), (46, 104), (41, 126)), ((20, 42), (31, 52), (40, 44)), ((24, 78), (33, 88), (40, 84))):
            d.line([(x + 1, y) for x, y in pts], fill=tint(skin, 26), width=2)
            d.line(pts, fill=(158, 78, 84), width=2)
    fill((64, 0, 88, 90), lambda u, v, x, y: s.noisy(tint(skin, 9 - abs(76 - x) * 2.3 - (16 if y % 26 < 2 else 0) + (9 if y % 26 in (4, 5, 6) else 0)), 3))
    d.rectangle((64, 0, 87, 14), fill=(190, 44, 58))  # her nails, just done
    d.rectangle((69, 2, 73, 11), fill=(244, 130, 136))
    d.line((64, 15, 87, 15), fill=tint(skin, -48))
    for y in (25, 51, 77):
        d.line((66, y, 86, y), fill=tint(skin, -46))
    d.rectangle((64, 90, 87, 127), fill=tint(skin, -18))
    d.rectangle((66, 94, 76, 104), fill=(236, 190, 84))   # (gold)
    d.rectangle((66, 94, 70, 97), fill=(255, 238, 176))
    d.rectangle((66, 108, 76, 118), fill=(226, 240, 255))  # (a diamond)
    d.rectangle((66, 108, 70, 111), fill=(255, 255, 255))
    d.rectangle((78, 108, 86, 118), fill=(255, 120, 34))   # (embers)
    # the sleeve: 40 round, its cuff at the top
    fill((88, 0, 128, 128), lambda u, v, x, y: tint(tweed(x, y, rng), 14 * math.cos((x - 100) * 0.16) - 6))
    if not rage:
        for y, c in ((0, (30, 34, 56)), (1, (30, 34, 56)), (2, (204, 180, 118)), (3, (204, 180, 118)), (4, (150, 126, 74)), (5, (30, 34, 56))):
            d.line((88, y, 127, y), fill=c)
        for y in (12, 20, 28):
            d.ellipse((96, y, 101, y + 5), fill=(120, 80, 20))
            d.ellipse((96, y, 100, y + 4), fill=(236, 190, 84))
    else:
        for x, y, w, h in ((98, 22, 4, 8), (118, 40, 4, 7), (104, 62, 4, 8), (120, 88, 3, 7)):
            s.rip((88, 0, 128, 128), x, y, w, h, skin)
        for x in range(88, 128):  # frayed
            for y in range(0, 2 + (x * 7) % 5):
                im.putpixel((x, y), (30, 32, 50) if y % 2 else (150, 158, 184))

    # the bag: front (128..208 by 0..60), its side (208..248), handles, top
    fill((128, 0, 208, 60), lambda u, v, x, y: leather(s, u, v, rage))
    lea, dark, pale = (190, 104, 48), (88, 40, 16), (240, 188, 124)
    d.rectangle((128, 15, 207, 23), fill=lea)
    d.line((128, 16, 207, 16), fill=tint(lea, 26))
    d.line((128, 14, 207, 14), fill=dark)
    d.line((128, 24, 207, 24), fill=dark)
    d.rectangle((158, 10, 177, 30), fill=(110, 72, 18))
    d.rectangle((158, 10, 175, 28), fill=(236, 194, 84))
    d.rectangle((160, 12, 174, 14), fill=(255, 238, 170))
    d.ellipse((163, 16, 171, 24), fill=(110, 72, 18))
    d.rectangle((166, 19, 173, 21), fill=(255, 224, 130))
    d.rectangle((186, 24, 189, 38), fill=lea)  # the tag
    d.polygon([(183, 38), (192, 38), (194, 50), (187, 55), (181, 50)], fill=lea, outline=dark)
    d.rectangle((128, 0, 207, 59), outline=dark)
    for x in range(132, 204, 3):
        for y in (3, 56):
            im.putpixel((x, y), pale)
    for y in range(4, 57, 3):
        for x in (131, 204):
            im.putpixel((x, y), pale)
    fill((208, 0, 256, 60), lambda u, v, x, y: s.noisy(mix((158, 82, 34), dark, abs(u - 0.5) * 1.3), 5))
    d.line((232, 4, 232, 56), fill=dark, width=2)
    fill((128, 62, 208, 78), lambda u, v, x, y: s.noisy(tint(lea, 26 * math.cos((y - 66) * 0.42)), 4))  # a handle, long ways
    fill((128, 80, 208, 100), lambda u, v, x, y: s.noisy(tint((60, 30, 16), 10 if (x + y) % 9 == 0 else 0), 3))  # inside
    fill((128, 102, 208, 126), lambda u, v, x, y: s.noisy(tint(lea, -30 + 8 * math.sin(x * 0.3)), 5))  # underneath
    if rage:
        for pts in (((134, 40), (143, 45), (141, 51), (152, 57)), ((205, 33), (196, 39), (200, 45), (190, 58)), ((150, 26), (154, 33), (149, 39))):
            d.line(pts, fill=(40, 14, 8), width=4)
            d.line(pts, fill=(255, 116, 32), width=1)
        for _ in range(110):
            x, y = rng.randrange(130, 206), rng.randrange(26, 58)
            im.putpixel((x, y), mix(im.getpixel((x, y)), pale, 0.5))
    crunch(im, [((0, 0, 64, 128), 4, 1.1, 24), ((64, 0, 88, 90), 3, 1.05, 24), ((88, 0, 128, 128), 3, 1.15, 20), ((128, 0, 256, 60), 4, 1.12, 24), ((128, 60, 256, 128), 4, 1.1, 12)]).save(path)


if __name__ == '__main__':
    out = os.path.join(ROOT, 'additions')
    os.makedirs(out, exist_ok=True)
    for r, n in ((False, 'Calm'), (True, 'Rage')):
        paint(r, os.path.join(out, f'Mother{n}.png'))
        paint_hands(r, os.path.join(out, f'MotherHands{n}.png'))
