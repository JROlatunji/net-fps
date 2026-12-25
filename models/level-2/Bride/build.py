"""The bride: mesh, rig and clips, from nothing but this file and Bride.png.
    python build.py            (Python 3.13 with `pip install bpy==5.3.1`)
Writes ../Bride.glb and ../Bride.blend. She faces -Y, her left is +X, metres, 7 m to the top of her crown.
The ring (Magnet.glb) goes on RingSocket and her heart (PowerSupply.glb) on HeartSocket: they aren't in here."""
import math
import os
import random
import sys

import bpy
import bmesh  # (only there once bpy is)
from mathutils import Matrix, Quaternion, Vector as V

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from atlas import CUT, FLAT_AT  # noqa: E402

rnd = random.Random(7)
sin, cos, pi = math.sin, math.cos, math.pi
pts, wts, faces, uvs, glows = [], [], [], [], []


def uv(name, u, v):
    a, b, c, d = CUT[name][1]
    return ((a + min(0.985, max(0.015, u)) * (c - a)) / 256, 1 - (b + min(0.985, max(0.015, v)) * (d - b)) / 256)


FLAT = {n: ((x + 4) / 256, 1 - (y + 4) / 256) for n, (x, y) in FLAT_AT.items()}


def pt(p, w):
    pts.append(V(p))
    wts.append({w: 1.0} if isinstance(w, str) else dict(w))
    return len(pts) - 1


def face(ix, m, glow=False):
    faces.append(list(ix))
    uvs.append([m] * len(ix) if isinstance(m, tuple) else list(m))
    glows.append(glow)


def ring(c, rx, ry, w, n, tilt=0.0):
    """n points round c, the first one dead ahead, going round to her left. tilt: how much higher the back is."""
    out = []
    for k in range(n):
        a = 2 * pi * k / n
        x, y = rx * sin(a), -ry * cos(a)
        out.append(pt((c[0] + x, c[1] + y, c[2] + y * tilt), w(x, y) if callable(w) else w))
    return out


def skin(a, b, how, skip=(), glow=False):
    n = len(a)
    for k in range(n):
        if k in skip:
            continue
        j = (k + 1) % n
        ix = [a[k], a[j], b[j], b[k]]
        face(ix, how if isinstance(how, tuple) else how(k, ix), glow)


def cap(r, m):
    for k in range(1, len(r) - 1):
        face([r[0], r[k], r[k + 1]], m if isinstance(m, tuple) else [m(pts[i]) for i in (r[0], r[k], r[k + 1])])


def tube(joints, n, how, shut=None):
    """Through joints [(place, radius, weights, how far down its picture)]. how: a flat colour, or a picture's name."""
    last = None
    for k, (c, rad, w, v) in enumerate(joints):
        c = V(c)
        d = V(joints[min(len(joints) - 1, k + 1)][0]) - V(joints[max(0, k - 1)][0])
        q = d.normalized().to_track_quat('-Z', 'Y')
        r = [pt(c + q @ V((rad * sin(2 * pi * (i + 0.5) / n), -rad * cos(2 * pi * (i + 0.5) / n), 0)), w) for i in range(n)]
        if last:
            for i in range(n):
                j = (i + 1) % n
                ix = [last[0][i], last[0][j], r[j], r[i]]
                if isinstance(how, tuple):
                    face(ix, how)
                else:
                    # (there and back across its picture, so there's no seam)
                    f = lambda t: 0.14 + 0.72 * (1 - abs(2 * ((t + 0.25) % 1) - 1))
                    face(ix, [uv(how, f(i / n), last[1]), uv(how, f((i + 1) / n), last[1]), uv(how, f((i + 1) / n), v), uv(how, f(i / n), v)])
        elif shut:
            cap(r[::-1], shut)
        last = (r, v)
    if shut:
        cap(last[0], shut)
    return last[0]


mix = lambda a, b, t: {k: v for k, v in {a: 1 - t, b: t}.items() if v > 0}
mid = lambda a, b, t: a + (b - a) * t

# ================= the mesh ==========================================================================================
# --- her body: hips to neck, bent over, with a hole in her chest and the dress that shuts over it ------------------------
ROWS = [  # z, y, rx, ry, weights
    (3.05, 0.14, 0.84, 0.62, 'Hips'),
    (3.62, 0.10, 0.62, 0.47, mix('Hips', 'Spine', 0.6)),
    (4.08, 0.02, 0.72, 0.53, mix('Spine', 'Chest', 0.6)),
    (4.68, -0.13, 0.96, 0.66, 'Chest'),
    (5.20, -0.20, 1.10, 0.66, 'Chest'),
    (5.62, -0.16, 0.92, 0.55, 'Chest'),
    (5.90, -0.10, 0.44, 0.32, 'Chest'),
]
N = 12
HOLE = (10, 11, 0, 1)  # which of the twelve faces round her are the hole


def body_how(k, ix):
    p = [pts[i] for i in ix]
    front = k in (9, 10, 11, 0, 1, 2)
    z = sum(q.z for q in p) / 4
    if z < 5.2 and front:
        return [uv('bodice', 0.5 + q.x / 2.1, (5.22 - q.z) / 1.65) for q in p]
    if z > 5.2:
        return [uv('flesh', 0.5 + q.x / 2.3, 0.5 + (5.6 - q.z) * 0.7 + q.y * 0.3) for q in p]
    if z < 4.7:
        return [uv('skirt', 0.55 + q.x / 3, (5.0 - q.z) / 3) for q in p]
    return [uv('flesh', 0.5 + q.x / 2.3, 0.4 + (5.3 - q.z) * 0.8) for q in p]


rows = [ring((0, y, z), rx, ry, w, N, tilt=0.18 if z > 5.5 else 0.0) for z, y, rx, ry, w in ROWS]
for k in range(len(rows) - 1):
    skin(rows[k + 1], rows[k], body_how, skip=HOLE if k in (2, 3) else ())
cap(rows[-1], lambda p: uv('flesh', 0.5 + p.x, 0.5 + p.y))
# the hole: a torn edge, and what's in there, glowing
edge = [10, 11, 0, 1, 2]
back = []
for r in (4, 3, 2):
    z, y, rx, ry, w = ROWS[r]
    back.append([pt((pts[rows[r][k]].x * 0.86, y + 0.10 - 0.16 * cos(2 * pi * k / N), z + (-0.05 if r == 4 else 0.05 if r == 2 else 0)), w) for k in edge])
for a in range(2):
    for k in range(4):
        ix = [back[a][k], back[a][k + 1], back[a + 1][k + 1], back[a + 1][k]]
        face(ix, [uv('open', 0.5 + pts[i].x / 1.75, (5.2 - pts[i].z) / 1.15) for i in ix], True)
for k in range(4):
    face([rows[4][edge[k]], rows[4][edge[k + 1]], back[0][k + 1], back[0][k]], FLAT['red'])
    face([rows[2][edge[k]], rows[2][edge[k + 1]], back[2][k + 1], back[2][k]], FLAT['red'])
for a in range(2):
    for k in (0, 4):
        face([rows[4 - a][edge[k]], rows[3 - a][edge[k]], back[a + 1][k], back[a][k]], FLAT['red'])


def on_body(a, z, out=1.0):
    """A place on her body, a degrees round to her left from dead ahead."""
    for (z0, y0, x0, r0, _), (z1, y1, x1, r1, _) in zip(ROWS, ROWS[1:]):
        if z0 <= z <= z1:
            t = (z - z0) / (z1 - z0)
            a = math.radians(a)
            return V(((x0 + (x1 - x0) * t) * sin(a) * out, y0 + (y1 - y0) * t - (r0 + (r1 - r0) * t) * cos(a) * out, z))


# her ribs, round where her heart goes
for s in (-1, 1):
    for k, z in enumerate((4.24, 4.46, 4.68, 4.90)):
        tube([(on_body(s * 58, z, 0.88), 0.055, 'Chest', 0), (on_body(s * 38, z + 0.03, 0.86), 0.05, 'Chest', 0), (on_body(s * (21 + 2 * (k % 2)), z - 0.05, 0.82), 0.008, 'Chest', 0)], 4, FLAT['rib'])
# the two halves of the dress over it
JAG = [0.05, -0.07, 0.08, -0.04]
for s, n in ((1, 'Door.L'), (-1, 'Door.R')):
    g = []
    for r, z in enumerate((5.24, 4.86, 4.46, 4.04)):
        g.append([pt(on_body(s * a, z, 1.035) + V((JAG[r] if a == 0 else 0, 0, 0)), n) for a in (0, 30, 61)])
    for r in range(3):
        for k in range(2):
            ix = [g[r][k], g[r][k + 1], g[r + 1][k + 1], g[r + 1][k]]
            face(ix, [uv('bodice', 0.5 + pts[i].x / 2.1, (5.22 - pts[i].z) / 1.65) for i in ix])

# --- the skirt: lab coats, sewn together, up to a slit her right leg comes out of --------------------------------------------
M = 16
SK = [(3.62, 0.10, 0.65, 0.50, 0.0), (3.0, 0.14, 0.93, 0.72, 0.12), (2.2, 0.22, 1.16, 0.98, 0.4), (1.3, 0.38, 1.46, 1.30, 0.5), (0.36, 0.62, 1.80, 1.68, 0.3)]
prev = None
for r, (z, y, rx, ry, leg) in enumerate(SK):
    row = []
    for k in range(M):
        a = 2 * pi * k / M
        x, yy = sin(a), -cos(a)
        zz = z
        if r == len(SK) - 1:
            zz = z + (0.34 if k % 2 else -0.06) * (0.5 + 0.5 * rnd.random())
            if yy > 0.3:  # (it drags behind her)
                zz = 0.05 + 0.03 * (k % 2)
        px, py = rx * x, y + ry * yy * (1.25 if yy > 0.3 and r == len(SK) - 1 else 1)
        if r >= 2:  # (the slit's pulled open)
            if k == 15: px += 0.05 * r
            if k == 13: px -= 0.05 * r; py += 0.12 * r
        lf = leg * (0.5 + 0.5 * -yy if yy > -0.2 else 1.0)
        s = min(1, max(0, 0.5 + px / 1.2))
        w = {'Hips': 1 - lf, 'Thigh.L': lf * s, 'Thigh.R': lf * (1 - s)}
        if r >= 3:  # (the hem has a bone of its own, to keep it off the floor)
            w['Hem'] = w['Hips'] * (0.5 if r == 3 else 1)
            w['Hips'] -= w['Hem']
        if r >= 3 and yy > 0.2:
            t = 0.45 if r == 3 else 0.9
            w = {q: v * (1 - t) for q, v in w.items()}
            w['Train'] = t
        if r == 0:
            w = mix('Hips', 'Spine', 0.6)
        row.append(pt((px, py, zz), w))
    if prev:
        for k in range(M):
            if k in (13, 14) and r >= 3:
                continue
            j = (k + 1) % M
            f = lambda i: abs(((i + 1) % M) * 2 / M - 1)  # (there and back round her, the slit's edge at the picture's edge)
            v0, v1 = (r - 1) / 4, r / 4
            u0, u1 = 1 - f(k), 1 - f(k + 1)
            face([prev[k], prev[j], row[j], row[k]], [uv('skirt', u0, v0), uv('skirt', u1, v0), uv('skirt', u1, v1), uv('skirt', u0, v1)])
    prev = row

