"""The Mother of the Groom's own hands, as she sees them, and the bag. Two sets on the one rig, as body.py's:
`Calm`, cuffs and a manicure, and `Rage`, sleeves burst, every vein up, and the bag on fire.
  python3 scripts/guests/mother/hands.py <out folder>     (pip install bpy pillow; made with bpy 5.3.1)
As ../trio.py: the camera's at the origin looking down Blender +Y, in cm. A hand's own space: wrist at the
origin, fingers up +Z, palm facing +Y, thumb to the inside; the left is its mirror. 30 frames a second, all keyed."""
import bpy, os, sys
from math import cos, exp, pi, radians, sin, tau
from mathutils import Quaternion, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import atlas
from kit import Build, V, frame, swing

B = Build('MotherHands')
WRIST = {1: V(21, 43, -19), -1: V(-21, 43, -19)}
L = lambda s: '_R' if s > 0 else '_L'
NAMES = ['Index', 'Middle', 'Ring', 'Little']
SLIM = 0.9
# (where it starts, which way, how long, how thick, where it bends)
FINGERS = {n: (V(x, 0.05, z), V(lean, 0, 1), l, r, (0.43, 0.72)) for n, x, z, l, r, lean in (('Index', -2.8, 7.6, 7.9, 0.92, -0.08), ('Middle', -0.95, 8, 8.7, 0.95, -0.02), ('Ring', 0.95, 7.7, 8.1, 0.9, 0.05), ('Little', 2.7, 7.1, 6.4, 0.78, 0.13))}
FINGERS['Thumb'] = (V(-2.5, 0.75, 2.1), V(-0.62, 0.2, 0.76), 7.2, 1.08, (0.52,))
PARTS = {n: [n + p for p in (('', 'Mid', 'Tip') if len(f[4]) == 2 else ('', 'Tip'))] for n, f in FINGERS.items()}
at = lambda s, p: WRIST[s] + V(s * p[0], p[1], p[2]) * SLIM
rows = [('Root', (0, 0, 0), None)]
for s in (1, -1):
    rows += [('Wrist' + L(s), WRIST[s], 'Root'), ('Sleeve' + L(s), WRIST[s], 'Wrist' + L(s))]
    for n, (o, ax, ln, r, bends) in FINGERS.items():
        ax = ax.normalized()
        up = 'Wrist' + L(s)
        for part, t in zip(PARTS[n], (0, *bends)):
            rows.append((part + L(s), at(s, o + ax * ln * t), up))
            up = part + L(s)
GRIP = WRIST[1] + V(0, 2.5, 7.6) * SLIM  # (where the handles go through her fist)
rows.append(('Bag', GRIP, 'Wrist_R'))
B.bones([(n, p, Vector(p) + V(0, 0, 2.5), q) for n, p, q in rows])
vert, face, strips = B.vert, B.face, B.strips


