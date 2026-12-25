"""The Mother of the Groom, meshed, rigged and animated, from the Groom's concept sheet. Two bodies on the one
rig: `Calm`, tweed and pearls, and `Rage`, the same woman with her sleeves burst and her hair on end. js/mother.js
shows whichever she is. A bag in her right hand.
  python3 scripts/guests/mother/body.py <out folder>     (pip install bpy pillow; made with bpy 5.3.1)
In cm: she faces -Y, her left is +X."""
import bpy, os, sys
from math import cos, pi, sin, tau
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import atlas, moves
from atlas import BOX, FLAT
from kit import Build, V

B = Build('MotherOfTheGroom')
rows = [('Root', (0, 0, 0), (0, 0, 16), None), ('Hips', (0, 0, 90), (0, 0, 108), 'Root'), ('Spine', (0, 0, 108), (0, 0, 139), 'Hips'),
        ('Neck', (0, 0.5, 139), (0, 0, 147), 'Spine'), ('Head', (0, 0, 147), (0, 0, 175), 'Neck'), ('Hair', (0, 2, 171), (0, 7, 149), 'Head')]
for a, l in ((1, '.L'), (-1, '.R')):
    m = lambda x, y, z: (a * x, y, z)
    rows += [('Thigh' + l, m(8, 0, 84), m(9, -1.5, 47), 'Hips'), ('Shin' + l, m(9, -1.5, 47), m(9.4, 1, 12.5), 'Thigh' + l), ('Foot' + l, m(9.4, 1, 12.5), m(10, -12, 2), 'Shin' + l),
             ('UpperArm' + l, m(16, 0, 135), m(27.5, 1, 114.5), 'Spine'), ('Forearm' + l, m(27.5, 1, 114.5), m(38, -3, 94.5), 'UpperArm' + l), ('Hand' + l, m(38, -3, 94.5), m(42.6, -4.8, 86), 'Forearm' + l)]
WR = V(-38, -3, 94.5)
GRIP = WR + (V(-42.6, -4.8, 86) - WR).normalized() * 7.6  # (where the handles go through her fist)
rows.append(('Bag', GRIP, GRIP + V(0, 0, -12), 'Hand.R'))
B.bones(rows)
H = B.HEAD
vert, face, strips, tube = B.vert, B.face, B.strips, B.tube
ROUND = [(0, -1), (0.62, -0.9), (1, 0), (0.62, 0.9), (0, 1), (-0.62, 0.9), (-1, 0), (-0.62, -0.9)]