# --- legs ---------------------------------------------------------------------------------------------------------------------
J = {}
for s, n in ((1, '.L'), (-1, '.R')):
    hip, knee, ank = V((s * 0.45, 0.10, 3.02)), V((s * 0.56, -0.24, 1.72)), V((s * 0.60, 0.12, 0.36))
    J['hip' + n], J['knee' + n], J['ank' + n] = hip, knee, ank
    tube([(hip, 0.38, 'Thigh' + n, 0), (mid(hip, knee, 0.5), 0.35, 'Thigh' + n, 0.18), (knee, 0.27, mix('Thigh' + n, 'Shin' + n, 0.5), 0.4), (mid(knee, ank, 0.35), 0.27, 'Shin' + n, 0.6), (ank, 0.145, mix('Shin' + n, 'Foot' + n, 0.4), 0.98)], 8, 'leg')
    last = None
    for y, w, h, v in ((0.36, 0.13, 0.26, 0), (0.05, 0.19, 0.42, 0.2), (-0.38, 0.26, 0.24, 0.65), (-0.74, 0.24, 0.10, 1)):
        r = [pt((s * (0.60 + 0.10 * -y) + e * w, y, z), 'Foot' + n) for e, z in ((-1, 0), (1, 0), (0.75, h), (-0.75, h))]
        m = [uv('foot', u, v) for u in (0.1, 0.9, 0.75, 0.25)]
        if last:
            for k in range(4):
                j = (k + 1) % 4
                face([last[0][k], r[k], r[j], last[0][j]], [last[1][k], m[k], m[j], last[1][j]])
        else:
            face(r, m)
        last = (r, m)
    face(last[0], last[1])

# --- arms: the big one with the ring, the long one, and two little ones ----------------------------------------------------------
J.update({
    'big0': V((-1.02, -0.20, 5.36)), 'big1': V((-2.02, -0.16, 3.86)), 'big2': V((-2.22, -0.62, 2.10)),
    'long0': V((1.02, -0.20, 5.40)), 'long1': V((2.05, 0.02, 4.22)), 'long2': V((2.38, -0.36, 2.52)),
    'sl0': V((0.86, -0.22, 4.62)), 'sl1': V((1.34, -0.12, 3.72)), 'sl2': V((1.30, -0.52, 2.86)),
    'sr0': V((-0.86, -0.22, 4.62)), 'sr1': V((-1.30, -0.06, 3.74)), 'sr2': V((-1.24, -0.42, 2.88)),
})
NAMES = {'big': '.R', 'long': '.L', 'sl': '2.L', 'sr': '2.R'}


def arm(k, rad, pic, n):
    a, b, c = J[k + '0'], J[k + '1'], J[k + '2']
    U, F, H = ('UpperArm' + NAMES[k], 'Forearm' + NAMES[k], 'Hand' + NAMES[k])
    inn = V((-a.x * 0.42, 0.02, 0.02))
    tube([(a + inn - V((0, 0, 0.06)), rad[0] * 0.58, 'Chest', 0), (a, rad[0], mix('Chest', U, 0.55), 0.04), (mid(a, b, 0.42), rad[1], U, 0.25), (mid(a, b, 0.8), rad[2] * 1.02, U, 0.4), (b, rad[2], mix(U, F, 0.5), 0.5), (mid(b, c, 0.32), rad[3], F, 0.66), (mid(b, c, 0.75), rad[4] * 1.1, F, 0.88), (c, rad[4], mix(F, H, 0.35), 1)], n, pic)


def hand(k, size, palm_n, fingers, curl=0.25):
    """A palm and its fingers. Each finger's two joints: FingersA, then FingersB."""
    H = 'Hand' + NAMES[k]
    has = k in ('big', 'long')
    A_, B_, T_ = ('FingersA' + NAMES[k], 'FingersB' + NAMES[k], 'Thumb' + NAMES[k]) if has else (H, H, H)
    b, c = J[k + '1'], J[k + '2']
    d = (c - b).normalized()
    pn = V(palm_n)  # which way the palm faces
    pn = (pn - pn.dot(d) * d).normalized()
    o = d.cross(pn).normalized()
    if (o.x < 0) == (c.x < 0):  # (the thumb's on the inside, o points to it)
        o = -o
    at = lambda x, y, z: c + (d * x + o * y + pn * z) * size
    last = None
    for x, w, h, v in ((-0.03, 0.15, 0.13, 0), (0.22, 0.27, 0.13, 0.4), (0.50, 0.35 if k == 'big' else 0.29, 0.10, 0.9)):
        r = [pt(at(x, e * w, f * h), H) for e, f in ((-1, 1), (1, 1), (1, -1), (-1, -1))]
        m = [uv('hand', u, v) for u in (0.1, 0.9, 0.9, 0.1)]
        if last:
            for i in range(4):
                j = (i + 1) % 4
                face([last[0][i], last[0][j], r[j], r[i]], [last[1][i], last[1][j], m[j], m[i]])
        last = (r, m)
    face(last[0], last[1])
    J[k + 'K'], J[k + 'M'] = at(0.48, 0, 0), at(0.80, 0, curl * 0.35)
    J[k + 'E'] = at(1.15, 0, curl)
    for i in range(fingers):
        y = 0.22 - 0.44 * i / (fingers - 1)
        if k == 'big':  # (room round her ring finger for a ring as thick as this one)
            y = (0.335, 0.185, -0.08, -0.355)[i]
        L = (0.92, 1.05, 1.0, 0.82)[i] if fingers == 4 else 1
        thick = ((0.075, 0.078, 0.070, 0.075)[i] if k == 'big' else 0.085) if fingers == 4 else 0.10
        spread = y * 0.45
        if i == 2 and k == 'big':  # her ring finger
            J['ring'] = at(0.62, y + spread * 0.2, curl * 0.175)
            J['ringK'], J['ringM'], J['ringE'] = at(0.46, y, 0), at(0.80, y + spread * 0.4, curl * 0.35), at(0.80 + 0.50 * L, y + spread * 0.8, curl * 1.75)
            J['ringd'] = (J['ringM'] - J['ringK']).normalized()
            A_, B_ = 'RingA.R', 'RingB.R'  # (and it moves by itself)
        elif k == 'big':
            A_, B_ = 'FingersA.R', 'FingersB.R'
        tube([(at(0.44, y, 0), thick, A_, 0.05), (at(0.80, y + spread * 0.4, curl * 0.35), thick * 1.05, mix(A_, B_, 0.5), 0.45), (at(0.80 + 0.30 * L, y + spread * 0.7, curl * 1.0), thick * 0.75, B_, 0.95)], 5 if has else 4, 'finger')
        tube([(at(0.80 + 0.26 * L, y + spread * 0.68, curl * 0.9), thick * 0.62, B_, 0), (at(0.80 + 0.50 * L, y + spread * 0.8, curl * 1.75), 0.012, B_, 0)], 4, FLAT['nail'])
    J[k + 'T'] = at(0.10, 0.20, 0.03)
    tube([(at(0.08, 0.16, 0.02), 0.11, H, 0.05), (at(0.34, 0.40, 0.12), 0.095, T_, 0.5), (at(0.58, 0.46, 0.24), 0.07, T_, 0.95)], 5 if has else 4, 'finger')
    tube([(at(0.55, 0.455, 0.22), 0.055, T_, 0), (at(0.74, 0.46, 0.36), 0.01, T_, 0)], 4, FLAT['nail'])


arm('big', (0.50, 0.50, 0.40, 0.47, 0.27), 'bigarm', 8)
hand('big', 1.40, (0.35, 0.6, 0), 4)
arm('long', (0.44, 0.35, 0.24, 0.25, 0.15), 'arm', 8)
hand('long', 0.95, (-0.35, 0.6, 0), 4)
arm('sl', (0.21, 0.18, 0.13, 0.145, 0.085), 'small', 6)
hand('sl', 0.56, (-1, 0.2, 0), 3)
arm('sr', (0.21, 0.18, 0.13, 0.145, 0.085), 'small', 6)
hand('sr', 0.56, (1, 0.2, 0), 3)
# staples and a couple of nails in the big arm
for t, a in ((0.25, 0.3), (0.45, 1.2)):
    b, c = J['big1'], J['big2']
    p = mid(b, c, t)
    n = V((-cos(a), -sin(a), 0.35)).normalized()
    tube([(p + n * 0.35, 0.03, 'Forearm.R', 0), (p + n * 0.72, 0.03, 'Forearm.R', 0)], 4, FLAT['metal'])
    tube([(p + n * 0.70, 0.09, 'Forearm.R', 0), (p + n * 0.76, 0.09, 'Forearm.R', 0)], 6, FLAT['steel'], FLAT['steel'])

# --- her head: made upright round its middle, then tipped forwards ------------------------------------------------------------
HEAD = V((0, -1.10, 5.70))
BIG = 1.2
TIP = Matrix.Rotation(math.radians(9), 3, 'X')
hp = lambda x, y, z: HEAD + TIP @ V((x, y, z)) * BIG
un = lambda p: TIP.transposed() @ (p - HEAD) / BIG
tube([((0, -0.30, 5.52), 0.33, 'Chest', 0.2), ((0, -0.62, 5.44), 0.25, mix('Chest', 'Neck', 0.6), 0.5), (hp(0, 0.06, -0.12), 0.24, 'Head', 0.9)], 8, 'flesh')


def head_how(k, ix):
    loc = [un(pts[i]) for i in ix]
    if k in (0, 1, 8, 9) or (k in (2, 7) and sum(q.z for q in loc) < -0.6):
        return [uv('face', 0.5 + q.x / 0.90, (0.50 - q.z) / 1.12) for q in loc]
    return [uv('hair', 0.5 + q.y, 0.5 - q.z * 0.8) for q in loc]


HR = [(-0.61, -0.36, 0.10, 0.07, 'Jaw'), (-0.47, -0.25, 0.27, 0.23, 'Jaw'), (-0.30, -0.14, 0.355, 0.35, mix('Head', 'Jaw', 0.3)), (-0.02, -0.03, 0.425, 0.45, 'Head'), (0.24, 0.0, 0.43, 0.47, 'Head'), (0.50, 0.04, 0.37, 0.41, 'Head'), (0.67, 0.08, 0.19, 0.22, 'Head')]
prev = None
shell = []
for z, y, rx, ry, w in HR:
    r = ring((0, y, z), rx, ry, w, 10)
    for i in r:
        pts[i] = hp(*pts[i])
    shell.append((z, r))
    if prev:
        # (the front of her, chin to cheekbones, is its own patch: it opens)
        skin(r, prev, head_how, (8, 9, 0, 1) if len(shell) < 5 else ())
    else:
        cap(r[::-1], uv('face', 0.5, 0.97))
    prev = r
cap(prev, FLAT['hairs'])

# --- her mouth. Shut, it's the one she was drawn with, and the split runs along it; open, there's no end to it ---------------------
# (the line of it, s across: 0 the middle, 1 the corners. The picture's lips are here: mouth.py, face.py)
mouth_z = lambda s: -0.356 + 0.018 * min(1, s) ** 2
CORNER = 1.24  # how far round her face, 2 being dead ahead