def hand(s, rage):
    w, sl = 'Wrist' + L(s), 'Sleeve' + L(s)
    P = lambda x, y, z: at(s, (x, y, z))
    palm = [[vert(P(cx + hw * x, hd * y, z), w) for x, y in ((-0.62, -1), (0.62, -1), (1, 0.42), (0.6, 1), (-0.6, 1), (-1, 0.42))] for z, cx, hw, hd in ((-2, 0, 2.4, 1.9), (4.6, 0, 3.75, 1.8), (8.2, 0.1, 3.7, 1.15))]
    strips(palm, [13, 51, 60, 50, 14, 2, 13], [104, 48, 9])
    face(palm[-1], [(32, 14)] * 6)
    for n, (o, ax, ln, r, bends) in FINGERS.items():
        ax = ax.normalized()
        thumb = n == 'Thumb'
        side = V(0.42, -0.88, 0.1) if thumb else V(1, 0, 0)
        side = (side - ax * side.dot(ax)).normalized()
        back = side.cross(ax)
        if (back.y > 0) if not thumb else (back.x > 0):
            back = -back
        parts = [p + L(s) for p in PARTS[n]]
        rows, vs = [], []
        for t, k, b in [(-0.13, 1.02, -1)] + [(t + 0.01, 1.0 - 0.06 * i, i) for i, t in enumerate((0, *bends)) if i] + [(0.9, 0.86, len(bends)), (1.06, 0.5, len(bends))]:
            c = o + ax * ln * t
            rows.append([vert(P(*(c + side * (x * r * k) + back * (y * r * k))), w if b < 0 else parts[b]) for x, y in ((-0.9, 0.85), (0.9, 0.85), (0.9, -0.85), (-0.9, -0.85))])
            vs.append(13 - 60 * (t - 0.9) if t >= 0.9 else 86 - 77 * max(0, t))
        strips(rows, [66, 86, 88, 64, 66], [max(1, v) for v in vs])
        face(rows[-1], [(76, 3)] * 4)
        if s < 0 and n == 'Ring':  # she's married, and you're to know it
            c = o + ax * ln * 0.24
            band = [[vert(P(*(c + ax * h + side * (x * r * 1.12) + back * (y * r * 1.12))), parts[0]) for x, y in ((-0.9, 0.85), (0.9, 0.85), (0.9, -0.85), (-0.9, -0.85))] for h in (-0.35, 0.35)]
            strips(band, [67, 74, 67, 74, 67], [96, 102])
            c += back * r * 1.15
            g = [vert(P(*(c + v)), parts[0]) for v in (side * 0.75, ax * 0.75, side * -0.75, ax * -0.75, back * 0.8)]
            for i in range(4):
                face([g[i], g[(i + 1) % 4], g[4]], [(74, 116), (68, 116), (68, 110)])
    # her forearm, aimed on its own from the wrist (Sleeve); then what's left of the sleeve
    ring = lambda z, r, flat=0.86, jag=0: [vert(WRIST[s] + V(s * r * sin(i * tau / 6 + pi / 6 + pi), r * flat * cos(i * tau / 6 + pi / 6 + pi), z + (jag if i % 2 else -jag)) * (1.06 if rage else 1), sl) for i in range(6)]
    around = [2 + 60 * i / 6 for i in range(7)]
    cloth = [88.5 + 39 * i / 6 for i in range(7)]
    if rage:
        strips([ring(-24, 4.1), ring(-9, 3.6), ring(0.6, 2.4)], around, [127, 60, 30])
        strips([ring(-60, 8.6), ring(-26, 6.4), ring(-15.5, 6.6, 0.9, 1.8)], cloth, [127, 60, 1])
    else:
        strips([ring(-7, 2.7), ring(0.6, 2.2)], around, [118, 98])
        strips([ring(-60, 8.4), ring(-24, 6.2), ring(-4.6, 4.7), ring(-6, 3.4)], cloth, [127, 74, 1, 4])


def bag(rage):
    """hanging from her fist: long ways across, its clasp to the viewer"""
    big = 1.08 if rage else 1
    P = lambda u, d, n: vert(GRIP + V(u, -n, -d) * big, 'Bag')
    top, low = 11.5, 32
    c = {(u, n, d): P(u * (11.4 if d == top else 13.8), d, n * (3.2 if d == top else 6.4)) for u in (-1, 1) for n in (-1, 1) for d in (top, low)}
    for n in (1, -1):
        face([c[-1, n, top], c[1, n, top], c[1, n, low], c[-1, n, low]], [(128.3, 0.3), (207.7, 0.3), (207.7, 59.7), (128.3, 59.7)])
    for u in (1, -1):
        face([c[u, 1, top], c[u, -1, top], c[u, -1, low], c[u, 1, low]], [(218, 0.5), (246, 0.5), (255.5, 59.5), (208.5, 59.5)])
    face([c[-1, 1, top], c[1, 1, top], c[1, -1, top], c[-1, -1, top]], [(130, 82), (206, 82), (206, 98), (130, 98)])
    face([c[-1, 1, low], c[1, 1, low], c[1, -1, low], c[-1, -1, low]], [(130, 104), (206, 104), (206, 124), (130, 124)])
    # its handles: three-sided, so they've a shape whichever way they're swung
    for n in (1, -1):
        path = [V(-6.6, top + 4, 3.9), V(-5.6, 3.4, 1.8), V(-2.6, 0.4, 0.8), V(2.6, 0.4, 0.8), V(5.6, 3.4, 1.8), V(6.6, top + 4, 3.9)]
        rows = []
        for i, p in enumerate(path):
            d = (path[min(i + 1, 5)] - path[max(i - 1, 0)]).normalized()
            a = V(0, 0, 1)
            a = (a - d * a.dot(d)).normalized()
            b = d.cross(a)
            rows.append([P(*(lambda q: (q.x, q.y, n * q.z))(p + (a * cos(k * tau / 3) + b * sin(k * tau / 3)) * 0.85)) for k in range(3)])
        for j, (A, C) in enumerate(zip(rows, rows[1:])):
            for k in range(3):
                m = (k + 1) % 3
                face([A[k], A[m], C[m], C[k]], [(130 + 15 * j, 63 + 5 * k), (130 + 15 * j, 67 + 5 * k), (145 + 15 * j, 67 + 5 * k), (145 + 15 * j, 63 + 5 * k)])
    if rage:  # it's on fire, a bit
        for u, n, h in ((-10, 6.6, 9), (-3, 6.8, 6), (6, 6.8, 11), (11, 6.4, 7), (0, -6.6, 13)):
            face([P(u - 2.2, 32, n), P(u + 2.2, 32, n), P(u + 0.8, 32 - h, n * 1.4)], [(82, 112)] * 3)