def body(rage):
    B.start()
    # --- her head: eight points a row, from the middle of her face round by her left
    CHIN, TOP = (143.4 if rage else 146), 171.5
    fu = lambda x: 24 + max(-1, min(1, x / 9.1)) * 23.4
    fv = lambda z: max(0.4, min(47.5, (TOP - z) / (TOP - CHIN) * 47.5))
    skull = []
    for z, f, cx, cy, sx, sy, bx, by, bk in ((CHIN, -7.8, 3, -6.9, 4.8, -2, 4, 2.5, 3.5), (150.5, -9.3, 5.2, -7.7, 7.5, -1.2, 5.8, 5, 6.5),
                                             (160, -9.5, 6.4, -7.9, 8.9, -0.2, 7.6, 7.5, 9.5), (171.5, -8.6, 5.8, -7.3, 8, 0.2, 7, 7.4, 9)):
        skull.append([vert((x, y, z), 'Head') for x, y in ((0, f), (cx, cy), (sx, sy), (bx, by), (0, bk), (-bx, by), (-sx, sy), (-cx, cy))])
    for A, C in zip(skull, skull[1:]):
        for i in (0, 1, 6, 7):
            k = (i + 1) % 8
            face([A[i], A[k], C[k], C[i]], lambda p: (fu(p.x), fv(p.z)))
    face(skull[0][::-1], FLAT['skin'])
    nose = [vert(p, 'Head') for p in ((0, -9.5, 161), (1.7, -9.2, 155.6), (0, -11.9, 156), (-1.7, -9.2, 155.6))]
    nu = lambda p: (24 + p.x * 2.2, fv(p.z) + (0.8 if p.y < -11 else 0))
    for q in ((0, 3, 2), (0, 2, 1), (3, 1, 2)):
        face([nose[i] for i in q], nu)

    # --- her hair: a sheet of it from one side of her face, round the back, to the other
    hx0, hy0, hx1, hy1 = BOX['hair']
    hv = lambda z: hy0 + 1 + (176 - max(146, min(176, z))) / 30 * (hy1 - hy0 - 2)
    cols = []  # (side: +1 her left) front edge, over her ear, behind it, back
    shape = [((5.6, -8.6, 173.4), (6.8, -9.6, 168), (10.3, -8.0, 158), (10.4, -8.6, 147.6)),
             ((8.6, -3, 174.6), (11, -3.4, 168), (13.2, -2.4, 156), (11.6, -4.4, 146.4)),
             ((8.2, 4.4, 174.6), (10.6, 6, 168), (12.6, 7.4, 156), (10.4, 5.4, 146.6)),
             ((4.6, 8.6, 174), (6, 11.2, 167.6), (7.2, 13, 156), (5.8, 10, 146.4))]
    back = ((0, 9.4, 174), (0, 12.4, 167.6), (0, 14.2, 156), (0, 11, 146.4))
    follow = (0, 0.12, 0.6, 1)
    wild = lambda n: (sin(n * 12.9) * 1.7, sin(n * 7.7 + 1) * 1.7, sin(n * 4.3 + 2) * 2.2) if rage else (0, 0, 0)
    order = [(1, c) for c in shape] + [(0, back)] + [(-1, c) for c in shape[::-1]]
    for n, (s, c) in enumerate(order):
        col = []
        for j, (x, y, z) in enumerate(c):
            x *= s
            if s < 0 and c is shape[0] and j == 2 and not rage:
                x, y, z = -13.6, -8.4, 160.5  # (the bit that flicks out)
            if rage and j > 1:
                x, y = x * 1.16, y * 1.12 + 0.8
            d = wild(n * 5 + j) if j else (0, 0, 0)
            col.append(vert((x + d[0], y + d[1], z + d[2] + (3 if rage and j == 3 and n % 2 else 0)), {'Head': 1 - follow[j], 'Hair': follow[j]}))
        cols.append(col)
    hu = lambda n: hx0 + 1 + (hx1 - hx0 - 2) * abs(((n / 4) % 2) - 1)
    for n, (A, C) in enumerate(zip(cols, cols[1:])):
        for j in range(3):
            face([A[j], A[j + 1], C[j + 1], C[j]], [(hu(n), hv(B.P[A[j]].z)), (hu(n), hv(B.P[A[j + 1]].z)), (hu(n + 1), hv(B.P[C[j + 1]].z)), (hu(n + 1), hv(B.P[C[j]].z))])
    top, part = vert((1.4, 0, 177.4), 'Head'), vert((2.4, -9.8, 173.6), 'Head')
    ring = [part] + [c[0] for c in cols]
    for n, (i, k) in enumerate(zip(ring, ring[1:] + ring[:1])):
        face([top, k, i], [(hx0 + 15, hy0 + 6), (hx0 + 3 + 26 * ((n + 1) % 2), hy0 + 14), (hx0 + 3 + 26 * (n % 2), hy0 + 14)])
    # (its line across her forehead, swept from the parting)
    low = vert((-1.6, -10.4, 170.4), 'Head')
    for q, uv in (((part, cols[0][0], cols[0][1]), (2, 12, 26)), ((part, low, cols[-1][1]), (2, 16, 28)), ((part, cols[-1][1], cols[-1][0]), (4, 24, 10))):
        face(list(q), [(hx0 + 6 + 4 * i, hy0 + 6 + v * 0.6) for i, v in enumerate(uv)])

    def wisp(p, q, r, wide, w='Head'):
        """a lock that's come loose: a flat one, curling: from p, by way of q, to r"""
        p, q, r = Vector(p), Vector(q), Vector(r)
        q, r, wide = p.lerp(q, 0.78), p.lerp(r, 0.8), wide * 1.5
        x = (q - p).cross(r - q).normalized() * wide
        a, b, c, d, e = vert(p - x, w), vert(p + x, w), vert(q - x * 0.7, w), vert(q + x * 0.7, w), vert(r, w)
        face([a, b, d, c], [(hx0 + 6, hy0 + 8), (hx0 + 14, hy0 + 8), (hx0 + 13, hy0 + 20), (hx0 + 7, hy0 + 20)])
        face([c, d, e], [(hx0 + 7, hy0 + 20), (hx0 + 13, hy0 + 20), (hx0 + 10, hy1 - 8)])
    if rage:
        for p, q, r, k in (((3, -7, 174), (7, -13, 182), (14, -14, 183), 2.4), ((-3, -5, 175), (-7, -7, 186), (-15, -10, 187), 2.8), ((0, 3, 176), (4, 6, 187), (0, 13, 192), 2.6), ((7, 0, 173), (16, 0, 180), (22, -2, 175), 2.8),
                           ((-8, 1, 173), (-18, 4, 178), (-25, 1, 172), 3), ((-5, 9, 171), (-10, 18, 178), (-18, 24, 175), 2.8), ((5, 9, 171), (9, 19, 176), (9, 27, 171), 2.8)):
            wisp(p, q, r, k)
        for p, q, r, k in (((12, -3, 160), (20, -4, 156), (23, -7, 161), 2.8), ((-12, 0, 160), (-22, 1, 159), (-27, -2, 165), 3), ((-11, 1, 151), (-18, 2, 146), (-24, 0, 149), 2.6), ((2, 13, 158), (4, 23, 155), (-1, 30, 160), 3)):
            wisp(p, q, r, k, 'Hair')
    # pearls at her ears
    for s in (1, -1):
        c = V(s * 9.7, -5.4 if not rage else -5, 154.4)
        o = [vert(c + V(*p) * 1.35, 'Head') for p in ((0, 0, 1), (1, 0, 0), (0, -1, 0), (-1, 0, 0), (0, 0, -1))]
        for i, k in ((1, 2), (2, 3)):
            face([o[0], o[i], o[k]], FLAT['pearl'])
            face([o[4], o[k], o[i]], FLAT['pearldark'])

    # --- neck
    nx0, ny0, nx1, ny1 = BOX['neck']
    thick = 1.14 if rage else 1
    nk = [[vert((r * thick * sin(i * tau / 5), y - d * thick * cos(i * tau / 5), z), w) for i in range(5)] for z, r, d, y, w in ((137, 5.2, 4.9, 1.6, 'Neck'), (149, 4.4, 4.5, 0.8, 'Head'))]
    strips(nk, [nx0 + 6, nx0 + 11, nx0 + 1, nx0 + 11, nx0 + 1, nx0 + 6], [ny1 - 1, ny0 + 1])

    # --- the jacket: its front off the sheet, plain tweed round the back
    x0, y0, x1, y1 = BOX['front']
    HW = [(83, 20), (96, 17.4), (108, 13.8), (124, 16.6), (136.5, 16.6), (143, 7)]

    def front(p):
        for (a, A), (b, C) in zip(HW, HW[1:]):
            if p.z <= b:
                h = A + (C - A) * max(0, (p.z - a) / (b - a))
                break
        else:
            h = 7
        return (32 + 31.4 * max(-1, min(1, p.x / max(h, 12))), y1 - 0.5 - max(0, min(1, (p.z - 84) / 58.5)) * 79)
    rows = []
    for z, w, f, b, wt in ((84, 20, 13.4, 15, None), (108, 13.8, 10.2, 9.6, {'Hips': 0.5, 'Spine': 0.5}), (124, 16.6, 13.6, 10.6, 'Spine'), (136.5, 16.6, 8.8, 9.6, 'Spine'), (142.6, 7, 5.6, 6, 'Spine')):
        row = []
        for i, (x, y) in enumerate(ROUND):
            q, dz = wt, 0
            if wt is None:
                k = 0.4 * abs(x)
                q = {'Thigh.L' if x > 0 else 'Thigh.R': k, 'Hips': 1 - k}
                dz = 4 if x == 0 else 0  # (cut away in front, a vent behind)
                if rage:
                    dz += (5, -2, 3, -3, 6, -1, 4, -3)[i]
            if z == 136.5 and abs(x) == 1:
                dz = -1
            if rage and z > 120:
                w_, y_ = w * 1.06, y * (1 if y < 0 else 1.16)  # (her back's up)
            else:
                w_, y_ = w, y
            row.append(vert((x * w_, (f if y < 0 else b) * y_, z + dz), q))
        rows.append(row)
    bx0, by0, bx1, by1 = BOX['back']
    for A, C in zip(rows, rows[1:]):
        for i in (0, 1, 6, 7):
            k = (i + 1) % 8
            face([A[i], A[k], C[k], C[i]], front)
        y, Y = (by1 - 0.5 - (B.P[r[2]].z - 84) / 60 * 39 for r in (A, C))
        for i, (u, U) in {2: (bx0 + 0.5, bx0 + 12), 3: (bx0 + 12, bx1 - 0.5), 4: (bx1 - 0.5, bx0 + 12), 5: (bx0 + 12, bx0 + 0.5)}.items():
            k = (i + 1) % 8
            face([A[i], A[k], C[k], C[i]], [(u, y), (U, y), (U, Y), (u, Y)])

    # --- the skirt: tight, so it goes with whichever leg's nearer
    sx0, sy0, sx1, sy1 = BOX['skirt']
    rows = []
    for j, (z, w, f, b) in enumerate(((94, 15.6, 10.4, 11.4), (72, 18.6, 12, 14.4), (49.5, 17.6, 11.6, 12))):
        row = []
        for i, (x, y) in enumerate(ROUND):
            l = 0.5 + 0.5 * max(-1, min(1, x * 1.55))
            k = (0, 0.55, 0.96)[j]
            dz = (0, 15, 3, -4, 6, -3, 5, -4)[i] if rage and j == 2 else 0
            row.append(vert((x * w, (f if y < 0 else b) * y, z + dz), {'Hips': 1 - k, 'Thigh.L': k * l, 'Thigh.R': k * (1 - l)}))
        rows.append(row)
    strips(rows, [sx0 + 0.5 + (sx1 - sx0 - 1) * abs(((i / 4 + 0.5) % 2) - 1) for i in range(9)], [sy0 + 0.5, sy0 + 20, sy1 - 0.5])

    # --- arms, hands, legs and shoes
    fat = 1.16 if rage else 1
    for a, l in ((1, '.L'), (-1, '.R')):
        up, fo, ha, th, sh, ft = (n + l for n in ('UpperArm', 'Forearm', 'Hand', 'Thigh', 'Shin', 'Foot'))
        S, E, W = H[up], H[fo], H[ha]
        T = V(a * 42.6, -4.8, 86)
        u1, u2 = (E - S).normalized(), (W - E).normalized()
        rows = [(V(a * 13.4, 0.2, 133.4), V(a, 0, -0.2), 5.6, 6.2, {up: 0.3, 'Spine': 0.7}), (S + u1 * 3 + V(0, 0, 0.6), V(a * 0.8, 0, -0.65), 5.7 * fat, 6 * fat, up), (E, u1 + u2, 4.4 * fat, 4.7 * fat, {up: 0.5, fo: 0.5})]
        if rage:  # (burst at the elbow, and bare below)
            tube(rows + [(E + u2 * 5.5, u2, 5.9, 6.1, fo)], (*BOX['sleeve'][:2], BOX['sleeve'][2] - 0.5, 40), jag=2.2)
            tube([(E + u2 * 1, u2, 4, 4.4, fo), (E + u2 * 10, u2, 4.1, 4.4, fo), (W + u2 * 0.5, u2, 2.7, 3, {fo: 0.6, ha: 0.4})], BOX['arm'])
        else:
            tube(rows + [(E + u2 * 19.5, u2, 3.9, 4.2, fo)], (*BOX['sleeve'][:2], BOX['sleeve'][2] - 0.5, 43.6))
            tube([(E + u2 * 18, u2, 2.4, 2.7, fo), (W + u2 * 0.5, u2, 2.2, 2.5, {fo: 0.6, ha: 0.4})], BOX['arm'], n=4)
        # the hand: x across it, y through it (palm to her leg), z along the fingers. Her right's shut on the handles
        hz = (T - W).normalized()
        hx = V(0, -1, 0)
        hx = (hx - hz * hx.dot(hz)).normalized()
        hy = hx.cross(hz) * (1 if a > 0 else -1)
        hh = lambda x, y, z: W + hx * x * fat + hy * y * fat + hz * z * fat
        fist = a < 0 or rage
        X0, Y0, X1, Y1 = BOX['hand']
        sec = ((-0.8, 2, 1.6, 0), (3, 3.2, 1.5, 0), (6.6, 3.1, 1.4, 0), (7.8, 2.8, 1.6, -2) if fist else (14.2, 2.2, 0.6, 1.1))
        hr = [[vert(hh(x * w, y * t + dy, z), ha) for x, y in ((1, -1), (-1, -1), (-1, 1), (1, 1))] for z, w, t, dy in sec]
        for A, C, y, Y in zip(hr, hr[1:], (Y0 + 0.5, Y0 + 3.5, Y0 + 6), (Y0 + 3.5, Y0 + 6, Y1 - 0.5)):
            for i, (u, U) in enumerate(((X1 - 0.5, X0 + 0.5), (X0 + 1, X0 + 4), (X0 + 0.5, X1 - 0.5), (X0 + 4, X0 + 1))):
                k = (i + 1) % 4
                face([A[i], A[k], C[k], C[i]], [(u, y), (U, y), (U, Y), (u, Y)])
        face(hr[-1], FLAT['skin'])
        if fist:
            c = [vert(hh(x * 2.8, y, z), ha) for x, y, z in ((1, -3.8, 7.4), (-1, -3.8, 7.4), (-1, -4.2, 3.6), (1, -4.2, 3.6))]
            face([hr[-1][0], hr[-1][1], c[1], c[0]], [(X0 + 0.5, Y0 + 5), (X1 - 0.5, Y0 + 5), (X1 - 0.5, Y0 + 8), (X0 + 0.5, Y0 + 8)])
            face(c, [(X0 + 0.5, Y0 + 8), (X1 - 0.5, Y0 + 8), (X1 - 0.5, Y1 - 0.5), (X0 + 0.5, Y1 - 0.5)])
        tb = [vert(hh(*p), ha) for p in (((2.6, 1, 1), (2.9, 0.8, 4), (2.8, -2.6, 2.4), (1.8, -4.8, 6.6)) if fist else ((2.4, 0.8, 0), (2.8, -0.8, 3.4), (2.8, 1.5, 3.6), (5.6, 0.6, 7.6)))]
        for q in ((0, 1, 3), (1, 2, 3), (2, 0, 3)):
            face([tb[i] for i in q], FLAT['skin'])
        # legs
        T0, KN, AN = H[th], H[sh], H[ft]
        lx0, ly0, lx1, ly1 = BOX['leg']
        tube([(T0.lerp(KN, 0.62), KN - T0, 6.4, 6.8, th), (KN, AN - T0, 4.4, 4.8, {th: 0.5, sh: 0.5}), (KN.lerp(AN, 0.3) + V(0, 1.2, 0), AN - KN, 4.6, 5, sh), (AN + V(0, 0, -3), AN - KN, 2.6, 3, {sh: 0.5, ft: 0.5})], BOX['leg'])
        # shoes: a court shoe with a block heel
        qx0, qy0, qx1, qy1 = BOX['shoe']
        sec = [[vert((AN.x + a * dx + x * w, y, (t if up_ else b)), ft) for x, up_ in ((-1, 0), (-0.75, 1), (0.75, 1), (1, 0))]
               for y, w, t, b, dx in ((5.4, 2.7, 11.6, 5, 0), (-3.4, 3.3, 8.6, 3.2, 0.2), (-11, 3.9, 4.4, 0, 0.5), (-18, 2.2, 2, 0, 0.8))]
        for A, C, y, Y in zip(sec, sec[1:], (qy0 + 0.5, qy0 + 6.5, qy0 + 10), (qy0 + 6.5, qy0 + 10, qy1 - 0.5)):
            for i, (u, U) in enumerate(((qx0, qx0 + 4), (qx0 + 4, qx1 - 5), (qx1 - 5, qx1 - 0.5))):
                face([A[i], A[i + 1], C[i + 1], C[i]], [(u, y), (U, y), (U, Y), (u, Y)])
            face([A[3], A[0], C[0], C[3]], FLAT['sole'])
        face(sec[0], FLAT['shoeflat'])
        face(sec[-1], FLAT['shoeflat'])
        lo = [vert((AN.x + x * 1.8, y, 0), ft) for x, y in ((-1, 5.6), (1, 5.6), (0, 1.6))]
        hi = [vert((AN.x + x * 2.4, y, z), ft) for x, y, z in ((-1, 5.4, 6), (1, 5.4, 6), (0, 0, 5))]
        for i in range(3):
            k = (i + 1) % 3
            face([lo[i], lo[k], hi[k], hi[i]], FLAT['shoeflat'])

    # --- the bag, hanging from her fist: its handles run the way she's walking, its clasp's away from her
    big = 1.14 if rage else 1
    P = lambda u, d, n: GRIP + V(-n, -u, -d) * big
    top, low = 11, 31.5
    c8 = {(s, e, d): vert(P(s * (11 if d == top else 13.6), d, e * (3 if d == top else 6.4)), 'Bag') for s in (-1, 1) for e in (-1, 1) for d in (top, low)}
    gx0, gy0, gx1, gy1 = BOX['bag']
    ex0, ey0, ex1, ey1 = BOX['side']
    for e in (1, -1):
        face([c8[-1, e, top], c8[1, e, top], c8[1, e, low], c8[-1, e, low]], [(gx0 + 0.3, gy0 + 0.3), (gx1 - 0.3, gy0 + 0.3), (gx1 - 0.3, gy1 - 0.3), (gx0 + 0.3, gy1 - 0.3)])
    for s in (1, -1):
        face([c8[s, 1, top], c8[s, -1, top], c8[s, -1, low], c8[s, 1, low]], [(ex0 + 3, ey0 + 0.3), (ex1 - 3, ey0 + 0.3), (ex1 - 0.3, ey1 - 0.3), (ex0 + 0.3, ey1 - 0.3)])
    face([c8[-1, 1, top], c8[1, 1, top], c8[1, -1, top], c8[-1, -1, top]], FLAT['inside'])
    face([c8[-1, 1, low], c8[1, 1, low], c8[1, -1, low], c8[-1, -1, low]], FLAT['strapdark'])
    for e in (1, -1):
        path = [(-6.4, top + 3, 3.4), (-5, 2.2, 1.2), (0, 0, 0.7), (5, 2.2, 1.2), (6.4, top + 3, 3.4)]
        L = []
        for i, (u, d, n) in enumerate(path):
            out = V(u, d - 6, 0).normalized() * 0.8
            L.append([vert(P(u + k * out.x, d + k * out.y, e * (n + 0.3 * k)), 'Bag') for k in (-1, 1)])
        for A, C in zip(L, L[1:]):
            face([A[0], A[1], C[1], C[0]], FLAT['strap' if e > 0 else 'strapdark'])
    if rage:  # it's on fire, a bit
        for u, n, h in ((-8, 6.6, 9), (3, 6.8, 12), (9, -6.6, 10), (-3, -6.8, 8)):
            face([vert(P(u - 2.4, 30, n), 'Bag'), vert(P(u + 2.4, 30, n), 'Bag'), vert(P(u + 1, 30 - h, n * 1.35), 'Bag')], FLAT['fire'])
        # and her pearls have gone: some of them, still in the air
        for x, y, z in ((5, -14, 134), (10, -18, 131), (16.5, -20, 131), (22, -18, 135), (25, -14, 141)):
            face([vert((x + i, y, z + k), 'Spine') for i, k in ((-1.2, 0), (0, -1.2), (1.2, 0), (0, 1.2))], FLAT['pearl'])


out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'additions')
os.makedirs(out, exist_ok=True)
for name, rage in (('Calm', False), ('Rage', True)):
    png = os.path.join(out, f'Mother{name}.png')
    atlas.paint(rage, png)
    body(rage)
    B.mesh(name, png, (128, 128))
moves.make(B)
B.export(os.path.join(out, 'MotherOfTheGroom.glb'))
