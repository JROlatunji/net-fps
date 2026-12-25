"""Dr Quench: mesh, rig and clips, from nothing but this file and DrQuench.png.
    python build.py            (Python 3.13 with `pip install bpy==5.3.1`)
Writes ../DrQuench.glb and ../DrQuench.blend. He faces -Y, his left is +X, metres.
The sizes are read off the Groom's concept picture: px(x), pz(y) turn a place in its front view
into metres, py(x) one in its side view (atlas.py has the same boxes)."""
import math
import os
import sys

import bpy
import bmesh  # (only there once bpy is)
from mathutils import Matrix, Quaternion, Vector as V

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from atlas import CUT  # noqa: E402

S = 539.0
px = lambda x: (x - 1102) / S
pz = lambda y: (1315 - y) / S
py = lambda x: (x - 1690) / S
pts, uvs, faces, wts = [], [], [], []


def uv_in(name, x, y):
    """A place in the picture -> a place in the atlas (kept a bit inside its box)."""
    (x0, y0, x1, y1), (a, b, c, d) = CUT[name]
    u = min(0.985, max(0.015, (x - x0) / (x1 - x0)))
    v = min(0.985, max(0.015, (y - y0) / (y1 - y0)))
    return ((a + u * (c - a)) / 128, 1 - (b + v * (d - b)) / 128)


FLAT = {k: ((x + 4) / 128, 1 - (y + 4) / 128) for k, (x, y) in {'phone': (106, 26), 'mouth': (113, 26), 'vest': (121, 26), 'lining': (106, 34), 'white': (113, 34), 'metal': (121, 34)}.items()}


def pt(p, w):
    pts.append(V(p))
    wts.append({w: 1.0} if isinstance(w, str) else dict(w))
    return len(pts) - 1


def face(ix, uv):
    faces.append(list(ix))
    uvs.append([uv] * len(ix) if isinstance(uv, tuple) else list(uv))


def ring(c, rx, ry, w, n=8, turn=0.0, tilt=0.0):
    """n points round c: the first pair at the front. tilt: leans it forwards."""
    out = []
    for k in range(n):
        a = 2 * math.pi * (k + 0.5) / n + turn
        x, y = rx * math.sin(a), -ry * math.cos(a)
        out.append(pt((c[0] + x, c[1] + y, c[2] + y * tilt), w))
    return out


def skin(a, b, how, but=()):
    """The band between two rings. how(centre, normal, point) -> uv. but: the sides to leave out."""
    n = len(a)
    mid_ = sum((pts[i] for i in a + b), V()) / (2 * n)
    for k in range(n):
        if k in but:
            continue
        j = (k + 1) % n
        ix = [a[k], a[j], b[j], b[k]]
        p = [pts[i] for i in ix]
        c = sum(p, V()) / 4
        nor = (p[1] - p[0]).cross(p[3] - p[0])
        if nor.dot(c - mid_) < 0:
            nor.negate()
        face(ix, [how(c, nor, q) for q in p])


def cap(a, uv, flip=False):
    r = a[::-1] if flip else a
    for k in range(1, len(r) - 1):
        face([r[0], r[k], r[k + 1]], [uv(pts[i]) for i in (r[0], r[k], r[k + 1])] if callable(uv) else uv)


# --- the body: the coat, with the waistcoat and trousers showing down the front as they're drawn -------------
def body_uv(c, nor, p):
    n = nor.normalized() if nor.length else V((0, -1, 0))
    if n.y < -0.45:
        return uv_in('front', 1102 + p.x * S, 1315 - p.z * S)
    # the sides and the back: the plain bit of coat
    a = abs(math.atan2(p.x, p.y - 0.02)) / math.pi
    return uv_in('coat', 968 + a * 66, 640 + (1.42 - p.z) / 0.95 * 390)


rows = [  # z, x, y, rx, ry, weights
    (1.445, 0, -0.185, 0.105, 0.085, {'Chest': 0.6, 'Neck': 0.4}),
    (1.395, 0, -0.10, 0.215, 0.115, 'Chest'),
    (1.30, 0, -0.055, 0.25, 0.155, 'Chest'),
    (1.16, 0, -0.03, 0.225, 0.17, {'Chest': 0.75, 'Spine': 0.25}),
    (0.98, 0, -0.01, 0.215, 0.165, {'Spine': 0.75, 'Hips': 0.25}),
    (0.80, 0, 0.0, 0.24, 0.18, 'Hips'),
    (0.49, 0, 0.012, 0.29, 0.22, 'Hem'),
]
prev = None
for z, x, y, rx, ry, w in rows:
    r = ring((x, y, z), rx, ry, w, 10, tilt=0.12 if z > 1.35 else 0)
    if prev:
        skin(prev, r, body_uv)
    prev = r
# (the hem goes with whichever leg's nearer)
for i in prev:
    s = max(0.0, min(1.0, pts[i].x / 0.29 * 0.5 + 0.5))
    wts[i] = {'Hips': 0.5, 'Thigh.L': 0.5 * s, 'Thigh.R': 0.5 * (1 - s)}
inner = [pt((pts[i].x * 0.8, pts[i].y * 0.8, 0.56), wts[i]) for i in prev]
for k in range(10):
    j = (k + 1) % 10
    face([prev[k], prev[j], inner[j], inner[k]], FLAT['lining'])

# --- the head -------------------------------------------------------------------------------------------------
def head_uv(c, nor, p):
    n = nor.normalized() if nor.length else V((0, -1, 0))
    if n.y < -0.55:
        return uv_in('face', 1102 + p.x * S, 1315 - p.z * S)
    if n.y > 0.5:
        return uv_in('hair', 1590 + p.x * 220, 392 + (1.78 - p.z) / 0.4 * 40)
    return uv_in('side', 1690 + p.y * S, 1315 - p.z * S)


