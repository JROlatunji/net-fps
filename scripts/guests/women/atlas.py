"""The 128x128 atlases of the Maid of Honour, the Flower Girl and the Ex-Girlfriend, in the other guests' style:
hard pixels, a few stepped tones of each colour, folds painted as shapes, one grain over all of it. No blending.

Where things are (px): face 0-48 x 0-48 (ex-effects.js saucedSkin counts on that, and on the clothes
being at 0-64 x 48-128), hair 48-88 x 0-48, skin 88-128 x 0-32, flat colours 88-128 x 32-48,
bodice front 0-64 and back 64-128 x 48-88, skirt 0-64 x 88-128, ribbon 64-96 and hand 96-128 x 88-128.
"""
import math, random
from PIL import Image, ImageDraw

LOOKS = {
    'maid': dict(skin='efba97', cloth='d9969a', trim='f2dccb', hair=('8b6535', 'c9a563', 'ecd596'), lip='c0605c', shadow='b46e74',
                 iris='3f7ca6', brow='7c4c26', cheek='e08a7c', shoe='e2d6c8', ribbon='b8636f', nail='d98a88', metal='f0c050'),
    'flower': dict(skin='f3c6a8', cloth='ebdfc4', trim='b3a383', hair=('6f2a12', 'b2562a', 'df8844'), lip='c9786c', shadow='cf9078',
                   iris='5c8f86', brow='8c4522', cheek='e8967e', shoe='dccfb4', ribbon='c4ad80', nail='e6b0a0', metal='f0c050'),
    'ex': dict(skin='dd9e7e', cloth='96253c', trim='3a1420', hair=('25110e', '40201b', '74402f'), lip='a01a30', shadow='4a2636',
               iris='7a5426', brow='25110e', cheek='cc7462', shoe='2b1420', ribbon='4e1022', nail='f34059', metal='e0b050'),
}
FLAT = ['skin', 'shoe', 'ribbon', 'nail', 'metal', 'white', 'petal', 'leaf', 'dark', 'lip', 'trim', 'sole',
        'blue', 'yellow', 'peach', 'lilac', 'sage', 'pink']


def rgb(h):
    return tuple(bytes.fromhex(h))


def mix(a, b, k):
    return tuple(int(round(p + (q - p) * k)) for p, q in zip(a, b))


def tone(c, n):
    # n steps up (towards a warm light) or down (towards a warm dark)
    return mix(c, (255, 236, 206), 0.17 * n) if n > 0 else tuple(int(v * m ** -n) for v, m in zip(c, (0.87, 0.81, 0.80)))


