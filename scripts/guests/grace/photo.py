"""Grace's face, from her own photos (images/grace/<mood>.jpg): turned to face straight on, for the front of her head.

In every photo she's turned a little to her left, on the phone, so it's her right side of her face, the near one,
that's whole: that half's laid onto the mesh's face (figures.FACE_BOX) and mirrored for the other. Six moods, six faces.
Landmarks, in the photos' own pixels, measured by eye: for each row, how far down it is, where the middle of her face
is and where the near edge of it is.
"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')
# the same rows on the mesh, down her face in FACE_BOX's units, and how far out its edge is there
ROWS = (469, 540, 628, 797, 935, 1148)  # fringe's edge, brows, eyes, the end of her nose, her mouth, chin
EDGE = (291, 294, 297, 281, 257, 210)  # (figures.py's face, NARROW across)
# photo: (y, middle, near edge) for each row
MARKS = {
    'calm': ((87, 232, 180), (96, 232, 180), (111, 232, 180), (143, 235, 185), (168, 224, 190), (206, 222, 200)),
    'determined': ((103, 248, 194), (115, 248, 194), (131, 248, 194), (157, 247, 180), (186, 241, 190), (219, 237, 210)),
    'angry': ((95, 244, 190), (106, 244, 190), (120, 244, 190), (151, 245, 182), (180, 238, 190), (224, 235, 210)),
    'panicked': ((99, 246, 196), (106, 246, 196), (122, 246, 196), (156, 246, 185), (185, 238, 192), (219, 235, 210)),
    'shocked': ((90, 235, 182), (96, 235, 182), (113, 235, 182), (144, 237, 165), (177, 231, 175), (217, 229, 192)),
    'relieved': ((90, 232, 172), (97, 232, 172), (110, 232, 172), (142, 235, 170), (165, 226, 180), (207, 222, 202)),
}
BOX = (-325, 238, 325, 1172)


def lerp(a, b, k):
    return a + (b - a) * k


def at(rows, y, i):
    """row value i, at mesh height y (straight on past the ends)"""
    if y <= ROWS[0]:
        a, b = 0, 1
    elif y >= ROWS[-1]:
        a, b = len(ROWS) - 2, len(ROWS) - 1
    else:
        a = max(k for k in range(len(ROWS)) if ROWS[k] <= y)
        a = min(a, len(ROWS) - 2)
        b = a + 1
    k = (y - ROWS[a]) / (ROWS[b] - ROWS[a])
    return lerp(rows[a][i], rows[b][i], k)


SHAPE = (1.02, 1.02, 1.0, 0.95, 0.68, 0.44)  # how wide her face is at each row, against at her eyes (from the calm one, the straightest on)


def marks(mood):
    """the rows, with the near edge below her eyes put where her face's own shape puts it"""
    rows = MARKS[mood]
    half = (rows[2][1] - rows[2][2]) * 0.93  # (a little inside her outline, so the edges of the mesh's face are skin, not hair)
    return [(y, mid, mid - half * k) for (y, mid, near), k in zip(rows, SHAPE)]


# how much the middle of each row's drawn in (1: not at all). In the photos it's the near half of her face that's
# whole, and turned to the camera it's wider than half her face: her mouth most, so that's brought in most
PULL = (1.0, 1.0, 1.0, 1.0, 1.0, 1.0)


def source(mood, X, Y):
    rows = marks(mood)
    edge = at([(e,) for e in EDGE], Y, 0)
    pull = at([(p,) for p in PULL], Y, 0)
    sy, mid, near = at(rows, Y, 0), at(rows, Y, 1), at(rows, Y, 2)
    return mid - min(abs(X) / edge, 1.5) ** pull * (mid - near), sy


def face(mood, size=96, n=48):
    """Her face straight on, size px square, over FACE_BOX."""
    im = Image.open(os.path.join(ROOT, 'images/grace', mood + '.jpg')).convert('RGB')
    big = size * 4
    mesh = []
    for j in range(n):
        for i in range(n):
            x0, x1 = big * i // n, big * (i + 1) // n
            y0, y1 = big * j // n, big * (j + 1) // n
            q = lambda px, py: source(mood, BOX[0] + (BOX[2] - BOX[0]) * px / big, BOX[1] + (BOX[3] - BOX[1]) * py / big)
            quad = (*q(x0, y0), *q(x0, y1), *q(x1, y1), *q(x1, y0))
            mesh.append(((x0, y0, x1, y1), quad))
    out = im.transform((big, big), Image.MESH, mesh, Image.BICUBIC)
    return out.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    import sys
    for mood in MARKS:
        face(mood, 384).save(f'{sys.argv[1]}/{mood}.png')
