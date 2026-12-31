"""Grace's texture: the women's way of painting (scripts/guests/women/paint.py), in her colours, with her own face on it.

The face is her photos' (photo.py), the rest is painted: her brown hair cut straight across and drawn back to a bun,
an ivory strapless gown with a ruby sash and a gold heart (Bridezilla's colours), the veil, the crown's gold and its
flowers. Painted at 128 like the rest of the wedding party, then doubled, so the face can have 96 px of the 256.
"""
import importlib.util, math, os, random, sys
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import figures  # (hers, so the women's painter below paints into her cells)
from figures import CELL, DRESS, FRINGE_BOX, SIDE_BOX
import photo

spec = importlib.util.spec_from_file_location('women_paint', os.path.join(HERE, '../women/paint.py'))
wp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wp)
Part, curve, mix, strokes, bloom = wp.Part, wp.curve, wp.mix, wp.strokes, wp.bloom

MOODS = ['calm', 'panicked', 'determined', 'angry', 'shocked', 'relieved']  # (grace.js's order)
LOOK = dict(skin=(233, 195, 170), shade=(190, 134, 112), light=(252, 226, 204), blush=(228, 146, 136), lip=(196, 104, 104), brow=(92, 64, 46), iris=(112, 138, 162),
            hair=[(46, 32, 26), (82, 58, 44), (118, 86, 64), (156, 122, 94)], cloth=(248, 244, 238), dark=(204, 196, 206), pale=(255, 255, 252), line=(214, 160, 70),
            sash=(198, 26, 70), shoe=(246, 238, 228))
GOLD, GOLD_DK, PEARL, RUBY = (255, 190, 72), (170, 104, 30), (250, 244, 232), (214, 22, 76)


def fringe(L, atlas):
    """cut straight across, just over her brows, the way it is in every photo"""
    H = L['hair']
    rnd = random.Random('fringe')
    p = Part('fringe', FRINGE_BOX, H[1])
    for _ in range(90):  # (glossy, like hers: soft strands, not stripes)
        x = rnd.uniform(-520, 520)
        bend = x * 0.10
        p.taper([(x * 0.55, 0), (x * 0.8 + bend * 0.2, 160), (x + rnd.uniform(-8, 8), 330), (x + rnd.uniform(-10, 10), 468)], [0.2, rnd.uniform(0.5, 1.0), rnd.uniform(0.6, 1.1), 0.5],
                [H[2], H[1], H[2], H[0]][rnd.randrange(4)], 0.45, 0.35)
    for s in (-1, 1):
        p.line([(s * 30, 110), (s * 200, 150), (s * 380, 210)], 1.8, H[3], 0.45, 0.8)  # the sheen across it
    p.area([(-520, 440), (520, 440), (520, 500), (-520, 500)], H[0], 0.55, 0.4)  # the cut edge, darker
    for x in (-330, -150, 40, 210, 380):  # a few separated pieces
        p.line([(x, 360), (x + 6, 470)], 0.6, H[0], 0.8, 0.12)
    p.done(atlas)


def side(L, atlas):
    """from the side: smooth back over her head to the bun, and her ear and neck showing below"""
    H = L['hair']
    rnd = random.Random('side')
    p = Part('side', SIDE_BOX, H[1])

    def back(r):
        y = r.uniform(334, 470)
        t = r.random()
        return [(1672, y - 10 * t), (1610, y + 4), (1556, y + 14 + 10 * t), (1500, 452 + (y - 400) * 0.25)]
    strokes(p, rnd, 240, back, [H[2], H[1], H[2], H[3], H[0]], (0.6, 1.4))
    p.line([(1668, 350), (1600, 352), (1530, 380)], 2.0, H[3], 0.4, 1.0)
    p.line([(1506, 446), (1560, 432), (1620, 440), (1668, 446)], 1.2, H[0], 0.6, 0.5)
    p.done(atlas)
    p = Part('hair', (0, 0, 20, 10), H[1])
    strokes(p, rnd, 46, lambda r: [(lambda x: [(x, 0), (x + 0.2, 4), (x, 10)])(r.uniform(0, 20))][0], [H[2], H[1], H[3], H[0]], (0.4, 1.0))
    p.done(atlas)