def on_face(u, z):
    """A place on the front of her face, u round it (0 to 4) and z up it, upright round her head's middle; and whose it is."""
    k = max(i for i in range(3) if shell[i][0] <= z + 1e-9)
    t = (z - shell[k][0]) / (shell[k + 1][0] - shell[k][0])
    f = min(3, int(u))
    e = u - f
    line = lambda r: un(pts[r[(8, 9, 0, 1, 2)[f]]]) * (1 - e) + un(pts[r[(8, 9, 0, 1, 2)[f + 1]]]) * e
    own = {}
    for q, s in ((shell[k][1], 1 - t), (shell[k + 1][1], t)):
        for n, v in wts[q[0]].items():
            own[n] = own.get(n, 0) + v * s
    return line(shell[k][1]) * (1 - t) + line(shell[k + 1][1]) * t, own


def blend(a, b, k):
    return {n: a.get(n, 0) * (1 - k) + b.get(n, 0) * k for n in {*a, *b} if a.get(n, 0) * (1 - k) + b.get(n, 0) * k > 1e-4}


def face_uv(p):
    q = un(p)
    return uv('face', 0.5 + q.x / 0.90, (0.50 - q.z) / 1.12)


COLS = [0, 0.5, 1.0, CORNER, 1.45, 1.7, 2.0, 2.3, 2.55, 4 - CORNER, 3.0, 3.5, 4]
c0, c1 = COLS.index(CORNER), COLS.index(4 - CORNER)
grid = []
for row in range(9):
    line = []
    for u in COLS:
        s = abs(u - 2) / (2 - CORNER)
        full = max(0.0, 1 - s ** 2.2)
        m = mouth_z(s)
        z = [shell[0][0], -0.49, m - 0.016 - 0.046 * full, m, m, m + 0.014 + 0.036 * full, -0.235, -0.13, shell[3][0]][row]
        p, own = on_face(u, z)
        push = [0, 0, 0.004, 0.012, 0.012, 0.004, 0, 0, 0][row] * full
        out = V((p.x, p.y + 0.1, 0)).normalized()
        w = own
        HINGE = {'Corner.L' if p.x > 0 else 'Corner.R': 1.0}  # (the corners go halfway with her jaw, and out: clip)
        if s <= 1.001 and 2 <= row <= 5:
            c = min(1, s) ** 3
            w = blend({'Jaw': 1.0} if row < 4 else {'LipTop': 1.0}, HINGE, c)
        elif row in (2, 3, 4, 5):
            w = blend(HINGE, own, min(1, (s - 1) / 1.1))
        elif row == 6 and s < 1:
            w = blend(own, {'LipTop': 1.0}, 0.5 * full)
        line.append(pt(hp(*(p + out * push)), w))
    grid.append(line)
for c in range(len(COLS)):
    if c <= c0 or c >= c1:
        grid[4][c] = grid[3][c]
# (its edges are the edges of the rest of her head, corner for corner, or it comes apart there as she moves)
HEAD_AT = (8, 9, 0, 1, 2)
for c, u in enumerate(COLS):
    grid[0][c], grid[8][c] = (shell[k][1][HEAD_AT[int(u + 0.5)]] for k in (0, 3))
for row in range(1, 8):
    z = un(pts[grid[row][0]]).z
    k = min(range(4), key=lambda i: abs(shell[i][0] - z))
    grid[row][0], grid[row][-1] = shell[k][1][8], shell[k][1][2]
for row in range(8):
    if row == 3:
        continue
    for c in range(len(COLS) - 1):
        ix = [grid[row][c], grid[row][c + 1], grid[row + 1][c + 1], grid[row + 1][c]]
        ix = [i for n, i in enumerate(ix) if i not in ix[:n]]
        if len(ix) > 2:
            face(ix, [face_uv(pts[i]) for i in ix])
# her throat: a roof that stays with her head, a floor that goes with her jaw, and dark at the back
def within(c, z, deep, w):
    p, _ = on_face(COLS[c], -0.35)
    k = 1 - deep / 0.62
    s = abs(COLS[c] - 2) / (2 - CORNER)
    return pt(hp(p.x * k, p.y + deep, z), blend({w: 1.0}, {'Corner.L' if p.x > 0 else 'Corner.R': 1.0}, 0.85 * s ** 2))
inside = list(range(c0, c1 + 1))
lips = [[grid[4][c] for c in inside], [grid[3][c] for c in inside]]
roof = [within(c, -0.27, 0.05, 'Head') for c in inside], [within(c, -0.22, 0.26, 'Head') for c in inside]
floor = [within(c, -0.45, 0.05, 'Jaw') for c in inside], [within(c, -0.50, 0.24, 'Jaw') for c in inside]
for n in range(len(inside) - 1):
    m = n + 1
    for f, col in (([lips[0][n], lips[0][m], roof[0][m], roof[0][n]], 'red'), ([roof[0][n], roof[0][m], roof[1][m], roof[1][n]], 'red'),
                   ([lips[1][m], lips[1][n], floor[0][n], floor[0][m]], 'red'), ([floor[0][m], floor[0][n], floor[1][n], floor[1][m]], 'red'),
                   ([roof[1][n], roof[1][m], floor[1][m], floor[1][n]], 'dark')):
        keep = [i for q, i in enumerate(f) if i not in f[:q]]
        face(keep, FLAT[col])
# (the sides of it, where the corners stretch)
for e in (0, -1):
    face([lips[0][e], roof[0][e], floor[0][e]], FLAT['red'])
    face([roof[0][e], roof[1][e], floor[1][e], floor[0][e]], FLAT['dark'])
# teeth: needles, far too many, in rows going back
for bone_, up, rows_ in (('Head', -1, ((0.030, 0.105, 12), (0.095, 0.10, 11), (0.16, 0.08, 9))), ('Jaw', 1, ((0.045, 0.095, 11), (0.11, 0.09, 10), (0.17, 0.07, 8)))):
    for deep, long, many in rows_:
        for k in range(many):
            u = CORNER + 0.10 + (4 - 2 * CORNER - 0.20) * (k + 0.5) / many
            p, _ = on_face(u, -0.35)
            q = 1 - deep / 0.62
            at = V((p.x * q, p.y + deep, -0.275 if up < 0 else -0.445))
            side = V((p.y, -p.x, 0)).normalized() * (0.30 / many)
            out = V((p.x, p.y, 0)).normalized() * 0.018
            ln = long * (0.72 + 0.4 * ((k * 0.618 + deep * 7) % 1))
            a = [pt(hp(*(at + d)), bone_) for d in (-side - out * 0.4, side - out * 0.4, out)]
            tip = pt(hp(*(at + V((0, 0.012, up * ln)) + side * 0.5 * ((k * 0.37) % 1 - 0.5))), bone_)
            for i in range(3):
                face([a[i], a[(i + 1) % 3], tip], FLAT['rib' if (k + many) % 3 else 'nail'])
# and her tongue
last = None
for y, z, wd, w in ((-0.10, -0.47, 0.09, 'Jaw'), (-0.24, -0.425, 0.085, 'Jaw'), (-0.35, -0.435, 0.05, 'Jaw')):
    q = [pt(hp(x, y, z + h), w) for x, h in ((-wd, 0), (0, 0.022), (wd, 0))]
    if last:
        for i in range(2):
            face([last[i], last[i + 1], q[i + 1], q[i]], FLAT['rust'])
    last = q
# her nose
q = [pt(hp(*p), 'Head') for p in ((0, -0.46, 0.06), (0.075, -0.45, -0.20), (-0.075, -0.45, -0.20), (0, -0.585, -0.175))]
for f in ((0, 3, 1), (0, 2, 3), (1, 3, 2)):
    face([q[i] for i in f], [uv('face', 0.5 + un(pts[q[i]]).x / 0.90, (0.50 - un(pts[q[i]]).z) / 1.12) for i in f])
# her eyes shine
for s in (-1, 1):
    cx = s * 0.205
    # (on the face: how far out it is there)
    yy = lambda x, z: -0.03 - 0.452 * math.sqrt(max(0, 1 - (x / 0.427) ** 2)) * 0.985 - 0.02
    e = [pt(hp(cx + x, yy(cx + x, z), z), 'Head') for x, z in ((-0.085, 0.032), (0, 0.062), (0.085, 0.032), (0, 0.006))]
    face(e, FLAT['eye'], True)
# her hair, either side of her face and down her back
for s in (-1, 1):
    a = [pt(hp(s * x, y, z), w) for x, y, z, w in ((0.28, -0.38, 0.52, 'Head'), (0.47, -0.02, 0.45, 'Head'), (0.44, -0.27, -0.05, 'Head'), (0.52, -0.02, -0.1, 'Head'), (0.45, -0.24, -0.62, mix('Head', 'Veil.' + 'RL'[s > 0], 0.5)), (0.52, -0.02, -0.7, mix('Head', 'Veil.' + 'RL'[s > 0], 0.5)), (0.36, -0.28, -1.1, 'Veil.' + 'RL'[s > 0]))]
    for f in ((0, 1, 3, 2), (2, 3, 5, 4), (4, 5, 6)):
        face([a[i] for i in f], [uv('hair', (i % 2), i / 6) for i in f])

# --- the veil: over her hair, down either side of her face, and down her back -------------------------------------------------------
def cloth(grid, pic='veil', v0=0.0):
    H, W = len(grid), len(grid[0])
    for r in range(H - 1):
        for k in range(W - 1):
            face([grid[r][k], grid[r][k + 1], grid[r + 1][k + 1], grid[r + 1][k]], [uv(pic, k / (W - 1), v0 + r / (H - 1)), uv(pic, (k + 1) / (W - 1), v0 + r / (H - 1)), uv(pic, (k + 1) / (W - 1), v0 + (r + 1) / (H - 1)), uv(pic, k / (W - 1), v0 + (r + 1) / (H - 1))])


top = pt(hp(0, 0.10, 0.80), 'Head')
rim = [pt(hp(0.50 * sin(a), 0.03 - 0.50 * cos(a), 0.50 if abs(a) < 1 else 0.36), 'Head') for a in [2 * pi * k / 12 for k in range(12)]]
for k in range(12):
    face([top, rim[k], rim[(k + 1) % 12]], [uv('veil', 0.5, 0), uv('veil', k / 12, 0.5), uv('veil', (k + 1) / 12, 0.5)])
for s in (-1, 1):
    n = 'Veil.' + 'RL'[s > 0]
    g = []
    for r, (z, out, w) in enumerate(((0.52, 0.0, 'Head'), (-0.10, 0.10, mix('Head', n, 0.3)), (-0.75, 0.20, n), (-1.35, 0.24, n))):
        jag = (0.0, -0.35, 0.10) if r == 3 else (0, 0, 0)
        g.append([pt(hp(s * (x + out), y - 0.02 * r, z + jag[k]), w) for k, (x, y) in enumerate(((0.43, -0.30), (0.53, -0.08), (0.52, 0.18)))])
    cloth(g)