def flat_uv(name):
    n = FLAT.index(name)
    return (88 + 6.5 * (n % 6) + 3.2, 32 + 5 * (n // 6) + 2.5)


# the face: x across (cm, her left is +), z up (cm from the floor)
def fx(x):
    return 24 + x * 2.45


def fz(z):
    return (172 - z) * 2.1


# an eye, from beside the nose outwards, a row a string: D lash, W white, I iris, P pupil, s eyeshadow, d under the eye
EYE = [(13, '..sssssss..'),
       (14, '.sssssssss.'),
       (15, '..DDDDDDD.D'),
       (16, '.DDIIIIDDD.'),
       (17, '.DWIPPIWDD.'),
       (18, '..WIPPIWD..'),
       (19, '..WWIIWW...'),
       (20, '...dddd....')]
LIPS = {'maid': [(33, 'h:1-3'), (34, 'l:0-6'), (35, 'k:0-5 l:6-6'), (36, 'u:0-4'), (37, 'l:0-3')],
        'flower': [(33, 'h:1-3 l:6-6'), (34, 'l:0-5'), (35, 'w:0-3 k:4-5'), (36, 'u:0-4'), (37, 'l:0-3')],
        'ex': [(33, 'h:1-3'), (34, 'l:0-5'), (35, 'k:0-6'), (36, 'u:0-4 l:5-6'), (37, 'l:0-3')]}


def paint(who, path):
    L = LOOKS[who]
    rnd = random.Random(who)
    skin, cloth, trim, rib = rgb(L['skin']), rgb(L['cloth']), rgb(L['trim']), rgb(L['ribbon'])
    im = Image.new('RGB', (128, 128), skin)
    d = ImageDraw.Draw(im)
    d.fontmode = '1'

    # ---- face: painted a half at a time, h px out from the middle ----
    def px(h, v, c, side=0):
        for s in ((-1, 1) if not side else (side,)):
            x = 24 + h if s > 0 else 23 - h
            if 0 <= x < 48 and 0 <= v < 48:
                im.putpixel((x, v), c)

    def half(pts, c):
        d.polygon([(24 + h, v) for h, v in pts], fill=c)
        d.polygon([(23 - h, v) for h, v in pts], fill=c)

    d.rectangle((0, 0, 47, 47), fill=tone(skin, -1))
    half([(0, 0), (19, 0), (19, 20), (16, 32), (9, 42), (0, 44)], skin)
    half([(0, 3), (13, 3), (15, 8), (12, 12), (0, 10)], tone(skin, 1))      # forehead
    half([(5, 22), (14, 21), (13, 27), (7, 28)], tone(skin, 1))             # cheekbones
    # and their colour: soft at 19 and 25, and by 30 her cheekbones show
    if who == 'maid':
        half([(9, 24), (15, 23), (14, 28), (10, 29)], rgb(L['cheek']))
    elif who == 'flower':
        half([(10, 25), (15, 23), (14, 26), (11, 27)], mix(skin, rgb(L['cheek']), 0.6))
    else:
        half([(11, 25), (17, 22), (16, 27), (10, 34), (9, 31)], tone(skin, -1))
        half([(11, 24), (16, 22), (15, 25), (12, 26)], rgb(L['cheek']))
    half([(0, 40), (4, 40), (3, 43), (0, 43)], tone(skin, 1))
    for v in range(13, 27):
        px(0, v, tone(skin, 1))
        if v > 19:
            px(2, v, tone(skin, -1), -1)
    for h, v, n in [(0, 27, 2), (1, 27, 1), (0, 29, -2), (1, 29, -1), (2, 29, -2), (3, 28, -1), (0, 39, -1), (1, 39, -1), (2, 39, -1), (0, 32, -1)]:
        px(h, v, tone(skin, n))
    if who == 'flower':
        for h, v in [(4, 24), (7, 25), (9, 23)]:
            px(h, v, tone(skin, -1))

    dark = (38, 20, 24)
    key = {'D': dark, 'W': (246, 236, 222), 'I': rgb(L['iris']), 'P': (22, 14, 20), 's': rgb(L['shadow']), 'd': tone(skin, -2)}
    if who == 'ex':  # her mascara's run
        half([(4, 12), (13, 12), (14, 20), (11, 22), (5, 22)], rgb(L['shadow']))
        for s in (-1, 1):
            for h, end in [(5, 28), (7, 33 if s > 0 else 30), (8, 27), (10, 31), (12, 26)]:
                for v in range(20, end):
                    px(h, v, (52, 28, 38), s)
    for v, row in EYE:
        for n, ch in enumerate(row):
            if ch != '.':
                px(4 + n, v, key[ch])
    if who == 'ex':  # the lines from her nose to her mouth, and under her eyes
        for h, v in [(6, 30), (7, 31), (7, 32), (8, 33), (5, 22), (6, 22)]:
            px(h, v, tone(skin, -2), 0)
    for s in (-1, 1):  # one glint each, on the same side: one light
        im.putpixel((24 + 8 if s > 0 else 23 - 9, 17), (255, 255, 255))
    brow = rgb(L['brow'])
    arch = {'maid': [(4, 11), (5, 10), (6, 10), (7, 9), (8, 9), (9, 9), (10, 9), (11, 10), (12, 10), (13, 11)],
            'flower': [(4, 10), (5, 10), (6, 9), (7, 9), (8, 9), (9, 9), (10, 9), (11, 10), (12, 10)],
            'ex': [(3, 12), (4, 11), (5, 11), (6, 10), (7, 10), (8, 9), (9, 9), (10, 8), (11, 8), (12, 9), (13, 9)]}[who]
    for h, v in arch:
        px(h, v, brow)
    lip = rgb(L['lip'])
    lips = {'h': tone(lip, -1), 'l': lip, 'k': tone(lip, -3), 'u': tone(lip, 1.5), 'w': (250, 240, 224)}
    if who == 'ex':
        d.polygon([(28, 34), (35, 30), (34, 34), (29, 37)], fill=mix(skin, lip, 0.45))
    for v, spec in LIPS[who]:
        for part in spec.split():
            c, span = part.split(':')
            a, b = map(int, span.split('-'))
            for h in range(a, b + 1):
                px(h, v, lips[c])

    if who != 'ex':
        beauty(who, L, px, half, skin, im)

    # ---- hair: strokes, like the others' ----
    a, b, c = map(rgb, L['hair'])
    d.rectangle((48, 0, 87, 47), fill=b)
    for _ in range(46):
        x, y, n = rnd.randint(48, 87), rnd.randint(-6, 44), rnd.randint(7, 20)
        d.line([(x, y), (x + rnd.choice((-1, 0, 0, 1)), y + n)], fill=rnd.choice((a, a, mix(a, b, 0.5), mix(b, c, 0.5))))
    for _ in range(20):
        x, y = rnd.randint(48, 87), rnd.choice((rnd.randint(4, 9), rnd.randint(24, 30)))
        d.line([(x, y), (x, y + rnd.randint(3, 7))], fill=c)

    # ---- skin: plain, with a shaded edge and a knee or elbow ----
    d.rectangle((88, 0, 127, 31), fill=skin)
    for x in range(88, 128, 10):
        d.line([(x, 0), (x, 31)], fill=tone(skin, -1))
        d.line([(x + 4, 3), (x + 4, 17)], fill=tone(skin, 1))
        d.line([(x + 5, 6), (x + 5, 14)], fill=tone(skin, 1))
        d.line([(x + 3, 21), (x + 6, 21)], fill=tone(skin, -1))
    cols = {k: rgb(L[k]) for k in ('skin', 'shoe', 'ribbon', 'nail', 'metal', 'lip', 'trim')}
    cols.update(white=(250, 240, 224), petal=(232, 140, 150), leaf=(104, 130, 70), dark=dark, sole=tone(cols['shoe'], -2),
                blue=(146, 158, 214), yellow=(240, 212, 128), peach=(240, 190, 152), lilac=(196, 144, 186), sage=(104, 134, 92), pink=(226, 142, 152))
    for n, k in enumerate(FLAT):
        x, y = int(88 + 6.5 * (n % 6)), 32 + 5 * (n // 6)
        d.rectangle((x, y, x + 6, y + 4), fill=cols[k])

    # ---- bodice: half a turn across 64 px, 104 to 146 cm up 40 px ----
    def B(ang, z, back):
        return ((96 if back else 32) + ang / 90 * 32, 88 - (min(z, 146) - 104) * 40 / 42)

    for back in (0, 1):
        x0 = 64 * back
        d.rectangle((x0, 48, x0 + 63, 87), fill=cloth)
        for s in (-1, 1):
            p = lambda *q: d.polygon([B(s * g, z, back) for g, z in q], fill=shade)
            shade = tone(cloth, -1)
            p((58, 140), (90, 142), (90, 106), (62, 106), (52, 120))       # turning away under her arm
            p((22, 122), (34, 128), (30, 114), (24, 106), (19, 106))
            shade = tone(cloth, 1)
            p((6, 127), (16, 129), (12, 112), (6, 108))
            shade = tone(cloth, -2)
            p((70, 138), (76, 128), (72, 112), (67, 118))
            d.line([B(s * 36, 131, back), B(s * 28, 119, back), B(s * 25, 107, back)], fill=tone(cloth, -2))
        if who == 'maid' and not back:
            for g, z in ((-62, 133), (-50, 129), (-44, 124), (-40, 119)):  # one side over the other, gathered at her left hip
                d.line([B(g, z, 0), B(-4, z - 11, 0), B(34, 108.6, 0)], fill=tone(cloth, -1))
            d.line([B(-46, 139, 0), B(-20, 130.4, 0), B(10, 119, 0), B(38, 108.8, 0)], fill=tone(cloth, -2.4))
            d.line([B(-46, 138, 0), B(-20, 129.4, 0), B(10, 118, 0), B(36, 108.8, 0)], fill=tone(cloth, 1.4))
        if who == 'flower':
            sprigs(d, rnd, (x0, 62, x0 + 63, 83), 9)
        n = NECK[who][back]
        pts = [B(s * g, z, back) for s, seq in ((-1, n[::-1]), (1, n)) for g, z in seq]
        d.polygon([B(-90, 150, back), *pts, B(90, 150, back)], fill=skin)
        if not back:
            for s in (-1, 1):
                d.line([B(s * 7, 141, 0), B(s * 34, 142.6, 0)], fill=tone(skin, -1))
                d.line([B(s * 10, 142.2, 0), B(s * 30, 143.6, 0)], fill=tone(skin, 1))
        d.line(pts, fill=trim)
        if who == 'maid' and not back:  # the lace's scallops
            for x in range(17, 48, 2):
                v = next((y for y in range(48, 66) if im.getpixel((x, y)) == trim), None)
                if v:
                    d.point((x, v - 1), fill=trim)
        d.line([(x, y + 1) for x, y in pts], fill=tone(cloth, 1.5))
        if who == 'flower':  # a ruffle under it
            for x in range(x0 + 10, x0 + 54):
                v = next((y for y in range(48, 68) if im.getpixel((x, y)) == trim), 49)
                for q in range(2, 6):
                    d.point((x, v + q), fill=tone(cloth, 1.4 if x % 4 < 2 else -0.4))
                d.point((x, v + (7 if x % 4 < 2 else 6)), fill=trim)
        d.rectangle((x0, 84, x0 + 63, 87), fill=rib)
        d.line([(x0, 84), (x0 + 63, 84)], fill=tone(rib, 1))

    # ---- skirt: half a turn across 64 px, waist to hem down 40: long folds, light one side, dark the other ----
    d.rectangle((0, 88, 63, 127), fill=cloth)
    for k in range(8):
        x = k * 8 + rnd.randint(0, 2)
        top = 90 + rnd.randint(0, 7)
        d.polygon([(x + 1, top), (x, 127), (x + 3, 127)], fill=tone(cloth, -1))
        d.line([(x + 1, top + 9), (x, 127)], fill=tone(cloth, -2))
        d.polygon([(x + 5, top + 5), (x + 4, 127), (x + 6, 127)], fill=tone(cloth, 1))
    if who == 'flower':
        sprigs(d, rnd, (1, 94, 62, 122), 15)
    if who == 'ex':
        x = 0
        while x < 64:  # torn
            d.polygon([(x, 128), (x + 2, 121 + rnd.randint(-2, 3)), (x + 5, 128)], fill=trim)
            x += 4
        d.line([(0, 127), (63, 127)], fill=trim)
    else:
        d.rectangle((0, 124, 63, 127), fill=tone(cloth, 1))
        d.line([(0, 123), (63, 123)], fill=tone(cloth, -2))

    # ---- ribbon ----
    d.rectangle((64, 88, 95, 127), fill=rib)
    for x in (66, 74, 83, 91):
        d.polygon([(x, 88), (x + 3, 88), (x + 1, 127)], fill=tone(rib, -1))
        d.line([(x + 5, 90), (x + 4, 125)], fill=tone(rib, 1))
    # ---- the hand: its back, fingers down, nails at the tips ----
    d.rectangle((96, 88, 127, 127), fill=skin)
    d.rectangle((96, 88, 127, 90), fill=tone(skin, -1))
    for k in range(4):
        x = 96 + k * 8
        d.line([(x, 104), (x, 127)], fill=tone(skin, -2))
        d.line([(x + 3, 98), (x + 3, 112)], fill=tone(skin, 1))
        d.rectangle((x + 2, 120, x + 6, 127), fill=cols['nail'])

    for y in range(128):  # the grain: all three channels alike
        for x in range(128):
            v = rnd.choice((-5, -3, -1, 0, 0, 1, 3, 5))
            im.putpixel((x, y), tuple(max(0, min(255, q + v)) for q in im.getpixel((x, y))))
    im.save(path)


# the Maid of Honour's face and the Flower Girl's, after the Groom's concepts of them: over whatever's there
def beauty(who, L, px, half, skin, im):
    P = lambda c, *at: [px(h, v, c) for h, v in at]
    run = lambda v, a, b: [(h, v) for h in range(a, b + 1)]
    # clean planes: her cheeks and brow lit, her jaw turning away
    half([(0, 0), (23, 0), (23, 47), (0, 47)], tone(skin, -0.9))
    half([(0, 0), (20, 0), (20, 26), (17, 34), (11, 43), (0, 47)], skin)
    half([(0, 2), (8, 2), (9, 8), (0, 9)], tone(skin, 0.7))
    half([(4, 23), (13, 22), (12, 26), (6, 29)], tone(skin, 0.7))
    half([(0, 41), (4, 41), (3, 44), (0, 44)], tone(skin, 0.7))
    warm = mix(skin, rgb(L['cheek']), 0.5)
    P(warm, *run(25, 12, 17), *run(26, 11, 17), *run(27, 11, 16), *run(28, 12, 14))
    lash, white = (46, 26, 26), (250, 242, 232)
    brow, iris = rgb(L['brow']), rgb(L['iris'])
    # brows: full, nearly straight, tapering out
    P(brow, *run(12, 4, 7), *run(11, 5, 12), (13, 12), (14, 12))
    P(mix(brow, skin, 0.45), (3, 12), (4, 11), *run(10, 8, 11), (15, 13))
    # eyes: big, the lash line sweeping up at the corner
    P(tone(skin, -1.2), *run(14, 7, 12), (5, 16), (13, 15))
    P(lash, *run(15, 7, 11), *run(16, 6, 13), (5, 17), (13, 17), (14, 16), (14, 15), (12, 18))
    P(white, (6, 17), (7, 17), (11, 17), (12, 17), (6, 18), (7, 18), (11, 18), (7, 19), (11, 19))
    P(tone(iris, -1.5), (8, 17), (10, 17), (8, 18), (10, 18))
    P(tone(iris, 0.8), *run(19, 8, 10))
    P((24, 20, 26), (9, 17), (9, 18))
    P(tone(skin, -1.2), *run(20, 7, 11), (12, 19), (5, 18))
    for x in (24 + 8, 23 - 9):  # (both glints on the one side)
        im.putpixel((x, 17), (255, 255, 255))
    # nose: a light down it, and the underside
    P(tone(skin, 0.9), *[(0, v) for v in range(17, 28)])
    P(tone(skin, -1.3), (2, 29), (1, 30), (0, 30))
    P(tone(skin, -0.6), (3, 28), (3, 27))
    lip = rgb(L['lip'])
    if who == 'maid':  # her smile
        P(tone(lip, -3), (6, 32), (5, 33), (5, 34), (4, 35))
        P(tone(lip, -0.6), *run(33, 0, 4), *run(32, 1, 3))
        P(white, *run(34, 0, 4), *run(35, 0, 3))
        P(lip, *run(36, 0, 3))
        P(tone(lip, 1.4), *run(37, 0, 2))
        P(tone(skin, -0.8), (8, 31), (8, 32), *run(39, 0, 2))
    else:  # and hers, with her mouth shut
        P(tone(lip, -0.8), *run(33, 0, 3), *run(32, 1, 2))
        P(tone(lip, -3), *run(34, 0, 4), (5, 33))
        P(lip, *run(35, 0, 3))
        P(tone(lip, 1.2), *run(36, 0, 1))
        P(lip, (2, 36))
        P(tone(skin, -0.8), (7, 32), *run(38, 0, 2))
        P(mix(skin, (176, 96, 60), 0.42), (4, 24), (7, 23), (9, 25), (6, 26), (12, 24), (14, 25), (3, 22), (10, 22))


# neckline: degrees round from the middle, and height (cm); then up the strap's inside edge
NECK = {
    'maid': [[(0, 130.5), (14, 133), (30, 135), (40, 138), (46, 143.5), (47, 150)],
             [(0, 134), (24, 135), (42, 139), (47, 150)]],
    'flower': [[(0, 131.5), (14, 134), (32, 136.4), (40, 139.5), (45, 144), (46, 150)],
               [(0, 135), (26, 135.5), (42, 139), (46, 150)]],
    'ex': [[(0, 131), (12, 134), (26, 136), (44, 135.6), (56, 134.8), (90, 134)],
           [(0, 130), (30, 131), (60, 133), (90, 134)]],
}


def sprigs(d, rnd, box, n):
    x0, y0, x1, y1 = box
    got = []  # spread out: each goes where it's furthest from the rest, of a few tries
    for _ in range(n):
        tries = [(rnd.randint(x0 + 2, x1 - 3), rnd.randint(y0 + 2, y1 - 3)) for _ in range(14)]
        got.append(max(tries, key=lambda p: min([math.dist(p, g) for g in got] or [99])))
    leaf = (134, 152, 126)
    for n, (x, y) in enumerate(got):  # a sprig: a stem, its leaves by turns, and on some a flower
        s = rnd.choice((-1, 1))
        d.line([(x, y + 3), (x + s, y), (x + s, y - 3)], fill=leaf)
        d.point([(x - s, y + 1), (x - 2 * s, y), (x + 2 * s, y), (x + 3 * s, y - 1), (x, y - 2), (x - s, y - 3)], fill=leaf)
        if n % 2:
            d.rectangle((x, y - 5, x + 2, y - 3), fill=rnd.choice([(158, 168, 178), (212, 164, 132), (158, 168, 178)]))
            d.point([(x + 1, y - 4)], fill=(236, 210, 150))


if __name__ == '__main__':
    import sys
    for w in LOOKS:
        paint(w, f'{sys.argv[1]}/{w}.png')