neck = ring((0, -0.19, 1.40), 0.065, 0.06, {'Chest': 0.5, 'Neck': 0.5}, 8)
heads = [
    (1.365, -0.335, 0.045, 0.045, 'Jaw'),
    (1.405, -0.315, 0.072, 0.082, 'Jaw'),
    (1.455, -0.295, 0.090, 0.118, {'Head': 0.6, 'Jaw': 0.4}),
    (1.535, -0.275, 0.100, 0.150, 'Head'),
    (1.625, -0.262, 0.108, 0.162, 'Head'),
    (1.705, -0.245, 0.100, 0.150, 'Head'),
    (1.765, -0.225, 0.055, 0.090, 'Head'),
]
prev = neck
shell = []
for k, (z, y, rx, ry, w) in enumerate(heads):
    r = ring((0, y, z), rx, ry, w, 8)
    shell.append((z, r))
    if k == 0:
        cap(r, lambda p: uv_in('face', 1102 + p.x * S, 572), True)
        # the neck runs up inside the jaw
        top = ring((0, -0.235, 1.47), 0.06, 0.055, 'Head', 8)
        skin(neck, top, lambda c, n, p: uv_in('face', 1102 + p.x * 0.6 * S, 560))
    else:
        skin(prev, r, head_uv, (6, 7, 0) if k < 4 else ())
    prev = r
cap(prev, lambda p: uv_in('hair', 1590 + p.x * 260, 400 + p.y * 60))

# --- his mouth: from his chin to his cheekbones, the front of his face is its own patch, with lips, teeth and somewhere behind them.
# The corners of it, his top lip and his jaw all move (smile, below) -------------------------------------------------
LINE, CORNER = 1.428, 0.5  # how high the mouth is; how far round his face (0 to 1.5: the middle) its corners are
LIPS, TEETH, TEETH2 = (108 / 128, 1 - 84 / 128), (116 / 128, 1 - 84 / 128), (124 / 128, 1 - 84 / 128)


def on_face(u, z):
    """A place on the front of his face, u round it (0 to 3) and z up it; which way's out; and whose it'd be without a mouth."""
    k = max(i for i in range(3) if shell[i][0] <= z + 1e-9)
    t = (z - shell[k][0]) / (shell[k + 1][0] - shell[k][0])
    f = min(2, int(u))
    e = u - f
    line = lambda r: pts[r[(6, 7, 0, 1)[f]]] * (1 - e) + pts[r[(6, 7, 0, 1)[f + 1]]] * e
    a, b = line(shell[k][1]), line(shell[k + 1][1])
    own = {}
    for q, s in ((shell[k][1], 1 - t), (shell[k + 1][1], t)):
        for n, v in wts[q[0]].items():
            own[n] = own.get(n, 0) + v * s
    p = a * (1 - t) + b * t
    out = V((p.x, p.y + 0.22, 0)).normalized()
    return p, out, own


def blend(a, b, k):
    return {n: a.get(n, 0) * (1 - k) + b.get(n, 0) * k for n in {*a, *b} if a.get(n, 0) * (1 - k) + b.get(n, 0) * k > 1e-4}


def muzzle_uv(p):
    x = 102 + ((1102 + p.x * S - 985) / 235 * 46 - 13) / 20 * 26
    y = 58 + ((1315 - p.z * S - 335) / 265 * 52 - 34) / 15 * 20
    return (min(127.5, max(102.5, x)) / 128, 1 - min(77.5, max(58.5, y)) / 128)


COLS = [0, 0.25, CORNER, 0.76, 1.0, 1.25, 1.5, 1.75, 2.0, 2.24, 3 - CORNER, 2.75, 3]
grid = []  # rows of points, from his chin up
for row in range(9):
    line = []
    for u in COLS:
        s = min(1.5, abs(u - 1.5) / (1.5 - CORNER))  # 0 the middle of his mouth, 1 its corners
        side = 'Corner.R' if u < 1.5 else 'Corner.L'
        m = LINE - 0.004 * min(1, s) ** 2
        full = max(0.0, 1 - s ** 2.5)  # how thick his lips are here
        z = [shell[0][0], 1.392, m - 0.005 - 0.009 * full, m - 0.0004 * full, m + 0.0004 * full, m + 0.005 + 0.006 * full, 1.456, 1.49, shell[3][0]][row]
        p, out, own = on_face(u, z)
        push = [0, 0.001, 0.003, 0.0065, 0.0065, 0.003, 0.001, 0, 0][row] * (0.35 + 0.65 * full) if 0 < u < 3 else 0
        c = min(1, s) ** 1.6 if s <= 1 else max(0.0, 1 - (s - 1) / 0.5)
        to = {side: 1.0}
        if row in (3, 4) and s > 0.999 and s < 1.001:
            w = {side: 0.8, 'Jaw': 0.2}
        elif row in (0, 8) or u in (0, 3):
            w = own
        elif row in (2, 3):
            w = blend({'Jaw': 1.0}, to, c * (0.9 if row == 3 else 0.65))
        elif row in (4, 5):
            w = blend({'LipTop': 1.0}, to, c * (0.9 if row == 4 else 0.7))
        elif row == 1:
            w = blend(own, to, 0.2 * c)
        else:
            w = blend(blend(own, {'LipTop': 1.0}, 0.4 if row == 6 else 0), to, {6: 0.55, 7: 0.28}[row] * c)
        line.append(pt(p + out * push, w))
    grid.append(line)
c0, c1 = COLS.index(CORNER), COLS.index(3 - CORNER)
for c in (c0, c1):
    grid[4][c] = grid[3][c]
for u in list(range(0, c0)) + list(range(c1 + 1, len(COLS))):
    grid[4][u] = grid[3][u]
# (its edges are the edges of the rest of his head, corner for corner, or it comes apart there as he moves)
HEAD_AT = (6, 7, 0, 1)
for c, u in enumerate(COLS):
    grid[0][c], grid[8][c] = (shell[k][1][HEAD_AT[int(u + 0.5)]] for k in (0, 3))
for row in range(1, 8):
    z = pts[grid[row][0]].z
    k = min(range(4), key=lambda i: abs(shell[i][0] - z))
    grid[row][0], grid[row][-1] = shell[k][1][6], shell[k][1][1]
