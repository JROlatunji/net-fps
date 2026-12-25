"""The Maid of Honour, the Flower Girl and the Ex-Girlfriend: mesh, rig and moves (moves.py).

python3 scripts/guests/women/build.py [out folder] [maid flower ex]     (pip install bpy==5.3.1 pillow)
Writes MaidOfHonour.glb and the rest, in place of models/roster's unless it's told where.
In the other guests' style: about as many triangles, every face flat, limbs with five sides, fingers painted on.
Centimetres here, facing -Y, her left +X; metres in the file. The arms' joints keep their names and
sizes near enough for js/party-view.js, which swings the arms in the game.
"""
import bpy, math, os, sys, tempfile
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import atlas, moves
from atlas import flat_uv, fx, fz

FILES = {'maid': 'MaidOfHonour', 'flower': 'FlowerGirl', 'ex': 'ExGirlfriend'}
# All three are grown women (the Groom's): the Flower Girl's 19, the Maid of Honour 25, the Ex 30, and each is built for it.
# heel: how high her heel's lifted (cm). hem: the skirt's. wide: at the hem. size: all of her.
# bust (depth), chest, waist, hips, limbs: against the Maid of Honour's
KIT = {
    'maid': dict(heel=2.4, hem=41, wide=26, size=1.0, bust=1.0, chest=1.0, waist=1.0, hips=1.0, limbs=1.0),
    'flower': dict(heel=2.4, hem=42, wide=24.5, size=0.985, bust=0.8, chest=0.96, waist=0.95, hips=0.96, limbs=0.94),
    'ex': dict(heel=5.5, hem=54, wide=24, size=1.005, bust=1.15, chest=1.03, waist=1.05, hips=1.08, limbs=1.05),
}
TAU = math.tau


def lerp(a, b, k):
    return a + (b - a) * k


def smooth(a, b, x):
    k = min(1, max(0, (x - a) / (b - a)))
    return k * k * (3 - 2 * k)


class Mesh:
    def __init__(self):
        self.V, self.W, self.F, self.UV, self.soft = [], [], [], [], []
        self.smooth = False

    def v(self, p, w):
        self.V.append(tuple(p))
        w = {w: 1} if isinstance(w, str) else {k: x for k, x in w.items() if x > 0.004}
        assert len(w) <= 4, w
        t = sum(w.values())
        self.W.append({k: x / t for k, x in w.items()})
        return len(self.V) - 1

    def f(self, ids, uv):
        self.F.append(ids)
        self.UV.append(uv)
        self.soft.append(self.smooth)

    # rows of points, each a list of ids; outward if they go round anticlockwise from above and up.
    # uv(j, i): px for row j, column i (i goes one past the end when closed)
    def grid(self, rows, uv, closed=True, flip=False):
        n = len(rows[0])
        for j in range(len(rows) - 1):
            for i in range(n if closed else n - 1):
                k = (i + 1) % n
                ids = [rows[j][i], rows[j][k], rows[j + 1][k], rows[j + 1][i]]
                t = [uv(j, i), uv(j, i + 1), uv(j + 1, i + 1), uv(j + 1, i)]
                keep = [m for m in range(4) if ids[m] not in ids[:m]]
                if len(keep) < 3:
                    continue
                ids, t = [ids[m] for m in keep], [t[m] for m in keep]
                if flip:
                    ids, t = ids[::-1], t[::-1]
                self.f(ids, t)

    # a tube along a path: [(point, half width, half depth, weights)], its sides facing out whichever way it runs
    def tube(self, path, n, uv, side=Vector((1, 0, 0)), close=(True, True), phase=0.5):
        rows, mids = [], [Vector(p[0]) for p in path]
        for j, (p, rx, ry, w) in enumerate(path):
            t = (mids[min(j + 1, len(path) - 1)] - mids[max(j - 1, 0)]).normalized()
            x = (side - t * side.dot(t)).normalized()
            y = t.cross(x)
            if rx < 0.02:
                rows.append([self.v(p, w)] * n)
            else:
                rows.append([self.v(Vector(p) + x * rx * math.cos(TAU * (i + phase) / n) + y * ry * math.sin(TAU * (i + phase) / n), w) for i in range(n)])
        # (x, y, t is right-handed: that's anticlockwise about t, so outward)
        self.grid(rows, uv)
        for end, (row, at) in enumerate([(rows[0], 0), (rows[-1], len(rows) - 1)]):
            if close[end] and row[0] != row[1]:
                self.f(row[::-1] if end == 0 else row, [uv(at, 0)] * n)
        return rows


