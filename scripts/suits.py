#!/usr/bin/env python3
"""Everybody's space suit for level 3 (docs/level-3-suits.md): images/suits/<who>.png, drawn here. python3 scripts/suits.py [who ...]
Needs Pillow. js/spacesuit.js PARTS says where each part of a suit is on the picture, and has to match PARTS here."""
import math, random, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'images' / 'suits'
# x, y, w, h. The body goes all the way round, with the middle of the front in the middle; arms run from the shoulder at the top to the wrist, legs from the hip to the ankle
PARTS = dict(body=(0, 0, 256, 72), armL=(0, 72, 64, 64), armR=(64, 72, 64, 64), legL=(128, 72, 64, 64), legR=(192, 72, 64, 64),
             back=(0, 136, 96, 120), side=(96, 136, 24, 120), top=(120, 136, 96, 24), box=(120, 160, 64, 40))
# plain colours, 8 px each, along y = 208 from x = 120: what's metal, trim, the pipes, the gloves, the boots, their soles
PLAIN = ['metal', 'trim', 'dark', 'glove', 'boot', 'sole']
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'


def rgb(c):
    return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) if isinstance(c, str) else c


def shade(c, k):
    return tuple(max(0, min(255, round(v * k))) for v in rgb(c))


class Part:
    """One part, drawn at four times the size and shrunk"""
    K = 4

    def __init__(self, w, h, col):
        self.w, self.h = w, h
        self.im = Image.new('RGB', (w * self.K, h * self.K), rgb(col))
        self.d = ImageDraw.Draw(self.im)

    def s(self, *v):
        return [a * self.K for a in v]

    def rect(self, x, y, w, h, c):
        self.d.rectangle([x * self.K, y * self.K, (x + w) * self.K - 1, (y + h) * self.K - 1], fill=rgb(c))

    def oval(self, x, y, rx, ry, c, line=None, wide=1):
        self.d.ellipse(self.s(x - rx, y - ry, x + rx, y + ry), fill=c and rgb(c), outline=line and rgb(line), width=round(wide * self.K))

    def arc(self, x, y, rx, ry, a, b, c, wide):
        self.d.arc(self.s(x - rx, y - ry, x + rx, y + ry), a, b, fill=rgb(c), width=round(wide * self.K))

    def poly(self, pts, c):
        self.d.polygon([(x * self.K, y * self.K) for x, y in pts], fill=rgb(c))

    def line(self, pts, c, wide=1):
        self.d.line([(x * self.K, y * self.K) for x, y in pts], fill=rgb(c), width=max(1, round(wide * self.K)), joint='curve')

    def star(self, x, y, r, c, n=5, inner=0.4, turn=0):
        self.poly([(x + math.sin(math.pi * i / n + turn) * r * (inner if i % 2 else 1), y - math.cos(math.pi * i / n + turn) * r * (inner if i % 2 else 1)) for i in range(n * 2)], c)

    def text(self, x, y, words, c, wide, high=99, turn=0, edge=None):
        """in the middle of x, y; as big as fits in wide by high"""
        size = 8
        f = lambda s: ImageFont.truetype(FONT, s)
        box = lambda s: f(s).getbbox(words)
        while size < 400 and box(size + 2)[2] - box(size + 2)[0] <= wide * self.K and box(size + 2)[3] - box(size + 2)[1] <= high * self.K:
            size += 2
        a, b, e, g = box(size)
        pad = 8 * self.K
        lay = Image.new('RGBA', (e - a + pad, g - b + pad), (0, 0, 0, 0))
        ImageDraw.Draw(lay).text((pad / 2 - a, pad / 2 - b), words, font=f(size), fill=rgb(c), stroke_width=round(1.4 * self.K) if edge else 0, stroke_fill=edge and rgb(edge))
        if turn:
            lay = lay.rotate(turn, expand=True, resample=Image.BICUBIC)
        self.im.paste(lay, (round(x * self.K - lay.width / 2), round(y * self.K - lay.height / 2)), lay)

    def paste(self, part, x, y, w, h):
        self.im.paste(part.im.resize((round(w * self.K), round(h * self.K)), Image.BOX), (round(x * self.K), round(y * self.K)))

    def small(self):
        return self.im.resize((self.w, self.h), Image.BOX)


class Suit:
    def __init__(self, main, sleeve=None, leg=None, **plain):
        self.p = {k: Part(w, h, {'arm': sleeve, 'leg': leg}.get(k[:3]) or main) for k, (_, _, w, h) in PARTS.items()}
        self.plain = {'metal': '#a9b2bb', 'trim': '#d9682a', 'dark': '#343b45', 'glove': '#7c8792', 'boot': '#454d58', 'sole': '#20252c', **plain}

    def __getattr__(self, k):
        return self.__dict__['p'][k]

    @property
    def limbs(self):
        return [self.armL, self.armR, self.legL, self.legR]

    def everywhere(self, fn, box=False):
        for k, p in self.p.items():
            if k != 'box' or box:
                fn(p)

    def sheet(self):
        # folds where they bend, seams, and a bit of wear: so that it's cloth, whatever's on it
        im = Image.new('RGB', (256, 256), rgb(self.plain['trim']))
        for k, (x, y, w, h) in PARTS.items():
            im.paste(self.p[k].small(), (x, y))
        px = im.load()
        r = random.Random(7)

        def dim(x, y, k):
            px[x, y] = shade(px[x, y], k)
        for k in ('armL', 'armR', 'legL', 'legR'):
            x0, y0, w, h = PARTS[k]
            for y in range(28, 37):
                for x in range(w):
                    dim(x0 + x, y0 + y, (0.62, 0.85, 1.06)[(y - 28) % 3])
            for x in range(w):
                dim(x0 + x, y0, 0.7), dim(x0 + x, y0 + h - 1, 0.7)
        x0, y0, w, h = PARTS['body']
        for y in range(48, 54):
            for x in range(w):
                dim(x, y, (0.66, 0.9, 1.05)[(y - 48) % 3])
        for k in ('back', 'side', 'top', 'box'):
            x0, y0, w, h = PARTS[k]
            for x in range(w):
                for y in range(h):
                    if x in (0, w - 1) or y in (0, h - 1):
                        dim(x0 + x, y0 + y, 0.6)
        for x in range(256):
            for y in range(256):
                dim(x, y, 1 + (r.random() - 0.5) * 0.09)
        for i, k in enumerate(PLAIN):
            ImageDraw.Draw(im).rectangle([120 + i * 8, 208, 127 + i * 8, 215], fill=rgb(self.plain[k]))
        return im