out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'additions')
os.makedirs(out, exist_ok=True)
for name, rage in (('Calm', False), ('Rage', True)):
    png = os.path.join(out, f'MotherHands{name}.png')
    atlas.paint_hands(rage, png)
    B.start()
    hand(1, rage)
    hand(-1, rage)
    bag(rage)
    B.mesh(name, png, (256, 128))

# ---------------------------------------------------------------- moving them
WORLD, LAST = {}, {}
RX = lambda a: Quaternion((1, 0, 0), radians(a))
RY = lambda a: Quaternion((0, 1, 0), radians(a))


def put(name, pos, q, f):
    """set a bone from where it should be in the world"""
    home, parent = B.HEAD[name], B.PARENT[name]
    pp, pq, ph = (*WORLD[parent], B.HEAD[parent]) if parent in WORLD else (V(0, 0, 0), Quaternion(), V(0, 0, 0))
    WORLD[name] = (Vector(pos), q.copy())
    local, shift = pq.inverted() @ q, pq.inverted() @ (Vector(pos) - pp) - (home - ph)
    b = B.rig.pose.bones[name]
    base = B.REST[name]
    r = base.inverted() @ local @ base
    if name in LAST and LAST[name].dot(r) < 0:
        r = -r
    LAST[name] = r.copy()
    b.rotation_quaternion, b.location = r, base.inverted() @ shift * 0.01
    b.keyframe_insert('rotation_quaternion', frame=f + 1)
    if name.startswith('Wrist'):
        b.keyframe_insert('location', frame=f + 1)


def curl(name, q, f):
    pp, pq = WORLD[B.PARENT[name]]
    put(name, pp + pq @ (B.HEAD[name] - B.HEAD[B.PARENT[name]]), pq @ q, f)


def shape(s, g, f):
    """g: (base, mid, tip) for each finger; thumb (across, down, tip); how far they're spread"""
    four, (across, down, tip), spread = g
    for j, (n, (a, b, c)) in enumerate(zip(NAMES, four)):
        curl(n + L(s), RY(s * (j - 1.5) * spread) @ RX(-a), f)
        curl(n + 'Mid' + L(s), RX(-b), f)
        curl(n + 'Tip' + L(s), RX(-c), f)
    curl('Thumb' + L(s), RY(s * across) @ RX(-down), f)
    curl('ThumbTip' + L(s), RY(s * tip * 0.5) @ RX(-tip), f)


def arm(s, pos, q, elbow, f):
    put('Wrist' + L(s), pos, q, f)
    d = (Vector(elbow) - Vector(pos)).normalized()
    own = q @ V(0, 0, -1)
    put('Sleeve' + L(s), pos, own.rotation_difference(d) @ q, f)


def blend(A, C, t):
    if isinstance(A, Quaternion):
        return A.slerp(C if A.dot(C) >= 0 else -C, t)
    if isinstance(A, Vector):
        return A.lerp(C, t)
    if isinstance(A, tuple):
        return tuple(blend(a, b, t) for a, b in zip(A, C))
    return A + (C - A) * t


def track(keys, f):
    if f <= keys[0][0]:
        return keys[0][1]
    for (a, A), (b, C) in zip(keys, keys[1:]):
        if f <= b:
            t = (f - a) / (b - a)
            return blend(A, C, t * t * (3 - 2 * t))
    return keys[-1][1]


point = lambda z, y: frame3(Vector(z).normalized(), Vector(y))


def frame3(z, y):
    """a hand's turn, from where its fingers point and which way its palm faces"""
    from mathutils import Matrix
    y = (y - z * y.dot(z)).normalized()
    return Matrix((y.cross(z), y, z)).transposed().to_quaternion()


