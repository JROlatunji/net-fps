"""The Intern's 128 x 128 texture, cut out of the Groom's concept picture.
    python atlas.py <concept.jpg>       (needs Pillow and numpy)
Each part is a stack of rows across the picture, straightened out to fill its box (as the bride's)."""
import sys
import numpy as np
from PIL import Image, ImageEnhance

# name: (box in the atlas, [(how far down, left, right)]), places in the picture's 2000 x 1500
CUT = {
    'front': ((0, 0, 56, 64), [(0, (992, 548), (1232, 548)), (0.3, (1008, 690), (1214, 690)), (0.55, (1008, 800), (1216, 800)), (1, (976, 985), (1246, 985))]),
    'cloth': ((56, 0, 80, 40), [(0, (1010, 800), (1080, 800)), (1, (984, 980), (1070, 980))]),
    'petal': ((80, 0, 108, 32), [(0, (1528, 382), (1590, 378)), (0.3, (1510, 430), (1622, 425)), (0.65, (1502, 500), (1608, 495)), (1, (1516, 572), (1548, 572))]),
    'maw': ((108, 0, 128, 32), [(0, (1068, 378), (1100, 392)), (0.35, (1060, 440), (1084, 440)), (0.5, (1062, 475), (1080, 480)), (0.75, (1076, 520), (1108, 525)), (1, (1096, 566), (1114, 570))]),
    'eye': ((108, 32, 128, 52), [(0, (1083, 438), (1142, 438)), (1, (1083, 494), (1142, 494))]),
    'sleeve': ((56, 40, 72, 62), [(0, (1246, 556), (1212, 618)), (1, (1328, 664), (1288, 700))]),
    'arm': ((72, 40, 86, 72), [(0, (1344, 698), (1313, 706)), (0.5, (1370, 748), (1333, 753)), (1, (1399, 796), (1381, 800))]),
    'hand': ((86, 40, 102, 54), [(0, (1402, 804), (1384, 806)), (1, (1424, 840), (1373, 838))]),
    'leg': ((0, 64, 18, 104), [(0, (997, 1006), (1046, 1010)), (0.2, (993, 1053), (1037, 1053)), (0.42, (993, 1104), (1040, 1104)), (0.7, (1001, 1168), (1031, 1168)), (1, (1004, 1224), (1031, 1224))]),
    'foot': ((18, 64, 34, 76), [(0, (1001, 1238), (1021, 1238)), (1, (965, 1290), (1005, 1296))]),
}
FLAT = {'tooth': (222, 190, 130), 'throat': (44, 10, 16), 'flesh': (128, 34, 42), 'skin': (172, 146, 138), 'nail': (120, 92, 86), 'dark': (40, 34, 36)}
FLAT_AT = {n: (8 * k, 112) for k, n in enumerate(FLAT)}


def main():
    pic = Image.open(sys.argv[1]).convert('RGB')
    k = pic.size[0] / 2000
    src = np.asarray(pic)
    atlas = Image.new('RGB', (128, 128), (120, 104, 100))
    for name, ((a, b, c, d), rows) in CUT.items():
        W, H = (c - a) * 4, (d - b) * 4
        v, u = np.linspace(0, 1, H), np.linspace(0, 1, W)
        at = [r[0] for r in rows]
        e = [[np.interp(v, at, [r[p][j] for r in rows]) for j in (0, 1)] for p in (1, 2)]
        x, y = (e[0][j][:, None] * (1 - u) + e[1][j][:, None] * u for j in (0, 1))
        part = Image.fromarray(src[(y * k).astype(int), (x * k).astype(int)]).resize((c - a, d - b), Image.LANCZOS)
        atlas.paste(ImageEnhance.Brightness(part).enhance({'leg': 1.35, 'maw': 1.25}.get(name, 1)), (a, b))
    atlas = ImageEnhance.Contrast(ImageEnhance.Brightness(atlas).enhance(1.05)).enhance(1.08)
    for n, (x, y) in FLAT_AT.items():
        atlas.paste(FLAT[n], (x, y, x + 8, y + 8))
    atlas.quantize(220, dither=Image.Dither.NONE).convert('RGB').save('Intern.png', optimize=True)


if __name__ == '__main__':
    main()