def union_jack(p, x, y, w, h):
    """The flag's own proportions (60 by 30), whatever shape it's put in"""
    navy, white, red = '#012169', '#ffffff', '#c8102e'
    j = Part(60, 30, navy)
    for a, b in (((0, 0), (60, 30)), ((60, 0), (0, 30))):
        j.line([a, b], white, 6)
    # (the red's off centre, and swaps sides in the middle)
    c, n = (30, 15), math.hypot(60, 30)
    for (ex, ey) in ((0, 0), (60, 0), (60, 30), (0, 30)):
        dx, dy = (ex - c[0]) / (n / 2), (ey - c[1]) / (n / 2)
        nx, ny = dy, -dx
        j.poly([c, (ex, ey), (ex + nx * 2, ey + ny * 2), (c[0] + nx * 2, c[1] + ny * 2)], red)
    j.rect(25, 0, 10, 30, white), j.rect(0, 10, 60, 10, white), j.rect(27, 0, 6, 30, red), j.rect(0, 12, 60, 6, red)
    p.paste(j, x, y, w, h)


def cross(p, x, y, w, h, k=1):
    """The Southern Cross, as it is on New Zealand's flag: red, edged in white. x, y, w, h: the half of the flag it's on"""
    for a, b, r in ((0.5, 0.2, 5), (0.5, 0.8, 6), (0.22, 0.42, 5), (0.74, 0.37, 4.3)):
        p.star(x + w * a, y + h * b, r * k * 1.55, '#ffffff', inner=0.45), p.star(x + w * a, y + h * b, r * k, '#c8102e')


def groom():
    red, white, blue = '#b22234', '#f4f4f4', '#2b3a80'
    s = Suit(white, blue, white, trim=red, glove=white, boot=blue, metal='#c9d0d8', dark=blue)
    for p in (s.legL, s.legR):
        for i in range(0, 8, 2):
            p.rect(i * 8, 0, 8, 64, red)
    for i in range(0, 32, 2):
        s.body.rect(i * 8 + 4, 0, 8, 72, red)
    s.body.rect(0, 0, 256, 24, blue)
    s.body.rect(0, 24, 256, 1.5, white)
    for x in range(8, 256, 16):
        s.body.star(x, 7, 4.4, white), s.body.star(x + 8, 17, 4.4, white)
    for p in (s.armL, s.armR):
        for y in range(4):
            for x in range(4):
                p.star(x * 16 + (12 if y % 2 else 4), y * 16 + 8, 5.4, white)
        p.rect(0, 57, 64, 7, red)
    # hung up on end: the stars at the top left as you look at it
    for i in range(13):
        s.back.rect(i * 96 / 13, 0, 96 / 13 + 0.3, 120, white if i % 2 else red)
    s.back.rect(0, 0, 7 * 96 / 13, 50, blue)
    for row in range(9):
        for i in range(6 if row % 2 == 0 else 5):
            s.back.star((4.7 if row % 2 == 0 else 9) + i * 8.5, 4.6 + row * 5.1, 2.9, white)
    for i in range(3):
        s.side.rect(0, i * 48, 24, 24, red)
    s.top.rect(0, 0, 96, 24, blue)
    s.box.rect(0, 0, 64, 40, '#1b1d24')
    s.box.poly([(10, 4), (32, 11), (54, 4), (54, 22), (32, 15), (10, 22)], white), s.box.rect(28, 9, 8, 8, red)
    s.box.text(32, 31, 'JAMAL', white, 50, 9)
    return s


def bestman():
    navy, white, red, stone = '#00247d', '#ffffff', '#c8102e', '#1f9e4a'
    s = Suit(navy, trim=stone, glove='#14161c', boot='#14161c', sole=stone, dark='#14161c')
    union_jack(s.back, 0, 0, 48, 60)
    cross(s.back, 48, 4, 48, 112, 1.45)
    # the front: two of the four stars either side of the box, and the jack on his shoulder
    for x, y, r in ((128, 9, 7), (100, 22, 7), (157, 19, 6), (128, 62, 8)):
        s.body.star(x, y, r * 1.5, white, inner=0.45), s.body.star(x, y, r, red)
    for x in (12, 244):
        s.body.star(x, 20, 9, white, inner=0.45), s.body.star(x, 20, 6, red)
    for p in s.limbs:
        for x, y in ((16, 14), (48, 14), (16, 48), (48, 48)):
            p.star(x, y, 9.5, white, inner=0.45), p.star(x, y, 6.3, red)
        p.rect(0, 60, 64, 4, stone)
    s.side.rect(8, 0, 8, 120, stone)
    s.top.text(48, 12, 'KIWIS CAN FLY', white, 86, 11)
    s.box.rect(0, 0, 64, 40, '#14161c')
    # a kiwi, with a jet on
    s.box.oval(33, 14, 11, 9, '#a8794a'), s.box.oval(20, 8, 5, 4.5, '#a8794a'), s.box.line([(17, 8), (6, 14)], '#e8d9b0', 1.6), s.box.oval(19, 7, 0.9, 0.9, '#000000')
    s.box.line([(30, 21), (28, 26)], '#e8d9b0', 1.5), s.box.line([(36, 21), (37, 26)], '#e8d9b0', 1.5)
    s.box.rect(41, 6, 6, 11, '#c9d0d8'), s.box.poly([(41, 17), (47, 17), (44, 27)], '#38d070')
    s.box.text(32, 34, 'BRYCE', white, 46, 7)
    return s