g = []
for r, (p, wd, w) in enumerate(((hp(0, 0.50, 0.40), 0.50, 'Head'), (V((0, -0.22, 6.02)), 0.74, mix('Head', 'Chest', 0.5)), (V((0, 0.34, 5.86)), 0.95, 'Chest'), (V((0, 0.66, 5.10)), 1.0, mix('Chest', 'Veil.B', 0.5)), (V((0, 0.86, 4.20)), 1.05, 'Veil.B'))):
    row = []
    for k in range(6):
        x = (k / 2.5 - 1)
        z = p.z - 0.24 * x * x * (r > 0) - ((0.0, 0.35, 0.1, 0.45, 0.05, 0.3)[k] if r == 4 else 0)
        row.append(pt((x * wd, p.y - 0.18 * x * x * (r > 1), z), w))
    g.append(row)
cloth(g)

# --- her crown: scalpels and a pair of scissors on a steel band --------------------------------------------------------------------
band = []
for z in (0.49, 0.61):
    band.append([pt(hp(0.525 * sin(a), 0.03 - 0.525 * cos(a), z), 'Head') for a in [2 * pi * k / 12 for k in range(12)]])
skin(band[1], band[0], FLAT['metal'])


def blade(a, h, w):
    a = math.radians(a)
    o = V((sin(a), -cos(a), 0))
    s = V((cos(a), sin(a), 0))
    at = lambda u, r, z: pt(hp(*(V((0, 0.03, 0)) + o * r + s * u + V((0, 0, z)))), 'Head')
    lean = 0.16 * h
    b = [at(-w, 0.55, 0.47), at(w, 0.55, 0.47), at(w * 0.8, 0.55 + lean * 0.55, 0.47 + h * 0.62), at(-w * 0.8, 0.55 + lean * 0.55, 0.47 + h * 0.62)]
    face(b, FLAT['metal'])
    c = [at(-w * 0.8, 0.555 + lean * 0.55, 0.47 + h * 0.60), at(w * 0.8, 0.555 + lean * 0.55, 0.47 + h * 0.60), at(w * 1.35, 0.55 + lean * 0.7, 0.47 + h * 0.74), at(w * 0.5, 0.55 + lean, 0.47 + h)]
    face(c, FLAT['steel'])
    # (a ridge down the back of it, so it isn't paper)
    d = at(0, 0.50, 0.47)
    e = at(0, 0.51 + lean * 0.55, 0.47 + h * 0.62)
    face([b[1], d, e, b[2]], FLAT['metal'])
    face([b[0], b[3], e, d], FLAT['metal'])


for a, h, w in ((-100, 0.34, 0.035), (-72, 0.52, 0.042), (-45, 0.74, 0.05), (-14, 1.0, 0.06), (50, 0.80, 0.05), (78, 0.52, 0.042), (105, 0.36, 0.035)):
    blade(a, h, w)
sa = math.radians(20)
so, ss = V((sin(sa), -cos(sa), 0)), V((cos(sa), sin(sa), 0))
sp = lambda u, z, r=0.56: hp(*(V((0, 0.03, 0)) + so * (r + (z - 0.4) * 0.12) + ss * u + V((0, 0, z))))
for s in (-1, 1):
    tube([(sp(s * 0.10, 0.50), 0.02, 'Head', 0), (sp(-s * 0.075, 1.02), 0.026, 'Head', 0)], 4, FLAT['steel'])
    c = (-s * 0.115, 1.14)
    loop = [(c[0] + 0.095 * cos(2 * pi * k / 6), c[1] + 0.095 * sin(2 * pi * k / 6)) for k in range(6)]
    for k in range(6):
        (x0, z0), (x1, z1) = loop[k], loop[(k + 1) % 6]
        f = lambda x, z, t: (c[0] + (x - c[0]) * t, c[1] + (z - c[1]) * t)
        face([pt(sp(*f(x0, z0, 1.2)), 'Head'), pt(sp(*f(x1, z1, 1.2)), 'Head'), pt(sp(*f(x1, z1, 0.75)), 'Head'), pt(sp(*f(x0, z0, 0.75)), 'Head')], FLAT['steel'])

# --- wired into the building: out of her back, up, over and down to the floor behind her -------------------------------------------------
for k, (x, z0, fx, fy) in enumerate(((-0.34, 5.86, -1.3, 3.1), (0.42, 5.78, 0.9, 3.4), (0.05, 5.42, 0.1, 3.0))):
    P0 = V((x, 0.28 + 0.08 * k, z0))
    up = V((x * 1.4, 0.75, 1)).normalized() if k < 2 else V((0, 1, 0.5)).normalized()
    tube([(P0, 0.14, 'Chest', 0), (P0 + up * 0.22, 0.14, 'Chest', 0)], 7, FLAT['steel'], FLAT['metal'])
    way = [P0 + up * 0.2, P0 + up * 0.52 + V((0, 0.05, 0.05)), P0 + up * 0.62 + V((x * 0.6, 0.40, -0.06)), V((x * 2.9, 1.40, 4.5)), V((x * 3.4, 1.80, 2.7)), V((fx * 0.8, 2.0, 1.1)), V((fx, 2.4, 0.22)), V((fx * 1.1, fy, 0.11)), V((fx * 1.5, fy + 0.9, 0.11))]
    ch = (1, 1, 1, 0.8, 0.5, 0.2, 0, 0, 0)
    tube([(p, 0.082, mix('Cables', 'Chest', c), 0) for p, c in zip(way, ch)], 5, FLAT['tube'], FLAT['tube'])

# --- the bouquet, in her little left hand ----------------------------------------------------------------------------------------------
c, b = J['sl2'], J['sl1']
d = (c - b).normalized()
fw = V((-0.25, -1, 0.35)).normalized()
G = c + d * 0.20 + V((-0.10, 0, 0))
J['bouquet'], J['bouquetd'] = G, fw
for k in range(5):
    e = V((sin(k * 1.9), 0.2 * cos(k * 2.3), cos(k * 1.9))) * 0.05
    tube([(G - fw * 0.32 + e * 1.6, 0.02, 'Bouquet', 0), (G + fw * 0.30 + e * 1.2, 0.02, 'Bouquet', 0)], 3, FLAT['leaf'])
for k in range(8):
    a = k * 2.4
    r = 0.05 + 0.20 * math.sqrt(k / 8)
    o1 = fw.cross(V((0, 0, 1))).normalized()
    o2 = fw.cross(o1)
    p = G + fw * (0.42 - 0.10 * (r / 0.25)) + (o1 * cos(a) + o2 * sin(a)) * r
    s = 0.095
    if k % 4 == 3:
        tube([(p - fw * 0.1, 0.02, 'Bouquet', 0), (p + fw * 0.02 + (o1 * cos(a) + o2 * sin(a)) * 0.10, 0.07, 'Bouquet', 0), (p + (o1 * cos(a) + o2 * sin(a)) * 0.22, 0.004, 'Bouquet', 0)], 3, FLAT['leaf'])
    else:
        tube([(p - fw * 0.11, 0.03, 'Bouquet', 0), (p, s, 'Bouquet', 0), (p + fw * 0.09, s * 0.7, 'Bouquet', 0)], 5, FLAT['bud'], FLAT['rust'])

# ================= into Blender ========================================================================================
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 24
arm_ = bpy.data.armatures.new('Bride.rig')
rig = bpy.data.objects.new('Bride', arm_)
sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')


def bone(n, h, t, parent=None):
    b = arm_.edit_bones.new(n)
    b.head, b.tail = V(h), V(t)
    b.roll = 0
    if parent:
        b.parent = arm_.edit_bones[parent]


bone('Root', (0, 0, 0), (0, 0, 0.5))
bone('Cables', (0, 2.6, 0), (0, 2.6, 0.5))  # (its own root: the far ends stay on the floor, whatever she does)
bone('Hips', (0, 0.12, 3.1), (0, 0.12, 3.5), 'Root')
bone('Spine', (0, 0.10, 3.55), (0, 0.02, 4.05), 'Hips')
bone('Chest', (0, 0.02, 4.1), (0, -0.15, 5.3), 'Spine')
bone('Neck', (0, -0.42, 5.46), (0, -0.75, 5.44), 'Chest')
bone('Head', hp(0, 0.10, -0.20), hp(0, 0.05, 0.6), 'Neck')
bone('Jaw', hp(0, 0.05, -0.25), hp(0, -0.38, -0.55), 'Head')
bone('LipTop', hp(0, -0.36, -0.31), hp(0, -0.46, -0.31), 'Head')
# (down her throat, and out of it: what she eats goes in along this. js/church.js)
bone('Mouth', hp(0, 0.02, -0.40), hp(0, -0.40, -0.56), 'Head')
for n, u in (('.L', 4 - CORNER), ('.R', CORNER)):
    q = hp(*on_face(u, mouth_z(1))[0])
    bone('Corner' + n, q, q + V((0, -0.1, 0)), 'Head')
bone('Veil.L', hp(0.50, -0.05, 0.0), hp(0.70, -0.1, -1.2), 'Head')
bone('Veil.R', hp(-0.50, -0.05, 0.0), hp(-0.70, -0.1, -1.2), 'Head')
bone('Veil.B', (0, 0.62, 5.4), (0, 0.86, 4.2), 'Chest')
bone('Hem', (0, 0.4, 1.4), (0, 0.4, 0.9), 'Hips')
bone('Train', (0, 0.9, 2.0), (0, 2.2, 0.2), 'Hips')
for s, n in ((1, 'Door.L'), (-1, 'Door.R')):
    p = on_body(s * 61, 4.1, 1.03)
    bone(n, p, on_body(s * 61, 5.1, 1.03), 'Chest')
bone('HeartSocket', (0, on_body(0, 4.62).y + 0.36, 4.58), (0, on_body(0, 4.62).y + 0.36, 4.88), 'Chest')
for n in ('.L', '.R'):
    bone('Thigh' + n, J['hip' + n], J['knee' + n], 'Hips')
    bone('Shin' + n, J['knee' + n], J['ank' + n], 'Thigh' + n)
    bone('Foot' + n, J['ank' + n], J['ank' + n] + V((0, -0.8, -0.28)), 'Shin' + n)
for k, n in NAMES.items():
    a, b, c = J[k + '0'], J[k + '1'], J[k + '2']
    bone('UpperArm' + n, a, b, 'Chest')
    bone('Forearm' + n, b, c, 'UpperArm' + n)
    bone('Hand' + n, c, J[k + 'K'], 'Forearm' + n)
    if k in ('big', 'long'):
        bone('FingersA' + n, J[k + 'K'], J[k + 'M'], 'Hand' + n)
        bone('FingersB' + n, J[k + 'M'], J[k + 'E'], 'FingersA' + n)
        bone('Thumb' + n, J[k + 'T'], J[k + 'T'] + (J[k + 'M'] - J[k + 'K']).normalized() * 0.4, 'Hand' + n)
bone('RingA.R', J['ringK'], J['ringM'], 'Hand.R')
bone('RingB.R', J['ringM'], J['ringE'], 'RingA.R')
bone('RingTip', J['ringE'], J['ringE'] + (J['ringE'] - J['ringM']).normalized() * 0.2, 'RingB.R')
bone('RingSocket', J['ring'], J['ring'] + J['ringd'] * 0.25, 'RingA.R')  # (the finger goes through it along its length)
bone('Bouquet', J['bouquet'], J['bouquet'] + J['bouquetd'] * 0.3, 'Hand2.L')
bpy.ops.object.mode_set(mode='OBJECT')