for row in range(8):
    for c in range(len(COLS) - 1):
        ix = [grid[row][c], grid[row][c + 1], grid[row + 1][c + 1], grid[row + 1][c]]
        if row == 3:
            continue  # (that's the way in)
        lip = row in (2, 4) and c0 <= c < c1
        keep = [i for n, i in enumerate(ix) if i not in ix[:n]]
        if len(keep) > 2:
            face(keep, LIPS if lip else [muzzle_uv(pts[i]) for i in keep])
# behind them: the roof and the floor of it, back to a dark wall; and two rows of teeth, not all the same
inside = list(range(c0, c1 + 1))
def set_back(c, z, deep, w):
    p, out, _ = on_face(COLS[c], LINE)
    return pt(V((p.x, p.y, z)) - out * deep, w)
roof = [set_back(c, LINE + 0.017, 0.016, 'Head') for c in inside]
back1 = [set_back(c, LINE + 0.012, 0.045, 'Head') for c in inside]
back0 = [set_back(c, LINE - 0.012, 0.045, 'Jaw') for c in inside]
floor = [set_back(c, LINE - 0.018, 0.016, 'Jaw') for c in inside]
for n in range(len(inside) - 1):
    up, dn = grid[4], grid[3]
    a, b = inside[n], inside[n + 1]
    for f in ([up[a], up[b], roof[n + 1], roof[n]], [roof[n], roof[n + 1], back1[n + 1], back1[n]], [back1[n], back1[n + 1], back0[n + 1], back0[n]],
              [back0[n], back0[n + 1], floor[n + 1], floor[n]], [floor[n], floor[n + 1], dn[b], dn[a]]):
        keep = [i for q, i in enumerate(f) if i not in f[:q]]
        face(keep, FLAT['mouth'])
for bone_, z0, z1, deep, many in (('Head', LINE - 0.0045, LINE + 0.015, 0.009, 9), ('Jaw', LINE - 0.016, LINE - 0.003, 0.012, 9)):
    # (each row's one piece: apart, they come and go as he moves)
    last = None
    for k in range(many + 1):
        lo, hi = CORNER + 0.06, 3 - CORNER - 0.06
        p, out, _ = on_face(lo + (hi - lo) * k / many, LINE)
        q = V((p.x, p.y, 0)) - out * deep
        pair = [pt(q + V((0, 0, z)), bone_) for z in (z0, z1)]
        if last:
            face([last[0], pair[0], pair[1], last[1]], TEETH if k % 2 else TEETH2)
        last = pair
# his nose
a = [pt(p, 'Head') for p in [(0, -0.42, 1.555), (0.027, -0.405, 1.475), (-0.027, -0.405, 1.475), (0, -0.475, 1.482)]]
for f in ([0, 3, 1], [0, 2, 3], [1, 3, 2]):
    face([a[i] for i in f], [uv_in('face', 1102 + pts[a[i]].x * S * 0.7, 1315 - pts[a[i]].z * S) for i in f])
# the goggles, stood out from his face: one cracked, one with the eye in it
for s in (-1, 1):
    cx, cz = s * 0.0755, 1.553
    n = 7
    back, front = [], []
    for k in range(n):
        t = 2 * math.pi * k / n
        back.append(pt((cx + 0.058 * math.cos(t), -0.36 - 0.02 * (1 - abs(s * math.cos(t) + 1) / 2), cz + 0.058 * math.sin(t)), 'Head'))
        front.append(pt((cx + 0.054 * math.cos(t), -0.436, cz + 0.054 * math.sin(t)), 'Head'))
    for k in range(n):
        j = (k + 1) % n
        face([back[k], back[j], front[j], front[k]], FLAT['metal'])
    cap(front, lambda p: uv_in('face', 1102 + p.x * S * 1.02, 1315 - p.z * S))
# hair, all over the place: a tuft's two sides, from its root to its point
TUFTS = [(-0.09, -0.29, 1.70, -0.165, -0.24, 1.715), (0.09, -0.29, 1.70, 0.165, -0.24, 1.71), (-0.095, -0.21, 1.65, -0.18, -0.13, 1.655), (0.095, -0.21, 1.65, 0.18, -0.13, 1.65),
         (-0.095, -0.20, 1.575, -0.175, -0.10, 1.545), (0.095, -0.20, 1.575, 0.175, -0.10, 1.54), (-0.05, -0.27, 1.75, -0.085, -0.22, 1.815), (0.045, -0.25, 1.755, 0.09, -0.18, 1.815), (0.0, -0.30, 1.745, 0.01, -0.28, 1.825),
         (-0.05, -0.12, 1.70, -0.08, -0.01, 1.735), (0.05, -0.12, 1.70, 0.08, 0.0, 1.73), (0, -0.11, 1.62, 0.0, 0.02, 1.605), (-0.06, -0.13, 1.54, -0.085, -0.03, 1.49), (0.06, -0.13, 1.54, 0.085, -0.03, 1.49)]
for x, y, z, u, v, t in TUFTS:
    r, tip = V((x, y, z)), V((u, v, t))
    d = (tip - r).normalized()
    side = d.cross(V((0, 0, 1)) if abs(d.z) < 0.8 else V((0, 1, 0))).normalized() * 0.062
    up = d.cross(side).normalized() * 0.04
    b = [pt(q, 'Head') for q in (r + side - d * 0.03, r + up - d * 0.02, r - side - d * 0.03, r - up - d * 0.02)]
    e = pt(tip, 'Head')
    for k in range(4):
        face([b[k], b[(k + 1) % 4], e], [uv_in('hair', 1560 + 18 * k, 440), uv_in('hair', 1578 + 18 * k, 445), uv_in('hair', 1590 + 6 * k, 392)])