def manager():
    paper, ink, line, red = '#d5dcd6', '#2f3b46', '#9fb3ae', '#d01c2a'
    s = Suit(paper, trim=ink, glove=ink, boot='#20252c', dark='#5b6670')

    def guilloche(p):
        for y in range(-6, p.h + 8, 6):
            for off in (0, math.pi):
                p.line([(x, y + 3 * math.sin(x * math.pi / 8 + off)) for x in range(0, p.w + 1, 1)], line, 0.8)
    s.everywhere(guilloche)
    for p in s.limbs:
        for y in (10, 46):
            p.rect(0, y, 64, 9, paper), p.line([(0, y + 8), (64, y + 8)], ink, 0.8)
            for x in (0, 32):
                p.text(x + 16, y + 3.6, '$1,000' if y == 10 else '000-3', ink, 26, 6)
    b = s.body
    for x in (128, 0, 256):
        b.rect(x - 52, 4, 104, 12, paper), b.line([(x - 52, 15), (x + 52, 15)], ink, 1), b.text(x, 9.5, 'PAY  THE WEDDING', ink, 100, 8)
    b.rect(0, 56, 256, 10, paper)
    for x in range(0, 256, 64):
        b.text(x + 32, 61, 'EVERY LAST CENT', ink, 58, 6)
    k = s.back
    k.rect(5, 5, 86, 110, paper), k.line([(5, 5), (91, 5), (91, 115), (5, 115), (5, 5)], ink, 1.5)
    k.text(32, 14, 'BANK OF DAD', ink, 46, 7), k.text(76, 14, 'NO. 1', ink, 22, 6)
    for y, w in ((30, 'PAY: EVERYBODY'), (44, 'FOR: EVERYTHING'), (88, '$ TOO MUCH')):
        k.text(48, y - 2, w, ink, 74, 7), k.line([(11, y + 4), (85, y + 4)], ink, 0.8)
    k.line([(48 + i * 0.6, 104 + 4 * math.sin(i * 0.45) * math.cos(i * 0.13)) for i in range(62)], '#1c3faa', 1.2)
    k.text(48, 64, 'VOID', red, 84, 34, 20, paper)
    s.box.rect(0, 0, 64, 40, ink), s.box.rect(3, 3, 58, 34, paper), s.box.text(32, 20, 'PAID', red, 50, 22, 10)
    s.top.text(48, 12, 'INTO THE VOID', red, 84, 11)
    return s


def crasher():
    lime, black, white = '#b6f01c', '#17191e', '#f0f2ee'
    s = Suit(black, trim=lime, glove=lime, boot=black, dark='#2c3038')

    def hazard(p, wide=16):
        for i in range(-10, 24):
            x = i * wide * 2
            p.poly([(x, 0), (x + wide, 0), (x + wide - p.h, p.h), (x - p.h, p.h)], lime)
    for p in s.limbs:
        hazard(p, 16)
    hazard(s.side, 8), hazard(s.top, 8)
    b = s.body
    hazard(b, 16)
    b.rect(0, 20, 256, 28, black)

    def dummy(p, x, y, r):
        p.oval(x, y, r, r, white)
        for a in (0, 180):
            p.d.pieslice(p.s(x - r, y - r, x + r, y + r), a, a + 90, fill=rgb(black))
        p.oval(x, y, r, r, None, lime, max(1, r * 0.13))
    for x in (92, 164, 28, 228):
        dummy(b, x, 34, 12)
    k = s.back
    hazard(k, 12), k.rect(6, 6, 84, 108, black)
    dummy(k, 48, 40, 27)
    k.text(48, 82, 'CRASH', lime, 76, 15), k.text(48, 101, 'LANDING', lime, 76, 14)
    s.box.rect(0, 0, 64, 40, white), s.box.text(32, 11, 'HELLO, I’M', black, 52, 7), s.box.rect(0, 0, 64, 5, lime), s.box.text(32, 27, 'NOT ON THE LIST', '#c02030', 58, 11)
    return s