def skeleton(who):
    K = KIT[who]
    h = K['heel']
    B = {}  # name: (head, tail, parent)
    B['Root'] = ((0, 0, 0), (0, 0, 16), None)
    B['Hips'] = ((0, 0, 92), (0, 0, 106), 'Root')
    B['Spine'] = ((0, 0.6, 106), (0, 0.8, 121), 'Hips')
    B['Chest'] = ((0, 0.8, 121), (0, 1.6, 144), 'Spine')
    B['Neck'] = ((0, 1.6, 144), (0, 0.6, 152), 'Chest')
    B['Head'] = ((0, 0.6, 152), (0, 0.6, 177), 'Neck')
    for s, l in ((1, '.L'), (-1, '.R')):
        B['Shoulder' + l] = ((s * 3, 0.6, 141), (s * 15.2, 0.8, 139.2), 'Chest')
        B['UpperArm' + l] = ((s * 15.2, 0.8, 139.2), (s * 27.6, 1.8, 116.6), 'Shoulder' + l)
        B['Forearm' + l] = ((s * 27.6, 1.8, 116.6), (s * 38.4, -1.6, 95.8), 'UpperArm' + l)
        B['Hand' + l] = ((s * 38.4, -1.6, 95.8), (s * 42.0, -3.2, 87.6), 'Forearm' + l)
        B['Thigh' + l] = ((s * 8.2, 0, 90), (s * 7.6, -1.4, 48.5), 'Hips')
        B['Shin' + l] = ((s * 7.6, -1.4, 48.5), (s * 6.8, 1.6, 7.6 + h), 'Thigh' + l)
        B['Foot' + l] = ((s * 6.8, 1.6, 7.6 + h), (s * 7.4, -10.2, 2.2), 'Shin' + l)
        B['Toe' + l] = ((s * 7.4, -10.2, 2.2), (s * 7.4, -16, 1.4), 'Foot' + l)
    B['Hair.1'] = ((0, 9.5, 161), (0, 11, 146), 'Head')
    B['Hair.2'] = ((0, 11, 146), (0, 11.5, 128), 'Hair.1')
    for s, l in ((1, '.L'), (-1, '.R')):
        B['Lock.1' + l] = ((s * 8.6, 1, 158), (s * 9.6, -2.5, 143), 'Head')
        B['Lock.2' + l] = ((s * 9.6, -2.5, 143), (s * 9.6, -7, 126), 'Lock.1' + l)
    mid = lerp(94, K['hem'], 0.5)
    for c in range(8):
        a = TAU * c / 8
        u = lambda r: (r * math.sin(a), -r * 0.85 * math.cos(a))
        B[f'Skirt.{c}'] = ((*u(13), 96), (*u(lerp(17, K['wide'], 0.5)), mid), 'Hips')
        B[f'Hem.{c}'] = ((*u(lerp(17, K['wide'], 0.5)), mid), (*u(K['wide']), K['hem']), f'Skirt.{c}')
    return B


# the picture on her front and the one on her back meet at her sides
def dress_u(q, n, back):
    deg = 360 * q / n
    return 96 + (180 - deg) / 90 * 31.6 if back else 32 + (deg if deg <= 90 else deg - 360) / 90 * 31.6


def torso(m, who):
    b, C, W = KIT[who]['bust'], KIT[who]['chest'], KIT[who]['waist']
    # height, half width, front, back
    R = [(103.4, 9.2 * W, 6.6 * W, 6.8 * W), (109, 10.6 * W, 8.0 * W, 7.8 * W), (119, 13.0 * lerp(W, C, 0.6), 9.6 * lerp(W, C, 0.6), 8.8), (129.5, 15.0 * C, 10.6 * C + 1.6 * b, 9.6 * C), (138, 15.6 * C, 9.6, 9.0), (143.6, 9.6, 6.2, 7.0), (146, 5.6, 4.8, 5.4)]
    n = 8
    rows = []
    for z, w, f, k in R:
        row = []
        for i in range(n):
            a = TAU * i / n
            x, c = math.sin(a), math.cos(a)
            if i % 2:
                x, c = math.copysign(0.78, x), math.copysign(0.9, c)
            g = {'Hips': 1 - smooth(103, 112, z)}
            chest = smooth(112, 127, z)
            g.update(Chest=(1 - g['Hips']) * chest, Spine=(1 - g['Hips']) * (1 - chest))
            if z == 138 and abs(x) > 0.6:
                g = {'Chest': 0.65, 'Shoulder' + ('.L' if x > 0 else '.R'): 0.35}
            row.append(m.v((w * x, -(f if c > 0 else k) * c + 0.8 * smooth(106, 140, z), z), g))
        rows.append(row)
    for j in range(len(R) - 1):
        v0, v1 = [88 - (min(145.8, max(104.1, R[q][0])) - 104) * 40 / 42 for q in (j, j + 1)]
        for i in range(n):
            k, back = (i + 1) % n, 2 <= i < 6
            u0, u1 = dress_u(i, n, back), dress_u(i + 1 if i < 7 else 8, n, back)
            m.f([rows[j][i], rows[j][k], rows[j + 1][k], rows[j + 1][i]], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])


def skin_uv(i, v):
    return (90 + 6 * (i % 6), v)