me = bpy.data.meshes.new('Bride.mesh')
me.from_pydata(pts, [], faces)
lay = me.uv_layers.new(name='UV')
i = 0
for u in uvs:
    for q in u:
        lay.data[i].uv = q
        i += 1
for k, g in enumerate(glows):
    me.polygons[k].material_index = int(g)
bm = bmesh.new()
bm.from_mesh(me)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(me)
bm.free()
ob = bpy.data.objects.new('Bride.body', me)
sc.collection.objects.link(ob)
for k, w in enumerate(wts):
    t = sum(w.values())
    for n, v in sorted(w.items(), key=lambda q: -q[1])[:4]:
        if v > 0:
            (ob.vertex_groups.get(n) or ob.vertex_groups.new(name=n)).add([k], v / t, 'REPLACE')
ob.parent = rig
ob.modifiers.new('rig', 'ARMATURE').object = rig
img = bpy.data.images.load(os.path.join(HERE, 'Bride.png'))
img.pack()
for name, glow in (('Bride', False), ('Bride.glow', True)):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = img
    tex.interpolation = 'Closest'
    nt.links.new(tex.outputs['Color'], bs.inputs['Base Color'])
    if glow:
        nt.links.new(tex.outputs['Color'], bs.inputs['Emission Color'])
        bs.inputs['Emission Strength'].default_value = 1
    bs.inputs['Roughness'].default_value = 1
    bs.inputs['Metallic'].default_value = 0
    mat.use_backface_culling = False
    me.materials.append(mat)
print('TRIS', sum(len(f) - 2 for f in faces), 'BONES', len(arm_.bones), 'HEIGHT', round(max(p.z for p in pts), 2), 'LOW', round(min(p.z for p in pts), 2))

# ================= posing ================================================================================================
P = rig.pose.bones
rest = {b.name: b.matrix_local.copy() for b in arm_.bones}
for b in P:
    b.rotation_mode = 'QUATERNION'
upd = lambda: bpy.context.view_layer.update()
T = 2 * pi
soft = lambda t: t * t * (3 - 2 * t)
between = lambda t, a, b: soft(max(0.0, min(1.0, (t - a) / (b - a))))


def turn(n, x=0, y=0, z=0):
    """Turn a bone from its rest pose, in degrees about HER axes: x nods it forwards (+), y leans it to her left (+), z turns it to her left (+)."""
    R = Matrix.Rotation(math.radians(z), 3, 'Z') @ Matrix.Rotation(math.radians(y), 3, 'Y') @ Matrix.Rotation(math.radians(x), 3, 'X')
    m = rest[n].to_3x3()
    P[n].rotation_quaternion = (m.inverted() @ R @ m).to_quaternion()


def point(n, to, up=None):
    """Point a bone at a place. up: which way its palm side (-Z of the hand's rest) should face, if it matters."""
    upd()
    b = P[n]
    m = b.matrix.copy()
    d = (V(to) - m.translation).normalized()
    q = (m.to_3x3() @ V((0, 1, 0))).rotation_difference(d) @ m.to_quaternion()
    if up is not None:
        # (roll it about its own length till the palm faces that way)
        palm = q @ (rest[n].to_quaternion().inverted() @ PALM[n])
        want = V(up) - V(up).dot(d) * d
        palm = palm - palm.dot(d) * d
        if want.length > 1e-3 and palm.length > 1e-3:
            a = palm.angle(want)
            q = Quaternion(d, a if palm.cross(want).dot(d) > 0 else -a) @ q
    b.matrix = Matrix.LocRotScale(m.translation, q, V((1, 1, 1)))
    upd()


PALM = {}
for k, n in NAMES.items():
    d = (J[k + '2'] - J[k + '1']).normalized()
    p = V({'big': (0.35, 0.6, 0), 'long': (-0.35, 0.6, 0), 'sl': (-1, 0.2, 0), 'sr': (1, 0.2, 0)}[k])
    PALM['Hand' + n] = (p - p.dot(d) * d).normalized()


def two(u, f, to, bend):
    P[u].rotation_quaternion = P[f].rotation_quaternion = (1, 0, 0, 0)
    upd()
    a = P[u].matrix.translation.copy()
    l1, l2 = arm_.bones[u].length, arm_.bones[f].length
    d = V(to) - a
    want = d.length
    L = min(want, (l1 + l2) * 0.995)
    d.normalize()
    k = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    s = V(bend) - V(bend).dot(d) * d
    s.normalize()
    point(u, a + d * k + s * math.sqrt(max(0, l1 * l1 - k * k)))
    point(f, a + d * L)
    return want - L


missed = {}


def reach(n, to, bend, along=None, palm=None, must=False):
    """A hand to a place (its wrist), its elbow towards `bend`, its fingers pointing `along`, its palm facing `palm`."""
    m = two('UpperArm' + n, 'Forearm' + n, to, bend)
    if must and m > 0.02:
        missed[clip_now] = max(missed.get(clip_now, 0), m)
    h = 'Hand' + n
    P[h].rotation_quaternion = (1, 0, 0, 0)
    upd()
    if along is not None:
        point(h, P[h].matrix.translation + V(along).normalized(), palm)


def fingers(n, a, b, th=0, ring=None):
    """Curl a hand: its knuckles, its finger ends and its thumb, in degrees (+ closes it). ring: her ring finger's own two."""
    d = (rest['Hand' + n].to_3x3() @ V((0, 1, 0))).normalized()
    ax = d.cross(PALM['Hand' + n]).normalized()
    for bn, deg in (('FingersA' + n, a), ('FingersB' + n, b), ('Thumb' + n, th), *zip(('RingA.R', 'RingB.R') if n == '.R' else (), ring or (a, b))):
        m = rest[bn].to_3x3()
        P[bn].rotation_quaternion = (m.inverted() @ Matrix.Rotation(math.radians(deg), 3, ax) @ m).to_quaternion()


def leg(n, to, fwd=(0, -1, 0), pitch=0):
    two('Thigh' + n, 'Shin' + n, to, fwd)
    b = P['Foot' + n]
    b.rotation_quaternion = (1, 0, 0, 0)
    upd()
    R = Matrix.Rotation(math.radians(pitch), 3, 'X') @ rest['Foot' + n].to_3x3()
    b.matrix = Matrix.LocRotScale(b.matrix.translation, R.to_quaternion(), V((1, 1, 1)))
    upd()


def at(n, local):
    upd()
    return P[n].matrix @ rest[n].inverted() @ V(local)


def hips(x=0, y=0, z=0):
    P['Hips'].location = rest['Hips'].to_3x3().inverted() @ V((x, y, z))


def doors(k):
    """Her chest: 0 shut, 1 wide open."""
    turn('Door.L', z=118 * k, y=-12 * k)
    turn('Door.R', z=-118 * k, y=12 * k)


def sway(t, k=1.0):
    turn('Veil.L', x=4 * k * sin(t), y=-3 * k * sin(t + 1))
    turn('Veil.R', x=4 * k * sin(t + 0.8), y=3 * k * sin(t + 2))
    turn('Veil.B', x=5 * k * sin(t + 1.5))
    turn('Train', z=3 * k * sin(t))


def clear():
    for b in P:
        b.location = (0, 0, 0)
        b.rotation_quaternion = (1, 0, 0, 0)
        b.scale = (1, 1, 1)
    upd()


clip_now = ''
HEM = {n: [k for k, w in enumerate(wts) if w.get(n, 0) > 0.3] for n in ('Train', 'Hem')}


def settle():
    """Her dress lies on the floor, it doesn't go through it."""
    for n, ks in HEM.items():
        upd()
        M_ = {b.name: b.matrix @ rest[b.name].inverted() for b in P}
        up = 0
        for k in ks:
            w = {q: v for q, v in wts[k].items() if v > 0}
            t = sum(w.values())
            z = sum(v * (M_[q] @ pts[k]).z for q, v in w.items()) / t
            up = max(up, (0.03 - z) / (w[n] / t))
        if up > 0:
            m = P[n].matrix.copy()
            m.translation.z += up
            P[n].matrix = m
            upd()


STRETCH = [0.0]  # how far her cheeks have stretched, to get something in


def clip(name, length, step, pose):
    global clip_now
    clip_now = name
    act = bpy.data.actions.new(name)
    rig.animation_data_create()
    rig.animation_data.action = act
    frames = sorted(set(list(range(0, length + 1, step)) + [length]))
    was = {}
    for f in frames:
        clear()
        STRETCH[0] = 0.0
        pose(f / length)
        # (however far it's open, her top lip comes up off her teeth)
        upd()
        gone = [P[n].matrix @ rest[n].inverted() for n in ('Head', 'Jaw')]
        for n, s in (('Corner.L', 1), ('Corner.R', -1)):
            c = rest[n].translation
            to = (gone[0] @ c) * 0.45 + (gone[1] @ c) * 0.55 + gone[0].to_3x3() @ V((s * 0.20, 0.10, 0)) * STRETCH[0]
            P[n].matrix = Matrix.LocRotScale(to, (gone[0].to_3x3() @ rest[n].to_3x3()).to_quaternion(), V((1, 1, 1)))
        gape = min(1.3, 2 * math.acos(min(1.0, abs(P['Jaw'].rotation_quaternion.normalized().w))) / 0.9)
        P['LipTop'].location = rest['LipTop'].to_3x3().inverted() @ V((0, -0.02 * gape, 0.075 * gape + 0.05 * STRETCH[0]))
        settle()
        for b in P:
            if b.name in ('RingSocket', 'HeartSocket'):
                continue
            q = b.rotation_quaternion.copy()
            if b.name in was and was[b.name].dot(q) < 0:
                q.negate()
            b.rotation_quaternion = was[b.name] = q
            b.keyframe_insert('rotation_quaternion', frame=f)
            if b.name in ('Hips', 'Root', 'Train', 'Hem', 'LipTop', 'Corner.L', 'Corner.R'):
                b.keyframe_insert('location', frame=f)
    act.use_fake_user = True


# --- how she stands: everything else starts from here, or blends back to it -------------------------------------------------------
FOOT = {'.R': V((-0.80, -0.55, 0.36)), '.L': V((0.66, 0.30, 0.36))}


