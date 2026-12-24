"""The bride's 256 x 256 texture, cut out of the Groom's concept picture.
    python atlas.py <concept.jpg>       (needs Pillow and numpy)
She's drawn at an angle, so each part is a stack of rows across the picture, straightened out to fill its box."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

# places are read off two blow-ups of the picture: A (her standing, 1871 wide) and B (her kneeling, 1920 wide)
A = lambda x, y: (40 + x * 960 / 1871, 290 + y * 1020 / 1988)
B = lambda x, y: (940 + x / 2, 420 + y / 2)
# name: (view, box in the atlas, how far across each point of a row is, [how far down, *points])
CUT = {
    'face': (A, (0, 0, 64, 72), (0, 0.27, 0.5, 0.73, 1), [
        (0, (702, 335), (735, 300), (770, 268), (840, 262), (915, 280)), (0.25, (718, 385), (755, 372), (800, 352), (848, 343), (938, 340)),
        (0.42, (726, 425), (760, 409), (806, 397), (858, 383), (941, 378)), (0.68, (748, 470), (776, 468), (818, 468), (870, 452), (941, 435)),
        (0.82, (776, 505), (802, 503), (838, 500), (880, 488), (923, 480)), (1, (828, 547), (840, 549), (857, 551), (872, 546), (886, 530))]),
    'veil': (A, (64, 0, 112, 56), (0, 1), [(0, (985, 222), (1185, 240)), (0.35, (1000, 300), (1135, 330)), (0.7, (965, 410), (1080, 440)), (1, (970, 520), (1040, 510))]),
    'bigarm': (B, (112, 0, 160, 128), (0, 1), [(0, (474, 835), (672, 885)), (0.2, (430, 960), (620, 980)), (0.38, (385, 1050), (575, 1070)), (0.62, (345, 1200), (548, 1210)), (0.84, (335, 1370), (510, 1380)), (1, (318, 1485), (478, 1490))]),
    'arm': (A, (160, 0, 200, 112), (0, 1), [(0, (1250, 335), (1230, 540)), (0.2, (1390, 390), (1335, 570)), (0.38, (1500, 495), (1445, 630)), (0.55, (1625, 605), (1550, 670)), (0.68, (1680, 710), (1595, 780)), (0.85, (1725, 850), (1660, 870)), (1, (1755, 950), (1685, 965))]),
    'small': (A, (200, 0, 224, 88), (0, 1), [(0, (1345, 625), (1255, 670)), (0.25, (1375, 720), (1320, 745)), (0.5, (1430, 850), (1362, 850)), (0.75, (1375, 960), (1325, 935)), (1, (1305, 1030), (1265, 1005))]),
    'leg': (A, (224, 0, 256, 80), (0, 1), [(0, (800, 1235), (858, 1205)), (0.18, (745, 1300), (870, 1290)), (0.4, (700, 1410), (840, 1395)), (0.62, (712, 1550), (845, 1550)), (1, (742, 1740), (812, 1740))]),
    'bodice': (A, (0, 72, 64, 128), (0, 0.5, 1), [(0, (800, 590), (985, 668), (1185, 560)), (0.45, (835, 730), (960, 765), (1280, 700)), (0.7, (915, 825), (1015, 850), (1275, 830)), (1, (965, 885), (1015, 900), (1280, 895))]),
    'open': (B, (64, 56, 112, 104), (0, 0.5, 1), [(0, (820, 700), (1030, 625), (1245, 640)), (0.33, (830, 770), (1040, 770), (1290, 760)), (0.66, (880, 880), (1070, 900), (1280, 880)), (1, (985, 970), (1100, 1040), (1230, 990))]),
    'skirt': (A, (0, 128, 112, 224), (0, 1), [(0, (935, 1190), (1400, 1190)), (0.35, (960, 1390), (1430, 1390)), (0.65, (1035, 1600), (1515, 1600)), (0.8, (1050, 1700), (1550, 1690)), (1, (1200, 1810), (1640, 1810))]),
    'hand': (B, (112, 128, 152, 168), (0, 1), [(0, (315, 1495), (475, 1500)), (0.5, (235, 1590), (505, 1600)), (1, (190, 1650), (440, 1690))]),
    'finger': (B, (152, 128, 168, 172), (0, 1), [(0, (285, 1670), (355, 1690)), (0.5, (278, 1745), (335, 1755)), (1, (270, 1828), (302, 1834))]),
    'foot': (A, (168, 128, 196, 152), (0, 1), [(0, (735, 1775), (840, 1775)), (0.6, (640, 1860), (835, 1860)), (1, (605, 1915), (745, 1930))]),
    'flesh': (A, (168, 152, 208, 184), (0, 1), [(0, (1250, 460), (1385, 440)), (1, (1260, 500), (1400, 530))]),
    'hair': (A, (208, 152, 232, 184), (0, 1), [(0, (830, 262), (890, 285)), (1, (880, 285), (925, 335))]),
}
FLAT = {'metal': (112, 114, 118), 'steel': (196, 200, 204), 'tube': (52, 52, 54), 'red': (112, 26, 18), 'dark': (34, 10, 8), 'rib': (206, 190, 164), 'lining': (120, 114, 102),
        'bud': (196, 124, 48), 'rust': (118, 52, 34), 'leaf': (66, 84, 42), 'eye': (255, 212, 74), 'nail': (176, 152, 100), 'mouth': (60, 24, 24), 'hairs': (40, 37, 35)}
FLAT_AT = {n: (8 * k, 240) for k, n in enumerate(FLAT)}


def straight(src, k, name):
    view, (a, b, c, d), across, rows = CUT[name]
    W, H = (c - a) * 4, (d - b) * 4
    v = np.linspace(0, 1, H)
    u = np.linspace(0, 1, W)
    down = [r[0] for r in rows]
    P = np.array([[view(*q) for q in r[1:]] for r in rows])  # rows, points, 2
    cols = np.stack([np.stack([np.interp(v, down, P[:, i, j]) for i in range(P.shape[1])], 1) for j in (0, 1)], 2)  # H, points, 2
    x, y = (np.stack([np.interp(u, across, cols[h, :, j]) for h in range(H)]) for j in (0, 1))
    return Image.fromarray(src[(y * k).astype(int).clip(0, src.shape[0] - 1), (x * k).astype(int).clip(0, src.shape[1] - 1)])


def main():
    pic = Image.open(sys.argv[1]).convert('RGB')
    k = pic.size[0] / 2000
    # the power supply comes off her in the fight, so it isn't painted on: dark in there, and a red glow
    hole = Image.new('L', pic.size, 0)
    ImageDraw.Draw(hole).polygon([tuple(q * k for q in B(*p)) for p in ((905, 690), (1010, 640), (1085, 650), (1165, 850), (985, 895), (925, 775))], fill=255)
    pic.paste((58, 14, 9), (0, 0), hole.filter(ImageFilter.GaussianBlur(3 * k)))
    src = np.asarray(pic)
    atlas = Image.new('RGB', (256, 256), (60, 56, 50))
    for name, (_, at, _, _) in CUT.items():
        part = straight(src, k, name).resize((at[2] - at[0], at[3] - at[1]), Image.LANCZOS)
        atlas.paste(ImageEnhance.Brightness(part).enhance(1.35 if name == 'bodice' else 1.02 if name == 'face' else 1), at[:2])  # (they're in shadow, as drawn)
    atlas = ImageEnhance.Contrast(ImageEnhance.Brightness(atlas).enhance(1.08)).enhance(1.06)
    for n, (x, y) in FLAT_AT.items():
        atlas.paste(FLAT[n], (x, y, x + 8, y + 8))
    atlas.quantize(255, dither=Image.Dither.NONE).convert('RGB').save('Bride.png', optimize=True)


if __name__ == '__main__':
    main()