def head(m, who):
    # a neck with four sides, like everybody's
    neck = [[m.v((sx * w, y + 1.4, z), g) for sx, y in ((-1, -d), (1, -d), (1, d), (-1, d))] for z, w, d, g in ((143.4, 4.9, 4.4, {'Neck': 0.7, 'Chest': 0.3}), (155, 4.6, 4.2, {'Head': 0.6, 'Neck': 0.4}))]
    m.grid(neck, lambda j, i: (90 + 9 * i, [30, 22][j]))
    # her face, in relief: rows down from her hairline, each from the middle out to in front of her ear, (x, y) a point.
    # A few more triangles than the men's, all here: it's what stops it being a mask
    F = [(171.8, (0, -8.9), (2.4, -8.6), (4.9, -7.4), (7.3, -4.8), (8.8, -0.6)),    # hairline
         (167.2, (0, -9.7), (2.2, -9.7), (4.9, -8.8), (7.6, -5.9), (9.3, -0.8)),    # brow
         (163.8, (0, -9.0), (1.9, -8.2), (4.4, -7.9), (7.3, -5.5), (9.2, -0.8)),    # eyes, set back
         (160.6, (0, -10.2), (1.5, -8.7), (4.7, -8.7), (7.6, -6.2), (9.1, -1.0)),   # cheekbones
         (158.7, (0, -11.5), (1.6, -9.5), (4.4, -8.7), (7.1, -5.9), (8.7, -1.0)),   # the end of her nose
         (157.6, (0, -9.8), (1.5, -9.4), (4.0, -8.7), (6.7, -5.4), (8.4, -0.8)),    # under it
         (155.4, (0, -10.2), (1.6, -9.9), (3.6, -8.6), (5.8, -5.0), (7.4, -0.4)),  # lips
         (153.0, (0, -9.6), (1.6, -9.3), (3.2, -8.0), (5.0, -4.7), (6.8, 0.4)),     # the dip under them
         (150.7, (0, -9.8), (1.6, -9.4), (2.8, -7.8), (4.4, -4.4), (6.3, 1.4)),    # chin
         (149.5, (0, -8.6), (1.4, -8.1), (2.3, -6.3), (3.9, -3.2), (6.0, 2.0))]
    up = {8: (0, 0, 0.5, 1.4, 3.2), 9: (0, 0, 0.6, 1.7, 3.6), 7: (0, 0, 0, 0.3, 1.6)}  # (her jaw climbs towards her ears)
    rows = []
    for q, (z, *pts) in enumerate(F):
        lift = up.get(q, (0,) * 5)
        half = [(x, y + 0.6, z + dz) for (x, y), dz in zip(pts, lift)]
        rows.append([m.v((-x, y, zz), 'Head') for x, y, zz in half[:0:-1]] + [m.v(c, 'Head') for c in half])
    rows = rows[::-1]
    face = lambda q: (min(47.6, max(0.4, fx(m.V[q][0]))), min(47.6, max(0.4, fz(m.V[q][2]))))
    for lo, hi in zip(rows, rows[1:]):
        for i in range(8):
            ids = [lo[i], lo[i + 1], hi[i + 1], hi[i]]
            m.f(ids, [face(q) for q in ids])
    # the rest of her head, mostly under her hair: a side each, the back, and under her chin
    back = {s_: (m.v((s_ * 6.0, 7.0, 154.4), 'Head'), m.v((s_ * 7.0, 7.4, 169.5), 'Head')) for s_ in (-1, 1)}
    left = [r[8] for r in rows] + [back[1][1], back[1][0]]
    right = [r[0] for r in rows] + [back[-1][1], back[-1][0]]
    m.f(left[::-1], [(104, 8)] * len(left))
    m.f(right, [(104, 8)] * len(right))
    m.f([back[1][0], back[-1][0], back[-1][1], back[1][1]], [(104, 8)] * 4)
    m.f([*rows[0][::-1], back[-1][0], back[1][0]], [(100, 25)] * 11)
    if who != 'flower':  # earrings
        for s in (-1, 1):
            m.tube([((s * 9.4, -1.6, 158.6), 0.02, 0, 'Head'), ((s * 9.7, -1.6, 156), 1.0, 1.0, 'Head'), ((s * 9.7, -1.6, 153.4), 0.02, 0, 'Head')], 3, lambda j, i: flat_uv('metal'))