def gown(L, atlas):
    """ivory satin, strapless, with a sweetheart neckline; a ruby sash with a gold heart on it; and folds to the floor"""
    y0, y1 = DRESS
    c, dk, pl, S = L['cloth'], L['dark'], L['pale'], L['shade']
    for name in ('front', 'back'):
        rnd = random.Random('gown' + name)
        back = name == 'back'
        p = Part(name, (-1, y0, 1, y1), c)
        for k in range(11):  # folds from the sash to the floor
            u = -1 + (k + 0.5) * 2 / 11 + rnd.uniform(-0.03, 0.03)
            w = 0.05 + rnd.uniform(0, 0.025)
            p.area([(u * 0.9, 716), (u + w, 1080), (u - w * 0.5, 1080)], dk, 0.6, 0.6)
            p.area([(u * 0.9 + 0.05, 730), (u + 0.15, 1080), (u + 0.07, 1080)], pl, 0.8, 0.6)
        p.area([(-1, 714), (1, 714), (1, 760), (-1, 760)], dk, 0.35, 1.4)
        for s in (-1, 1):  # the bodice: boned, close
            p.area([(s, 500), (s, 716), (s * 0.72, 716), (s * 0.82, 600)], dk, 0.55, 1.6)
            p.line([(s * 0.5, 600), (s * 0.44, 690)], 0.5, dk, 0.8, 0.2)
        # bare above it
        if not back:
            neck = curve([(-1.02, 440), (-1.02, 572), (-0.72, 566), (-0.46, 556), (-0.2, 566), (0, 600), (0.2, 566), (0.46, 556), (0.72, 566), (1.02, 572), (1.02, 440)])
        else:
            neck = curve([(-1.02, 440), (-1.02, 580), (0, 590), (1.02, 580), (1.02, 440)])
        p.area(neck, L['skin'], 1, 0.1)
        ins = p.mask(neck)
        if not back:
            for s in (-1, 1):  # collarbones, and the light on her chest
                p.line([(s * 0.08, 500), (s * 0.32, 494), (s * 0.66, 488)], 0.9, S, 0.32, 0.5, ins)
                p.line([(s * 0.1, 494), (s * 0.34, 486), (s * 0.62, 480)], 0.9, L['light'], 0.3, 0.6, ins)
                p.oval(s * 0.3, 556, 0.2, 12, L['light'], 0.4, 0.8, ins)
            p.taper([(0, 552), (0, 576), (0, 596)], [0.3, 0.7, 1.0], mix(S, (110, 54, 46), 0.3), 0.5, 0.3, ins)
        else:
            p.line([(0, 480), (0, 590)], 0.9, S, 0.35, 0.7, ins)
        p.line(neck, 1.1, L['line'], 0.85, 0.12)  # gold piping along the top
        for x, y in curve([(-1.0, 574), (-0.72, 568), (-0.46, 558), (-0.2, 568), (0, 602), (0.2, 568), (0.46, 558), (0.72, 568), (1.0, 574)], 4)[::2]:
            p.oval(x, y + 8, 0.03, 5, PEARL, 1, 0.08)
        # the sash: ruby, gold-edged, and a gold heart in front
        p.area([(-1, 688), (1, 688), (1, 720), (-1, 720)], L['sash'], 1, 0.1)
        p.area([(-1, 696), (1, 698), (1, 704), (-1, 702)], mix(L['sash'], (255, 220, 230), 0.35), 0.9, 0.3)
        for y in (688, 720):
            p.line([(-1, y), (1, y)], 0.7, L['line'], 0.9, 0.12)
        if not back:
            heart = [(0, 724), (-0.16, 704), (-0.2, 688), (-0.12, 678), (-0.04, 680), (0, 688), (0.04, 680), (0.12, 678), (0.2, 688), (0.16, 704)]
            p.area(heart, GOLD_DK, 1, 0.1)
            p.area([(x * 0.72, 700 + (y - 700) * 0.72) for x, y in heart], GOLD, 1, 0.1)
        else:
            for y in range(600, 690, 14):  # buttons, down her back
                p.oval(0, y, 0.035, 5, PEARL, 1, 0.08)
        for s in (-1, 1):
            p.area([(s, y0), (s, y1), (s * 0.88, y1), (s * 0.88, y0)], dk, 0.3, 0.9)
        # the hem: gold, and scallops of pearl over it
        p.area([(-1, 1060), (1, 1060), (1, 1080), (-1, 1080)], L['line'], 1, 0.1)
        for k in range(14):
            x = -1 + (k + 0.5) / 7
            p.oval(x, 1052, 0.07, 9, PEARL, 0.9, 0.1)
        p.done(atlas)