def photo():
    black, frame, violet, moon = '#15131c', '#2a2440', '#8a55ff', '#efeadb'
    s = Suit(black, trim=violet, glove='#2b2833', boot='#0e0d12', dark='#3b3452')

    def phase(p, x, y, r, k):  # k: 0 (new) to 1 (full)
        p.oval(x, y, r, r, '#453c66')
        lit = [(x + r * math.cos(a), y + r * math.sin(a)) for a in [(-90 + i * 10) * math.pi / 180 for i in range(19)]]
        edge = [(x + r * (1 - 2 * k) * math.cos(a), y + r * math.sin(a)) for a in [(90 - i * 10) * math.pi / 180 for i in range(19)]]
        p.poly(lit + edge, moon)

    def film(p, x, w, y0, y1, step, n0=0):
        p.rect(x, y0, w, y1 - y0, '#050507')
        for i in range(int((y1 - y0) / step)):
            y = y0 + i * step
            p.rect(x + 5, y + 1, w - 10, step - 2, violet if i % 2 else '#5f34d8')
            phase(p, x + w / 2, y + step / 2, min(w - 10, step) / 2 - 2, 0.12 + 0.22 * ((i + n0) % 5))
        for y in range(int(y0) + 1, int(y1), 4):
            p.rect(x + 1.2, y, 2.4, 2, moon), p.rect(x + w - 3.6, y, 2.4, 2, moon)
    for n, p in enumerate(s.limbs):
        for x in (2, 34):
            film(p, x, 28, 0, 64, 16, n + x // 30)
    # the test card, round the waist and over the shoulders
    bars = ['#e8e8e8', '#e8d41e', '#22c8d8', '#28b84a', '#d83cc8', '#d82a34', '#2a44d8']
    for i in range(28):
        s.body.rect(i * 256 / 28, 56, 256 / 28 + 0.3, 16, bars[i % 7])
    b = s.body
    b.rect(0, 14, 256, 26, '#050507')
    for i in range(10):
        b.rect(i * 25.6 + 1.5, 19, 22.6, 16, violet if i % 2 else '#5f34d8'), phase(b, i * 25.6 + 12.8, 27, 6.4, 0.12 + 0.22 * (i % 5))
    for i in range(0, 256, 4):
        b.rect(i + 0.6, 15.3, 2, 2, moon), b.rect(i + 0.6, 36.7, 2, 2, moon)
    k = s.back
    for r, c in ((41, '#3a3452'), (38, '#0a090e'), (33, violet), (30, '#0a090e'), (25, '#1d1440'), (20, '#4b27b8'), (13, '#0a090e')):
        k.oval(48, 46, r, r, c)
    phase(k, 48, 46, 13, 0.3)
    k.oval(36, 32, 5, 3.5, '#e9e0ff')
    k.text(48, 97, 'DARK SIDE', moon, 84, 10), k.text(48, 110, 'OF THE ZOOM', violet, 86, 10)
    for i in range(7):
        s.side.rect(0, i * 120 / 7, 24, 120 / 7 + 0.3, bars[i])
    s.box.rect(0, 0, 64, 40, '#0a090e'), s.box.rect(2, 8, 60, 24, '#5f34d8')
    for i in range(3):
        phase(s.box, 13 + i * 19, 20, 8, (0.15, 0.55, 1)[i])
    for x in range(2, 64, 6):
        s.box.rect(x, 2, 3.4, 3.4, moon), s.box.rect(x, 34.6, 3.4, 3.4, moon)
    return s


def splat(p, x, y, r, c, seed):
    g = random.Random(seed)
    pts = []
    for i in range(7):
        a, q = i / 7 * math.tau + g.uniform(-0.2, 0.2), r * g.uniform(0.75, 1.15)
        pts.append((x + math.cos(a) * q, y + math.sin(a) * q))
    p.oval(x, y, r * 0.75, r * 0.7, c)
    for a, b in pts:
        p.line([(x, y), (a, b)], c, r * 0.3), p.oval(a, b, r * 0.24, r * 0.24, c)
    for _ in range(3):
        a, q = g.uniform(0, math.tau), r * g.uniform(1.5, 2)
        p.oval(x + math.cos(a) * q, y + math.sin(a) * q, r * 0.2, r * 0.2, c)


def hotdog(p, x, y, w):
    h = w * 0.36
    p.d.rounded_rectangle(p.s(x - w * 0.42, y - h * 0.62, x + w * 0.42, y + h * 0.62), radius=h * 0.55 * p.K, fill=rgb('#d9a050'))
    p.d.rounded_rectangle(p.s(x - w / 2, y - h * 0.3, x + w / 2, y + h * 0.3), radius=h * 0.3 * p.K, fill=rgb('#b8452a'))
    p.line([(x + w * (-0.4 + 0.8 * i / 40), y + h * 0.17 * math.sin(i * 0.95)) for i in range(41)], '#ffd21f', w * 0.045)


def caterer():
    white, black, must, ketch = '#f1efe8', '#22252b', '#ffc80a', '#d92a1c'
    s = Suit(white, None, white, trim=ketch, glove=must, boot=black, dark='#8d9298', metal='#c4cad0')
    for p in (s.legL, s.legR):
        for x in range(8):
            for y in range(8):
                if (x + y) % 2:
                    p.rect(x * 8, y * 8, 8, 8, '#3a3f48')
    b = s.body
    for x in (100, 156):
        for y in (8, 24, 40):
            b.oval(x, y, 4.4, 4.4, black), b.oval(x - 1, y - 1, 1.4, 1.4, '#9aa0a8')
    b.line([(88, 0), (88, 48)], '#b9b6ac', 1.4)
    b.rect(0, 56, 256, 16, black)
    splat(b, 182, 26, 12, must, 1), splat(b, 70, 36, 10, ketch, 2), splat(b, 226, 14, 9, ketch, 3), splat(b, 30, 22, 11, must, 4)
    for n, p in enumerate((s.armL, s.armR)):
        splat(p, 18, 14, 9, must if n else ketch, 5 + n), splat(p, 46, 46, 9, ketch if n else must, 8 + n), p.rect(0, 58, 64, 6, must if n else ketch)
    k = s.back
    k.oval(48, 46, 38, 38, '#1c2036')
    for x, y in ((22, 38), (30, 66), (66, 22), (74, 56), (42, 18), (58, 74)):
        k.star(x, y, 2.6, white, 4, 0.3)
    k.arc(48, 46, 34, 13, 150, 395, '#ffc80a', 2.6), k.arc(48, 46, 34, 13, 35, 150, '#ffc80a', 2.6)
    hotdog(k, 48, 46, 50), k.arc(48, 46, 34, 13, 25, 155, '#ffc80a', 2.6)
    k.text(48, 95, 'ZERO', ketch, 60, 11), k.text(48, 109, 'GRAVY', ketch, 74, 11)
    s.side.rect(0, 0, 12, 120, must), s.side.rect(12, 0, 12, 120, ketch)
    s.top.rect(0, 0, 48, 24, must), s.top.rect(48, 0, 48, 24, ketch)
    s.box.rect(0, 0, 64, 40, black), s.box.text(32, 12, 'IN SPACE, NO ONE', white, 58, 6), s.box.text(32, 21, 'CAN HEAR YOU', white, 50, 6), s.box.text(32, 32, 'EAT', must, 30, 10)
    return s


def dj():
    purple, dark, mag, cyan = '#5a1f9c', '#1b1030', '#e22cff', '#2ce8ff'
    s = Suit(purple, trim=mag, glove=mag, boot=dark, dark=dark, metal='#8b7fa8')
    g = random.Random(4)

    def levels(p, y, h, step=8):
        n = p.w // step
        for i in range(n):
            up = 2 + (int(5 * abs(math.sin(i * 1.3 + p.w))) + g.randint(0, 1))
            for j in range(up):
                p.rect(i * step + 1, y + h - (j + 1) * h / 7 + 0.8, step - 2, h / 7 - 1.6, mag if j < 4 else cyan if j < 6 else '#ffffff')
    s.body.rect(0, 0, 256, 48, dark), levels(s.body, 2, 45)
    for p in s.limbs:
        p.rect(0, 6, 64, 22, dark), levels(p, 7, 20), p.rect(0, 40, 64, 20, dark), levels(p, 41, 18)
    k = s.back
    k.rect(0, 0, 96, 120, purple), k.oval(48, 46, 42, 42, '#0b0912')
    for r in range(18, 41, 4):
        k.oval(48, 46, r, r, None, '#372c52', 0.9)
    k.arc(48, 46, 30, 30, 200, 245, '#8d74cc', 6), k.arc(48, 46, 30, 30, 20, 65, '#8d74cc', 6)
    k.oval(48, 46, 15, 15, mag), k.oval(48, 46, 3, 3, '#0b0912'), k.arc(48, 46, 11, 5, 0, 360, '#ffffff', 1.4)
    k.text(48, 97, 'ALL ABOUT', '#ffffff', 80, 10), k.text(48, 110, 'THAT SPACE', cyan, 84, 10)
    s.side.rect(0, 0, 24, 120, dark)
    for y in range(4, 120, 12):
        s.side.rect(5, y, 14, 7, mag if y > 40 else cyan)
    s.box.rect(0, 0, 64, 40, '#0b0912')
    for x in (15, 49):
        s.box.oval(x, 20, 12, 12, '#3a2c5c'), s.box.oval(x, 20, 9, 9, '#8b7fa8'), s.box.oval(x, 20, 3.6, 3.6, mag)
    s.box.rect(30, 4, 4, 32, cyan), s.box.rect(28, 22, 8, 6, '#ffffff')
    return s


def bow(p, x, y, w, c, d):
    h = w * 0.36
    p.poly([(x, y), (x - w * 0.16, y + w * 0.62), (x - w * 0.02, y + w * 0.55), (x + w * 0.02, y + w * 0.2)], d), p.poly([(x, y), (x + w * 0.2, y + w * 0.6), (x + w * 0.06, y + w * 0.55), (x - w * 0.02, y + w * 0.2)], c)
    for e in (-1, 1):
        p.poly([(x, y - h * 0.18), (x + e * w * 0.42, y - h * 0.75), (x + e * w * 0.5, y), (x + e * w * 0.42, y + h * 0.75), (x, y + h * 0.18)], c)
        p.poly([(x, y), (x + e * w * 0.36, y - h * 0.25), (x + e * w * 0.38, y + h * 0.35)], d)
    p.oval(x, y, w * 0.1, h * 0.36, c, d, 1)


def maid():
    pink, light, deep, white = '#ff62b2', '#ffa3d2', '#d81f80', '#fff2f8'
    s = Suit(pink, trim=white, glove=white, boot=deep, sole=white, dark=deep, metal='#ffd9ec')

    def satin(p):
        for x in range(-p.h, p.w + p.h, 22):
            p.poly([(x, p.h), (x + 7, p.h), (x + 7 + p.h * 0.5, 0), (x + p.h * 0.5, 0)], light)
    s.everywhere(satin)
    b = s.body
    b.poly([(66, 0), (92, 0), (186, 50), (164, 58)], white)
    b.rect(0, 45, 256, 12, white), b.rect(0, 47, 256, 1.4, deep), b.rect(0, 53.5, 256, 1.4, deep)
    for n, p in enumerate(s.limbs):
        for x in (16, 48):
            p.oval(x, 14, 5, 5, white), [p.oval(x + 5 * math.cos(a * math.tau / 5), 14 + 5 * math.sin(a * math.tau / 5), 3.4, 3.4, white) for a in range(5)], p.oval(x, 14, 2.4, 2.4, '#ffd21f')
        p.rect(0, 46, 64, 4, white), p.rect(0, 58, 64, 6, white)
    k = s.back
    bow(k, 48, 34, 86, white, '#ffc3e0')
    k.rect(0, 86, 96, 34, deep), k.text(48, 95.5, 'MAID IN', white, 74, 11), k.text(48, 110.5, 'SPACE', white, 74, 12)
    s.side.rect(8, 0, 8, 120, white), s.top.rect(0, 0, 96, 24, deep)
    s.box.rect(0, 0, 64, 40, white), s.box.rect(3, 3, 58, 34, deep), s.box.text(32, 12, 'NOT THE', white, 40, 7), s.box.text(32, 26, 'BRIDE', white, 48, 11)
    return s


def rose(p, x, y, r, c='#ff9d8a', leaf='#8fe06a'):
    for a in (0.6, 2.7, 4.6):
        p.poly([(x + math.cos(a - 0.4) * r * 0.8, y + math.sin(a - 0.4) * r * 0.8), (x + math.cos(a) * r * 1.6, y + math.sin(a) * r * 1.6), (x + math.cos(a + 0.4) * r * 0.8, y + math.sin(a + 0.4) * r * 0.8)], leaf)
    for i in range(5):
        a = i * math.tau / 5
        p.oval(x + math.cos(a) * r * 0.5, y + math.sin(a) * r * 0.5, r * 0.58, r * 0.58, c)
    p.oval(x, y, r * 0.62, r * 0.62, shade(c, 0.84)), p.arc(x, y, r * 0.42, r * 0.42, 20, 250, shade(c, 0.58), max(1, r * 0.14)), p.arc(x, y, r * 0.2, r * 0.2, 180, 420, shade(c, 0.58), max(1, r * 0.12))


def flower():
    green, dark, peach = '#2f8038', '#1d5527', '#ff9d8a'
    s = Suit(green, trim=peach, glove=peach, boot='#6b4a2c', sole='#3c2917', dark=dark, metal='#c9d8b0')
    g = random.Random(12)

    def vines(p):
        for i in range(p.w * p.h // 260):
            x, y, a = g.uniform(0, p.w), g.uniform(0, p.h), g.uniform(0, math.tau)
            p.poly([(x, y), (x + 5 * math.cos(a - 0.4), y + 5 * math.sin(a - 0.4)), (x + 10 * math.cos(a), y + 10 * math.sin(a)), (x + 5 * math.cos(a + 0.4), y + 5 * math.sin(a + 0.4))], dark)
    s.everywhere(vines)
    for x, y, r in ((98, 14, 10), (160, 24, 10), (128, 63, 8), (76, 40, 9), (186, 46, 9), (40, 16, 10), (10, 42, 10), (218, 16, 10), (244, 44, 9)):
        rose(s.body, x, y, r)
    for p in s.limbs:
        rose(p, 16, 14, 9), rose(p, 48, 20, 8), rose(p, 14, 48, 8), rose(p, 46, 52, 9)
    k = s.back
    k.rect(6, 6, 84, 108, dark)
    for i in range(12):  # him: petals round his head
        a = i * math.tau / 12
        k.oval(48 + 27 * math.cos(a), 43 + 27 * math.sin(a), 9.5, 9.5, peach if i % 2 else '#ffc4b4')
    k.poly([(48 + 22 * math.sin(a) * (1 if math.cos(a) > 0 else 1 - 0.45 * abs(math.cos(a))), 42 - 25 * math.cos(a)) for a in [i * math.tau / 40 for i in range(40)]], '#8fe06a')
    for e in (-1, 1):
        k.poly([(48 + e * 4, 49), (48 + e * 7, 39), (48 + e * 16, 34), (48 + e * 17, 42), (48 + e * 11, 49)], '#10140f'), k.oval(48 + e * 13, 38.5, 1.8, 1.8, '#ffffff')
    k.arc(48, 54, 5, 3, 10, 170, '#2f6b26', 1.4)
    k.text(48, 98, 'ROSEWELL', peach, 80, 14)
    for y in (14, 44, 74, 104):
        rose(s.side, 12, y, 8)
    for x in (14, 48, 82):
        rose(s.top, x, 12, 8)
    s.box.rect(0, 0, 64, 40, '#e8dcc0'), s.box.text(32, 12, 'THE TRUTH IS', dark, 52, 7), s.box.text(32, 27, 'OUT THYME', '#c2452f', 56, 9)
    return s


def ring():
    """A hobbit, in what he set out in: big plain shapes (the Groom, Dec 31)"""
    gold, light, deep, green, cream, brown, skin = '#d08c14', '#ffd060', '#7c4a08', '#2c6130', '#f0e4c4', '#6b4326', '#c98f66'
    hair = '#4a2a16'
    s = Suit(gold, sleeve=cream, leg=brown, trim=green, glove=skin, boot=skin, sole='#b8805a', dark='#4a2c18', metal='#e0b04a')
    b = s.body
    # his collar, open at the neck; the waistcoat, done up; and his belt
    b.poly([(98, 0), (158, 0), (128, 26)], cream), b.line([(94, 0), (128, 30), (162, 0)], deep, 3)
    b.line([(128, 28), (128, 60)], deep, 1.6)
    for y in (34, 44, 54):
        b.oval(128, y, 4.6, 4.6, deep), b.oval(128, y, 3.6, 3.6, light), b.oval(127, y - 1, 1.3, 1.3, '#fff6cc')
    b.rect(0, 61, 256, 11, brown), b.rect(120, 60, 16, 12, light), b.rect(124, 63.5, 8, 5, brown)
    for p in (s.armL, s.armR):  # (rolled up, a bit)
        p.rect(0, 50, 64, 14, '#d8c89c'), p.rect(0, 49, 64, 1.6, '#a8966c')
    for p in (s.legL, s.legR):  # breeches, as far as they go; and then him
        p.rect(0, 39, 64, 25, skin), p.rect(0, 36, 64, 4, '#432815')
        for i in range(16):
            p.line([(i * 4 + 1, 55 + i % 3 * 2), (i * 4 + 3, 61 + i % 3)], hair, 1.4)
    k = s.back
    k.rect(0, 0, 96, 120, green), k.rect(5, 5, 86, 110, '#120c0a')
    # the ring, and nothing else: fire round it, and the gold. And the words one over another, so they're big enough to read
    y = 35
    for r, c in ((29, '#3a1206'), (27, '#8a2c08'), (25, '#f07a14')):
        k.oval(48, y, r, r, c)
    k.oval(48, y, 23, 23, '#a8690e'), k.oval(48, y - 0.5, 22, 22, '#f0ac2c'), k.oval(48, y, 15, 15, '#a8690e')
    k.arc(48, y - 0.4, 20.6, 20.6, 195, 300, '#fff3bc', 2.6)
    k.oval(48, y, 13.8, 13.8, '#f07a14'), k.oval(48, y, 11.8, 11.8, '#5a1c08'), k.oval(48, y, 10, 10, '#120c0a')
    for y, words in ((73, 'PUT A'), (89, 'RING'), (105, 'ON IT')):
        k.text(48, y, words, light, 80, 13.5)
    s.side.rect(0, 0, 24, 120, green), s.top.rect(0, 0, 96, 24, green)
    # the leaf off his cloak
    x = s.box
    x.rect(0, 0, 64, 40, green)
    x.poly([(6, 32), (12, 15), (28, 5), (56, 5), (52, 22), (38, 33), (20, 35)], '#dfe9f2'), x.poly([(6, 32), (56, 5), (52, 22), (38, 33), (20, 35)], '#a9b9c8')
    x.line([(4, 36), (54, 6)], '#5d7084', 2)
    return s


def key(p, x, y, w, h, words='', top='#e6ebe8', ink='#1c2a2a', size=99):
    p.d.rounded_rectangle(p.s(x, y, x + w, y + h), radius=2.4 * p.K, fill=rgb(shade(top, 0.58)))
    p.d.rounded_rectangle(p.s(x + 1.2, y + 0.6, x + w - 1.2, y + h - 2.8), radius=2 * p.K, fill=rgb(top))
    if words:
        p.text(x + w / 2, y + h / 2 - 1.1, words, ink, w * 0.74, min(size, h * 0.5))


def bartender():
    dark, teal, bone = '#1f2a2c', '#12c9a6', '#eef4f1'
    s = Suit(dark, trim=teal, glove=teal, boot='#141c1d', dark='#10706a', metal='#c8d2cf')
    rows = ['QWERTYUIOPASDFGH', 'JKLZXCVBNMGINRUM']
    b = s.body
    for j in range(4):
        for i in range(16):
            n = (i * 7 + j * 5) % 11
            key(b, i * 16 + 0.6 - (8 if j % 2 else 0), j * 18 + 1, 15, 17, rows[j % 2][(i + j * 3) % 16], bone if n == 0 else teal, '#06312a')
    for n, p in enumerate(s.limbs):
        for j in range(4):
            for i in range(4):
                key(p, i * 16 + 0.6, j * 16 + 0.5, 15, 15.4, 'WINEBEERGINSALES'[(i + j * 4 + n) % 16], bone if (i + j * 3 + n) % 7 == 0 else teal, '#06312a')
    k = s.back
    key(k, 5, 8, 26, 24, 'ESC', teal, '#06312a'), key(k, 34, 8, 27, 24, 'GIN', teal, '#06312a'), key(k, 64, 8, 27, 24, 'RUM', teal, '#06312a')
    key(k, 4, 36, 88, 40, 'SPACE', bone), key(k, 4, 80, 88, 34, 'BAR', bone)
    for y in range(5):
        key(s.side, 2, 2 + y * 23.6, 20, 21.6, ['F1', 'F2', 'F3', 'F4', 'F5'][y], teal, '#06312a')
    key(s.top, 3, 2, 90, 20, 'ENTER', teal)
    s.box.rect(0, 0, 64, 40, dark)
    key(s.box, 3, 3, 27, 16, 'CTRL', bone), key(s.box, 34, 3, 27, 16, 'ALE', bone), key(s.box, 8, 21, 48, 17, 'DELETE', teal)
    return s


def heart(p, x, y, r, c):
    p.poly([(x + r * 16 * math.sin(a) ** 3 / 16, y - r * (13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 16) for a in [i * math.tau / 40 for i in range(40)]], c)


def ex():
    red, black, dark, bone = '#c3142a', '#17131a', '#6d0a1a', '#f3e6e0'
    s = Suit(red, trim=black, glove=black, boot=black, dark='#3a1018', metal='#8f8790')
    g = random.Random(9)

    def broken(p, x, y, r, c=black, crack=red):
        heart(p, x, y, r, c)
        p.line([(x + r * 0.05, y - r * 0.55), (x - r * 0.25, y - r * 0.15), (x + r * 0.22, y + r * 0.15), (x - r * 0.12, y + r * 0.5), (x + r * 0.03, y + r * 1.1)], crack, r * 0.17)

    def drips(p, y=0, long=1):
        p.rect(0, y, p.w, 5, black)
        for x in range(0, p.w, 6):
            n = g.uniform(4, 22) * long
            p.poly([(x, y + 4), (x + 5, y + 4), (x + 3.2, y + 5 + n), (x + 1.8, y + 5 + n)], black), p.oval(x + 2.5, y + 5 + n, 1.2, 1.6, black)

    def stitch(p, x0, y0, x1, y1):
        p.line([(x0, y0), (x1, y1)], black, 1.4)
        n = max(2, int(math.hypot(x1 - x0, y1 - y0) / 6))
        nx, ny = (y1 - y0) / (n * 6) * 3.4, -(x1 - x0) / (n * 6) * 3.4
        for i in range(n):
            t = (i + 0.5) / n
            x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            p.line([(x - nx, y - ny), (x + nx, y + ny)], bone, 1.2)
    drips(s.body)
    for x in (72, 184, 20, 236):
        broken(s.body, x, 38, 9)
    s.body.rect(0, 58, 256, 14, black)
    for p in s.limbs:
        drips(p, 0, 0.8), broken(p, 16, 49, 8), broken(p, 48, 49, 8), stitch(p, 32, 38, 32, 62)
    k = s.back
    k.rect(0, 0, 96, 120, black)
    broken(k, 48, 36, 32, red, black), stitch(k, 8, 76, 88, 76)
    k.text(48, 90, 'I NEED', bone, 62, 12), k.text(48, 107, 'SPACE', '#ff3a4c', 80, 14)
    drips(s.side, 0, 2), drips(s.top, 0, 0.6)
    s.box.rect(0, 0, 64, 40, bone), s.box.text(32, 11, 'IT’S NOT ME', black, 54, 8), s.box.text(32, 27, 'IT’S YOU', '#c3142a', 54, 11)
    return s


def mother():
    lilac, deep, light, cream = '#9a80cc', '#5d468f', '#cbb8f0', '#f6ecd6'
    s = Suit(lilac, trim=cream, glove=cream, boot=deep, sole='#2c2144', dark=deep, metal='#d8d0e8')

    def tweed(p):
        for y in range(0, p.h, 2):
            for x in range(0, p.w, 2):
                if (x + y) % 4 == 0:
                    p.rect(x, y, 2, 2, shade(lilac, 0.86))
        for x in range(0, p.w, 16):
            p.rect(x, 0, 1.4, p.h, light), p.rect(x + 6, 0, 2.4, p.h, deep)
        for y in range(0, p.h, 16):
            p.rect(0, y, p.w, 1.4, light), p.rect(0, y + 6, p.w, 2.4, deep)
    s.everywhere(tweed)

    def pearls(p, pts, r=2.6):
        for x, y in pts:
            p.oval(x, y, r, r, cream, '#a898a8', 0.6), p.oval(x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.3, '#ffffff')
    b = s.body
    # her lapels, and two strings of them
    b.poly([(96, 0), (122, 0), (122, 30), (88, 16)], cream), b.poly([(160, 0), (134, 0), (134, 30), (168, 16)], cream)
    b.line([(128, 26), (128, 72)], cream, 2)
    for q, n in ((0, 25), (8, 29)):
        pearls(b, [(128 + (34 + q) * math.cos(a), 1 + (13 + q) * math.sin(a)) for a in [math.pi * i / (n - 1) for i in range(n)]], 2.3)
    b.rect(0, 58, 256, 5, cream)
    for p in s.limbs:
        p.rect(0, 52, 64, 12, cream), pearls(p, [(4 + i * 8, 58) for i in range(8)], 3)
    k = s.back
    k.rect(6, 6, 84, 108, '#241a3c')
    for _ in range(22):
        k.oval(g_m.uniform(9, 87), g_m.uniform(9, 80), 0.7, 0.7, cream)
    k.poly([(38, 46), (58, 46), (76, 82), (20, 82)], '#6f5a8a'), k.poly([(42, 46), (54, 46), (64, 82), (32, 82)], '#b79fd0')
    k.d.pieslice(k.s(30, 12, 66, 52), 180, 360, fill=rgb('#bfe6f0')), k.oval(48, 25, 7, 8, '#f0d070'), k.oval(48, 27, 4.4, 5.4, '#e8b898')
    k.oval(48, 37, 37, 10, '#d8d0e8'), k.oval(48, 34.6, 30, 6, lilac), pearls(k, [(16 + i * 8, 39 + 4 * math.sin(math.pi * i / 8)) for i in range(9)], 2.4)
    k.text(48, 88, 'THE', cream, 30, 7), k.text(48, 103, 'MOTHERSHIP', cream, 80, 14)
    s.side.rect(8, 0, 8, 120, cream), pearls(s.side, [(12, 5 + i * 10) for i in range(12)], 3)
    s.top.rect(0, 0, 96, 24, deep), pearls(s.top, [(6 + i * 7.6, 12) for i in range(12)], 3)
    s.box.rect(0, 0, 64, 40, cream), s.box.text(32, 11, 'HOUSTON', deep, 50, 9), s.box.text(32, 22, 'WE NEED', deep, 42, 7), s.box.text(32, 32, 'TO TALK', deep, 42, 7)
    return s


g_m = random.Random(21)
WHO = dict(groom=groom, bestman=bestman, manager=manager, crasher=crasher, photo=photo, caterer=caterer, dj=dj, maid=maid, flower=flower, ring=ring, bartender=bartender, ex=ex, mother=mother)
if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for who in sys.argv[1:] or WHO:
        WHO[who]().sheet().quantize(128, dither=Image.NONE).save(OUT / f'{who}.png', optimize=True)
        print(who)