# her hair as one sheet over the skull: from the parting round to the back, each a lock from the crown down to its end.
# The front ones lie on her forehead and temples, so there's no edge standing off her face
LONG = [[(0, -4.2, 178.4), (0, -8.4, 176.0), (0, -9.7, 173.0)],
        [(3.8, -3.8, 178.2), (4.9, -8.3, 175.2), (5.0, -9.0, 170.4)],
        [(6.8, -1.4, 177.0), (8.7, -5.4, 172.8), (8.9, -5.4, 165.6)],
        [(7.6, 2.6, 176.6), (10.1, 1.4, 172.0), (10.4, -1.8, 162.5), (11.4, -0.2, 154.5), (10.3, -1.6, 146.5), (12.2, -3.4, 138.5), (10.2, -6.6, 129.5)],
        [(6.2, 7.2, 176.8), (9.0, 8.4, 171.0), (10.0, 8.4, 161.5), (12.0, 8.6, 153.0), (10.8, 7.2, 144.5), (13.0, 7.6, 136.0), (9.4, 8.6, 125.5)],
        [(0, 9.6, 177.2), (0, 12.2, 171.0), (0, 12.4, 161.5), (0, 14.2, 152.5), (0, 12.8, 143.5), (0, 14.4, 134.0), (0, 13.2, 123.0)]]
UP = [[(0, -4.2, 178.4), (0, -8.4, 176.0), (0, -9.7, 171.6)],
      [(3.8, -3.8, 178.2), (4.9, -8.3, 175.2), (5.0, -9.0, 170.6)],
      [(6.8, -1.4, 177.0), (8.7, -5.4, 172.8), (8.9, -5.3, 165.2)],
      [(7.6, 2.6, 176.6), (10.0, 1.4, 172.0), (10.0, 0.6, 165.0), (9.4, 1.2, 158.6)],
      [(6.2, 7.2, 176.8), (9.0, 8.4, 171.0), (9.2, 8.8, 162.0), (6.2, 7.2, 153.6)],
      [(0, 9.6, 177.2), (0, 12.2, 171.0), (0, 11.8, 162.0), (0, 8.4, 152.6)]]


def scalp(m, who):
    locks = UP if who == 'ex' else LONG
    deep = max(map(len, locks))
    cols = [(1, k) for k in range(6)] + [(-1, k) for k in (4, 3, 2, 1)]
    n = len(cols)
    put = {}
    rows = [[] for _ in range(deep)]
    for i, (s, k) in enumerate(cols):
        for j in range(deep):
            q = min(j, len(locks[k]) - 1)
            if (i, q) not in put:
                x, y, z = locks[k][q]
                if who == 'ex' and s < 0 and q == 2 and k in (1, 2):  # (swept across to her right)
                    z -= (0, 3.0, 3.4)[k]
                g = 'Head'
                if who != 'ex' and k >= 3:
                    h1, h2 = 1 - smooth(146, 161, z), 1 - smooth(129, 145, z)
                    a, b = ('Hair.1', 'Hair.2') if k == 5 else ('Lock.1' + ('.L' if s > 0 else '.R'), 'Lock.2' + ('.L' if s > 0 else '.R'))
                    g = {'Head': 1 - h1, a: h1 * (1 - h2), b: h1 * h2}
                    if k == 4:  # between her back hair and her front
                        g = {'Head': 1 - h1, a: h1 * 0.5, 'Hair.1': h1 * 0.5 * (1 - h2), 'Hair.2': h1 * 0.5 * h2}
                put[(i, q)] = m.v((s * x, y, z), g)
            rows[j].append(put[(i, q)])
    top = m.v((0, 1.8, 179.6), 'Head')
    v = [3, 9, 18, 25, 32, 39, 47] if who != 'ex' else [3, 9, 20, 34]
    u = lambda i: 48.5 + 39 * abs((i / n * 2) % 2 - 1)
    for i in range(n):
        m.f([top, rows[0][i], rows[0][(i + 1) % n]], [(68, 0.6), (u(i), v[0]), (u(i + 1), v[0])])
    m.grid(rows[::-1], lambda j, i: (u(i), v[::-1][j]))