# --- arms, legs -----------------------------------------------------------------------------------------------------
def limb(name, joints, n, across, shut=False):
    """A tube through joints [(point, radius, weights, place in the picture)], its uv across that box."""
    last = None
    for k, (c, rad, w, y) in enumerate(joints):
        c = V(c)
        a = V(joints[max(0, k - 1)][0])
        b = V(joints[min(len(joints) - 1, k + 1)][0])
        q = (b - a).normalized().to_track_quat('-Z', 'Y')
        r = [pt(c + q @ V((rad * math.sin(2 * math.pi * (i + 0.5) / n), -rad * math.cos(2 * math.pi * (i + 0.5) / n), 0)), w) for i in range(n)]
        if last:
            pr, py_ = last
            for i in range(n):
                j = (i + 1) % n
                u0, u1 = across(i / n, py_), across((i + 1) / n, py_)
                v0, v1 = across(i / n, y), across((i + 1) / n, y)
                face([pr[i], pr[j], r[j], r[i]], [uv_in(name, *u0), uv_in(name, *u1), uv_in(name, *v1), uv_in(name, *v0)])
        last = (r, y)
    return last[0]


def spread(x0, x1):
    """Round a tube: there and back across the picture of it, so there's no seam. x0, x1: its edges at each height."""
    def at(t, y):
        k = 1 - abs(2 * ((t + 0.25) % 1) - 1)
        return x0(y) + (x1(y) - x0(y)) * (0.16 + 0.68 * k), y
    return at


def hand(name, wrist, along, palm_n, side, bone, box, size=1.0):
    """A palm, two pairs of fingers and a thumb."""
    along, palm_n = V(along).normalized(), V(palm_n).normalized()
    out = along.cross(palm_n).normalized() * side
    w = V(wrist)
    x0, x1, y0, y1 = box
    def q(a, o, p):
        return w + along * a * size + out * o * size + palm_n * p * size
    def u(a, o):
        return uv_in(name, x0 + (x1 - x0) * (0.5 + o / 0.10), y0 + (y1 - y0) * a / 0.20)
    def block(sections):
        last = None
        for a, o0, o1, th in sections:
            r = [pt(q(a, o0, -th), bone), pt(q(a, o1, -th), bone), pt(q(a, o1, th), bone), pt(q(a, o0, th), bone)]
            m = [(a, o0), (a, o1), (a, o1), (a, o0)]
            if last:
                for k in range(4):
                    j = (k + 1) % 4
                    face([last[0][k], last[0][j], r[j], r[k]], [u(*last[1][k]), u(*last[1][j]), u(*m[j]), u(*m[k])])
            last = (r, m)
        face(last[0], [u(*k) for k in last[1]])
    block([(0, -0.027, 0.027, 0.019), (0.085, -0.042, 0.042, 0.015)])
    block([(0.08, -0.041, -0.002, 0.013), (0.19, -0.036, -0.012, 0.007)])
    block([(0.08, 0.002, 0.041, 0.013), (0.175, 0.012, 0.038, 0.007)])
    block([(0.02, 0.022, 0.034, 0.012), (0.10, 0.058, 0.074, 0.007)])


J = {  # joints
    'sh.R': V((-0.215, -0.085, 1.355)), 'el.R': V((-0.315, -0.045, 1.07)), 'wr.R': V((-0.345, -0.085, 0.815)),
    'sh.L': V((0.215, -0.085, 1.345)), 'el.L': V((0.325, -0.04, 1.045)), 'wr.L': V((0.355, -0.085, 0.80)),
    'sh.T': V((0.10, 0.10, 1.26)), 'el.T': V((0.235, 0.275, 1.21)), 'wr.T': V((0.215, 0.115, 1.415)),
}
mid = lambda a, b, t: a + (b - a) * t
# his right arm, in the sleeve (the left of the picture)
sl = spread(lambda y: 885, lambda y: 985)
a, b, c = J['sh.R'], J['el.R'], J['wr.R']
limb('sleeve', [(a + V((0.03, 0, 0.035)), 0.055, 'Chest', 566), (a, 0.077, {'Chest': 0.4, 'UpperArm.R': 0.6}, 585), (mid(a, b, 0.5), 0.066, 'UpperArm.R', 655), (b, 0.064, {'UpperArm.R': 0.5, 'Forearm.R': 0.5}, 735), (mid(b, c, 0.55), 0.058, 'Forearm.R', 810), (c, 0.052, 'Forearm.R', 874)], 6, sl)
hand('hand', c - (c - b).normalized() * 0.01, c - b, (1, 0.1, 0), 1, 'Hand.R', (903, 940, 884, 975))
# his left: somebody else's, sewn on
bl = spread(lambda y: 1228, lambda y: 1322)
a, b, c = J['sh.L'], J['el.L'], J['wr.L']
limb('bare', [(a + V((-0.03, 0, 0.035)), 0.05, 'Chest', 578), (a, 0.068, {'Chest': 0.4, 'UpperArm.L': 0.6}, 598), (mid(a, b, 0.5), 0.048, 'UpperArm.L', 680), (b, 0.043, {'UpperArm.L': 0.5, 'Forearm.L': 0.5}, 755), (mid(b, c, 0.5), 0.039, 'Forearm.L', 820), (c, 0.027, 'Forearm.L', 880)], 6, bl)
hand('deadhand', c, c - b, (-1, 0.1, 0), -1, 'Hand.L', (1272, 1306, 880, 965))
# and the third, up over his shoulder from behind
a, b, c = J['sh.T'], J['el.T'], J['wr.T']
limb('bare', [(a, 0.045, 'Chest', 600), (mid(a, b, 0.5), 0.044, 'Third1', 680), (b, 0.041, {'Third1': 0.5, 'Third2': 0.5}, 755), (mid(b, c, 0.5), 0.037, 'Third2', 820), (c, 0.027, 'Third2', 880)], 5, bl)
hand('deadhand', c, (-0.10, -0.86, 0.10), (0, -0.05, -1), 1, 'Third3', (1272, 1306, 880, 965), 1.05)
# legs
tr = spread(lambda y: 985, lambda y: 1080)
for s, n in ((1, '.L'), (-1, '.R')):
    hip, knee, ank = V((s * 0.105, 0.02, 0.72)), V((s * 0.115, -0.045, 0.385)), V((s * 0.125, 0.03, 0.085))
    J['hip' + n], J['knee' + n], J['ank' + n] = hip, knee, ank
    limb('leg', [(hip, 0.10, {'Hips': 0.5, 'Thigh' + n: 0.5}, 1050), (mid(hip, knee, 0.55), 0.088, 'Thigh' + n, 1105), (knee, 0.076, {'Thigh' + n: 0.5, 'Shin' + n: 0.5}, 1150), (mid(knee, ank, 0.55), 0.072, 'Shin' + n, 1195), (ank - V((0, 0, 0.025)), 0.073, 'Shin' + n, 1238)], 6, tr)
    last = None
    for y, w, h in ((0.105, 0.036, 0.075), (0.0, 0.048, 0.10), (-0.10, 0.052, 0.072), (-0.185, 0.036, 0.04)):
        r = [pt((s * 0.13 + s * -y * 0.12 + e * w, y, z), 'Foot' + n) for e, z in ((-1, 0), (1, 0), (0.8, h), (-0.8, h))]
        m = [uv_in('shoe', 1050 - (y + 0.19) / 0.3 * 88, t) for t in (1312, 1312, 1262, 1262)]
        if last:
            for k in range(4):
                j = (k + 1) % 4
                face([last[0][k], r[k], r[j], last[0][j]], [last[1][k], m[k], m[j], last[1][j]])
        else:
            face(r, m)
        last = (r, m)
    face(last[0][::-1], last[1][::-1])