def hers(L, atlas):
    """the veil, the crown and its flowers"""
    rnd = random.Random('veil')
    p = Part('veil', (0, 0, 24, 20), (250, 248, 242))
    for k in range(40):  # lace: sprigs over it, thicker towards the hem
        x, y = rnd.uniform(0, 24), rnd.uniform(0, 20) ** 1.2 / 20 ** 0.2
        p.oval(x, y, 0.8, 0.6, (232, 226, 222), 0.9, 0.05)
    for x in range(0, 25, 3):
        p.line([(x, 18.2), (x + 1.5, 19.2), (x + 3, 18.2)], 0.6, (236, 230, 220), 1, 0.05)
    p.area([(0, 19.0), (24, 19.0), (24, 20), (0, 20)], GOLD, 1, 0.05)
    p.done(atlas)
    for name, a, b in (('gold', GOLD, GOLD_DK), ('pearl', PEARL, (206, 196, 186)), ('ruby', RUBY, (110, 6, 34)), ('lace', (250, 248, 242), (226, 220, 214))):
        p = Part(name, (0, 0, 1, 1), a)
        p.area([(0, 0.6), (1, 0.6), (1, 1), (0, 1)], b, 0.7, 0.4)
        p.oval(0.35, 0.25, 0.22, 0.14, (255, 255, 255), 0.5, 0.3)
        p.done(atlas)
    p = Part('bloom', (-1, -1, 1, 1), (250, 248, 240))
    bloom(p, 0, 0, 0.95, (252, 250, 244), eye=(255, 196, 70))
    p.done(atlas)
    Part('white', (0, 0, 1, 1), (252, 250, 246)).done(atlas)


def faces(size=96):
    """her six faces, quantised like the rest of her: a strip, in MOODS' order"""
    strip = Image.new('RGB', (size * len(MOODS), size))
    for k, mood in enumerate(MOODS):
        f = photo.face(mood, size)
        # past the edges of her face on the mesh (her temples, under her jaw), skin, so none of her hair's there
        px = np.asarray(f).astype(np.float32)
        h, w = px.shape[:2]
        yy, xx = np.mgrid[0:h, 0:w]
        X = np.abs((xx + 0.5) / w * 2 - 1) * 325
        Y = 238 + (yy + 0.5) / h * 934
        edge = np.interp(Y, photo.ROWS, photo.EDGE)
        fade = np.clip((X - edge * 0.84) / (edge * 0.14), 0, 1) * (Y > 560)
        fade = np.maximum(fade, np.clip((Y - 1150) / 30, 0, 1))
        skin = px[int(h * 0.55), int(w * 0.3)]
        px = px + (skin - px) * fade[..., None]
        f = Image.fromarray(px.clip(0, 255).astype(np.uint8))
        f = f.filter(ImageFilter.UnsharpMask(1.0, 60, 0)).quantize(64, kmeans=6, dither=Image.Dither.NONE).convert('RGB')
        strip.paste(f, (k * size, 0))
    return strip


def alpha(atlas):
    """holes: through the veil's lace, round the flowers on the crown"""
    a = Image.new('L', atlas.size, 255)
    px = np.array(a)
    s = atlas.size[0] // 128
    x0, y0, x1, y1 = [v * s for v in CELL['veil']]
    yy, xx = np.mgrid[y0:y1, x0:x1]
    holes = ((xx + yy) % 4 != 0) & ((xx - yy) % 4 != 0)  # (tulle: a net of diamonds)
    keep = (yy - y0) > (y1 - y0) * 0.9  # (the hem's whole)
    px[y0:y1, x0:x1] = np.where(holes & ~keep, 0, 255)
    for name in ('bloom', 'corsage'):
        x0, y0, x1, y1 = [v * s for v in CELL[name]]
        yy, xx = np.mgrid[y0:y1, x0:x1]
        cx, cy, r = (x0 + x1 - 1) / 2, (y0 + y1 - 1) / 2, (x1 - x0) / 2
        px[y0:y1, x0:x1] = np.where((xx - cx) ** 2 + (yy - cy) ** 2 < (r * 0.92) ** 2, 255, 0)
    return Image.fromarray(px)


def paint(path, mood='calm'):
    L = LOOK
    atlas = Image.new('RGB', (128, 128), L['skin'])
    fringe(L, atlas)
    side(L, atlas)
    gown(L, atlas)
    wp.rest('grace', L, atlas)
    hers(L, atlas)
    for name, (x0, y0, x1, y1) in CELL.items():
        if name == 'face':
            continue
        n = {'fringe': 20, 'side': 20, 'front': 40, 'back': 24, 'veil': 6}.get(name, 8)
        c = atlas.crop((x0, y0, x1, y1)).filter(ImageFilter.UnsharpMask(1.2, 70, 0)).quantize(n, kmeans=6, dither=Image.Dither.NONE).convert('RGB')
        atlas.paste(c, (x0, y0))
    px = np.asarray(atlas).astype(np.float32)
    grain = np.random.default_rng(5).uniform(-5, 5, px.shape[:2])
    atlas = Image.fromarray((px + grain[..., None]).clip(0, 255).astype(np.uint8))
    atlas = atlas.resize((256, 256), Image.NEAREST)
    strip = faces()
    k = MOODS.index(mood)
    atlas.paste(strip.crop((k * 96, 0, k * 96 + 96, 96)), (0, 0))
    atlas.putalpha(alpha(atlas))
    atlas.save(path)
    return strip


if __name__ == '__main__':
    strip = paint(sys.argv[1] + '/Grace.png')
    strip.save(sys.argv[1] + '/GraceFaces.png')