def hair(m, who):
    scalp(m, who)

    def lock(path, n, v0=6, v1=46):
        N = len(path) - 1
        m.tube(path, n, lambda j, i: (49.5 + 36 / n * i, lerp(v0, v1, j / N)))

    if who != 'ex':
        # as the Groom's concepts have them both: parted in the middle, the front twisted back and tied, waves down her back
        for s, l in ((1, '.L'), (-1, '.R')):
            a = 'Lock.1' + l
            # a slim plait back from each temple, lying in the rest
            path = [(8.6, -5.6, 167.6), (10.0, -2.0, 166.4), (10.5, 2.0, 165.4), (10.2, 6.0, 164.6), (8.2, 9.6, 164.0), (4.2, 12.0, 163.6), (0, 12.9, 163.4)]
            lock([((s * x, y, z), (0.6, 1.1, 0.8, 1.15, 0.8, 1.1, 0.9)[q], (0.7, 1.35, 1.0, 1.4, 1.0, 1.35, 1.1)[q], 'Head') for q, (x, y, z) in enumerate(path)], 4, 4, 34)
            # and a wisp loose in front of each ear
            lock([((s * 9.0, -5.0, 165.0), 0.35, 0.6, 'Head'), ((s * 9.9, -4.7, 159.5), 0.6, 0.95, {'Head': 0.7, a: 0.3}), ((s * 9.2, -4.9, 154), 0.55, 0.9, a), ((s * 9.9, -5.4, 149), 0.02, 0, a)], 3)
        for p, r in () if who != 'maid' else (((10.6, 0.6, 167.6), 1.7), ((10.8, 4.0, 166.6), 2.1), ((9.6, 7.8, 166.6), 1.6)):
            blossom(m, Vector(p), Vector((0.95, 0.15, 0.25)).normalized(), r, 'white', 'Head')
    if who == 'flower':
        for q in range(9):  # her crown of flowers
            a = TAU * q / 9
            x, c = math.sin(a), math.cos(a)
            p = Vector((10.0 * x, -(9.6 if c > 0 else 12.0) * c, 173.4 + 1.2 * c))
            blossom(m, p, Vector((x, -c, 0.3)).normalized(), 2.9 if q % 2 == 0 else 2.4, ('blue', 'peach', 'lilac', 'sage', 'yellow', 'pink', 'sage', 'lilac', 'yellow')[q], 'Head')
        m.grid([[m.v((10.3 * r * math.sin(TAU * i / 8), -(9.9 if math.cos(TAU * i / 8) > 0 else 12.3) * r * math.cos(TAU * i / 8), z + 1.2 * math.cos(TAU * i / 8)), 'Head') for i in range(8)] for z, r in ((171.6, 1.0), (173.6, 0.96))], lambda j, i: flat_uv('sage'))
    if who == 'ex':
        # a bun that's coming down
        lock([((0.8, 8.4, 171), 2.6, 2.4, 'Head'), ((1.0, 13.0, 172.6), 5.4, 5.0, {'Head': 0.65, 'Hair.1': 0.35}), ((0.8, 17.4, 175), 3.4, 3.2, {'Head': 0.5, 'Hair.1': 0.5})], 6, 2, 30)
        for s, l, up in ((1, '.L', 0), (-1, '.R', 5)):
            a = 'Lock.1' + l
            lock([((s * 7.8, -7.6, 169), 0.9, 1.2, 'Head'), ((s * 10.6, -6.0, 158.5), 1.2, 1.9, {'Head': 0.6, a: 0.4}), ((s * 9.6, -6.6, 149 + up / 2), 0.9, 1.4, a), ((s * 10.4, -7.4, 141 + up), 0.02, 0, a)], 3)
        for x, z1 in ((-4.6, 141), (4.4, 144)):
            lock([((x, 7.6, 155), 1.5, 0.9, 'Head'), ((x * 1.3, 9.6, z1), 0.02, 0, 'Hair.1')], 3, 26, 46)
        for x, y, z, u in ((4.5, -1.5, 176.6, (3.6, -2.6, 4.2)), (-4.5, 3, 176.8, (-4.4, 2.6, 3.6))):
            lock([((x, y, z), 1.1, 0.7, 'Head'), ((x + u[0], y + u[1], z + u[2]), 0.02, 0, 'Head')], 3, 10, 30)


def blossom(m, p, out, r, name, w):
    # a square of petals, folded in at the middle
    x = out.cross(Vector((0, 0, 1))).normalized()
    y = out.cross(x)
    rim = [m.v(p + (x * math.cos(TAU * i / 4) + y * math.sin(TAU * i / 4)) * r + out * 0.7, w) for i in range(4)]
    mid = m.v(p + out * 1.8, w)
    for i in range(4):
        m.f([mid, rim[(i + 1) % 4], rim[i]], [flat_uv(name)] * 3)


# a satin bow: two loops and two tails, one face each, the tails lying on her skirt. back: 1 on her back, -1 on her front
def bow(m, p, r, w, tails, tail, back):
    p = Vector(p)
    for s in (-1, 1):
        pts = [(0.0, 1.0, 0.0), (0.95, 0.4, 0.5), (1.1, 0.1, -0.1), (0.8, 0.5, -0.42)]
        ids = [m.v(p + Vector((s * x * r, back * y * 1.4, z * r)), w) for x, y, z in pts]
        # (on her front, her left's on the right as you look at her)
        m.f(ids if s * back > 0 else ids[::-1], ([(66, 106), (92, 92), (94, 108), (88, 122)] if s * back > 0 else [(88, 122), (94, 108), (92, 92), (66, 106)]))
        ids = [m.v(p + Vector(q), g) for q, g in (((0, back * 0.9, 0), w), ((s * 0.62 * r + 2.2, back * 9.2, -tail), tails), ((s * 0.16 * r + 1.6, back * 9.0, -tail + 1.5), tails))]
        m.f(ids[::-1] if s * back > 0 else ids, [(68, 90), (90, 126), (72, 126)][::-1 if s * back > 0 else 1])


def hem_at(who, i, n):
    K = KIT[who]
    if who == 'ex':  # torn off up one side
        return K['hem'] + 4.0 * math.sin(TAU * i / n + 0.5) + (3.4 if i % 2 else -1.6)
    if who == 'maid':  # it wraps over, and opens a little above her left knee
        return K['hem'] + {0: 1.5, 1: 9, 2: 2.5}.get(i, 1.0 if i % 2 else 0)
    return K['hem'] + (1.0 if i % 2 else 0)