def stand(t=0.0, k=1.0, feet=True, big=True, long=True, small=True):
    b = sin(T * t) * k
    hips(z=-0.16 + 0.03 * b, y=0.05, x=0.05 * sin(T * t + 0.7) * k)
    turn('Spine', x=5 + 1.2 * b, z=-3)
    turn('Chest', x=4 + 2.0 * b, y=2, z=-4)
    turn('Neck', x=2)
    turn('Head', x=-9 + 2 * sin(T * t + 0.5) * k, y=6, z=-10 + 5 * sin(T * t - 0.6) * k)
    sway(T * t, k)
    if feet:
        for n in FOOT:
            leg(n, FOOT[n])
    if big:
        reach('.R', V((-2.15 + 0.08 * b, -2.05, 3.25 + 0.14 * sin(T * t + 0.9) * k)), (-1, 0.5, -0.1), (-0.25, -1, -0.55), (0.1, 0.3, -1))
        fingers('.R', 14 + 8 * b, 22 + 8 * b, 5)
    if long:
        reach('.L', V((2.45, -0.75 + 0.10 * b, 2.75 + 0.08 * b)), (1, 0.6, 0.3), (0.1, -0.35, -1), (-0.5, 0.6, 0))
        fingers('.L', 12 + 10 * sin(T * t + 1.6) * k, 20 + 8 * b, 4)
    if small:
        reach('2.L', at('Chest', (0.72, -1.02, 3.86)), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
        reach('2.R', at('Chest', (-1.02, -0.85, 3.45 + 0.05 * b)), (-1, 0.4, -0.5), (0.35, -0.7, -0.6), (0.4, 0.3, -0.8))


def lerp_pose(pose_a, pose_b, k):
    """Halfway (k) between two poses, bone by bone."""
    clear()
    pose_a()
    upd()
    A_ = {b.name: (b.location.copy(), b.rotation_quaternion.copy()) for b in P}
    clear()
    pose_b()
    upd()
    for b in P:
        l, q = A_[b.name]
        r = b.rotation_quaternion.copy()
        if q.dot(r) < 0:
            r.negate()
        b.rotation_quaternion = q.slerp(r, k)
        b.location = l.lerp(b.location, k)
    upd()


def plant(n):
    """The feet put back on the floor, after a blend."""
    for f in FOOT:
        leg(f, FOOT[f])


def Idle(t):
    stand(t)


def Walk(t):
    # a heavy lurch: the right leg steps, the left one drags. One stride is 2.6 m
    hips(z=-0.24 + 0.10 * sin(2 * T * t + 0.6), x=-0.16 * sin(T * t), y=0.05)
    turn('Hips', z=7 * sin(T * t), y=3 * sin(T * t))
    turn('Spine', x=9 + 2 * sin(2 * T * t), z=-5 * sin(T * t))
    turn('Chest', x=7 + 2 * sin(2 * T * t + 0.5), z=-9 * sin(T * t), y=3 * sin(T * t))
    turn('Neck', x=2)
    turn('Head', x=-6 - 3 * sin(2 * T * t), y=5 + 3 * sin(T * t), z=-4 + 6 * sin(T * t))
    sway(T * t, 2.0)
    for n, ph, lift in (('.R', 0.0, 0.42), ('.L', 0.5, 0.16)):
        u = (t + ph) % 1
        if u < 0.6:  # (on the floor, going back under her at one speed)
            y, z, pitch = -0.78 + 1.56 * u / 0.6, 0.36, 0
        else:
            v = (u - 0.6) / 0.4
            y, z, pitch = 0.78 - 1.56 * soft(v), 0.36 + lift * sin(pi * v), 18 * sin(pi * v)
        leg(n, V((FOOT[n].x, y + 0.05, z)), pitch=pitch)
    w = sin(T * t)
    reach('.R', V((-2.15, -1.55 + 0.75 * w, 2.75 + 0.35 * abs(w))), (-1, 0.5, 0), (-0.1, -0.9, -0.7), (0.1, 0.5, -1))
    fingers('.R', 14, 24, 5)
    reach('.L', V((2.35, -0.65 - 0.70 * w, 2.75)), (1, 0.6, 0.3), (0.1, -0.5, -1), (-0.5, 0.6, 0))
    fingers('.L', 14, 22, 5)
    reach('2.L', at('Chest', (0.72, -1.02, 3.86)), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
    reach('2.R', at('Chest', (-1.02, -0.85, 3.45 + 0.1 * w)), (-1, 0.4, -0.5), (0.35, -0.7, -0.6), (0.4, 0.3, -0.8))


TABLE = V((-1.55, -3.05, 1.34))  # her wrist, with her palm flat on a table 1.1 m high


def slammed(t=0.0, tug=0.0):
    """Down over the table with her ring hand flat on it."""
    s = sin(T * t)
    hips(z=-0.95 + 0.10 * tug * s, y=-0.10 + 0.22 * tug * (0.5 + 0.5 * s))
    turn('Hips', z=6)
    turn('Spine', x=26 - 5 * tug * s, y=4)
    turn('Chest', x=24 - 9 * tug * s, y=9, z=8 + 6 * tug * s)
    turn('Neck', x=-10)
    turn('Head', x=-24 + 5 * tug * s, z=-8 + 10 * tug * sin(T * t * 2), y=6)
    turn('Jaw', x=12 * tug * max(0, s))
    sway(T * t, 1 + 2 * tug)
    for n in FOOT:
        leg(n, FOOT[n])
    reach('.R', TABLE, (-1, 0.6, 0.5), (0.0, -1, 0.0), (0, 0, -1), must=True)
    fingers('.R', -18, -10 + 12 * tug * max(0, sin(T * t * 2)), -8)
    reach('.L', V((2.2, -1.9 + 0.3 * tug * s, 1.9 + 0.2 * tug * s)), (1, 0.4, 0.6), (0, -0.8, -0.8), (-0.4, 0.3, -0.8))
    fingers('.L', 20, 30, 10)
    reach('2.L', at('Chest', (0.72, -1.02, 3.86)), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
    # (the little one's pulling at the big one's wrist)
    reach('2.R', at('Chest', (-1.2, -1.15, 3.9 + 0.1 * tug * s)), (-1, 0.4, -0.4), (-0.3, -1, 0), (0, 0, -1))


def Stuck(t):
    slammed(t * 2, 1.0)


def raised():
    stand()
    turn('Spine', x=-6, z=4)
    turn('Chest', x=-14, y=-6, z=12)
    turn('Head', x=6, z=-14)
    reach('.R', V((-1.75, -0.95, 7.0)), (-1, 0.6, 0.2), (0.1, -0.5, 1), (0, -1, 0))
    fingers('.R', -14, -6, -14)


def RingSlam(t):
    # up (to 0.45), down on the table at 0.58 (frame 21), and it's stuck there: goes straight into Stuck
    if t < 0.42:
        lerp_pose(stand, raised, between(t, 0, 0.36))
    elif t < 0.58:
        k = ((t - 0.42) / 0.16) ** 2
        lerp_pose(raised, slammed, k)
    else:
        slammed()
        j = (1 - (t - 0.58) / 0.42) ** 2 * sin((t - 0.58) * 40)
        P['Chest'].rotation_quaternion = P['Chest'].rotation_quaternion @ Quaternion((1, 0, 0), 0.10 * j)
        reach('.R', TABLE, (-1, 0.6, 0.5), (0.0, -1, 0.0), (0, 0, -1))
    plant(0)


def Sweep(t):
    # all four arms, low, from her right to her left. It hits from 0.40 to 0.62 (frames 16 to 25)
    wind = between(t, 0.0, 0.34) * (1 - between(t, 0.38, 0.62))
    thru = between(t, 0.36, 0.62) * (1 - between(t, 0.72, 1.0))
    g = wind + thru
    a = -1.0 * wind + 1.0 * thru  # -1: wound up to her right, 1: all the way round to her left
    stand(0, feet=False, big=False, long=False, small=False)
    hips(z=-0.16 - 0.5 * g, y=0.05)
    turn('Hips', z=16 * a)
    turn('Spine', x=5 + 16 * g, z=22 * a)
    turn('Chest', x=4 + 14 * g, z=30 * a, y=-6 * a)
    turn('Head', x=-3 - 16 * g, y=5 * (1 - g), z=-10 * (1 - g) - 30 * a * 0.6)
    turn('Jaw', x=16 * thru)
    sway(T * t, 1 + 4 * thru)
    for n in FOOT:
        leg(n, FOOT[n])

    def swing(n, side, r, z, ang0, home, bend, palm):
        ang = math.radians(ang0 + 78 * a)
        p = V((sin(ang) * r, -cos(ang) * r, z))
        out = V((sin(ang), -cos(ang), -0.25))
        q = V(home).lerp(p, min(1, g))
        reach(n, q, bend, V(side).lerp(out, min(1, g)), palm)
    swing('.R', (-0.25, -1, -0.55), 3.1, 1.5, -12, (-2.15, -2.05, 3.25), (-1, 0.5, 0.4), (1, 0, -0.2))
    fingers('.R', 14 - 16 * g, 22 - 10 * g, 5)
    swing('.L', (0.1, -0.35, -1), 3.0, 2.1, 22, (2.45, -0.75, 2.75), (1, 0.6, 0.5), (1, 0, -0.2))
    fingers('.L', 12 - 10 * g, 20 - 8 * g, 4)
    cl = at('Chest', (0.72, -1.02, 3.86))
    reach('2.L', cl.lerp(at('Chest', (1.2, -1.5, 3.9)), g), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
    reach('2.R', at('Chest', (-1.02, -0.85, 3.45)).lerp(at('Chest', (-1.3, -1.7, 4.0)), g), (-1, 0.4, -0.5), (0.35, -0.7, -0.6), (0.4, 0.3, -0.8))


def kneel(t=0.0, k=1.0):
    """The concept's second picture: down on a knee, on her big hand, with her chest open."""
    b = sin(T * t) * k
    hips(z=-1.66 + 0.04 * b, y=0.05)
    turn('Spine', x=-4 + 1.5 * b)
    turn('Chest', x=-9 + 3 * b, y=4, z=5)
    turn('Neck', x=-14, z=-8)
    turn('Head', x=-8 + 4 * sin(T * t + 0.6) * k, y=16, z=-20 + 3 * b)
    turn('Jaw', x=6 + 4 * b)
    sway(T * t, k)
    turn('Veil.L', y=-34 + 2 * b, x=-10)  # (out of the way of her heart)
    turn('Veil.R', y=16)
    doors(1.0 + 0.04 * b)
    leg('.R', V((-0.80, -0.95, 0.36)))
    two('Thigh.L', 'Shin.L', V((0.72, 1.25, 0.60)), (0, -1, -0.8))
    turn('Foot.L', x=38)
    reach('.R', V((-1.85, -0.85, 0.44)), (-1, 0.5, 0.2), (-0.1, -1, 0.0), (0, 0, -1), must=True)
    fingers('.R', -17, -8, -10)
    reach('.L', V((2.35, -0.55, 1.35 + 0.08 * b)), (1, 0.6, 0.5), (0.1, -0.4, -1), (-0.5, 0.6, 0))
    fingers('.L', 14 + 5 * b, 24, 6)
    reach('2.L', at('Chest', (1.25, -0.75, 3.35)), (1, 0.3, -0.2), (-0.1, -0.5, -1), (-0.6, 0.5, 0))
    reach('2.R', at('Chest', (-1.2, -0.75, 3.35)), (-1, 0.4, -0.2), (0.1, -0.5, -1), (0.6, 0.5, 0))


def Open(t):
    kneel(t)


def Hit(t):
    k = (between(t, 0, 0.18)) * (1 - between(t, 0.3, 1.0))
    stand(0, big=False, long=False, feet=False)
    hips(z=-0.16 - 0.12 * k, y=0.05 + 0.28 * k)
    turn('Spine', x=5 - 14 * k, z=-3 + 8 * k)
    turn('Chest', x=4 - 18 * k, y=2 - 6 * k, z=-4 + 14 * k)
    turn('Head', x=-3 - 16 * k, y=5 + 12 * k, z=-10 + 24 * k)
    turn('Jaw', x=20 * k)
    sway(k * 3, 1 + 3 * k)
    plant(0)
    h = V((-2.15, -2.05, 3.25)) + V((-0.25, 0.7, 1.0)) * k
    reach('.R', V(h), (-1, 0.5, -0.1), (-0.25, -1, -0.55 + 1.0 * k), (0.1, 0.3, -1))
    fingers('.R', 14 - 26 * k, 22 - 20 * k, 5)
    reach('.L', V((2.45, -0.75, 2.75)) + V((0.35, -0.3, 0.9)) * k, (1, 0.6, 0.3), (0.1 + 0.6 * k, -0.35, -1 + 0.9 * k), (-0.5, 0.6, 0))
    fingers('.L', 12 - 20 * k, 20 - 16 * k, 4)


def on_slab():
    """On her back, her middle over the origin, on a slab 1.1 m high."""
    m = rest['Root'].to_3x3()
    P['Root'].rotation_quaternion = (m.inverted() @ Matrix.Rotation(math.radians(-86), 3, 'X') @ m).to_quaternion()
    P['Root'].location = m.inverted() @ V((0, -3.6, 2.05))
    turn('Spine', x=-3)
    turn('Chest', x=-6)
    turn('Neck', x=6)
    turn('Train', x=-62)
    turn('Veil.B', x=-12)
    turn('Head', x=-8, z=0)
    for n in ('.L', '.R'):
        turn('Thigh' + n, x=-14)
        turn('Shin' + n, x=18)
        turn('Foot' + n, x=40)
    upd()
    m = P['Root'].matrix @ rest['Root'].inverted()
    g = lambda p: m @ V(p)
    d = lambda p: m.to_3x3() @ V(p)
    reach('.R', g((-1.75, -0.1, 2.05)), d((-1, 0, 0)), d((0, 0, -1)), d((0.5, 0.6, 0)))
    fingers('.R', 8, 12, 4)
    reach('.L', g((1.75, -0.05, 2.4)), d((1, 0, 0)), d((0, 0, -1)), d((-0.5, 0.6, 0)))
    fingers('.L', 8, 12, 4)
    # (her flowers on her chest)
    reach('2.L', g((0.30, -1.05, 4.0)), d((1, 0, -0.5)), d((-1, -0.1, 0.3)), d((0, 1, 0)))
    reach('2.R', g((-0.35, -1.0, 3.85)), d((-1, 0, -0.5)), d((1, -0.1, 0.2)), d((0, 1, 0)))


def sat():
    """Sat up on the edge of it."""
    hips(z=-1.55, y=0.55)
    turn('Train', x=-30)
    turn('Spine', x=16)
    turn('Chest', x=12)
    turn('Head', x=16, y=4)
    for n in FOOT:
        leg(n, V((FOOT[n].x, -0.75, 0.40)))
    reach('.R', V((-1.75, -0.35, 1.45)), (-1, 0.8, 0.3), (-0.2, -1, -0.1), (0, 0, -1))
    fingers('.R', -4, 10, 0)
    reach('.L', V((1.75, -0.2, 1.4)), (1, 0.8, 0.3), (0.2, -1, -0.1), (0, 0, -1))
    fingers('.L', -4, 10, 0)
    reach('2.L', at('Chest', (0.72, -1.02, 3.86)), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
    reach('2.R', at('Chest', (-1.02, -0.85, 3.45)), (-1, 0.4, -0.5), (0.35, -0.7, -0.6), (0.4, 0.3, -0.8))


def SitUp(t):
    # flat out; a jolt (0.1); up she sits (0.2 to 0.45), and stops, and looks up; then onto her feet (0.65 to 1)
    if t < 0.5:
        k = between(t, 0.18, 0.45)
        lerp_pose(on_slab, sat, k)
        j = between(t, 0.06, 0.09) * (1 - between(t, 0.10, 0.17))
        P['Chest'].rotation_quaternion = P['Chest'].rotation_quaternion @ Quaternion((1, 0, 0), -0.25 * j)
    else:
        lerp_pose(sat, stand, between(t, 0.66, 0.97))
        up = between(t, 0.50, 0.60) * (1 - between(t, 0.72, 0.9))
        P['Head'].rotation_quaternion = P['Head'].rotation_quaternion @ Quaternion((1, 0, 0), -0.45 * up)
        if t > 0.66:
            for n in FOOT:
                leg(n, V((FOOT[n].x, -0.75, 0.40)).lerp(FOOT[n], between(t, 0.66, 0.97)))


def face_down():
    m = rest['Root'].to_3x3()
    P['Root'].rotation_quaternion = (m.inverted() @ Matrix.Rotation(math.radians(84), 3, 'X') @ m).to_quaternion()
    P['Root'].location = m.inverted() @ V((0, 1.2, 1.3))
    turn('Spine', x=-6)
    turn('Chest', x=-8)
    turn('Neck', x=-14)
    turn('Train', x=-40)
    turn('Head', x=-20, z=38)
    turn('Thigh.L', x=8, y=-5)
    turn('Thigh.R', x=-4, y=6)
    turn('Shin.L', x=14)
    turn('Shin.R', x=6)
    turn('Foot.L', x=88)
    turn('Foot.R', x=88)
    turn('Veil.L', x=60)
    turn('Veil.R', x=70)
    doors(0.45)
    upd()
    m = P['Root'].matrix @ rest['Root'].inverted()
    reach('.R', V((-2.2, -5.6, 0.45)), (-1, 0.3, 0.6), (0.1, -1, -0.05), (0, 0, -1))
    fingers('.R', -17, -8, -10)
    reach('.L', V((2.5, -3.6, 0.35)), (1, 0.3, 0.6), (0.3, -1, -0.1), (0, 0, -1))
    fingers('.L', -17, -8, -8)
    reach('2.L', V((1.6, -3.1, 0.35)), (1, 0.3, 0.6), (0.3, -1, 0), (0, 0, -1))
    reach('2.R', V((-1.5, -3.0, 0.35)), (-1, 0.3, 0.6), (-0.3, -1, 0), (0, 0, -1))


def Death(t):
    # from her knees: up, a hand to where her heart was, and then flat on her front (she lands at 0.72, frame 52)
    if t < 0.45:
        k = between(t, 0.05, 0.35)

        def up():
            kneel(0)
            hips(z=-1.35, y=0.0)
            turn('Veil.L', y=-34)
            turn('Spine', x=-6)
            turn('Chest', x=-10)
            turn('Head', x=22, y=8, z=0)
            leg('.R', V((-0.80, -0.95, 0.36)))
            two('Thigh.L', 'Shin.L', V((0.72, 1.25, 0.60)), (0, -1, -0.8))
            reach('.R', at('Chest', (-0.75, -1.65, 4.3)), (-1, 0.2, -0.6), (0.9, 0.35, 0.2), (0.1, 1, 0))
            fingers('.R', 20, 30, 10)
            reach('.L', V((2.6, -0.8, 3.0)), (1, 0.6, 0.3), (0.6, -0.6, -0.2), (0, 0, -1))
        Death.up = up
        lerp_pose(lambda: kneel(0), up, k)
        P['Head'].rotation_quaternion = P['Head'].rotation_quaternion @ Quaternion((0, 1, 0), 0.08 * sin(t * 40) * k)
    else:
        k = min(1, max(0, (t - 0.45) / 0.27)) ** 2.2
        lerp_pose(Death.up, face_down, k)
        if t > 0.72:
            b = (1 - (t - 0.72) / 0.28) ** 2 * abs(sin((t - 0.72) * 24)) * 0.12
            P['Root'].location = P['Root'].location + rest['Root'].to_3x3().inverted() @ V((0, 0, b))


# --- the wedding, and the fight (js/bridecut.js, js/bride.js) -------------------------------------------------------------------------
def small_arms(k=0.0):
    reach('2.L', at('Chest', (0.72 + 0.5 * k, -1.02 - 0.4 * k, 3.86)), (1, 0.3, -0.7), (-0.75, -0.6, -0.1), (-0.3, 0.8, 0.3))
    reach('2.R', at('Chest', (-1.02 - 0.3 * k, -0.85 - 0.5 * k, 3.45 + 0.4 * k)), (-1, 0.4, -0.5), (0.35, -0.7, -0.6), (0.4, 0.3, -0.8))


def Run(t):
    # flat out, bent double, her big arm hauling at the floor. One loop is two strides, about 9 m
    w = sin(T * t)
    hips(z=-0.55 + 0.22 * abs(w), x=-0.12 * w, y=0.05)
    turn('Hips', z=14 * w, y=5 * w, x=8)
    turn('Spine', x=30 + 5 * sin(2 * T * t), z=-9 * w)
    turn('Chest', x=20 + 6 * sin(2 * T * t + 0.6), z=-16 * w, y=6 * w)
    turn('Neck', x=-12)
    turn('Head', x=-38 - 6 * sin(2 * T * t), z=8 * w, y=6 * w)
    turn('Jaw', x=26 + 8 * abs(w))
    sway(T * t, 4.0)
    turn('Veil.B', x=34 + 8 * w)
    turn('Train', x=22, z=8 * w)
    for n, ph in (('.R', 0.0), ('.L', 0.5)):
        u = (t + ph) % 1
        if u < 0.42:
            y, z, pitch = -1.5 + 3.0 * u / 0.42, 0.36, 10 * (u / 0.42)
        else:
            v = (u - 0.42) / 0.58
            y, z, pitch = 1.5 - 3.0 * soft(v), 0.36 + 1.05 * sin(pi * v), 52 * sin(pi * v)
        leg(n, V((FOOT[n].x * 0.8, y, z)), pitch=pitch)
    reach('.R', V((-1.9, -2.6 - 1.6 * w, 1.5 + 1.5 * max(0, -cos(T * t)))), (-1, 0.5, 0.4), (-0.1, -1, -0.5 + 0.5 * w), (0.1, 0.4, -1))
    fingers('.R', -8, 16, -4)
    reach('.L', V((2.1, -2.0 + 1.6 * w, 2.0 + 1.3 * max(0, cos(T * t)))), (1, 0.6, 0.4), (0.1, -1, -0.5 - 0.4 * w), (-0.4, 0.5, -0.6))
    fingers('.L', -6, 14, -4)
    small_arms(1.0)


def wide(k=1.0, shake=0.0):
    """Reared up, everything out, jaw a long way further down than it goes."""
    stand(0, big=False, long=False, small=False, feet=False)
    hips(z=-0.16 - 0.30 * k, y=0.05 + 0.10 * k)
    turn('Spine', x=5 - 12 * k + shake, z=-3)
    turn('Chest', x=4 - 20 * k + shake, y=2, z=-4 * (1 - k))
    turn('Neck', x=2 + 14 * k)
    turn('Head', x=-9 - 14 * k + 2 * shake, y=6 * (1 - k) + 2.5 * shake, z=-10 * (1 - k) + 3 * shake)
    turn('Jaw', x=54 * k + 2 * shake)
    sway(shake, 1 + 3 * k)
    for n in FOOT:
        leg(n, FOOT[n])


def Roar(t):
    k = between(t, 0.0, 0.22) * (1 - between(t, 0.84, 1.0))
    back = between(t, 0.0, 0.14) * (1 - between(t, 0.14, 0.26))
    sh = 1.6 * sin(t * 130) * between(t, 0.2, 0.3) * (1 - between(t, 0.78, 0.9))
    wide(k, sh)
    turn('Chest', x=4 - 20 * k + 16 * back + sh, z=-4 * (1 - k))
    reach('.R', V((-2.15, -2.05, 3.25)).lerp(V((-3.1, -1.5, 4.7 + 0.03 * sh)), k), (-1, 0.5, -0.1), V((-0.25, -1, -0.55)).lerp(V((-0.7, -0.7, 0.6)), k), (0.1, 0.3, -1))
    fingers('.R', 14 - 30 * k, 22 - 4 * k, 5 - 16 * k)
    reach('.L', V((2.45, -0.75, 2.75)).lerp(V((2.9, -1.4, 4.4 + 0.03 * sh)), k), (1, 0.6, 0.3), V((0.1, -0.35, -1)).lerp(V((0.7, -0.7, 0.5)), k), (-0.5, 0.6, 0))
    fingers('.L', 12 - 26 * k, 20, 4 - 12 * k)
    small_arms(k)


def way(t, *keys):
    """A place along a path of (when, place)."""
    for (a, p), (b, q) in zip(keys, keys[1:]):
        if t <= b:
            return V(p).lerp(V(q), between(t, a, b))
    return V(keys[-1][1])


# How far off her lips his middle is, s into Snatch: he's held up to them, and in goes the top half of him (js/church.js BITE is the rest)
BITE = ((2.8, 0.98), (3.45, 0.36))


def Snatch(t):
    # down for him (0.4 s in), up in front of her face (1.4), a good look (to 2.2); her head goes back and her jaw comes off its hinge, he's
    # held up to it (2.8) and pushed in (3.45), and she lets go; two gulps (4.15, 4.5), and it shuts on him (4.75). 6 s
    s = t * 6
    b = lambda a, c: between(s, a, c)
    down = b(0, 0.36) * (1 - b(0.54, 1.17))
    look = b(1.08, 1.5) * (1 - b(2.1, 2.5))
    mouth = b(2.15, 2.7) * (1 - b(4.55, 4.75))
    gulp = max(b(4.05, 4.2) * (1 - b(4.25, 4.35)), b(4.42, 4.55) * (1 - b(5.3, 5.8)))
    down_it = b(4.8, 5.0) * (1 - b(5.0, 5.3))
    stand(0, big=False, feet=False)
    hips(z=-0.16 - 0.9 * down, y=0.05 - 0.2 * down)
    turn('Spine', x=5 + 30 * down - 8 * mouth - 6 * gulp, z=-3)
    turn('Chest', x=4 + 26 * down - 10 * mouth - 8 * gulp, y=2)
    turn('Neck', x=2 - 6 * mouth + 16 * down_it)
    turn('Head', x=-9 - 10 * down + 6 * look - 30 * mouth - 12 * gulp + 10 * down_it, y=6 * (1 - max(look, mouth)) + 14 * look * sin(s * 5) * 0.4, z=-10 * (1 - max(look, mouth)))
    turn('Jaw', x=8 * look + 74 * mouth - 8 * gulp * mouth + 6 * down_it * abs(sin(s * 9)))
    STRETCH[0] = mouth
    sway(T * t, 1 + 2 * down)
    for n in FOOT:
        leg(n, FOOT[n])
    p = way(s, (0.0, (-2.15, -2.05, 3.25)), (0.36, (-0.85, -3.0, 1.25)), (0.54, (-0.85, -3.0, 1.35)), (1.44, (-1.35, -3.05, 4.55)), (2.2, (-1.35, -3.05, 4.65)))
    # to her mouth, wherever that is: his middle this far out along it, and her hand round him from the side
    upd()
    thr = P['Mouth'].matrix
    out = (thr.to_3x3() @ V((0, 1, 0))).normalized()
    lips = thr @ V((0, 0.545, 0))
    far = BITE[0][1] + (BITE[1][1] - BITE[0][1]) * b(BITE[0][0], BITE[1][0])
    across = (V((1, 0, 0)) - out * out.x).normalized()
    k = b(2.2, 2.75) * (1 - b(3.55, 3.95))
    off = b(3.55, 4.6)
    p = p.lerp(lips + out * far - across * 0.60 + V((0, 0, -0.06)), k) if s < 3.6 else (lips + out * far - across * 0.60 + V((0, 0, -0.06))).lerp(V((-2.0, -2.5, 3.6)), off).lerp(V((-2.15, -2.05, 3.25)), b(4.8, 6.0))
    grip = b(0.36, 0.5) * (1 - b(3.5, 3.7))
    up = b(0.63, 1.44) * (1 - off)
    hold = b(2.2, 2.75) * (1 - off)
    along = V((0.15, -1, -0.45)).lerp(V((0.75, -0.35, 0.25)), up).lerp(across, hold)
    palm = V((0.6, 0.0, -1)).lerp(V((0.4, 0.8, -0.2)), up).lerp(out.cross(across), hold)
    reach('.R', p, (-1, 0.5, -0.4), along, palm)
    fingers('.R', 6 + 34 * grip, 10 + 44 * grip, 30 * grip)
    small_arms(0.6 * down + 0.5 * gulp)


def Ring(t):
    # her hand out for it (0.12 to 0.5); it's on; the cords go in (0.56), and in; and then her finger, straight at you (0.74 on). 5 s
    out = between(t, 0.0, 0.14) * (1 - between(t, 0.52, 0.62))
    jolt = between(t, 0.55, 0.57) * (1 - between(t, 0.66, 0.74))
    aim = between(t, 0.68, 0.76) * (1 - between(t, 0.95, 1.0))
    sh = sin(t * 170) * (jolt * 2.2 + aim * between(t, 0.76, 0.8) * 1.4)
    wide(0.75 * jolt + 0.75 * aim, sh)
    turn('Chest', x=4 - 22 * jolt + 6 * aim + sh, z=-4 + 10 * aim, y=2)
    turn('Head', x=-9 + 20 * out - 20 * jolt - 6 * aim + sh, y=6 + 12 * out, z=-10 + 4 * out + 12 * aim)
    turn('Jaw', x=44 * jolt + 54 * aim)
    home, ring_, point_ = V((-2.15, -2.05, 3.25)), V((-1.15, -2.75, 4.35)), V((-0.95, -3.35, 4.55))
    reach('.R', home.lerp(ring_, out).lerp(point_, aim) + V((-0.5, 0.6, 0.5)) * jolt, (-1, 0.5, -0.4), V((-0.25, -1, -0.55)).lerp(V((0.35, -1, 0.12)), out).lerp(V((0.22, -1, -0.12)), aim), V((0.1, 0.3, -1)).lerp(V((0, 0, -1)), max(out, aim)))
    # (the rest of them out of the way of it)
    fingers('.R', 14 + 34 * out - 26 * jolt + 6 * aim, 22 + 30 * out - 22 * aim, 5 + 10 * out, (14 - 28 * out - 26 * jolt + 6 * aim, 22 - 44 * out - 22 * aim))
    reach('.L', V((2.45, -0.75, 2.75)) + V((0.5, -0.4, 1.5)) * max(jolt, 0.6 * aim), (1, 0.6, 0.3), V((0.1, -0.35, -1)).lerp(V((0.7, -0.6, 0.4)), max(jolt, 0.6 * aim)), (-0.5, 0.6, 0))
    fingers('.L', 12 - 26 * jolt, 20, 4)
    small_arms(jolt)


def Feed(t):
    # the ring up as high as it goes (something lands in it at 0.30), and into her mouth (0.62). Round and round, 1.7 s
    up = 1 - between(t, 0.36, 0.56) + between(t, 0.74, 1.0)
    eat = between(t, 0.44, 0.56) * (1 - between(t, 0.64, 0.70))
    chew = between(t, 0.66, 0.7) * (1 - between(t, 0.92, 1.0))
    stand(0, big=False, feet=False)
    hips(z=-0.2, y=0.05)
    turn('Spine', x=2 - 4 * up)
    turn('Chest', x=-2 - 10 * up, y=-5 * up, z=8 * up)
    turn('Head', x=-2 - 10 * up - 14 * eat, z=-12 * up, y=4)
    turn('Jaw', x=50 * eat + 14 * chew * abs(sin(t * 44)))
    sway(T * t, 1.5)
    for n in FOOT:
        leg(n, FOOT[n])
    reach('.R', V((-0.8, -2.05, 5.7)).lerp(V((-1.75, -1.35, 7.0)), up), (-1, 0.6, -0.2), V((0.75, -0.3, 0.2)).lerp(V((0.1, -0.6, 1)), up), V((0.4, 0.8, -0.2)).lerp(V((0, -1, 0)), up))
    grip = between(t, 0.29, 0.34) * (1 - between(t, 0.64, 0.7))
    fingers('.R', -14 + 46 * grip, -4 + 44 * grip, -10 + 36 * grip)


def Drag(t):
    # her ring's got hold of her: the whole arm dead straight out in front, and the rest of her hauled along after it, heels dug in
    s = sin(T * t)
    hips(z=-0.62 + 0.05 * s, y=-0.12 + 0.05 * s)
    turn('Hips', z=12)
    turn('Spine', x=20 + 2 * s, z=10)
    turn('Chest', x=12 + 3 * s, z=20, y=-6)
    turn('Neck', x=-8)
    turn('Head', x=-26 + 3 * s, z=-22 + 4 * s, y=8)
    turn('Jaw', x=16 + 6 * s)
    sway(T * t, 3)
    for n, ph in (('.R', 0.0), ('.L', 0.5)):
        u = (t + ph) % 1
        leg(n, V((FOOT[n].x * 1.15, -0.95 + 1.0 * abs(2 * u - 1), 0.36 + 0.14 * max(0, sin(T * u)))), pitch=-8)
    reach('.R', V((-0.75, -3.75 + 0.06 * sin(3 * T * t), 3.55 + 0.05 * sin(5 * T * t))), (-1, 0.3, 0.2), (0.12, -1, 0.02), (0, 0, -1))
    fingers('.R', -10 + 4 * s, 4 + 4 * s, -10)
    # (the other one's trying to pull it back)
    reach('.L', V((0.55, -2.35 + 0.1 * s, 3.55)), (1, -0.2, -0.6), (-1, -0.3, 0.0), (0, 0.3, -1))
    fingers('.L', 26, 40, 20)
    small_arms(0.4)


for pose, length, step in ((Idle, 96, 6), (Walk, 48, 2), (Stuck, 48, 2), (Open, 72, 6), (SitUp, 120, 3), (Sweep, 40, 2), (RingSlam, 36, 1), (Hit, 16, 1), (Death, 72, 2),
                           (Run, 20, 1), (Roar, 60, 1), (Snatch, 144, 1), (Ring, 120, 1), (Feed, 41, 1), (Drag, 24, 2)):
    clip(pose.__name__, length, step, pose)
print('MISSED', missed)
clear()
rig.animation_data.action = bpy.data.actions['Idle']
out = os.path.join(HERE, '..', 'Bride')
bpy.ops.wm.save_as_mainfile(filepath=out + '.blend', compress=True)
bpy.ops.export_scene.gltf(filepath=out + '.glb', export_format='GLB', export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=False, export_optimize_animation_size=True, export_skins=True, export_def_bones=False, export_image_format='AUTO')
