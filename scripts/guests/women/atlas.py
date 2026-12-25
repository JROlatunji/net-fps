"""The 128x128 atlases of the Maid of Honour, the Flower Girl and the Ex-Girlfriend, in the other guests' style:
hard pixels, a few stepped tones of each colour, folds painted as shapes, one grain over all of it. No blending.

Where things are (px): face 0-48 x 0-48 (ex-effects.js saucedSkin counts on that, and on the clothes
being at 0-64 x 48-128), hair 48-88 x 0-48, skin 88-128 x 0-32, flat colours 88-128 x 32-48,
bodice front 0-64 and back 64-128 x 48-88, skirt 0-64 x 88-128, ribbon 64-96 and hand 96-128 x 88-128.
"""
import math, random
from PIL import Image, ImageDraw

LOOKS = {
    'maid': dict(skin='eab08e', cloth='d98a93', trim='8d4a5c', hair=('8a5426', 'c98d48', 'efc173'), lip='b83c50', shadow='b46e74',
                 iris='3f7ca6', brow='7c4c26', cheek='e08a7c', shoe='e6d3bd', ribbon='93475b', nail='c94f66', metal='f0c050'),
    'flower': dict(skin='f0bc9e', cloth='f3e6c6', trim='7f9a5a', hair=('70270f', 'a94921', 'dd7a3c'), lip='c9545c', shadow='b8765e',
                   iris='4a8c48', brow='7c3518', cheek='e8866e', shoe='b87a5a', ribbon='7f9a5a', nail='e89a96', metal='f0c050'),
    'ex': dict(skin='dd9e7e', cloth='96253c', trim='3a1420', hair=('25110e', '40201b', '74402f'), lip='a01a30', shadow='4a2636',
               iris='7a5426', brow='25110e', cheek='cc7462', shoe='2b1420', ribbon='4e1022', nail='f34059', metal='e0b050'),
}
FLAT = ['skin', 'shoe', 'ribbon', 'nail', 'metal', 'white', 'petal', 'leaf', 'dark', 'lip', 'trim', 'sole']


def rgb(h):
    return tuple(bytes.fromhex(h))


def mix(a, b, k):
    return tuple(int(round(p + (q - p) * k)) for p, q in zip(a, b))


def tone(c, n):
    # n steps up (towards a warm light) or down (towards a warm dark)
    return mix(c, (255, 236, 206), 0.17 * n) if n > 0 else tuple(int(v * m ** -n) for v, m in zip(c, (0.87, 0.81, 0.80)))


def flat_uv(name):
    n = FLAT.index(name)
    return (88 + 6.5 * (n % 6) + 3.2, 32 + 8 * (n // 6) + 4)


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
    cols.update(white=(250, 240, 224), petal=(232, 140, 150), leaf=(104, 130, 70), dark=dark, sole=tone(cols['shoe'], -2))
    for n, k in enumerate(FLAT):
        x, y = int(88 + 6.5 * (n % 6)), 32 + 8 * (n // 6)
        d.rectangle((x, y, x + 6, y + 7), fill=cols[k])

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
            for z in (110, 114, 118, 122):
                d.line([B(-22, z + 1.6, 0), B(0, z - 1, 0), B(22, z + 1.6, 0)], fill=tone(cloth, -1))
        if who == 'flower':
            sprigs(d, rnd, (x0, 50, x0 + 63, 84), 12)
        n = NECK[who][back]
        pts = [B(s * g, z, back) for s, seq in ((-1, n[::-1]), (1, n)) for g, z in seq]
        d.polygon([B(-90, 150, back), *pts, B(90, 150, back)], fill=skin)
        if not back:
            for s in (-1, 1):
                d.line([B(s * 7, 141, 0), B(s * 34, 142.6, 0)], fill=tone(skin, -1))
                d.line([B(s * 10, 142.2, 0), B(s * 30, 143.6, 0)], fill=tone(skin, 1))
        d.line(pts, fill=trim if who != 'maid' else tone(cloth, -2))
        d.line([(x, y + 1) for x, y in pts], fill=tone(cloth, 1.5))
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
        sprigs(d, rnd, (1, 92, 62, 122), 20)
    if who == 'ex':
        x = 0
        while x < 64:  # torn
            d.polygon([(x, 128), (x + 2, 121 + rnd.randint(-2, 3)), (x + 5, 128)], fill=trim)
            x += 4
        d.line([(0, 127), (63, 127)], fill=trim)
    else:
        d.rectangle((0, 124, 63, 127), fill=trim if who == 'flower' else tone(cloth, 2))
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


# neckline: degrees round from the middle, and height (cm); then up the strap's inside edge
NECK = {
    'maid': [[(0, 130.5), (14, 133), (30, 135), (40, 138), (46, 143.5), (47, 150)],
             [(0, 134), (24, 135), (42, 139), (47, 150)]],
    'flower': [[(0, 134), (16, 134.8), (32, 137.6), (41, 142), (44, 150)],
               [(0, 139.5), (24, 140.5), (38, 145), (40, 150)]],
    'ex': [[(0, 131), (12, 134), (26, 136), (44, 135.6), (56, 134.8), (90, 134)],
           [(0, 130), (30, 131), (60, 133), (90, 134)]],
}


def sprigs(d, rnd, box, n):
    x0, y0, x1, y1 = box
    got = []  # spread out: each goes where it's furthest from the rest, of a few tries
    for _ in range(n):
        tries = [(rnd.randint(x0 + 2, x1 - 3), rnd.randint(y0 + 2, y1 - 3)) for _ in range(14)]
        got.append(max(tries, key=lambda p: min([math.dist(p, g) for g in got] or [99])))
    for x, y in got:
        s = rnd.choice((-1, 1))
        d.point([(x + 2 * s, y + 1), (x + 3 * s, y + 2), (x - 2 * s, y), (x, y + 2), (x, y + 3)], fill=(112, 134, 74))
        c = rnd.choice([(204, 92, 96), (222, 140, 96), (196, 80, 104)])
        d.rectangle((x - 1, y - 1, x + 1, y + 1), fill=c)
        d.point([(x, y)], fill=(250, 220, 140))


if __name__ == '__main__':
    import sys
    for w in LOOKS:
        paint(w, f'{sys.argv[1]}/{w}.png')