def skirt(m, who):
    K = KIT[who]
    n = 12
    ks = [0, 0.3, 0.64, 1] if who != 'ex' else [0, 0.4, 0.72, 1]
    mid = lerp(94, K['hem'], 0.5)
    puff, P, W = 1.2, K['hips'], K['waist']
    rows = []
    for k in ks[::-1]:
        row = []
        for i in range(n):
            a = TAU * i / n
            x, c = math.sin(a), math.cos(a)
            z = lerp(105.6, hem_at(who, i, n), k)
            t = 105.6 - z
            q = max(0, (t - 12)) / (105.6 - 12 - K['hem'])
            swell = puff * math.sin(math.pi * min(1, q))
            w = lerp(lerp(11.6 * W, 18.2 * P, smooth(0, 15, t)), K['wide'], q) + swell
            f = lerp(lerp(8.6 * W, 13.4 * P, smooth(0, 15, t)), K['wide'] * 0.86, q) + swell
            b = lerp(lerp(8.8 * W, 14.6 * P, smooth(0, 15, t)), K['wide'] * 0.92, q) + swell
            fold = 1 + (0.05 if i % 2 else -0.03) * smooth(0.2, 0.7, k)
            h1, h2 = 1 - smooth(82, 98, z), 1 - smooth(mid - 9, mid + 9, z)
            g = {'Hips': 1 - h1}
            c0 = i / n * 8
            lo, fr = int(c0) % 8, c0 - int(c0)
            for ch, wt in ((lo, 1 - fr), ((lo + 1) % 8, fr)):
                g[f'Skirt.{ch}'] = h1 * (1 - h2) * wt
                g[f'Hem.{ch}'] = h1 * h2 * wt
            g = dict(sorted(g.items(), key=lambda kv: -kv[1])[:4])
            row.append(m.v((w * fold * x, -(f if c > 0 else b) * fold * c, z), g))
        rows.append(row)
    kk = ks[::-1]
    # her front and her back, the same picture, meeting at the sides
    m.grid(rows, lambda j, i: (0.5 + 63 * abs((((i / n * 2) + 0.5) % 2) - 1), 88.5 + 39.2 * kk[j]))
    # the sash's bow: in front, to one side
    p = {'maid': (4.4, -8.6, 106), 'flower': (4.4, -8.2, 106), 'ex': (-4.4, -9.0, 105.6)}[who]
    bow(m, p, {'maid': 9, 'flower': 9, 'ex': 7}[who], 'Hips', {'maid': 'Skirt.1', 'flower': 'Skirt.1', 'ex': 'Skirt.7'}[who], {'maid': 28, 'flower': 30, 'ex': 17}[who], -1)