def right(pose, f, grip=1.0):
    """pose: (her wrist, where her fingers point, which way the bag hangs, which way it runs)"""
    pos, z, hang, along = pose
    hang, along = hang.normalized(), along.normalized()
    along = (along - hang * along.dot(hang)).normalized()
    z = z.normalized()
    x = (along - z * along.dot(z)).normalized()  # (her knuckles run the way its handles do)
    arm(1, pos, frame3(z, z.cross(x)), (46, 6, -46), f)
    shape(1, (((74 * grip, 88, 52),) * 4, (28, 40, 34), -3), f)
    p, q = WORLD['Wrist_R']
    put('Bag', p + q @ (B.HEAD['Bag'] - B.HEAD['Wrist_R']), swing(V(0, 0, -1), V(1, 0, 0), hang, along), f)


def left(pose, g, f):
    arm(-1, pose[0], point(pose[1], pose[2]), (-46, 6, -46), f)
    shape(-1, g, f)


def clip(name, frames, pose):
    LAST.clear()

    def key(f):
        WORLD.clear()
        pose(f)
    B.action(name, frames, 30, key)


EASY = (((14, 20, 12), (20, 26, 16), (28, 34, 20), (36, 40, 24)), (4, 10, 14), 3)
PROPER = (((8, 30, 18), (14, 34, 20), (20, 38, 22), (22, 36, 20)), (2, 12, 14), 2)
CLAW = (((-12, 62, 48), (-8, 64, 50), (-6, 64, 50), (-4, 60, 48)), (-16, 14, 40), 11)
FIST = (((74, 90, 54), (78, 92, 56), (80, 92, 56), (82, 90, 54)), (30, 38, 34), -3)
FLAT = (((2, 6, 4),) * 4, (-6, 4, 4), 4)

# held up off the floor (it's never been put down on one), its clasp out where people can see it
REST = (V(25, 54, -3), V(-0.1, 0.8, -0.6), V(0.06, 0.3, -1), V(1, -0.3, 0))
OTHER = (V(-23, 44, -20), V(0.5, 0.75, 0.42), V(0.45, 0.1, -0.9))
sway = lambda r, dx, dz, a, b: (r[0] + V(dx, 0, dz), r[1], r[2] + V(a, b, 0), r[3])


def idle(f):
    w, v = sin(tau * f / 60), sin(tau * f / 60 - 0.9)
    right(sway(REST, 0.3 * w, 0.5 * w, 0.03 * v, 0.02 * w), f)
    left((OTHER[0] + V(-0.2 * w, 0, 0.5 * v), OTHER[1], OTHER[2] + V(0.05 * w, 0, 0)), blend(EASY, PROPER, 0.5 + 0.5 * w), f)


clip('Idle', 60, idle)

# winds up to 4 (a heavy holds there), lands on 7, back by 30: round from her right and across
wound = (V(33, 34, 1), V(0.2, 0.5, 0.8), V(0.75, 0.25, 0.6), V(-0.4, 0.3, 0.8))
struck = (V(9, 52, -7), V(-0.7, 0.75, 0.1), V(-0.72, 0.7, 0.02), V(0.1, 0.25, 1))
across = (V(-11, 45, -13), V(-0.9, 0.35, -0.1), V(-0.95, 0.15, -0.25), V(-0.05, 0.4, 1))
under = (V(6, 42, -24), V(-0.3, 0.8, -0.5), V(-0.5, 0.2, -0.85), V(1, 0.4, -0.3))


def strike(f):
    right(track([(0, REST), (4, wound), (7, struck), (11, across), (18, under), (30, REST)], f), f)
    left(track([(0, OTHER), (4, (V(-19, 40, -14), V(0.4, 0.6, 0.7), V(0.6, 0.6, -0.4))), (8, (V(-33, 36, -26), V(0.1, 0.8, 0.3), V(0.5, 0, -0.9))), (18, (V(-31, 38, -26), V(0.2, 0.8, 0.3), V(0.5, 0, -0.9))), (30, OTHER)], f),
         track([(0, EASY), (4, FLAT), (10, EASY)], f), f)


clip('Strike', 30, strike)

# in it: both fists up, and shaking
MAD = (V(24, 50, -4), V(-0.15, 0.7, -0.1), V(0.12, 0.3, -1), V(1, -0.35, 0))
MADL = (V(-19, 40, -13), V(0.3, 0.45, 0.85), V(0.85, -0.35, -0.2))
shudder = lambda f, k=1: V((0.5, -0.4, 0.2, -0.55, 0.35)[f % 5], 0, (-0.3, 0.45, -0.5, 0.25, 0.1)[f % 5]) * k


