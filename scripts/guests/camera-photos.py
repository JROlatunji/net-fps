#!/usr/bin/env python3
"""The pictures on the back of the Photographer's camera (js/photoview.js): a joke for every phase of every part of the game (the Groom, Dec 26).
Each is 62 by 46, the screen's own pixels on the model. Writes images/photos/camera.png, and js/photos.js with their names, in order.
    python3 scripts/guests/camera-photos.py [a folder for a big contact sheet]
To add one: another @photo at the end, then say when it's shown in photoOf (js/photoview.js)."""
import math, random, sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
W, H, COLS = 62, 46, 10
PHOTOS = []
INK, WHITE, RED, GOLD = '#120e16', '#f6f2e4', '#d8362b', '#ffd12e'
SAUS, SAUS2, SAUS3 = '#b8402a', '#e2714f', '#7e2418'
BUN, BUN2 = '#d2944a', '#a86a2c'
GOO, GOO2, GOO3 = '#9dff3a', '#5fae1c', '#17300a'


class Pic:
    def __init__(s, bg=None):
        s.im = Image.new('RGBA', (W, H), bg or (0, 0, 0, 0))
        s.d = ImageDraw.Draw(s.im)

    def r(s, x0, y0, x1, y1, c): s.d.rectangle((min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1)), fill=c)
    def e(s, x, y, rx, ry, c, o=None): s.d.ellipse((x - rx, y - ry, x + rx, y + ry), fill=c, outline=o)
    def l(s, pts, c, w=1): s.d.line(pts, fill=c, width=w, joint='curve')
    def p(s, pts, c): s.d.polygon(pts, fill=c)
    def px(s, c, *pts): s.d.point(pts, fill=c)
    def arc(s, x, y, rx, ry, a, b, c, w=1): s.d.arc((x - rx, y - ry, x + rx, y + ry), a, b, fill=c, width=w)

    def put(s, fn, turn=0, dx=0, dy=0, big=1, flip=False):
        """Something drawn about the middle of the picture, turned, made bigger, and moved"""
        q = Pic()
        fn(q)
        im = q.im
        if flip: im = im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        if big != 1:
            b = im.resize((round(W * big), round(H * big)), 0)
            im = Image.new('RGBA', (W, H))
            im.paste(b, ((W - b.width) // 2, (H - b.height) // 2))
        if turn: im = im.rotate(turn, Image.Resampling.NEAREST)
        s.im.alpha_composite(Image.new('RGBA', (W, H)))
        t = Image.new('RGBA', (W, H))
        t.paste(im, (dx, dy))
        s.im.alpha_composite(t)

    def fade(s, top, bottom, y0=0, y1=H):
        a, b = [[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in (top, bottom)]
        for y in range(y0, y1):
            k = round((y - y0) / max(1, y1 - y0 - 1) * 6) / 6
            s.r(0, y, W, y, tuple(round(m + (n - m) * k) for m, n in zip(a, b)))


def photo(name):
    def add(fn):
        p = Pic(INK)
        random.seed(name)
        fn(p)
        PHOTOS.append((name, p.im.convert('RGB')))
        return fn
    return add


# --- places ---------------------------------------------------------------------------------
def city(p, ground=36):
    p.fade('#1a2350', '#6a4a78', 0, ground)
    for x, h in [(0, 20), (9, 28), (18, 15), (38, 17), (46, 27), (55, 21)]:
        p.r(x, ground - h, x + 7, ground, '#141830')
        for y in range(ground - h + 3, ground - 2, 5): p.px('#ffd27a', (x + 2, y), (x + 5, y + 1))
    p.r(0, ground, W, H, '#34323c')
    p.r(0, ground, W, ground, '#8a6a3a')


def lab(p, wall='#8fa6a4', ground=35):
    p.r(0, 0, W, H, wall)
    for x in range(5, W, 11): p.r(x, 0, x, ground, '#7a918f')
    p.r(0, ground - 7, W, ground - 6, '#c86a8a')
    p.r(0, ground, W, H, '#51605f')


def dark(p, c='#141d20'):
    p.r(0, 0, W, H, c)


def bar(p):
    p.fade('#2c1238', '#6a2350', 0, 34)
    for x, c in [(3, '#7affd0'), (9, '#ff6f9a'), (14, '#9dff3a'), (46, '#6fc8ff'), (52, '#ffd12e'), (57, '#ff6f9a')]:
        p.r(x, 8, x + 2, 14, c); p.r(x + 1, 5, x + 1, 8, c)
    p.r(0, 15, W, 16, '#b8864a')
    p.r(0, 34, W, H, '#5a2f1c'); p.r(0, 34, W, 35, '#c08a4c')


def chapel(p, ground=36):
    p.fade('#c4c9da', '#eee9e2', 0, ground)
    for x in (4, 50):
        p.r(x, 0, x + 7, ground, '#a9afc4'); p.r(x + 1, 0, x + 2, ground, '#dfe3ee'); p.r(x, 14, x + 7, 16, '#e58aa8')
    p.r(0, ground, W, H, '#a9a2b2'); p.p([(24, ground), (38, ground), (48, H), (14, H)], '#a8324a')


def pinks(p):
    p.r(0, 0, W, H, '#8e2f46')
    for y in range(3, H, 9): p.arc(31, y, 38, 9, 10, 170, '#b8506a', 2)


def space(p, earth=True):
    p.r(0, 0, W, H, '#05060f')
    for _ in range(26): p.px(random.choice(['#ffffff', '#9ab0ff', '#665a80']), (random.randrange(W), random.randrange(H)))
    if earth: p.e(31, 74, 52, 38, '#2c6cc0', '#9fd8ff'); p.e(18, 45, 9, 4, '#3f9a50'); p.e(42, 43, 7, 3, '#e8f4ff')


# --- faces ----------------------------------------------------------------------------------
def eye(p, x, y, r=3, how='pop', look=(0, 0)):
    if how == 'shut': p.arc(x, y - 1, r, r, 20, 160, INK, 1)
    elif how == 'happy': p.arc(x, y + 1, r, r, 200, 340, INK, 1)
    elif how == 'dead': p.l((x - 2, y - 2, x + 2, y + 2), INK); p.l((x - 2, y + 2, x + 2, y - 2), INK)
    elif how == 'heart': heart(p, x, y)
    elif how == 'spin': p.e(x, y, r, r, WHITE); p.arc(x, y, r - 1, r - 1, 0, 270, INK)
    else:
        p.e(x, y, r, r, WHITE)
        k = 0 if how == 'tiny' else 1
        p.r(x + look[0] - k + (k and 0), y + look[1] - k, x + look[0] + (1 if k else 0), y + look[1] + (1 if k else 0), INK)


def heart(p, x, y, c='#ff4f7a'):
    p.r(x - 2, y - 2, x - 1, y, c); p.r(x + 1, y - 2, x + 2, y, c); p.r(x - 1, y - 1, x + 1, y + 1, c); p.px(c, (x, y + 2))


def mouth(p, x, y, how='teeth', w=5):
    if how == 'teeth':
        p.r(x - w, y, x + w, y + 7, '#1c0a08')
        for k in range(x - w + 1, x + w, 3): p.r(k, y, k + 1, y + 1, '#f3e3b0')
    elif how == 'smile': p.d.chord((x - w, y - w + 1, x + w, y + w - 1), 0, 180, fill='#1c0a08'); p.r(x - w + 2, y, x + w - 2, y + 1, WHITE)
    elif how == 'o': p.e(x, y + 2, 2, 3, '#1c0a08')
    elif how == 'yell': p.e(x, y + 3, w - 1, 5, '#1c0a08'); p.e(x, y + 6, 2, 1, '#e2566a')
    elif how == 'flat': p.r(x - w + 1, y + 2, x + w - 1, y + 2, INK)
    elif how == 'sad': p.arc(x, y + 5, w - 1, 4, 200, 340, INK, 1)
    elif how == 'wavy': p.l([(x + k, y + 2 + (k & 1)) for k in range(-w + 1, w)], INK)
    elif how == 'tongue': mouth(p, x, y, 'smile', w); p.r(x, y + 2, x + 2, y + 6, '#ff7a8e')
    elif how == 'smirk': p.l((x - w + 2, y + 3, x + 2, y + 3, x + w - 1, y), INK)


def dog(x=31, y=43, h=34, w=12, eyes='pop', says='teeth', arms=(), look=(0, 0), skin=SAUS, mustard=True):
    """A hotdog: (x, y) its feet. arms: where each hand is"""
    def draw(p):
        t = y - h
        for ax, ay in arms: p.l((x + (w if ax > x else -w), t + h // 2 + 3, ax, ay), SAUS3, 3); p.e(ax, ay, 2, 2, SAUS2)
        p.l((x - 4, y, x - 4, y + 3), SAUS3, 2); p.l((x + 4, y, x + 4, y + 3), SAUS3, 2)
        p.d.rounded_rectangle((x - w, t + 4, x + w, y), 7, fill=BUN2)
        p.d.rounded_rectangle((x - w + 1, t + 4, x + w - 2, y - 1), 7, fill=BUN)
        n = w * 2 // 3
        p.d.rounded_rectangle((x - n, t, x + n, y), n, fill=skin)
        p.l((x - n + 2, t + 6, x - n + 2, y - 7), SAUS2 if skin == SAUS else '#d8f08a', 1)
        if mustard: p.l((x - n + 3, t + 3, x - 1, t + 1, x + 2, t + 4, x + n - 2, t + 2), GOLD, 2)
        ey = t + max(8, h // 3)
        eye(p, x - n // 2 - 1, ey, 3, eyes, look); eye(p, x + n // 2 + 1, ey, 3, eyes, look)
        mouth(p, x, ey + 6, says, n - 2)
    return draw


def intern(x=31, y=44, c='#d9ded0', inside='#8c1f2a', coat=True, arms=((12, 16), (50, 16), (14, 34), (48, 34)), shy=False):
    """One of Dr Quench's Interns: four arms, and a head that opens like a flower. (x, y): its feet"""
    def draw(p):
        s = y - 22
        for ax, ay in arms: p.l((x, s + (3 if ay < s + 6 else 9), ax, ay), c, 3); p.e(ax, ay, 2, 2, c); p.px(INK, (ax, ay))
        p.p([(x - 7, s), (x + 7, s), (x + 9, y), (x - 9, y)], '#eef2f0' if coat else c)
        if coat: p.l((x, s + 3, x, y), '#9aa6a4'); p.r(x + 3, s + 5, x + 6, s + 8, '#5aa0c8')
        else: [p.l((x - 5, s + k, x + 5, s + k), inside) for k in (4, 8, 12)]
        p.r(x - 2, s - 4, x + 2, s, c)
        q = s - 11
        for a in range(5):
            t = math.radians(a * 72 - 90)
            bx, by = x + math.cos(t) * 7, q + math.sin(t) * 7
            p.e(bx, by, 5, 5, c); p.e(bx, by, 3, 3, inside)
            p.px(WHITE, (round(bx + math.cos(t) * 2), round(by + math.sin(t) * 2)), (round(bx - math.sin(t) * 2), round(by + math.cos(t) * 2)))
        p.e(x, q, 4, 4, '#2a0509')
        eye(p, x - 3, q - 1, 2, 'shut' if shy else 'tiny'); eye(p, x + 3, q - 1, 2, 'shut' if shy else 'tiny')
        if shy: p.r(x - 7, q + 2, x - 5, q + 3, '#ff8fa8'); p.r(x + 5, q + 2, x + 7, q + 3, '#ff8fa8')
    return draw


PSYCHO = dict(c='#d42a2e', inside='#4a0508', coat=False)


def quench(x=31, y=20, eyes='pop', says='smile', arms=(), suit=False):
    """Dr Quench, head and shoulders: (x, y) his nose"""
    def draw(p):
        coat = '#23252e' if suit else '#f0f2f2'
        for ax, ay in arms: p.l((x + (10 if ax > x else -10), y + 20, ax, ay), coat, 5); p.e(ax, ay, 3, 3, '#e8b894')
        p.p([(x - 8, y + 12), (x + 8, y + 12), (x + 17, H + 6), (x - 17, H + 6)], coat)
        p.p([(x - 4, y + 12), (x + 4, y + 12), (x, y + 22)], WHITE); p.p([(x - 5, y + 12), (x + 5, y + 16), (x + 5, y + 12), (x - 5, y + 16)], INK if not suit else RED)
        for a in range(-5, 6):
            t = math.radians(a * 19 - 90)
            p.p([(x + math.cos(t - .25) * 8, y - 3 + math.sin(t - .25) * 8), (x + math.cos(t) * 17, y - 3 + math.sin(t) * 15), (x + math.cos(t + .25) * 8, y - 3 + math.sin(t + .25) * 8)], '#e9edf2')
        p.e(x, y + 1, 9, 12, '#e8b894'); p.r(x - 9, y - 9, x + 9, y - 7, '#5a4632')
        for k in (-4, 4): p.e(x + k, y - 8, 3, 3, '#5a4632'); p.e(x + k, y - 8, 2, 2, '#7fd0e8')
        eye(p, x - 4, y - 1, 3, eyes); eye(p, x + 4, y - 1, 3, eyes)
        p.r(x, y + 2, x + 1, y + 4, '#c98a68'); mouth(p, x, y + 6, says, 5)
    return draw


def bride(x=31, y=20, eyes='pop', says='smile', arms=(), roses=True, veil=True):
    """His bride, head and shoulders, with her stitches"""
    def draw(p):
        if veil: p.p([(x - 11, y - 10), (x + 11, y - 10), (x + 21, H + 4), (x - 21, H + 4)], '#f3f0fa')
        for ax, ay in arms: p.l((x + (9 if ax > x else -9), y + 19, ax, ay), '#a9bfae', 4); p.e(ax, ay, 3, 3, '#a9bfae')
        p.p([(x - 11, y + 17), (x + 11, y + 17), (x + 14, H + 4), (x - 14, H + 4)], '#ffffff'); p.r(x - 3, y + 10, x + 3, y + 18, '#a9bfae')
        p.e(x, y - 2, 12, 13, '#2e1a1c'); p.r(x - 12, y - 2, x - 8, y + 13, '#2e1a1c'); p.r(x + 8, y - 2, x + 12, y + 13, '#2e1a1c')
        p.e(x, y + 1, 9, 11, '#b9d0bd')
        p.l((x + 3, y - 9, x + 8, y + 5), '#6a2434'); [p.l((x + 2 + k, y - 6 + k * 3, x + 6 + k, y - 7 + k * 3), '#6a2434') for k in range(0, 4)]
        eye(p, x - 4, y - 1, 3, eyes); eye(p, x + 4, y - 1, 3, eyes)
        if says == 'smile': p.d.chord((x - 5, y + 2, x + 5, y + 10), 0, 180, fill='#c0183a'); p.r(x - 3, y + 6, x + 3, y + 6, WHITE)
        else: mouth(p, x, y + 5, says, 5)
        if roses: [p.e(x + k, y - 13 + abs(k) // 3, 3, 3, c) for k, c in ((-8, '#ff9ab4'), (8, '#ff9ab4'), (-3, WHITE), (3, '#ff6f9a'))]
    return draw


def goo(x=31, y=25, r=15, eyes='pop', says='smile', c=GOO, brolly=True, arms=()):
    """The concoction, in its jar"""
    def draw(p):
        for ax, ay in arms: p.l((x + (r if ax > x else -r), y, ax, ay), c, 3)
        if brolly: p.l((x + 5, y - r + 2, x + 9, y - r - 6), '#c9a56a'); p.p([(x + 2, y - r - 4), (x + 9, y - r - 10), (x + 16, y - r - 3)], '#ff6f9a')
        p.e(x, y, r + 1, r + 1, '#d8ffe6'); p.e(x, y, r, r, GOO2 if c == GOO else '#7a12c8'); p.e(x, y + 1, r - 1, r - 2, c)
        p.r(x - 8, y - r - 2, x + 8, y - r + 1, '#56636a')
        for k in (-6, -1, 4): p.e(x + k, y - r - 2 - (k & 1), 2, 2, c)
        eye(p, x - 5, y - 3, 4, eyes); eye(p, x + 5, y - 3, 4, eyes); mouth(p, x, y + 4, says, 6)
        p.l((x - r + 3, y - 5, x - r + 6, y - 9), WHITE)
    return draw


def cake(x=31, y=43, tiers=3, big=1):
    def draw(p):
        t = y
        for k in range(tiers):
            w, h = round((15 - k * 4) * big), round(9 * big)
            p.r(x - w, t - h, x + w, t, '#fff3e2'); p.r(x - w, t - h, x + w, t - h + 1, '#ffb4c4')
            for a in range(x - w + 1, x + w - 1, 5): p.r(a, t - 4, a + 3, t - 3, SAUS); p.e(a + 1, t - h + 2, 1, 1, '#ffb4c4')
            t -= h + 1
        p.r(x - 2, t - 4, x - 1, t, INK); p.r(x + 1, t - 4, x + 2, t, WHITE)
    return draw


def seller(x=31, y=17, eyes='pop', says='smirk', arms=()):
    """The cart guy"""
    def draw(p):
        for ax, ay in arms: p.l((x + (9 if ax > x else -9), y + 18, ax, ay), '#3f6a9a', 5); p.e(ax, ay, 3, 3, '#d8a078')
        p.r(x - 13, y + 12, x + 13, H, '#3f6a9a'); p.r(x - 8, y + 14, x + 8, H, '#f2eee2')
        p.e(x, y + 2, 9, 11, '#d8a078'); p.r(x - 9, y - 11, x + 9, y - 6, '#f2eee2'); p.r(x - 9, y - 6, x + 11, y - 5, RED)
        eye(p, x - 4, y - 1, 3, eyes); eye(p, x + 4, y - 1, 3, eyes)
        p.r(x - 1, y + 2, x + 1, y + 4, '#b87a54'); p.e(x - 3, y + 6, 4, 2, '#3a2418'); p.e(x + 3, y + 6, 4, 2, '#3a2418')
        if says != 'smirk': mouth(p, x, y + 8, says, 3)
    return draw


def shub(x=31, y=44, eyes='pop', says='teeth', up=True, skin=SAUS):
    """Shub-Dogoth: a lot of hotdogs that have become one"""
    def draw(p):
        for k, (a, b) in enumerate([(-28, -30), (28, -30), (-29, -12), (29, -12)]):
            b = b if up else b // 4
            p.l((x, y - 12, x + a // 2, y - 16 + b // 3, x + a, y + b), SAUS3, 5); p.l((x, y - 12, x + a // 2, y - 17 + b // 3, x + a, y + b - 1), skin, 3)
        p.e(x, y - 16, 19, 20, BUN2); p.e(x, y - 16, 17, 19, BUN); p.e(x, y - 18, 13, 21, skin)
        eye(p, x - 6, y - 25, 4, eyes); eye(p, x + 5, y - 27, 5, eyes); eye(p, x, y - 34, 2, eyes); eye(p, x - 12, y - 14, 2, eyes); eye(p, x + 12, y - 16, 2, eyes)
        if says == 'teeth':
            p.e(x, y - 11, 10, 8, '#1c0a08')
            for k in range(-8, 8, 4): p.p([(x + k, y - 17), (x + k + 3, y - 17), (x + k + 1, y - 12)], '#f3e3b0'); p.p([(x + k, y - 5), (x + k + 3, y - 5), (x + k + 1, y - 9)], '#f3e3b0')
        else: mouth(p, x, y - 15, says, 8)
    return draw


def rat(x=31, y=30, c='#e9d2d2', eyes=RED):
    def draw(p):
        p.l((x + 8, y, x + 13, y - 3, x + 16, y + 1), '#e88a9a', 1); p.e(x + 2, y, 8, 5, c); p.e(x - 6, y - 1, 4, 4, c)
        p.e(x - 4, y - 5, 2, 2, '#e88a9a'); p.px(eyes, (x - 7, y - 2), (x - 6, y - 2)); p.px(INK, (x - 10, y)); p.r(x - 9, y + 2, x - 8, y + 3, WHITE)
        p.r(x - 2, y + 4, x - 1, y + 6, '#e88a9a'); p.r(x + 6, y + 4, x + 7, y + 6, '#e88a9a')
    return draw


def surgeon(x=31, y=20, says='flat'):
    """The Second Opinion: a robot, all saws"""
    def draw(p):
        p.r(x - 9, y + 11, x + 9, H, '#7f97a0'); [p.r(x - 7, k, x + 7, k, '#4c6068') for k in range(y + 14, H, 4)]
        p.r(x - 2, y + 8, x + 2, y + 11, '#4c6068'); p.e(x, y, 9, 9, '#e8f0f2'); p.e(x - 4, y, 3, 3, '#38c8e8'); p.e(x + 4, y, 3, 3, '#38c8e8'); p.px(INK, (x - 4, y), (x + 4, y)); p.r(x - 3, y + 6, x + 3, y + 6, INK)
    return draw


def kneeler(x=31, y=44, s=1):
    def draw(p):
        p.p([(x, y - 20 * s), (x + 7 * s, y - 8 * s), (x + 10 * s, y), (x - 9 * s, y), (x - 6 * s, y - 10 * s)], '#020208'); p.e(x, y - 19 * s, 4 * s, 5 * s, '#020208'); p.e(x, y - 19 * s, 2 * s, 2 * s, '#ffffff')
        p.l((x - 9 * s, y, x - 6 * s, y - 10 * s), '#7fd0ff'); p.l((x + 10 * s, y, x + 7 * s, y - 8 * s), '#7fd0ff')
    return draw


def magnet(p, x, y, r=7):
    p.e(x, y, r, r, '#c87a3a'); p.e(x, y, r - 2, r - 2, '#e8a860'); p.e(x, y, r - 4, r - 4, '#8a4ae8')
    p.arc(x, y, r + 3, r + 3, 200, 340, '#b48aff'); p.arc(x, y, r + 3, r + 3, 20, 160, '#b48aff')


def tophat(p, x, y): p.r(x - 7, y, x + 7, y + 1, INK); p.r(x - 4, y - 8, x + 4, y, INK); p.r(x - 4, y - 2, x + 4, y - 2, RED)
def partyhat(p, x, y): p.p([(x - 5, y), (x + 5, y), (x, y - 11)], '#38a0e8'); p.px(GOLD, (x, y - 11), (x - 1, y - 4), (x + 2, y - 2)); p.e(x, y - 11, 1, 1, GOLD)
def veil(p, x, y): p.p([(x - 5, y - 2), (x + 5, y - 2), (x + 13, y + 20), (x - 13, y + 20)], '#f3f0fa'); [p.e(x + k, y - 2, 2, 2, '#ff9ab4') for k in (-4, 0, 4)]
def bowtie(p, x, y, c=RED): p.p([(x - 5, y - 3), (x + 5, y + 3), (x + 5, y - 3), (x - 5, y + 3)], c)
def balloon(p, x, y, c=RED): p.l((x, y + 5, x + 1, y + 16), '#e8e8e8'); p.e(x, y, 4, 5, c); p.px(WHITE, (x - 1, y - 2))
def shades(p, x, y): p.r(x - 8, y - 2, x + 8, y - 1, INK); p.r(x - 7, y - 2, x - 1, y + 2, INK); p.r(x + 1, y - 2, x + 7, y + 2, INK); p.px(WHITE, (x - 6, y - 1), (x + 2, y - 1))
def drops(p, x, y, c='#7fd8ff'): [p.r(x + a, y + b, x + a, y + b + 1, c) for a, b in ((0, 0), (3, 3), (-2, 5))]
def glass(p, x, y, c=GOLD): p.p([(x - 3, y - 6), (x + 3, y - 6), (x, y)], c); p.l((x, y, x, y + 5), WHITE); p.r(x - 2, y + 5, x + 2, y + 5, WHITE)

def zeds(p, x, y):
    for k, n in ((0, 3), (6, 4), (13, 5)): a, b = x + k, y - k; p.r(a, b, a + n, b, WHITE); p.l((a + n, b, a, b + n), WHITE); p.r(a, b + n, a + n, b + n, WHITE)


# === Level 1: New York ========================================================================
@photo('start')  # the apartment: a thumb over the lens, and the boxes
def _(p):
    p.r(0, 0, W, H, '#b9a284'); p.r(0, 34, W, H, '#7a5638')
    for x, y, w, h in ((3, 22, 16, 14), (6, 11, 12, 11), (21, 25, 15, 11)): p.r(x, y, x + w, y + h, '#c89454'); p.r(x, y, x + w, y, '#e4b878'); p.r(x + w // 2 - 1, y, x + w // 2 + 1, y + h, '#a87438')
    p.put(dog(12, 18, 14, 6, 'pop', 'flat')); p.r(6, 13, 18, 22, '#c89454'); p.r(11, 13, 13, 22, '#a87438')
    p.d.rounded_rectangle((36, 10, 78, 70), 15, fill='#d99a78'); p.d.rounded_rectangle((39, 13, 58, 32), 8, fill='#f4c8ae'); [p.arc(56, 44, 16 - k, 12 - k, 180, 290, '#b87858') for k in (0, 4, 8)]


@photo('walkup')  # down to the cart: a hotdog having its glamour shot
def _(p):
    p.fade('#ff8a5c', '#ffd27a', 0, 34); p.e(31, 30, 13, 13, '#fff0a8'); p.r(0, 34, W, H, '#3a86b8')
    p.put(dog(31, 40, 28, 11, 'happy', 'smile'), 78, 0, 6)
    p.r(4, 41, 58, 43, '#ff6f9a')
    for x, y in ((8, 9), (53, 8), (48, 20)): p.l((x - 3, y, x + 3, y), WHITE); p.l((x, y - 3, x, y + 3), WHITE)


@photo('intro')  # "The usual?": the cart guy, very proud, and far too much of it
def _(p):
    city(p); p.put(seller(20, 18, 'happy', 'smirk', ((40, 40),))); p.put(cake(45, 42, 4, .8)); drops(p, 33, 8, GOLD)


@photo('stroll')  # pushing the cake: it's got its seat belt on
def _(p):
    p.fade('#6fb8e8', '#d8eef4', 0, 34); p.r(0, 34, W, H, '#4a4a54'); p.r(8, 38, 16, 39, WHITE); p.r(34, 38, 42, 39, WHITE)
    p.put(cake(31, 33)); shades(p, 31, 18); p.l((18, 24, 44, 33), INK, 2); p.r(30, 28, 33, 31, '#c8ccd4')
    p.r(12, 33, 50, 36, RED); p.e(18, 39, 4, 4, INK); p.e(44, 39, 4, 4, INK); p.px(WHITE, (18, 39), (44, 39))
    for k in range(3): p.l((0, 14 + k * 7, 8 - k, 14 + k * 7), WHITE)


@photo('spill')  # what came out of the cart guy: he's being very polite about it
def _(p):
    city(p); p.put(seller(31, 14, 'tiny', 'o', ((6, 24), (56, 24)))); p.e(31, 40, 13, 11, '#1c0a08'); p.e(31, 40, 13, 11, None, RED)
    for x, a in ((21, 25), (31, 0), (41, -25)): p.put(dog(31, 34, 18, 6, 'pop', 'smile'), a, x - 31, 14)


@photo('block')  # the fight up the street: three of them in the shot, one doing bunny ears
def _(p):
    city(p); p.put(dog(13, 44, 26, 9, 'happy', 'tongue', ((26, 10),))); p.put(dog(50, 45, 27, 9, 'spin', 'teeth')); p.put(dog(31, 46, 31, 11, 'pop', 'flat'))
    p.l((27, 15, 25, 7), SAUS2, 2); p.l((29, 15, 31, 7), SAUS2, 2)


@photo('push')  # and with somebody on the cart: one of them hitching a lift
def _(p):
    city(p); p.r(0, 36, W, H, '#34323c'); p.put(cake(20, 37, 3, .8)); p.r(4, 37, 36, 40, RED); p.e(10, 42, 3, 3, WHITE); p.e(30, 42, 3, 3, WHITE)
    p.put(dog(48, 42, 27, 9, 'happy', 'smile', ((35, 12),))); p.l((35, 12, 35, 6), SAUS2, 3)


@photo('cakehurt')  # they've been at the cake: it's had to be bandaged
def _(p):
    p.r(0, 0, W, H, '#3a5a78'); p.r(0, 37, W, H, '#dfe8ec'); p.put(cake(31, 38, 3, 1.05)); [p.e(x, y, 5, 5, '#3a5a78') for x, y in ((47, 33), (46, 26), (14, 35))]
    p.l((18, 24, 44, 33), WHITE, 4); p.l((18, 24, 44, 33), '#e8a0a0'); eye(p, 27, 20, 3, 'pop', (0, -1)); eye(p, 35, 20, 3, 'pop', (0, -1)); mouth(p, 31, 22, 'sad'); drops(p, 24, 24); drops(p, 40, 23)
    p.l((50, 4, 50, 14), '#c8d0d4'); p.r(47, 8, 54, 17, RED); p.l((50, 17, 42, 29), RED)


@photo('emerge')  # Shub-Dogoth comes up out of the street: with a snorkel
def _(p):
    city(p, 26); p.e(31, 38, 29, 9, GOO2); p.e(31, 38, 26, 7, GOO); p.put(shub(31, 52, 'pop', 'flat', False)); p.r(0, 41, W, H, GOO2); p.e(31, 43, 28, 4, GOO)
    p.r(18, 20, 43, 32, '#2a6ab0'); p.r(20, 22, 41, 30, '#bfeaff'); eye(p, 26, 26, 3); eye(p, 36, 26, 3); p.l((46, 34, 48, 34, 48, 10), GOLD, 3); [p.e(x, y, 2, 2, WHITE) for x, y in ((52, 9), (55, 4))]


@photo('brawl')  # it's flexing
def _(p):
    p.fade('#5a1a2a', '#c8582c', 0, 40); p.r(0, 40, W, H, '#2a2630'); p.put(shub(31, 45, 'pop', 'teeth'))
    for x in (6, 56): p.e(x, 24, 6, 5, SAUS); p.px(SAUS2, (x - 1, 21), (x, 21)); p.l((x, 20, x + (6 if x < 31 else -6), 8), SAUS, 4)
    p.r(20, 18, 42, 20, RED); p.p([(42, 18), (48, 15), (47, 22)], RED)


@photo('rear')  # it's going to be sick: cheeks full, everybody get behind something
def _(p):
    p.r(0, 0, W, H, '#6a7a2a'); p.put(shub(31, 48, 'tiny', 'none', True, '#a8a23a')); p.e(14, 33, 9, 8, '#c8d84a'); p.e(48, 33, 9, 8, '#c8d84a'); p.r(27, 34, 35, 35, INK); p.l((27, 36, 26, 40), GOO, 2); drops(p, 12, 6); drops(p, 50, 6)


@photo('chase')  # it's after you, tongue out like a dog that's seen a ball
def _(p):
    city(p, 38); p.put(shub(33, 46, 'pop', 'smile', True)); p.p([(30, 33), (38, 33), (22, 45), (14, 42)], '#ff7a8e'); [p.l((0, y, 9, y), WHITE) for y in (8, 17, 26)]; drops(p, 9, 34)


@photo('hungry')  # and it wants its dinner
def _(p):
    p.r(0, 0, W, H, '#7a2436'); [p.r(x, 0, x + 3, H, '#8e2f42') for x in range(0, W, 8)]; p.put(shub(31, 40, 'pop', 'tongue', False)); p.p([(19, 30), (43, 30), (31, 45)], WHITE); [p.r(x, y, x + 1, y + 1, RED) for x, y in ((25, 33), (31, 33), (37, 33), (31, 38))]
    p.l((7, 12, 7, 40), '#dfe4ea', 2); [p.l((x, 6, x, 13), '#dfe4ea') for x in (4, 7, 10)]; p.l((4, 14, 10, 14), '#dfe4ea'); p.l((55, 24, 55, 40), '#dfe4ea', 2); p.p([(53, 24), (57, 24), (57, 5)], '#dfe4ea'); p.r(0, 43, W, H, WHITE)


@photo('sick')  # tucked up in bed with a thermometer: now's your chance
def _(p):
    p.r(0, 0, W, H, '#5a6a8a'); p.r(2, 6, 59, 30, '#8a5a34'); p.r(6, 12, 56, 32, WHITE); p.put(shub(31, 47, 'spin', 'wavy', False, '#b8c25a'))
    p.r(0, 37, W, H, '#5a9ad8'); [p.r(x, 37, x + 4, H, '#7ab4ea') for x in range(3, W, 11)]; p.r(0, 36, W, 38, WHITE); p.l((36, 32, 50, 24), WHITE, 2); p.r(49, 22, 52, 25, RED); p.d.chord((19, 2, 43, 14), 180, 360, fill='#5ac8e8'); p.r(29, 0, 33, 3, WHITE)


@photo('burp')  # the last of it: one great burp, and there goes the cake
def _(p):
    p.fade('#0a1030', '#d8763a', 0, 40); p.r(0, 40, W, H, '#2a2630'); p.put(shub(19, 52, 'happy', 'none', False)); p.e(19, 40, 6, 5, '#1c0a08'); p.p([(22, 38), (33, 14), (46, 26)], GOO); p.e(38, 21, 8, 7, GOO); p.put(cake(31, 30, 3, .55), -35, 17, -12); [p.e(x, y, 2, 2, '#fff0a8') for x, y in ((40, 18), (36, 22))]


@photo('leave')  # to the subway: the cake's the moon now
def _(p):
    city(p); p.e(43, 13, 12, 12, '#38406a'); p.put(cake(43, 20, 3, .55)); eye(p, 40, 15, 1, 'tiny'); eye(p, 46, 15, 1, 'tiny')
    p.put(dog(14, 45, 26, 9, 'pop', 'o', ((27, 24),), (1, -1))); p.p([(27, 24), (36, 20), (34, 29)], WHITE); p.r(47, 33, 60, 38, '#1f8a4a'); p.r(53, 38, 54, H, '#1f8a4a'); p.r(49, 35, 58, 35, WHITE)


@photo('aboard')  # the doors have shut, and somebody nearly made it
def _(p):
    p.r(0, 0, W, H, '#8a96a2'); p.r(5, 4, 28, 40, '#2a3a4a'); p.r(33, 4, 56, 40, '#2a3a4a'); p.r(29, 0, 32, H, '#3a424c')
    p.put(dog(31, 44, 36, 13, 'spin', 'yell'), 4); p.e(23, 20, 4, 5, WHITE); p.e(39, 20, 4, 5, WHITE); p.px(INK, (24, 21), (38, 21)); p.r(30, 0, 31, H, '#3a424c'); [p.l((x, 6, x + 9, 24), '#bfd4e0') for x in (7, 46)]; p.r(0, 41, W, 43, GOLD)


@photo('demo')  # everybody's scores: asleep in an ice bucket
def _(p):
    p.r(0, 0, W, H, '#1c1430'); [p.px(random.choice([RED, GOLD, GOO, '#7fd8ff']), (random.randrange(W), random.randrange(H))) for _ in range(50)]
    p.put(dog(29, 38, 30, 10, 'shut', 'tongue'), 14); p.p([(14, 27), (46, 27), (42, H), (18, H)], '#a9b4c0'); p.r(12, 25, 48, 28, '#dfe6ee'); partyhat(p, 24, 12); zeds(p, 41, 19)


@photo('breaker')  # the laundromat: somebody's on a hot wash
def _(p):
    p.r(0, 0, W, H, '#d8dfe4'); p.r(0, 0, W, 8, '#aab4bc'); p.e(9, 4, 2, 2, RED); p.e(16, 4, 2, 2, INK); p.e(31, 28, 18, 17, '#8a96a0'); p.e(31, 28, 15, 14, '#4a9ad0'); p.put(dog(31, 38, 24, 8, 'spin', 'yell'), 130, 0, 5); p.arc(31, 28, 14, 13, 20, 150, WHITE, 3); [p.e(x, y, 2, 2, WHITE) for x, y in ((21, 22), (42, 31), (38, 18))]


@photo('regroup')  # through the spyhole of the safe room's red door
def _(p):
    p.r(0, 0, W, H, '#8a1f22'); p.e(31, 23, 22, 22, '#c8a050'); p.e(31, 23, 19, 19, '#e0c890'); p.put(dog(31, 46, 42, 17, 'pop', 'smile')); q = p.im.copy(); m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).ellipse((12, 4, 50, 42), fill=255); p.r(0, 0, W, H, '#8a1f22'); p.e(31, 23, 22, 22, '#c8a050'); p.im.paste(q, (0, 0), m)


@photo('canal')  # Canal Street: nice watch?
def _(p):
    p.r(0, 0, W, H, '#b83a2a'); [p.r(x, 0, x + 5, 7, GOLD if x % 20 else '#2a9a6a') for x in range(0, W, 10)]; p.put(dog(31, 46, 36, 11, 'happy', 'smirk')); shades(p, 31, 22)
    for s in (-1, 1):
        p.p([(31 + s * 9, 22), (31 + s * 28, 16), (31 + s * 27, H), (31 + s * 9, H)], '#6a5236'); [(p.l((31 + s * 19, y - 4, 31 + s * 19, y + 4), INK, 2), p.e(31 + s * 19, y, 3, 3, GOLD), p.px(INK, (31 + s * 19, y))) for y in (25, 38)]


@photo('subway')  # stuck in the turnstile
def _(p):
    p.r(0, 0, W, H, '#e4e0d0'); [p.r(0, y, W, y, '#c4c0b0') for y in range(5, H, 7)]; p.r(0, 9, W, 12, '#2a5aa8'); p.put(dog(31, 41, 34, 12, 'pop', 'sad', ((10, 15), (52, 15)))); p.r(0, 25, 13, H, '#8a96a2'); p.r(49, 25, W, H, '#8a96a2'); p.r(12, 31, 50, 33, '#dfe6ee'); p.r(3, 28, 9, 31, RED)


@photo('hold')  # waiting for the train: three minutes away since 1987
def _(p):
    p.r(0, 0, W, H, '#c8c4b4'); p.r(8, 2, 54, 9, INK); [p.r(x, 5, x + 2, 6, '#ff8a2a') for x in range(12, 50, 5)]; p.r(0, 40, W, H, GOLD); p.put(dog(26, 43, 31, 10, 'shut', 'flat')); p.l((26, 26, 26, 36), WHITE, 7); p.r(13, 26, 40, 39, '#eeeadc'); [p.r(16, y, 37, y, '#8a867a') for y in (29, 32, 35)]; p.put(rat(52, 38, '#6a5a5a')); p.e(52, 30, 3, 1, INK)


@photo('train')  # manspreading
def _(p):
    p.r(0, 0, W, H, '#9aa6b0'); p.r(5, 3, 56, 17, '#1c2430'); p.r(0, 27, W, 40, '#e8862a'); p.put(dog(31, 35, 29, 11, 'happy', 'smirk')); p.l((25, 34, 7, 36, 5, 45), SAUS3, 5); p.l((37, 34, 55, 36, 57, 45), SAUS3, 5); p.p([(20, 30), (42, 30), (45, 36), (17, 36)], BUN2)


@photo('ferry')  # not a sailor
def _(p):
    p.fade('#8ac8e8', '#e8f4f4', 0, 26); p.r(0, 26, W, H, '#2a6a8a'); [p.arc(x, 30, 5, 3, 180, 360, WHITE) for x in range(3, W, 11)]; p.put(dog(26, 40, 32, 11, 'spin', 'none', (), (0, 0), '#a8b83a'), -28); p.l((42, 24, 47, 30, 48, H), GOO, 5); p.r(0, 34, W, 36, WHITE); [p.r(x, 34, x + 1, H, WHITE) for x in range(4, W, 12)]


@photo('island')  # she's seen things
def _(p):
    p.fade('#5aa8d8', '#d8f0f4', 0, H); S = '#6ab89a'; p.p([(16, H), (20, 28), (42, 28), (46, H)], S); p.l((40, 30, 50, 12), S, 6); p.put(dog(31, 28, 15, 5, 'happy', 'smile'), 0, 20, -12); p.e(30, 21, 8, 10, S); [p.p([(30 + a - 2, 14), (30 + a + 2, 14), (30 + a * 2, 2)], S) for a in (-8, -4, 0, 4, 8)]; p.r(21, 12, 39, 14, '#4a9a7a'); eye(p, 26, 20, 2, 'pop', (1, 0)); eye(p, 34, 20, 2, 'pop', (1, 0)); mouth(p, 30, 23, 'smirk', 4)


@photo('boss')  # the Dog Father, stroking his sausage dog
def _(p):
    p.r(0, 0, W, H, '#2a1810'); [p.r(0, y, 20, y + 1, '#c88a3a') for y in range(3, 30, 5)]; p.put(dog(33, 48, 40, 14, 'shut', 'flat', (), (0, 0), SAUS, False)); p.r(16, 13, 50, 15, INK); p.r(22, 5, 44, 13, INK); p.r(22, 11, 44, 12, '#8a7a6a'); p.r(20, 33, 46, H, '#1a1a22'); bowtie(p, 33, 34); p.d.rounded_rectangle((8, 37, 36, 43), 3, fill=SAUS2); eye(p, 12, 39, 1, 'tiny'); p.e(16, 37, 2, 3, SAUS3)


@photo('done')  # Grace, who hasn't touched the cake, no
def _(p):
    p.fade('#ffd8a8', '#ffb4a0'); p.p([(14, H), (20, 34), (42, 34), (48, H)], WHITE); p.r(27, 27, 35, 36, '#f0c0a0'); p.e(31, 5, 6, 5, '#5a3220'); p.e(31, 18, 13, 14, '#5a3220'); p.e(31, 21, 10, 12, '#f0c0a0'); p.r(22, 10, 40, 14, '#5a3220'); eye(p, 26, 20, 3, 'pop', (1, 0)); eye(p, 36, 20, 3, 'pop', (1, 0)); mouth(p, 31, 26, 'smirk'); [p.e(x, y, 3, 2, WHITE) for x, y in ((24, 28), (37, 30), (30, 32))]; p.r(27, 27, 29, 28, '#ffb4c4'); [p.r(x, 26, x, 34, GOLD) for x in (20, 42)]


# === Level 2: the lab =========================================================================
@photo('lab')  # off the train: an Intern waving hello, with everything it's got
def _(p):
    p.fade('#2a3a5a', '#8a7a9a', 0, 36); p.r(36, 6, 60, 36, '#59666e'); [p.r(x, y, x + 3, y + 3, '#c8f0a0' if (x + y) % 3 else INK) for x in (39, 46, 53) for y in (9, 17, 25)]; p.r(0, 36, W, H, '#3a4a3a')
    p.put(intern(26, 45, arms=((6, 6), (48, 6), (4, 24), (50, 24))))


@photo('quench')  # he's seen you: Dr Quench, right up against the lens
def _(p):
    p.r(0, 0, W, H, '#2f4a50'); p.put(quench(31, 24, 'pop', 'smile', ((5, 14), (57, 14))), 0, 0, 0, 1.25)


@photo('doors')  # the seating plan won't come out even
def _(p):
    p.r(0, 0, W, H, '#7a918f'); p.r(29, 3, 59, 33, WHITE); p.l((44, 6, 44, 30), RED)
    for x, y in ((34, 10), (39, 10), (34, 19), (39, 19), (36, 27), (51, 10)): p.e(x, y - 2, 1, 1, INK); p.l((x, y, x, y + 3), INK)
    p.l((48, 18, 55, 26), RED); p.l((48, 26, 55, 18), RED); p.put(quench(16, 24, 'tiny', 'yell', ((3, 12), (29, 12))))


@photo('rehearsal')  # learning to walk: it's following the footprints, on its face
def _(p):
    lab(p); [p.e(x, y, 2, 1, INK) for x, y in ((6, 43), (12, 39), (19, 43), (25, 39))]; p.put(intern(31, 42, arms=((12, 8), (50, 8), (14, 40), (48, 40))), -82, 6, 6); partyhat(p, 48, 13); [p.l((x, y, x + 3, y), GOLD) for x, y in ((50, 20), (54, 25), (8, 15))]


@photo('rehearsalout')  # the same usher, on both sides of the glass
def _(p):
    lab(p); p.put(intern(14, 45, arms=((28, 14), (3, 20)))); p.put(intern(48, 45, arms=((34, 14), (59, 20)))); tophat(p, 14, 6); tophat(p, 48, 6); p.r(30, 0, 32, H, '#cfeaf0'); p.r(31, 0, 31, H, WHITE)


@photo('rehearsaltell')  # the judge's scores
def _(p):
    p.r(0, 0, W, H, '#3a2a5a'); p.put(quench(31, 17, 'shut', 'flat', ((9, 32), (53, 32)))); p.r(2, 14, 17, 30, WHITE); p.r(45, 14, 60, 30, WHITE); p.r(9, 18, 10, 26, RED); p.r(7, 19, 8, 20, RED); p.r(7, 26, 12, 27, RED); p.d.rectangle((49, 18, 55, 27), outline=RED, width=2)


@photo('office')  # looking busy
def _(p):
    lab(p); p.put(intern(31, 40, arms=((10, 28), (52, 27), (15, 33), (46, 33)))); p.r(4, 33, 58, 36, '#8a5a34'); p.r(8, 36, 11, H, '#6a4424'); p.r(51, 36, 54, H, '#6a4424'); p.r(6, 25, 12, 32, WHITE); p.arc(5, 28, 3, 2, 90, 270, WHITE); heart(p, 9, 28); p.r(39, 21, 55, 32, '#2a3238'); p.r(41, 23, 53, 30, GOO); p.l((43, 28, 46, 25, 49, 27, 52, 24), GOO3); bowtie(p, 31, 24)


@photo('wave1')  # out of the ceiling, dressed for it
def _(p):
    lab(p); p.r(12, 0, 50, 5, '#3a4446'); [p.r(x, 0, x + 1, 5, '#6a7678') for x in range(15, 50, 5)]; p.put(intern(31, 44, arms=((8, 12), (54, 12), (12, 26), (50, 26))), 180, 0, -9); p.r(23, 36, 39, 37, INK); p.r(26, 37, 36, H, INK); p.r(26, 39, 36, 40, RED)


@photo('wave2')  # a psycho, an inch from the lens
def _(p):
    p.r(0, 0, W, H, '#5a1018'); [p.l((31, 23, round(31 + math.cos(a) * 50), round(23 + math.sin(a) * 50)), '#8a1a22', 2) for a in [k * .52 for k in range(12)]]; p.put(intern(31, 44, arms=((7, 5), (55, 5), (6, 32), (56, 32)), **PSYCHO), 8, 0, 4, 1.3)


@photo('wave3')  # there's no end to them: so, a group photo
def _(p):
    lab(p, '#7a3a3a'); [p.put(intern(x, y, arms=()), 0, 0, 0) for x, y in ((8, 34), (24, 32), (40, 32), (55, 34))]; [p.put(intern(x, 47, arms=(), **(PSYCHO if x == 31 else {}))) for x in (14, 31, 48)]; [p.l((x, 24, x - 2, 17), WHITE) for x in ()]; partyhat(p, 14, 12); balloon(p, 57, 6)


@photo('officeout')  # they've been breathing on the airlock's window
def _(p):
    p.r(0, 0, W, H, '#5a6a70'); p.d.rounded_rectangle((6, 4, 56, 42), 9, fill='#c4dcdf'); p.put(intern(31, 52, arms=((12, 18), (50, 18)))); q = Image.new('RGBA', (W, H)); ImageDraw.Draw(q).rounded_rectangle((6, 4, 56, 42), 9, fill=(220, 240, 242, 120)); p.im.alpha_composite(q); heart(p, 15, 32, RED); p.l((43, 30, 47, 36, 52, 28), RED, 2); [p.l((x, 18, x, 25), '#8ab0b8') for x in (11, 51)]


@photo('officetell')  # shut in: it's like any other lift
def _(p):
    p.r(0, 0, W, H, '#a8a090'); p.r(30, 0, 31, H, '#6a6458'); p.put(intern(11, 45, arms=((3, 40), (18, 40)))); p.put(intern(51, 45, arms=((44, 40), (59, 40)))); p.put(dog(31, 43, 28, 8, 'pop', 'flat', (), (0, -1))); p.r(23, 2, 39, 7, INK); p.r(26, 4, 28, 5, RED); p.r(33, 4, 36, 5, RED)


@photo('officepit')  # wrong. There goes the floor
def _(p):
    p.fade('#c8d4d4', '#0a1210'); [p.l((x, H, x, 34 - (x % 7) * 3), WHITE) for x in range(3, W, 9)]; p.put(intern(31, 44, arms=((8, 4), (54, 4), (14, 20), (48, 20))), 24); balloon(p, 56, 6); [p.r(x, 0, x + 13, 2, '#6a7678') for x in (0, 48)]


@photo('maze')  # the stores, by torchlight: it thinks that's a good hiding place
def _(p):
    dark(p); p.e(31, 25, 25, 21, '#3a4838'); p.e(31, 25, 20, 17, '#6a7a58'); p.put(intern(31, 44, shy=True, arms=((25, 24), (37, 24)))); p.r(29, 0, 33, H, '#4a5a66'); p.r(30, 0, 30, H, '#8a9aa6'); p.r(0, 1, W, 3, '#4a5a66'); [p.px(WHITE, (x, y), (x + 3, y)) for x, y in ((4, 20), (54, 30), (7, 38))]


@photo('buttons')  # an identity parade: which of you was it?
def _(p):
    p.r(0, 0, W, H, '#d8d4c4'); [p.r(0, y, W, y, '#a8a494') for y in range(4, H, 8)]; [p.put(intern(x, 45, arms=())) for x in (10, 31, 52)]; tophat(p, 10, 7); partyhat(p, 31, 9); [p.e(52 + k, 7, 2, 2, c) for k, c in ((-5, RED), (0, GOLD), (5, '#ff9ab4'))]; [(p.r(x - 6, 32, x + 6, 38, WHITE), p.l([(x - 3 + k * 3, 34, x - 3 + k * 3, 36) for k in range(1)][0], INK), p.r(x, 34, x + 3, 36, INK)) for x in (10, 31, 52)]


@photo('storesout')  # running late, and it's brought a plus one
def _(p):
    dark(p, '#26343a'); p.r(38, 4, 60, 40, '#6af08a'); p.r(41, 7, 60, 40, '#c8ffd4'); p.r(0, 40, W, H, '#3a484c'); p.put(intern(24, 44, arms=((40, 14), (42, 28), (6, 20), (8, 34))), -10); p.put(rat(8, 38)); [p.l((0, y, 7, y), WHITE) for y in (12, 20)]


@photo('storestell')  # sweating over the answer
def _(p):
    p.r(0, 0, W, H, '#2a4a3a'); p.r(0, 0, 30, H, '#5a2424'); p.put(intern(31, 45, arms=((13, 25), (49, 25)))); drops(p, 17, 10); drops(p, 46, 7); p.d.arc((4, 6, 14, 18), 180, 80, fill=GOLD, width=2); p.r(9, 18, 10, 20, GOLD); p.r(9, 23, 10, 24, GOLD); p.d.arc((50, 14, 58, 24), 180, 80, fill=GOLD, width=2); p.r(54, 24, 55, 26, GOLD); p.r(54, 29, 55, 30, GOLD)


@photo('storespit')  # downstairs: they're pleased to see you
def _(p):
    p.r(0, 0, W, H, '#0c1a14'); [p.put(intern(x, 47, shy=False, arms=((x - 9, 12), (x + 9, 12)))) for x in (12, 50)]; p.r(20, 17, 42, 37, '#7a5a2a'); p.r(21, 18, 41, 36, WHITE); heart(p, 26, 24); heart(p, 36, 24); mouth(p, 31, 26, 'smile', 6)


# The bar: a joke for making each drink, and then whatever the drink's up to
@photo('mix1')  # the practice: these two started without you
def _(p):
    bar(p); p.put(intern(20, 46, arms=((38, 14), (4, 30)), shy=True), 14); p.put(intern(42, 46, arms=((24, 18), (58, 30)), shy=True), -14); glass(p, 38, 12, GOO); p.p([(47, 13), (57, 16), (54, 3)], '#ff8a2a'); p.l((50, 11, 56, 12), WHITE, 2); [p.e(x, y, 1, 1, GOLD) for x, y in ((6, 8), (31, 5), (12, 14))]


@photo('mix2')  # rats, with little drinks
def _(p):
    bar(p); [p.put(rat(x, 29)) for x in (16, 45)]; p.put(rat(31, 40, '#cdb4c0')); glass(p, 5, 26, GOO); glass(p, 33, 24, '#ff6f9a'); glass(p, 17, 36, '#7fd8ff'); p.l((12, 21, 14, 14), WHITE); partyhat(p, 41, 23)


@photo('mix3')  # the Breakthrough's had a big lunch
def _(p):
    bar(p); C = '#e0b48c'; p.e(31, 33, 19, 16, C); p.e(31, 34, 14, 12, '#c8c86a'); [p.p([(x, 34), (x + 4, 34), (x + 2, 28)], C) for x in (20, 28, 37)]; [p.e(x, y, 3, 3, '#d8d88a') for x, y in ((23, 38), (31, 41), (39, 38))]; p.e(31, 12, 8, 8, C); eye(p, 28, 11, 2, 'tiny'); eye(p, 35, 11, 2, 'tiny'); mouth(p, 31, 13, 'wavy', 5); p.e(54, 8, 2, 2, WHITE); p.l((46, 16, 52, 10), WHITE); p.e(8, 14, 2, 2, WHITE); p.l((16, 21, 10, 16), WHITE); bowtie(p, 31, 20)


@photo('mix4')  # the waiter: a surgeon with a tray
def _(p):
    bar(p); p.put(surgeon(24, 18)); p.l((33, 32, 48, 24), '#7f97a0', 3); p.r(38, 20, 60, 22, '#dfe6ee'); glass(p, 43, 14, GOO); glass(p, 55, 14, '#ff6f9a'); p.l((15, 32, 6, 22), '#7f97a0', 3); p.e(6, 17, 6, 6, '#c8d0d4'); p.e(6, 17, 2, 2, INK); bowtie(p, 24, 31); p.p([(28, 37), (36, 37), (34, H), (28, H)], WHITE)


@photo('ready')  # on the stand, fast asleep. One eye isn't
def _(p):
    bar(p); p.put(goo(31, 26, 15, 'shut', 'o')); eye(p, 36, 23, 4, 'pop', (-1, 0)); zeds(p, 43, 22); p.r(20, 42, 42, H, '#dfe6ee')


@photo('held')  # carried about like royalty
def _(p):
    bar(p); p.put(goo(31, 25, 16, 'happy', 'smirk', brolly=False)); p.p([(21, 9), (21, 1), (26, 5), (31, 0), (36, 5), (41, 1), (41, 9)], GOLD); p.r(21, 8, 41, 9, RED); [(p.r(x, 28, x + 9, H, '#d99a78'), p.r(x + s, 26, x + s + 4, 38, '#e8b090')) for x, s in ((6, 6), (46, -2))]


@photo('hot')  # and it's about to go off
def _(p):
    p.r(0, 0, W, H, RED); [p.p([(31, 24), (round(31 + math.cos(a) * 60), round(24 + math.sin(a) * 60)), (round(31 + math.cos(a + .2) * 60), round(24 + math.sin(a + .2) * 60))], '#ffb02a') for a in [k * .7 for k in range(9)]]; p.put(goo(31, 26, 18, 'tiny', 'yell', '#ffe23a', False)); drops(p, 7, 10); drops(p, 54, 9)


@photo('fly')  # in the air. Its favourite bit
def _(p):
    p.fade('#4ab0e8', '#d8f4ff'); [(p.e(x, y, 7, 3, WHITE), p.e(x + 4, y - 2, 4, 3, WHITE)) for x, y in ((7, 36), (52, 40), (8, 9))]; p.put(goo(33, 25, 13, 'happy', 'yell', arms=((12, 9), (55, 9)), brolly=False)); p.r(24, 8, 43, 12, '#8a5a34'); p.r(24, 9, 43, 11, '#bfeaff'); [p.l((0, y, 10, y - 3), WHITE) for y in (21, 27)]


@photo('floor')  # dropped: it's been left there on purpose, it thinks
def _(p):
    p.r(0, 0, W, H, '#3a2030'); p.r(0, 27, W, H, '#7a5a3a'); [p.l((x, 27, x - 8, H), '#5a3e26') for x in range(8, 78, 12)]; p.e(27, 41, 24, 5, GOO2); p.put(goo(24, 28, 13, 'pop', 'sad', brolly=False)); drops(p, 15, 28); p.p([(44, 42), (59, 42), (54, 17), (49, 17)], GOLD); p.p([(51, 25), (47, 35), (56, 35)], INK); p.l((51, 28, 51, 32), GOLD)


@photo('melted')  # a bar's gone, and so has that one
def _(p):
    bar(p); [p.r(x, 0, x + 3, 28, '#7a8890') for x in (4, 14, 46, 56)]; [p.e(x + 1, 30, 3, 5, '#7a8890') for x in (4, 14, 46, 56)]; p.e(31, 41, 24, 5, GOO2); p.e(31, 41, 20, 3, GOO); eye(p, 25, 40, 3, 'happy'); eye(p, 37, 40, 3, 'happy'); p.e(31, 21, 9, 10, '#d8ffe6'); eye(p, 28, 19, 2, 'happy'); eye(p, 35, 19, 2, 'happy'); mouth(p, 31, 23, 'smile', 4); p.d.ellipse((23, 4, 39, 9), outline=GOLD, width=2); [p.l((s * 9 + 31, 20, s * 17 + 31, 14, s * 14 + 31, 24), WHITE, 3) for s in (-1, 1)]


# The church
@photo('wedding')  # the wedding photo. Isn't she lovely?
def _(p):
    chapel(p); p.put(quench(16, 24, 'happy', 'smile', (), True)); p.put(bride(43, 20, 'pop', 'smile')); [p.e(random.randrange(W), random.randrange(H), 1, 1, random.choice(['#ff9ab4', WHITE])) for _ in range(12)]; heart(p, 30, 6)


@photo('hurt')  # a cable's off: a moment to do her face
def _(p):
    chapel(p); p.put(bride(29, 22, 'spin', 'wavy', ((49, 27),))); p.r(47, 15, 58, 27, '#ff9ab4'); p.r(49, 17, 56, 25, '#d8f0ff'); p.l((20, 12, 28, 16), '#f0d8b0', 3); p.l((20, 16, 28, 12), '#f0d8b0', 3); [p.l((x, 2, x + 2, 6, x - 1, 6, x + 1, 10), GOLD) for x in (8, 14)]


@photo('vortex')  # she's breathing in: hold on to something, not the buffet
def _(p):
    p.r(0, 0, W, H, '#2a1448'); [p.arc(44, 21, r, r * .8, a, a + 200, '#9a6aff', 2) for r, a in ((9, 0), (16, 70), (24, 150), (33, 220))]; p.e(44, 21, 5, 4, '#0a0414'); p.r(0, 32, 9, H, '#8a5a34'); p.r(0, 24, 4, H, '#8a5a34'); p.put(intern(31, 44, arms=((26, 40), (35, 40))), -108, -8, 7); p.l((36, 6, 40, 11), WHITE, 1); p.l((52, 36, 57, 40), WHITE, 2); p.put(cake(31, 30, 2, .5), 40, 24, 9); glass(p, 25, 8)


@photo('pump')  # Dr Quench, in the wheel: he's getting his steps in
def _(p):
    pinks(p); p.e(31, 23, 22, 22, '#c87a3a'); p.e(31, 23, 18, 18, '#4a1424'); [p.l((31, 23, round(31 + math.cos(k * .785) * 19), round(23 + math.sin(k * .785) * 19)), '#a86a34') for k in range(8)]; p.put(quench(31, 21, 'spin', 'tongue', ((12, 16), (50, 30))), 24, 0, 2, .85); [p.l((x, y, x + 5, y), '#b48aff', 2) for x, y in ((2, 8), (55, 38), (2, 38), (55, 8))]


@photo('ray')  # it's quenched: everybody's on ice
def _(p):
    p.fade('#4aa8e0', '#e8faff'); p.d.rounded_rectangle((13, 4, 49, 43), 4, fill='#9ae0ff'); p.put(intern(31, 44, arms=((19, 12), (43, 12)))); glass(p, 43, 14); q = Image.new('RGBA', (W, H)); ImageDraw.Draw(q).rounded_rectangle((13, 4, 49, 43), 4, fill=(120, 210, 255, 110), outline='#ffffff'); p.im.alpha_composite(q); p.l((17, 8, 24, 8), WHITE, 2); p.l((17, 8, 17, 16), WHITE, 2); [p.p([(x, 0), (x + 4, 0), (x + 2, 9)], WHITE) for x in (2, 7, 52, 57)]


@photo('belly')  # in her stomach: one of them's on a lilo
def _(p):
    pinks(p); p.r(0, 33, W, H, GOO2); [p.arc(x, 34, 5, 2, 180, 360, GOO, 2) for x in range(2, W, 10)]; p.put(intern(31, 44, arms=((13, 14), (48, 20))), 78, 2, 4); p.r(6, 33, 57, 37, '#ff6f9a'); [p.r(x, 33, x + 4, 37, WHITE) for x in range(10, 56, 10)]; glass(p, 51, 18, GOLD); [p.e(x, y, 1, 1, WHITE) for x, y in ((8, 42), (30, 41), (46, 43))]


@photo('gullet')  # and from out here: a postcard from whoever's in there
def _(p):
    chapel(p); p.put(bride(31, 13, 'shut', 'none', ((13, 38), (49, 38)), veil=False)); p.e(31, 36, 14, 12, '#ffffff', '#b0a8c0'); p.e(31, 36, 10, 8, '#e8607a'); eye(p, 27, 34, 3); eye(p, 35, 34, 3); mouth(p, 31, 37, 'sad', 4); mouth(p, 31, 16, 'smirk', 5)


@photo('punch')  # the punch is ready, and dressed for church
def _(p):
    chapel(p); p.put(goo(31, 26, 15, 'happy', 'smile', brolly=False)); tophat(p, 31, 8); bowtie(p, 31, 42)


@photo('bad')  # that's not how it's meant to look
def _(p):
    chapel(p); p.put(goo(31, 26, 15, 'pop', 'wavy', '#e0145c', False), 12); eye(p, 20, 34, 2, 'tiny'); eye(p, 44, 15, 5, 'spin'); p.e(47, 32, 5, 6, '#e89a10'); p.e(16, 19, 4, 4, '#7a12c8'); drops(p, 9, 8, '#e89a10'); drops(p, 54, 35, '#e89a10')


@photo('carried')  # off up the aisle: something borrowed, something green
def _(p):
    chapel(p); p.put(goo(31, 25, 14, 'heart', 'smile', brolly=False)); p.p([(20, 11), (42, 11), (54, 40), (46, 40), (42, 18), (20, 18), (16, 40), (8, 40)], '#ffffff'); [p.e(31 + k, 10, 3, 3, c) for k, c in ((-8, '#ff9ab4'), (0, '#ff6f9a'), (8, '#ff9ab4'))]


@photo('thrown')  # tossed, like a bouquet: they all want it
def _(p):
    chapel(p); p.put(goo(31, 15, 11, 'pop', 'yell', brolly=False)); [p.l((x, 24, x + (31 - x) // 8, 17), WHITE) for x in (20, 42)]; [(p.l((x, H, x + (31 - x) // 5, 32), '#d9ded0', 4), p.e(x + (31 - x) // 5, 31, 3, 3, '#d9ded0')) for x in (6, 16, 26, 37, 47, 57)]


@photo('jilted')  # left on the church floor, with a tissue
def _(p):
    chapel(p, 25); p.put(goo(29, 29, 12, 'pop', 'sad', brolly=False)); drops(p, 19, 29); drops(p, 38, 29); p.p([(43, 32), (54, 28), (52, 40)], WHITE); [p.e(x, y, 2, 2, RED) for x, y in ((8, 42), (13, 39), (52, 43))]; p.l((8, 42, 16, 44), '#2a8a3a')


@photo('fall')  # over she goes
def _(p):
    p.fade('#3a1a5a', '#ff8a4a', 0, 40); p.r(0, 40, W, H, '#a9a2b2'); p.put(bride(31, 18, 'dead', 'yell', ((6, 12), (56, 12)), False), 68, -4, 6); [([p.l((x, y, round(x + math.cos(a) * 7), round(y + math.sin(a) * 7)), c) for a in [k * .785 for k in range(8)]]) for x, y, c in ((10, 8, GOLD), (52, 9, '#ff6f9a'), (34, 5, WHITE))]


@photo('loot')  # they'd like a minute
def _(p):
    p.r(0, 0, W, H, '#ff9ab4'); p.r(0, 38, W, H, '#e8708e'); p.put(bride(31, 20, 'shut', 'smile'), 70, -8, 9, .95); p.put(quench(31, 20, 'happy', 'smile', (), True), -70, 9, -4, .95); [heart(p, x, y, RED) for x, y in ((31, 6), (39, 11), (22, 9), (31, 15))]


@photo('go')  # pulling the wall out: and the waiter, who's made of metal
def _(p):
    p.r(0, 0, W, H, '#4a4660'); [p.r(x, y, x + 9, y + 4, '#5c5876') for y in range(1, H, 7) for x in range((y // 7 % 2) * 5 - 5, W, 12)]
    p.put(surgeon(31, 18), 90, 6, 0); magnet(p, 12, 23, 10); p.r(26, 29, 29, 31, INK); [p.l((x, y, x + 9, y), '#dfe6ee', 2) for x, y in ((27, 6), (30, 41))]; p.r(36, 4, 39, 8, '#dfe6ee')


@photo('rocket')  # just married (not you)
def _(p):
    space(p); p.p([(31, 2), (39, 14), (39, 31), (23, 31), (23, 14)], WHITE); p.p([(31, 2), (37, 11), (25, 11)], RED); p.p([(23, 24), (17, 34), (23, 32)], RED); p.p([(39, 24), (45, 34), (39, 32)], RED); p.e(31, 18, 5, 5, '#56636a'); p.e(31, 18, 4, 4, '#9ae0ff'); eye(p, 29, 18, 1, 'tiny'); eye(p, 33, 18, 1, 'tiny'); p.p([(25, 32), (37, 32), (31, 43)], '#ffb02a'); [(p.l((x0, 31, x, y), '#c8ccd4'), p.r(x - 2, y, x + 2, y + 4, '#c8ccd4'), p.r(x - 2, y + 1, x + 2, y + 1, RED)) for x0, x, y in ((25, 13, 39), (37, 49, 39), (24, 6, 32), (38, 56, 32))]


# === Level 3: space ===========================================================================
@photo('space')  # the cake, coming in hot, and loving it
def _(p):
    space(p); p.p([(20, 14), (58, 0), (46, 38)], '#ff6a1e'); p.p([(20, 17), (50, 6), (42, 33)], GOLD); p.put(cake(31, 36, 3, .85), 20, -6, -1); shades(p, 23, 22)


@photo('devoted')  # the cult, and what it's all about
def _(p):
    space(p, False); [p.l((31, 14, round(31 + math.cos(a) * 60), round(14 + math.sin(a) * 60)), '#2a3a6a', 3) for a in [k * .52 for k in range(12)]]; p.put(dog(31, 28, 25, 9, 'happy', 'smirk')); p.d.ellipse((22, 0, 40, 5), outline=GOLD, width=2); [p.put(kneeler(x, 45, .8)) for x in (9, 31, 53)]


@photo('jumps')  # one small step for a frank
def _(p):
    space(p); p.put(dog(31, 40, 27, 9, 'pop', 'o', ((10, 12), (52, 30))), -20); p.d.ellipse((17, 3, 49, 33), outline='#dff4ff', width=2); p.l((22, 10, 27, 6), WHITE, 2); p.l((38, 40, 48, 44, 60, 38), WHITE)


@photo('faith')  # don't look down. It looked down
def _(p):
    space(p); p.r(0, 0, 13, 13, '#6a747e'); p.r(0, 13, 13, 14, '#7fd0ff'); p.put(dog(33, 40, 25, 9, 'tiny', 'yell', ((14, 9), (53, 9)))); [p.l((x, 2, x, 12), WHITE) for x in (26, 33, 41)]


@photo('far')  # the far side: the cult's photographer has got one of you
def _(p):
    space(p, False); p.put(kneeler(31, 58, 1.9)); p.e(31, 22, 7, 7, '#ffffff'); p.r(17, 29, 45, 44, '#23252e'); p.r(20, 25, 28, 29, '#23252e'); p.e(31, 37, 6, 6, '#8a96a2'); p.e(31, 37, 4, 4, '#1a2a4a'); p.px(WHITE, (29, 35)); [p.l((23, 27, round(23 + math.cos(a) * 12), round(27 + math.sin(a) * 12)), '#fff6c8') for a in (3.4, 4, 4.6, 5.2)]


# --------------------------------------------------------------------------------------------
def framed(im):
    """The viewfinder: its corners, and a red light"""
    im = im.copy()
    d = ImageDraw.Draw(im)
    for x, a in ((2, 1), (W - 3, -1)):
        for y, b in ((2, 1), (H - 3, -1)): d.line((x, y, x + 5 * a, y), fill='#e8f6ff'); d.line((x, y, x, y + 5 * b), fill='#e8f6ff')
    d.ellipse((5, 5, 8, 8), fill='#ff3b2e')
    return im


rows = -(-len(PHOTOS) // COLS)
sheet = Image.new('RGB', (COLS * W, rows * H))
for n, (name, im) in enumerate(PHOTOS): sheet.paste(framed(im), (n % COLS * W, n // COLS * H))
out = ROOT / 'images' / 'photos'
out.mkdir(parents=True, exist_ok=True)
sheet.quantize(256, dither=Image.Dither.NONE).save(out / 'camera.png', optimize=True)
names = [n for n, _ in PHOTOS]
assert len(set(names)) == len(names)
(ROOT / 'js' / 'photos.js').write_text(
    "// Made by scripts/guests/camera-photos.py: what's in images/photos/camera.png, in order, left to right and down\n"
    f'export const SIZE = [{W}, {H}];\nexport const COLS = {COLS};\nexport const ROWS = {rows};\n'
    'export const PHOTOS = [\n' + ''.join('  ' + ' '.join(f"'{n}'," for n in names[k:k + 10]) + '\n' for k in range(0, len(names), 10)) + '];\n')
if len(sys.argv) > 1:
    for part in range(0, len(PHOTOS), 20):
        big = Image.new('RGB', (5 * (W * 4 + 8), 4 * (H * 4 + 22)), '#222222')
        for k, (name, im) in enumerate(PHOTOS[part:part + 20]):
            at = (k % 5 * (W * 4 + 8), k // 5 * (H * 4 + 22))
            big.paste(framed(im).resize((W * 4, H * 4), 0), at)
            ImageDraw.Draw(big).text((at[0] + 4, at[1] + H * 4 + 4), name, fill='white')
        big.save(Path(sys.argv[1]) / f'photos-{part // 20}.png')
print(len(PHOTOS), 'photos')