def arms(m, who, B):
    n = 6
    at = lambda a, b, k: a + (b - a) * k
    for s, l in ((1, '.L'), (-1, '.R')):
        S, E, H, T = [Vector(B[k + l][0]) for k in ('UpperArm', 'Forearm', 'Hand')] + [Vector(B['Hand' + l][1])]
        sh, up, fo, ha = [k + l for k in ('Shoulder', 'UpperArm', 'Forearm', 'Hand')]
        side = Vector((0, -1, 0)) if s > 0 else Vector((0, 1, 0))
        rows = [(Vector((s * 9.4, 0.9, 138.6)), 2.8, 3.0, {sh: 0.6, 'Chest': 0.4}), (S + Vector((-s * 0.3, 0, -0.6)), 4.1, 4.3, {up: 0.5, sh: 0.5}), (at(S, E, 0.2), 4.2, 4.3, up), (at(S, E, 0.5), 3.6, 3.7, up),
                (E, 3.1, 3.2, {up: 0.5, fo: 0.5}), (at(E, H, 0.32), 3.5, 3.3, fo), (at(E, H, 1.0), 2.2, 2.0, {fo: 0.5, ha: 0.5})]
        rows = [(p, a * KIT[who]['limbs'], b * KIT[who]['limbs'], w) for p, a, b, w in rows]
        m.tube(rows, n, lambda j, i: skin_uv(i, [1, 4, 8, 13, 22, 12, 28][j]), side=side, close=(False, False))
        # the hand: a slim mitt with its fingers painted on, and a thumb
        d = (T - H).normalized()
        inn = Vector((-s, -0.35, -0.3))
        inn = (inn - d * inn.dot(d)).normalized()  # towards her palm
        fwd = inn.cross(d) * s
        fwd = fwd if fwd.y < 0 else -fwd
        K = lambda t, k=0: H + d * t + inn * k
        curl = 1.6 if who != 'ex' else 3.0
        end = 10.6 if who != 'ex' else 9.4
        rows = [[m.v(K(t, k) + fwd * f * w + inn * i_ * th, ha) for f, i_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for t, k, w, th in ((-0.6, 0, 2.3, 1.7), (4.6, 0.3, 2.9, 1.5), (end, curl, 2.1, 0.8))]
        flip = (Vector(m.V[rows[0][1]]) - Vector(m.V[rows[0][0]])).cross(Vector(m.V[rows[0][3]]) - Vector(m.V[rows[0][0]])).dot(d) < 0
        m.grid(rows, lambda j, i: (96.5 + 31 * (i % 2), [90, 106, 127.5 if who != 'ex' else 119][j]), flip=flip)
        m.f(rows[2][::-1] if flip else rows[2], [flat_uv('nail' if who != 'ex' else 'skin')] * 4)
        m.tube([(K(1.2, 0.6) + fwd * 2.0, 1.1, 1.0, ha), (K(6.4, 1.8) + fwd * 4.0, 0.6, 0.6, ha)], 3, lambda j, i: (100 + 3 * i, [94, 102][j]), side=inn, close=(False, True))
        if who == 'ex':  # her claws
            for q in range(4):
                f = (q - 1.5) * 1.15
                base = K(end - 0.6, curl - 0.5) + fwd * f
                ids = [m.v(x, ha) for x in (base - fwd * 0.55, base + fwd * 0.55, base + inn * 1.0, base + d * (6.4 - 0.7 * abs(q - 1.3)) + inn * 2.4 + fwd * f * 0.35)]
                for t in ([0, 1, 3], [1, 2, 3], [2, 0, 3]):
                    m.f([ids[z] for z in t], [flat_uv('nail')] * 3)
        if who == 'maid':
            if s > 0:  # her corsage
                m.tube([(at(E, H, 0.88), 2.8, 2.6, fo), (at(E, H, 0.98), 2.7, 2.5, fo)], 5, lambda j, i: flat_uv('ribbon'), side=side, close=(False, False))
                o = Vector((0.75, -0.6, 0.25)).normalized()
                blossom(m, at(E, H, 0.93) + o * 2.0, o, 3.0, 'petal', fo)
        if who == 'flower':
            # a ruffle off each strap
            m.tube([(at(S, E, -0.16) + Vector((-s * 1.8, 0, 1.6)), 4.6, 4.5, {sh: 0.8, 'Chest': 0.2}), (at(S, E, 0.12), 5.9, 5.6, {sh: 0.5, up: 0.5})], 6, lambda j, i: (4 + 9 * i, [88.6, 93][j]), side=side, close=(False, False))
        if who == 'ex':
            # straps, one fallen off her shoulder
            path = [(9.4, -11.6, 134), (10.4, -7.0, 141.2), (10.4, 3.4, 142.6), (9.4, 9.8, 133)] if s > 0 else [(10.8, -11.4, 134.4), (20.8, -4.6, 132.4), (20.6, 5.2, 132.4), (10.4, 9.8, 133)]
            row = []
            for q, p in enumerate(path):
                e = Vector((1.0, 0, 0)) if s > 0 else Vector((0, 0, 1.1))
                g = 'Chest' if s > 0 or q in (0, 3) else up
                row.append([m.v(Vector((s * p[0], p[1], p[2])) - e, g), m.v(Vector((s * p[0], p[1], p[2])) + e, g)])
            m.grid(row, lambda j, i: flat_uv('trim'), closed=False, flip=s < 0)


def legs(m, who, B):
    at = lambda a, b, k: a + (b - a) * k
    for s, l in ((1, '.L'), (-1, '.R')):
        th, sh, fo, to = [k + l for k in ('Thigh', 'Shin', 'Foot', 'Toe')]
        T, K, A, Bl = [Vector(B[k][0]) for k in (th, sh, fo, to)]
        bare = who == 'ex' and s < 0
        back = Vector((0, 1, 0))
        # ankle, calf, knee, thigh
        R = [(A + Vector((0, 0, -2.2)), 2.7, 3.3, fo), (at(K, A, 0.86), 2.8, 3.2, sh), (at(K, A, 0.34) + back * 1.0, 4.6, 5.0, sh), (K, 4.0, 4.4, {sh: 0.5, th: 0.5}), (at(T, K, 0.4), 6.8, 7.2, th)]
        R = R[:1] + [(p, a * KIT[who]['limbs'], b * KIT[who]['limbs'], w) for p, a, b, w in R[1:]]
        m.tube(R, 6, lambda j, i: skin_uv(i, [30, 27, 12, 21, 3][j]), close=(False, False), phase=0.75)
        h = B[fo][0][2] - 7.6
        dx = Bl.x - A.x
        # the foot, four sides: (how far back, sole, top, half width, whose)
        rows = []
        for y, z0, z1, w, g in [(5.6, h + 0.4, h + 5.2, 2.5, fo), (-0.6, h * 0.86 + 0.4, h + 7.2, 3.1, fo), (-9.6, 0.3, 4.4, 4.0, {fo: 0.5, to: 0.5}), (-16.6, 0.3, 2.2, 2.2 if not bare else 3.2, to)]:
            x0 = A.x + dx * min(1, max(0, (1.6 - y) / 11.8))
            rows.append([m.v((x0 + sx * w * (1 if low else 0.8), y, z0 if low else z1), g) for sx, low in ((1, True), (1, False), (-1, False), (-1, True))])
        shoe = flat_uv('skin' if bare else 'shoe')
        for j in range(3):
            for q in range(4):
                k = (q + 1) % 4
                look = shoe if bare or q != 1 or j == 2 or (who == 'flower' and j == 0) else (104, 6)
                m.f([rows[j][q], rows[j][k], rows[j + 1][k], rows[j + 1][q]], [flat_uv('sole') if q == 3 and not bare else look] * 4)
        m.f(rows[0][::-1], [shoe] * 4)
        m.f(rows[-1], [shoe] * 4)
        if not bare and h > 3:  # the heel
            c = Vector((A.x, 4.0, 0.0))
            m.tube([(c, 0.9, 0.9, fo), (c + Vector((0, 0, h + 1.2)), 1.9, 1.7, fo)], 4, lambda j, i: flat_uv('sole'), close=(True, False))
        if not bare:  # a strap: round her ankle, or over her foot
            if h > 3:
                c = Vector((A.x, 1.6, A.z + 1.2))
                m.tube([(c, 3.2, 3.8, {sh: 0.5, fo: 0.5}), (c + Vector((0, 0, 1.8)), 3.2, 3.8, {sh: 0.6, fo: 0.4})], 5, lambda j, i: flat_uv('shoe'), close=(False, False), phase=0.75)
            else:
                ids = [m.v((A.x + a, y, z), fo) for a, y, z in ((-3.2, -4.6, 6.3), (3.2, -4.6, 6.3), (3.2, -2.6, 7.2), (-3.2, -2.6, 7.2))]
                m.f(ids, [flat_uv('ribbon')] * 4)


def build(who, out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    K = KIT[who]
    B = skeleton(who)
    u = 0.01 * K['size']
    data = bpy.data.armatures.new(FILES[who])
    rig = bpy.data.objects.new(FILES[who], data)
    sc.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for name, (h, t, p) in B.items():
        e = data.edit_bones.new(name)
        e.head, e.tail = Vector(h) * u, Vector(t) * u
        if p:
            e.parent = data.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')

    m = Mesh()
    for part, soft in ((torso, True), (head, True), (hair, False), (skirt, False)):
        m.smooth = soft
        part(m, who)
    m.smooth = True
    arms(m, who, B)
    legs(m, who, B)
    me = bpy.data.meshes.new(FILES[who])
    me.from_pydata([Vector(p) * u for p in m.V], [], m.F)
    me.update()
    assert len(me.polygons) == len(m.F)
    ob = bpy.data.objects.new(FILES[who], me)
    sc.collection.objects.link(ob)
    layer = me.uv_layers.new()
    for poly, uv, soft in zip(me.polygons, m.UV, m.soft):
        poly.use_smooth = soft  # (skin and bodice are shaded across, as the PlayStation did; skirt and hair are flat)
        for i, (x, y) in zip(poly.loop_indices, uv):
            layer.data[i].uv = (x / 128, 1 - y / 128)
    for name in B:
        g = ob.vertex_groups.new(name=name)
        for i, w in enumerate(m.W):
            if name in w:
                g.add([i], w[name], 'REPLACE')
    ob.parent = rig
    ob.modifiers.new('Skin', 'ARMATURE').object = rig
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.quads_convert_to_tris(quad_method='SHORTEST_DIAGONAL')
    bpy.ops.object.mode_set(mode='OBJECT')
    png = os.path.join(tempfile.mkdtemp(), who + '.png')
    atlas.paint(who, png)
    mat = bpy.data.materials.new('Vintage • 128')
    mat.use_nodes = True
    tree = mat.node_tree
    t = tree.nodes.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(png)
    t.image.pack()
    t.interpolation = 'Closest'
    bsdf = tree.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value = 0.87
    tree.links.new(t.outputs[0], bsdf.inputs[0])
    me.materials.append(mat)

    moves.make(who, rig, B, K, u)
    path = os.path.join(out, FILES[who] + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_armature_object_remove=True, export_animation_mode='ACTIONS', export_rest_position_armature=True,
                              export_optimize_animation_size=True)
    print('BUILT', path, len(me.polygons), 'triangles', len(B), 'bones', os.path.getsize(path) // 1024, 'KB')


if __name__ == '__main__':
    args = sys.argv[1:]
    here = os.path.dirname(os.path.abspath(__file__))
    out = args.pop(0) if args and args[0] not in KIT else os.path.join(here, '../../../models/roster')
    for who in args or KIT:
        build(who, os.path.abspath(out))