# the telephone he's on: in his right hand, and only there when he's on it (its bone's shrunk away otherwise)
grip = J['wr.R'] + (J['wr.R'] - J['el.R']).normalized() * 0.09
J['phone'] = grip
ax = V((0, -1, 0))
def slab(c, h, r):
    k = [pt(c + V((sx * r[0], sy * r[1], sz * r[2])), 'Phone') for sz in (-1, 1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for f in ([3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]):
        face([k[i] for i in f], FLAT['phone'])
slab(grip, 0, (0.018, 0.105, 0.02))
for e in (-1, 1):
    slab(grip + V((0.034, e * 0.098, 0)), 0, (0.03, 0.034, 0.034))

# ================= into Blender ==================================================================================
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 24
arm = bpy.data.armatures.new('DrQuench.rig')
rig = bpy.data.objects.new('DrQuench', arm)
sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')


def bone(n, h, t, parent=None):
    b = arm.edit_bones.new(n)
    b.head, b.tail = V(h), V(t)
    b.roll = 0
    if parent:
        b.parent = arm.edit_bones[parent]


bone('Root', (0, 0, 0), (0, 0, 0.1))
bone('Hips', (0, 0.01, 0.80), (0, 0.01, 0.92), 'Root')
bone('Spine', (0, 0.0, 0.95), (0, -0.02, 1.12), 'Hips')
bone('Chest', (0, -0.02, 1.13), (0, -0.09, 1.38), 'Spine')
bone('Neck', (0, -0.15, 1.40), (0, -0.21, 1.47), 'Chest')
bone('Head', (0, -0.215, 1.475), (0, -0.23, 1.75), 'Neck')
bone('Jaw', (0, -0.22, 1.475), (0, -0.34, 1.40), 'Head')
bone('LipTop', (0, -0.36, 1.45), (0, -0.40, 1.45), 'Head')
for n, u in (('.L', 3 - CORNER), ('.R', CORNER)):
    q = on_face(u, LINE)[0]
    bone('Corner' + n, q, q + V((0, -0.03, 0)), 'Head')
for n in ('.L', '.R'):
    bone('UpperArm' + n, J['sh' + n], J['el' + n], 'Chest')
    bone('Forearm' + n, J['el' + n], J['wr' + n], 'UpperArm' + n)
    bone('Hand' + n, J['wr' + n], J['wr' + n] + (J['wr' + n] - J['el' + n]).normalized() * 0.15, 'Forearm' + n)
    bone('Thigh' + n, J['hip' + n], J['knee' + n], 'Hips')
    bone('Shin' + n, J['knee' + n], J['ank' + n], 'Thigh' + n)
    bone('Foot' + n, J['ank' + n], J['ank' + n] + V((0, -0.17, -0.05)), 'Shin' + n)
bone('Third1', J['sh.T'], J['el.T'], 'Chest')
bone('Third2', J['el.T'], J['wr.T'], 'Third1')
bone('Third3', J['wr.T'], J['wr.T'] + V((-0.015, -0.13, 0.015)), 'Third2')
bone('Phone', J['phone'], J['phone'] + V((0, -0.1, 0)), 'Hand.R')
bpy.ops.object.mode_set(mode='OBJECT')

me = bpy.data.meshes.new('DrQuench.mesh')
me.from_pydata(pts, [], faces)
lay = me.uv_layers.new(name='UV')  # (before the normals: flipping a face keeps its corners' places)
i = 0
for u in uvs:
    for q in u:
        lay.data[i].uv = q
        i += 1
bm = bmesh.new()
bm.from_mesh(me)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(me)
bm.free()
ob = bpy.data.objects.new('DrQuench.body', me)
sc.collection.objects.link(ob)
for k, w in enumerate(wts):
    t = sum(w.values())
    for n, v in w.items():
        if v:
            (ob.vertex_groups.get(n) or ob.vertex_groups.new(name=n)).add([k], v / t, 'REPLACE')
ob.parent = rig
ob.modifiers.new('rig', 'ARMATURE').object = rig
img = bpy.data.images.load(os.path.join(HERE, 'DrQuench.png'))
img.pack()
mat = bpy.data.materials.new('DrQuench')
mat.use_nodes = True
nt = mat.node_tree
bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
tex = nt.nodes.new('ShaderNodeTexImage')
tex.image = img
tex.interpolation = 'Closest'
nt.links.new(tex.outputs['Color'], bs.inputs['Base Color'])
bs.inputs['Roughness'].default_value = 1
bs.inputs['Metallic'].default_value = 0
mat.use_backface_culling = False
me.materials.append(mat)
tris = sum(len(f) - 2 for f in faces)
print('TRIS', tris, 'BONES', len(arm.bones), 'HEIGHT', round(max(p.z for p in pts), 3))

# ================= the clips ==========================================================================================
P = rig.pose.bones
rest = {b.name: b.matrix_local.copy() for b in arm.bones}
for b in P:
    b.rotation_mode = 'QUATERNION'
upd = lambda: bpy.context.view_layer.update()


def turn(n, x=0, y=0, z=0):
    """Turn a bone from its rest pose, in degrees about HIS axes: x nods it forwards (+), y leans it to his left (+), z turns it to his left (+)."""
    R = (Matrix.Rotation(math.radians(z), 3, 'Z') @ Matrix.Rotation(math.radians(y), 3, 'Y') @ Matrix.Rotation(math.radians(x), 3, 'X'))
    m = rest[n].to_3x3()
    P[n].rotation_quaternion = (m.inverted() @ R @ m).to_quaternion()


def point(n, to, roll=0):
    """Point a bone at a place (his space), the shortest way round from where its parent leaves it."""
    upd()
    b = P[n]
    m = b.matrix.copy()
    d = (V(to) - m.translation).normalized()
    q = (m.to_3x3() @ V((0, 1, 0))).rotation_difference(d) if (m.to_3x3() @ V((0, 1, 0))).length else Quaternion()
    q = Quaternion(d, math.radians(roll)) @ q
    b.matrix = Matrix.LocRotScale(m.translation, q @ m.to_quaternion(), m.to_scale())
    upd()


def reach(n, to, bend, palm=0, hand_to=None):
    """An arm: its hand at a place, its elbow towards `bend`."""
    u, f = ('UpperArm' + n, 'Forearm' + n) if n in ('.L', '.R') else ('Third1', 'Third2')
    h = 'Hand' + n if n in ('.L', '.R') else 'Third3'
    P[u].rotation_quaternion = P[f].rotation_quaternion = P[h].rotation_quaternion = (1, 0, 0, 0)
    upd()
    a = P[u].matrix.translation.copy()
    l1, l2 = arm.bones[u].length, arm.bones[f].length
    d = V(to) - a
    L = min(d.length, (l1 + l2) * 0.995)
    d.normalize()
    k = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    e = math.sqrt(max(0, l1 * l1 - k * k))
    s = V(bend) - V(bend).dot(d) * d
    s.normalize()
    el = a + d * k + s * e
    point(u, el)
    point(f, a + d * L)
    if hand_to is not None:
        point(h, hand_to, palm)


def leg(n, to, fwd=(0, -1, 0)):
    u, f = 'Thigh' + n, 'Shin' + n
    P[u].rotation_quaternion = P[f].rotation_quaternion = (1, 0, 0, 0)
    upd()
    a = P[u].matrix.translation.copy()
    l1, l2 = arm.bones[u].length, arm.bones[f].length
    d = V(to) - a
    L = min(d.length, (l1 + l2) * 0.998)
    d.normalize()
    k = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    s = V(fwd) - V(fwd).dot(d) * d
    s.normalize()
    point(u, a + d * k + s * math.sqrt(max(0, l1 * l1 - k * k)))
    point(f, a + d * L)
    # (the foot flat)
    b = P['Foot' + n]
    b.rotation_quaternion = (1, 0, 0, 0)
    upd()
    b.matrix = Matrix.LocRotScale(b.matrix.translation, rest['Foot' + n].to_quaternion(), V((1, 1, 1)))
    upd()


def clear():
    for b in P:
        b.location = (0, 0, 0)
        b.rotation_quaternion = (1, 0, 0, 0)
        b.scale = (1, 1, 1)
    P['Phone'].scale = (0.001,) * 3
    upd()


def at(n, local):
    """A place fixed to a bone (given in the rest pose), where it is now."""
    upd()
    return P[n].matrix @ rest[n].inverted() @ V(local)


def hips(x=0, y=0, z=0):
    P['Hips'].location = rest['Hips'].to_3x3().inverted() @ V((x, y, z))


def face_(smile=0.0, sad=0.0, wide=0.0):
    """His mouth: the corners up and out and his top lip off his teeth; or the corners down; or his top lip up out of the way of a scream."""
    for n, s in (('Corner.L', 1), ('Corner.R', -1)):
        P[n].location = rest[n].to_3x3().inverted() @ V((s * (0.012 * smile - 0.004 * wide), 0.014 * smile, 0.024 * smile - 0.007 * sad + 0.002 * wide))
    P['LipTop'].location = rest['LipTop'].to_3x3().inverted() @ V((0, 0.003 * smile, 0.0055 * smile + 0.007 * wide))


def stand():
    for n in ('.L', '.R'):
        leg(n, J['ank' + n])


def clip(name, length, step, pose):
    act = bpy.data.actions.new(name)
    rig.animation_data_create()
    rig.animation_data.action = act
    frames = list(range(0, length + 1, step))
    if frames[-1] != length:
        frames.append(length)
    was = {}
    for f in frames:
        clear()
        pose(f / length)
        for b in P:
            # (the short way round from the last one)
            q = b.rotation_quaternion.copy()
            if b.name in was and was[b.name].dot(q) < 0:
                q.negate()
            b.rotation_quaternion = was[b.name] = q
            b.keyframe_insert('rotation_quaternion', frame=f)
            if b.name in ('Hips', 'Root', 'Corner.L', 'Corner.R', 'LipTop'):
                b.keyframe_insert('location', frame=f)
            if b.name == 'Phone':
                b.keyframe_insert('scale', frame=f)
    act.use_fake_user = True
    return act


T = 2 * math.pi
sin, cos = math.sin, math.cos
soft = lambda t: t * t * (3 - 2 * t)
between = lambda t, a, b: soft(max(0.0, min(1.0, (t - a) / (b - a))))


def pat(t, k=1.0):
    """The third hand, patting his shoulder."""
    lift = max(0, sin(T * t)) * k
    turn('Third3', x=-26 * lift)
    turn('Third2', x=-7 * lift)


def idle(t):
    # breathing, with a sniff in it, and he can't keep his head up
    b = sin(T * t)
    hips(z=0.006 * b, x=0.008 * sin(T * t + 1))
    turn('Spine', x=1.5 * b)
    turn('Chest', x=2 + 2.2 * b)
    sob = 3.5 * max(0, sin(T * t * 3)) * between(t, 0.45, 0.55) * (1 - between(t, 0.85, 0.95))
    turn('Neck', x=6 + 2 * b)
    turn('Head', x=9 - sob, y=3 * sin(T * t), z=5 * sin(T * t + 0.6))
    turn('Jaw', x=1.5 * sob)
    face_(sad=0.7 + 0.3 * sob / 3.5)
    stand()
    turn('UpperArm.R', x=3 * b)
    turn('UpperArm.L', x=-2 * b)
    turn('Forearm.L', x=-8)
    pat(t * 4, 1 - between(t, 0.45, 0.6) + between(t, 0.9, 1.0))


def phone(t):
    # on the phone to you, crying: head down into it, the other hand not knowing what to do with itself
    P['Phone'].scale = (1, 1, 1)
    b = sin(T * t)
    sob = max(0, sin(T * t * 6)) * (0.5 + 0.5 * sin(T * t * 2 + 1))
    hips(x=-0.012 + 0.012 * sin(T * t), z=-0.02 + 0.006 * b)
    turn('Spine', x=4 + 1.5 * b, y=2)
    turn('Chest', x=6 + 2.5 * b + 2 * sob, z=6 * sin(T * t))
    turn('Neck', x=4)
    turn('Head', x=2 + 4 * sin(T * t * 2) - 3 * sob, y=13 + 3 * sin(T * t), z=-10 + 9 * sin(T * t + 0.5))
    talk = abs(sin(T * t * 9)) * (0.55 + 0.45 * sin(T * t * 3 + 2))
    turn('Jaw', x=4 + 13 * talk)
    face_(sad=0.8, wide=0.3 * talk)
    stand()
    ear = at('Head', (-0.165, -0.30, 1.50))
    mouth = at('Head', (-0.115, -0.42, 1.40))
    along = (mouth - ear).normalized()
    reach('.R', (ear + mouth) / 2 + V((-0.055, 0.02, -0.06)), (-0.9, 0.35, -0.7), 0, (ear + mouth) / 2 + V((0.0, 0, 0.06)))
    # (the phone itself: lined up from his ear to his mouth, whatever his hand's doing)
    upd()
    y = along
    x = (V((1, 0, 0)) - V((1, 0, 0)).dot(y) * y).normalized()
    z = x.cross(y)
    r = rest['Phone'].to_3x3()
    want = Matrix((x, -y, V((0, 0, 1)))).transposed()
    want = Matrix((x, -y, x.cross(-y))).transposed()
    P['Phone'].matrix = Matrix.LocRotScale((ear + mouth) / 2 + V((-0.03, 0, 0)), (want @ r).to_quaternion(), V((1, 1, 1)))
    upd()
    w = sin(T * t * 2)
    reach('.L', at('Chest', (0.06 + 0.05 * w, -0.40 - 0.05 * max(0, w), 1.18 + 0.09 * w)), (0.8, 0.3, -0.8), 60, at('Chest', (-0.12, -0.42, 1.24 + 0.1 * w)))
    pat(t * 4)


def despair(t):
    # both hands to his face, and his shoulders going
    k = between(t, 0.0, 0.16) * (1 - between(t, 0.88, 1.0))
    b = sin(T * t * 7) * k
    hips(z=-0.035 * k)
    turn('Spine', x=10 * k)
    turn('Chest', x=14 * k + 2.2 * b)
    turn('Neck', x=8 * k)
    turn('Head', x=9 + 12 * k + 2 * b, z=8 * sin(T * t * 2) * k)
    turn('Jaw', x=8 * k)
    face_(sad=k, wide=0.3 * k)
    stand()
    for n, s in (('.R', -1), ('.L', 1)):
        down = rest['Hand' + n].translation
        up = at('Head', (s * 0.075, -0.475, 1.445))
        reach(n, down.lerp(up, k), (s * 0.9, 0.2, -0.6), 0, down.lerp(at('Head', (s * 0.06, -0.47, 1.65)), k) + (V((0, 0, -0.15)) * (1 - k)))
    pat(t * 6, k)


def lever(t):
    # up for it, both hands on, and all his weight down on it
    a = between(t, 0.0, 0.32)
    d = between(t, 0.42, 0.62)
    e = between(t, 0.82, 1.0)
    k = a * (1 - e)
    hips(z=(0.02 * a - 0.12 * d) * (1 - e), y=-0.05 * k)
    turn('Spine', x=(-6 * a + 22 * d) * (1 - e))
    turn('Chest', x=(-8 * a + 20 * d) * (1 - e))
    turn('Head', x=9 * (1 - k) + (-16 * a + 14 * d) * (1 - e))
    turn('Jaw', x=14 * k * d)
    face_(sad=0.5, wide=k * d)
    stand()
    grip_ = V((-0.12, -0.42, 1.62)).lerp(V((-0.12, -0.56, 0.98)), d)
    for n, s in (('.R', -1), ('.L', 1)):
        down = rest['Hand' + n].translation
        g = grip_ + V((0.05 * s, 0, -0.04 * s))
        reach(n, down.lerp(g, k), (s * 0.9, 0.35, -0.5), 0, down.lerp(g + V((0, -0.05, 0.14)), k) + V((0, 0, -0.15)) * (1 - k))
    pat(t * 3, 1 - k)


def trapped(t):
    # flat on his front with something very heavy on his back, reaching out after you
    b = sin(T * t)
    P['Root'].rotation_quaternion = (rest['Root'].to_3x3().inverted() @ Matrix.Rotation(math.radians(82), 3, 'X') @ rest['Root'].to_3x3()).to_quaternion()
    P['Root'].location = rest['Root'].to_3x3().inverted() @ V((0, 0.75, 0.13))
    turn('Spine', x=-6 - 2 * b)
    turn('Chest', x=-12 - 4 * b)
    turn('Neck', x=-20)
    turn('Head', x=-30 - 6 * b, z=10 * sin(T * t))
    turn('Jaw', x=8 + 8 * max(0, sin(T * t * 3)))
    face_(sad=1, wide=0.3)
    turn('Thigh.L', y=-7, x=3 * b)
    turn('Thigh.R', y=9, x=-3 * b)
    turn('Shin.L', x=6 + 6 * b)
    turn('Shin.R', x=6 - 6 * b)
    upd()
    r = 0.5 + 0.5 * sin(T * t)
    reach('.R', V((-0.26, -1.02 - 0.12 * r, 0.10 + 0.12 * r)), (-1, 0, 0.5), 0, V((-0.24, -1.4, 0.10 + 0.05 * r)))
    reach('.L', V((0.30, -0.98 - 0.12 * (1 - r), 0.10 + 0.12 * (1 - r))), (1, 0, 0.5), 0, V((0.26, -1.4, 0.08)))
    pat(t * 3)


def talk_(t, n):
    return abs(sin(T * t * n)) * (0.55 + 0.45 * sin(T * t * 3 + 2))


def welcome(t):
    # arms wide, up on his toes: you came. He can't keep still
    k = between(t, 0.0, 0.12) * (1 - between(t, 0.86, 1.0))
    b = sin(T * t * 3)
    hips(z=0.012 * b * k)
    turn('Spine', x=-4 * k, z=4 * sin(T * t))
    turn('Chest', x=-7 * k + 2 * b, z=5 * sin(T * t))
    turn('Neck', x=-3 * k)
    turn('Head', x=9 - 14 * k + 2 * b, y=7 * sin(T * t * 2), z=6 * sin(T * t))
    turn('Jaw', x=4 + 8 * talk_(t, 11))
    face_(smile=1 - 0.12 * talk_(t, 11))
    stand()
    for n, s in (('.R', -1), ('.L', 1)):
        down = rest['Hand' + n].translation
        up = V((s * (0.62 + 0.03 * b), -0.34, 1.30 + 0.05 * b))
        reach(n, down.lerp(up, k), (s * 0.8, 0.5, -0.7), 0, down.lerp(up + V((s * 0.12, -0.10, 0.06)), k) + V((0, 0, -0.15)) * (1 - k))
    pat(t * 4)


def show(t):
    # the ring, held up in his right hand to look at, and turned about in the light
    b = sin(T * t)
    turn('Spine', x=2, z=-4)
    turn('Chest', x=3 + 1.5 * b, z=-6)
    turn('Neck', x=2)
    turn('Head', x=2 + 3 * b, y=9, z=-14 + 10 * sin(T * t * 2))
    turn('Jaw', x=4.5 + 8 * talk_(t, 11))
    face_(smile=0.85 - 0.12 * talk_(t, 11))
    stand()
    p = V((-0.17 + 0.02 * b, -0.60, 1.20 + 0.03 * sin(T * t * 2)))
    reach('.R', p, (-0.9, 0.2, -0.8), 25 * b, p + V((0.02, -0.06, 0.14)))
    reach('.L', V((0.12, -0.40, 1.10)), (0.9, 0.3, -0.7), 40, V((0.0, -0.44, 1.18)))
    pat(t * 4)


def struggle(t):
    # round the middle in something's fist: everything that isn't held is going
    s = sin(T * t)
    q = sin(T * t * 2 + 0.7)
    turn('Spine', x=6 * s, z=10 * q)
    turn('Chest', x=-10 + 8 * q, z=12 * s)
    turn('Neck', x=-8)
    turn('Head', x=-16 + 10 * s, z=26 * q, y=12 * s)
    turn('Jaw', x=26 + 6 * s)
    face_(wide=1, sad=0.6)
    for n, a in (('.R', 0.0), ('.L', math.pi)):
        turn('Thigh' + n, x=-28 + 38 * sin(T * t + a))
        turn('Shin' + n, x=36 + 30 * sin(T * t + a + 1.2))
    upd()
    reach('.R', V((-0.55, -0.30 + 0.16 * s, 1.78 + 0.18 * q)), (-1, 0.2, 0.3), 0, V((-0.68, -0.36, 2.0 + 0.18 * q)))
    reach('.L', V((0.55, -0.28 - 0.16 * s, 1.76 - 0.18 * q)), (1, 0.2, 0.3), 0, V((0.68, -0.34, 1.98 - 0.18 * q)))
    pat(t * 6)


def swallowed(t):
    # going down head first: both arms out in front of him, and his legs doing all they can
    s, q = sin(T * t), sin(T * t * 2 + 0.7)
    turn('Spine', x=4 * s, z=5 * q)
    turn('Chest', x=-4 + 4 * q)
    turn('Neck', x=-10)
    turn('Head', x=-14)
    turn('Jaw', x=26)
    face_(wide=1, sad=0.6)
    for n, a in (('.R', 0.0), ('.L', math.pi)):
        turn('Thigh' + n, x=-18 + 34 * sin(T * t + a), y=4 * q)
        turn('Shin' + n, x=34 + 30 * sin(T * t + a + 1.2))
    upd()
    reach('.R', V((-0.13, -0.16 + 0.05 * s, 1.88)), (-1, 0.2, 0), 0, V((-0.10, -0.18, 2.2)))
    reach('.L', V((0.13, -0.16 - 0.05 * s, 1.88)), (1, 0.2, 0), 0, V((0.10, -0.18, 2.2)))
    pat(t * 4, 0)


for name, length, step, pose in (('Idle', 120, 5, idle), ('Phone', 120, 3, phone), ('Despair', 96, 3, despair), ('PullLever', 40, 2, lever), ('Trapped', 72, 4, trapped),
                                 ('Welcome', 96, 2, welcome), ('Show', 96, 2, show), ('Struggle', 20, 1, struggle), ('Swallowed', 14, 1, swallowed)):
    clip(name, length, step, pose)
clear()
rig.animation_data.action = bpy.data.actions['Idle']
out = os.path.join(HERE, '..', 'DrQuench')
bpy.ops.wm.save_as_mainfile(filepath=out + '.blend', compress=True)
bpy.ops.export_scene.gltf(filepath=out + '.glb', export_format='GLB', export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=False, export_optimize_animation_size=True, export_skins=True, export_def_bones=False, export_image_format='AUTO')