def fume(f):
    w, v = sin(tau * f / 30), sin(tau * f / 15)
    right((MAD[0] + V(0.6 * w, 0, 1.1 * v) + shudder(f, 0.7), MAD[1], MAD[2] + V(0.16 * sin(tau * f / 15 - 0.8), 0.06 * w, 0), MAD[3]), f)
    left((MADL[0] + V(0.8 * w, 0, 1.2 * v) + shudder(f + 2, 0.8), MADL[1], MADL[2]), blend(CLAW, FIST, 0.5 - 0.5 * cos(tau * f / 30)), f)


clip('RageIdle', 30, fume)

swept = (V(36, 32, 8), V(0.4, 0.4, 0.8), V(0.8, 0.1, 0.65), V(-0.4, 0.3, 0.8))
into = (V(3, 56, 0), V(-0.5, 0.85, 0.1), V(-0.55, 0.85, 0.05), V(0, 0.1, 1))
gone = (V(-26, 38, -8), V(-0.95, 0.2, 0), V(-1, -0.05, -0.1), V(0, 0.4, 1))
back = (V(20, 38, -26), V(-0.1, 0.8, -0.3), V(-0.2, 0.4, -0.9), V(1, -0.2, 0))


def lash(f):
    a = track([(0, MAD), (4, swept), (7, into), (11, gone), (19, back), (30, MAD)], f)
    right((a[0] + shudder(f, 0.8), *a[1:]), f)
    p = track([(0, MADL), (4, (V(-13, 46, -8), V(0.4, 0.8, 0.4), V(0.7, -0.4, -0.5))), (8, (V(-36, 34, -20), V(0, 0.5, 0.8), V(0.9, 0, 0))), (18, (V(-34, 36, -20), V(0, 0.5, 0.8), V(0.9, 0, 0))), (30, MADL)], f)
    left((p[0] + shudder(f + 3, 0.8), p[1], p[2]), track([(0, CLAW), (4, FIST), (30, CLAW)], f), f)


clip('RageStrike', 30, lash)

# her special. A hand comes up, one moment please; it closes, it shakes; and on 9 it's out
wait = (V(-10, 44, -12), V(0.02, 0.1, 1), V(0.05, 1, -0.05))
shut = (V(-9, 40, -9), V(0.1, 0.2, 1), V(0.1, 1, 0))
burst = (V(-31, 46, 6), V(-0.35, 0.35, 0.9), V(0.5, 0.85, -0.1))
heft = (V(20, 42, -13), V(-0.1, 0.8, -0.5), V(0, 0, -1), V(1, -0.2, 0))
flung = (V(33, 46, 9), V(0.4, 0.5, 0.7), V(0.55, 0.35, 0.75), V(-0.5, 0.2, 0.6))


def erupt(f):
    k = f / 8 if f < 9 else max(0, 1.4 * (1 - (f - 9) / 20))
    a = track([(0, REST), (6, heft), (8, heft), (11, flung), (20, flung), (33, MAD)], f)
    right((a[0] + shudder(f, 1.5 * k), *a[1:]), f)
    a = track([(0, OTHER), (4, wait), (6, shut), (8, shut), (11, burst), (20, burst), (33, MADL)], f)
    left((a[0] + shudder(f + 2, 1.6 * k), a[1], a[2]), track([(0, EASY), (4, FLAT), (7, FIST), (8, FIST), (11, CLAW), (33, CLAW)], f), f)


clip('Rage', 33, erupt)

# and it's over: she sees to her cuff
fix = (V(5, 41, -15), V(0.93, 0.35, 0.05), V(0.1, 0.3, -0.95))


def compose(f):
    held = (V(24, 45, -11), V(-0.35, 0.75, -0.4), V(0, 0, -1), V(1, -0.2, 0))
    right(track([(0, MAD), (12, held), (28, held), (40, REST)], f), f)
    p = track([(0, MADL), (12, fix), (17, (fix[0] + V(3.5, -0.5, -2), *fix[1:])), (22, fix), (27, (fix[0] + V(3.5, -0.5, -2), *fix[1:])), (40, OTHER)], f)
    left(p, track([(0, CLAW), (10, PROPER), (28, PROPER), (40, EASY)], f), f)


clip('Compose', 40, compose)
B.export(os.path.join(out, 'MotherHands.glb'))
