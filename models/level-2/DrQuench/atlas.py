"""Dr Quench's 128 x 128 texture, cut out of the Groom's concept picture.
    python atlas.py <concept.jpg>       (needs Pillow and numpy)
Boxes are in the picture's 2000 x 1500 space: the front view is in the middle,
the side view on the right. build.py lines the mesh up with the same boxes."""
import sys
import numpy as np
from PIL import Image, ImageEnhance

# name: (box in the picture), (box in the atlas)
CUT = {
    'face': ((985, 335, 1220, 600), (0, 0, 46, 52)),
    'side': ((1440, 345, 1655, 600), (46, 0, 84, 45)),
    'front': ((945, 535, 1260, 1058), (0, 52, 46, 128)),
    'coat': ((968, 640, 1034, 1030), (84, 0, 106, 56)),
    'sleeve': ((885, 560, 985, 880), (46, 45, 63, 92)),
    'hand': ((888, 878, 952, 1002), (46, 92, 63, 112)),
    'bare': ((1228, 575, 1322, 885), (63, 45, 80, 92)),
    'deadhand': ((1256, 872, 1322, 1002), (63, 92, 80, 112)),
    'leg': ((985, 1045, 1080, 1245), (80, 56, 100, 100)),
    'shoe': ((958, 1240, 1058, 1318), (80, 100, 104, 116)),
    'hair': ((1545, 385, 1640, 500), (106, 0, 128, 26)),
}

# The ones that slant or narrow: their left and right edges down the picture, [(y, x0, x1)].
# They're straightened out to fill their boxes, so nothing round them gets in.
EDGES = {
    'coat': [(640, 1000, 1024), (850, 990, 1012), (1030, 966, 1000)],
    'sleeve': [(560, 966, 984), (650, 925, 978), (740, 893, 974), (880, 899, 940)],
    'bare': [(575, 1240, 1256), (600, 1241, 1267), (640, 1248, 1284), (755, 1268, 1302), (885, 1276, 1306)],
    'leg': [(1045, 994, 1070), (1245, 1010, 1070)],
}


def straight(pic, k, name):
    (_, y0, _, y1), (a, b, c, d) = CUT[name]
    W, H = (c - a) * 4, (d - b) * 4
    src = np.asarray(pic).astype(np.float32)
    ys = np.linspace(y0, y1 - 1, H)
    e = np.array(EDGES[name], float)
    l, r = np.interp(ys, e[:, 0], e[:, 1]), np.interp(ys, e[:, 0], e[:, 2])
    xs = l[:, None] + (r - l)[:, None] * np.linspace(0, 1, W)[None]
    out = src[(ys * k).astype(int)[:, None], (xs * k).astype(int)]
    return Image.fromarray(out.astype(np.uint8))


def fill(a):
    """Take the backdrop out, and run the figure's own colours outwards into where it was."""
    a = a.astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    ok = ~((b - r > 6) & (b - g > -6) & (r < 105))
    # (only what joins the edge: the cracked lens and the shadows are his)
    H, W = ok.shape
    out = np.zeros_like(ok)
    todo = [(y, x) for y in range(H) for x in (0, W - 1) if not ok[y, x]] + [(y, x) for x in range(W) for y in (0, H - 1) if not ok[y, x]]
    for p in todo:
        out[p] = True
    while todo:
        y, x = todo.pop()
        for v, u in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= v < H and 0 <= u < W and not ok[v, u] and not out[v, u]:
                out[v, u] = True
                todo.append((v, u))
    keep = ~out
    # (and the ink round him: a couple of pixels in)
    for _ in range(3):
        k = keep.copy()
        k[1:] &= keep[:-1]
        k[:-1] &= keep[1:]
        k[:, 1:] &= keep[:, :-1]
        k[:, :-1] &= keep[:, 1:]
        keep = k
    while not keep.all():
        s = np.zeros_like(a)
        n = np.zeros(keep.shape, np.float32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            m = np.roll(keep, (dy, dx), (0, 1)).astype(np.float32)
            if dy == 1: m[0] = 0
            if dy == -1: m[-1] = 0
            if dx == 1: m[:, 0] = 0
            if dx == -1: m[:, -1] = 0
            s += np.roll(a, (dy, dx), (0, 1)) * m[..., None]
            n += m
        new = ~keep & (n > 0)
        if not new.any():
            break
        a[new] = s[new] / n[new][:, None]
        keep |= new
    return a.clip(0, 255).astype(np.uint8)


def main():
    pic = Image.open(sys.argv[1]).convert('RGB')
    k = pic.size[0] / 2000
    atlas = Image.new('RGB', (128, 128), (40, 38, 36))
    for name, (box, at) in CUT.items():
        if name in EDGES:
            part = straight(pic, k, name)
        else:
            part = Image.fromarray(fill(np.asarray(pic.crop([round(v * k) for v in box]))))
        atlas.paste(part.resize((at[2] - at[0], at[3] - at[1]), Image.LANCZOS), at[:2])
    # flat colours: the phone, a mouth, the waistcoat, the inside of the coat, bow tie
    for (x, y), c in {(106, 26): (24, 24, 27), (114, 26): (48, 12, 14), (122, 26): (52, 48, 42), (106, 34): (150, 144, 132), (114, 34): (236, 233, 224), (122, 34): (70, 70, 74)}.items():
        atlas.paste(c, (x, y, x + 8 if x < 122 else 128, y + 8))
    atlas = ImageEnhance.Contrast(ImageEnhance.Brightness(atlas).enhance(1.12)).enhance(1.05)
    atlas = atlas.quantize(200, dither=Image.Dither.NONE).convert('RGB')
    # the good lens: there's an eye in it, and it's yellow (last, or the few colours it's cut down to lose it)
    (x0, y0, x1, y1), (a, b, c, d) = CUT['face']
    px = np.asarray(atlas).astype(np.float32).copy()
    for y in range(b, d):
        for x in range(a, c):
            if np.hypot((x + .5 - a) / (c - a) * (x1 - x0) + x0 - 1141, (y + .5 - b) / (d - b) * (y1 - y0) + y0 - 478) < 24:
                px[y, x] = px[y, x].mean() * np.array((1.45, 1.2, 0.4))
    atlas = Image.fromarray(px.clip(0, 255).astype(np.uint8))
    atlas.save('DrQuench.png', optimize=True)


if __name__ == '__main__':
    main()
