"""How Grace moves, 24 a second, for Bridezilla (js/bridezilla.js): she's at the heart of it, and all eight of you answer to her.

    Idle      (4 s, loops)   in the heart, before anything's happened: hands together, weight on one hip, looking about
    Summon    (2 s, once)    calls them in: arms up and out wide, chin up. Ends in Anchor
    Anchor    (2 s, loops)   holding all eight together: arms out, low, as if she's got hold of the lines to each of them
    Command   (1.5 s, once)  points the way: her right arm straight out in front, her left hand to her hip. Ends in Anchor
    Reveal    (2.5 s, once)  Bridezilla's whole: a turn on the spot, the veil flying, and both arms up. Ends held up
    Brace     (0.75 s, once) it's hit you: back from it, arms up across her face. Ends in Anchor
    Cheer     (1 s, loops)   won: fists up, one after the other, up on her toes

Every bone's turn is worked out in the body's own axes (cm, facing -Y), as in the women's (scripts/guests/women/moves.py):
x tips a bone that points up forward (one that hangs, back), y rolls it to her right, z turns it to her left. Her legs and her
arms reach for where their feet and hands should be; her skirt and veil hang on springs, and her legs push the skirt out.
"""
import bpy, math
from mathutils import Matrix, Quaternion, Vector

TAU = math.tau
FPS = 24
CLIPS = {'Idle': (96, True), 'Summon': (48, False), 'Anchor': (48, True), 'Command': (36, False), 'Reveal': (60, False), 'Brace': (18, False), 'Cheer': (24, True)}
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))


def rot(x=0, y=0, z=0):
    r = math.radians
    return Quaternion(Z, r(z)) @ Quaternion(X, r(x)) @ Quaternion(Y, r(y))


def smooth(a, b, x):
    k = min(1, max(0, (x - a) / (b - a)))
    return k * k * (3 - 2 * k)


def lerp(a, b, k):
    return a + (b - a) * k


def mixv(a, b, k):
    return tuple(lerp(p, q, k) for p, q in zip(a, b))


def keys(t, pts):  # eased from key to key
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t <= t1:
            k = smooth(t0, t1, t)
            return mixv(v0, v1, k) if isinstance(v0, tuple) else lerp(v0, v1, k)
    return pts[-1][1]


# where her hands go (her wrists, cm, in her chest's own frame at rest), and which way her elbows point
CLASPED = {1: ((3.0, -15.0, 101.0), (1, 0.5, -0.3)), -1: ((-4.0, -16.5, 103.0), (-1, 0.5, -0.3))}
OUT = {1: ((51.0, -14.0, 126.0), (0.2, 0.6, -1)), -1: ((-51.0, -14.0, 126.0), (-0.2, 0.6, -1))}
WIDE = {1: ((44.0, -12.0, 170.0), (0.7, 0.4, -1)), -1: ((-44.0, -12.0, 170.0), (-0.7, 0.4, -1))}
HIGH = {1: ((26.0, -8.0, 183.0), (1, 0.3, -0.4)), -1: ((-26.0, -8.0, 183.0), (-1, 0.3, -0.4))}
POINT = ((-14.0, -47.0, 146.0), (-0.3, 0.3, -1))
HIP = ((17.0, 1.0, 106.0), (1, 0.6, 0.1))
GUARD = {1: ((-5.0, -23.0, 158.0), (0.8, 0.2, -1)), -1: ((6.0, -21.0, 151.0), (-0.8, 0.2, -1))}
FIST = {1: ((22.0, -9.0, 184.0), (1, 0.3, -0.3)), -1: ((-22.0, -9.0, 184.0), (-1, 0.3, -0.3))}
LOW = {1: ((31.0, -12.0, 152.0), (1, 0.4, -0.6)), -1: ((-31.0, -12.0, 152.0), (-1, 0.4, -0.6))}
# She pilots Bridezilla from a chair in its helmet (js/bridezilla.js): every clip is played sitting, her hands on the
# two sticks where they'd be clasped or held out, her seat 44 cm down from where her hips stand, her feet on the floor
SEATED = True
DROP = 44.0
STICKS = {1: ((19.0, -27.0, 101.0), (1, 0.3, -0.6)), -1: ((-19.0, -27.0, 101.0), (-1, 0.3, -0.6))}
if SEATED:
    CLASPED = OUT = STICKS
    HIP = STICKS[1]


def blend(a, b, k):
    return {s: (mixv(a[s][0], b[s][0], k), mixv(a[s][1], b[s][1], k)) for s in (1, -1)}


def body(clip, t):
    """One moment of a clip: where her hips are, how each part's turned, where her hands and feet are."""
    P = dict(hips=Vector((0, 0, 0)), Hips=(0, 0, 0), Spine=(0, 0, 0), Chest=(0, 0, 0), Neck=(0, 0, 0), Head=(0, 0, 0), shrug=(0, 0), spin=0)
    feet = {1: (Vector((0, 0, 0)), 0, 0), -1: (Vector((0, 0, 0)), 0, 0)}  # (off where it stands, toes down, toes out)
    hands = CLASPED
    a = TAU * t
    br = math.sin(2 * a)  # breath
    if clip == 'Idle':  # weight on her right hip, the left knee soft, looking about her
        sway = math.sin(a)
        look = 10 * math.sin(a + 0.6) + 4 * math.sin(3 * a)
        P.update(hips=Vector((-2.2 + 0.5 * sway, 0, -1.0 + 0.12 * br)), Hips=(0, 4.5 - 0.8 * sway, -4), Spine=(-1.5, -3 + 0.6 * sway, 2), Chest=(-2.5 + 0.9 * br, -3, 3 + 1.2 * sway),
                 Head=(-0.5 - 0.6 * br, 5 + 2 * sway, look))
        feet = {-1: (Vector((0.8, 0.5, 0)), 0, 5), 1: (Vector((-2.4, -6, 0)), 7, 13)}
        hands = {s: ((h[0] + 0.6 * sway, h[1], h[2] + 0.4 * br), e) for s, (h, e) in CLASPED.items()}
    elif clip == 'Summon':
        up = keys(t, [(0, 0), (0.12, -0.25), (0.62, 1), (1, 1)])  # (a breath in first)
        wide = smooth(0.62, 1, t)
        hands = blend(blend(CLASPED, WIDE, max(0, up)), OUT, wide)
        lift = keys(t, [(0, 0), (0.15, -1), (0.6, 1), (1, 0)])
        P.update(hips=Vector((0, 0, -1.2 * (1 - wide) + 1.4 * lift)), Hips=(-2 * lift, 0, 0), Spine=(-3 * up, 0, 0), Chest=(-5 * up + 3 * wide, 0, 0), Neck=(-3 * up, 0, 0),
                 Head=(-10 * up + 12 * wide, 0, 0), shrug=(4 * up, 4 * up))
        feet = {1: (Vector((-1.2, -2 * up, 0)), 0, 8), -1: (Vector((1.2, 2.5 * up, 0)), 6 * up, 8)}
    elif clip == 'Anchor':  # holding all of them: low, wide, leaning into it a little
        pull = math.sin(a)
        hands = {s: ((h[0] + 1.5 * pull * s, h[1] - 1.5 * math.sin(a + s), h[2] + 2.5 * math.sin(a + 0.8 * s)), e) for s, (h, e) in OUT.items()}
        P.update(hips=Vector((0, 0.6 * pull, -2.0 + 0.4 * br)), Hips=(2, 0, 1.5 * pull), Spine=(2.5, 0, -1.2 * pull), Chest=(3 + 0.9 * br, 0, -1.5 * pull), Neck=(-2, 0, 0.6 * pull),
                 Head=(2 - 0.5 * br, 2 * math.sin(a + 0.4), 2.5 * pull))
        feet = {1: (Vector((-1.5, -3.0, 0)), 0, 10), -1: (Vector((1.5, 3.0, 0)), 4, 10)}
    elif clip == 'Command':
        go = keys(t, [(0, 0), (0.2, -0.3), (0.42, 1), (0.75, 1), (1, 0)])
        k = max(0, go)
        hands = {-1: (mixv(OUT[-1][0], POINT[0], k), mixv(OUT[-1][1], POINT[1], k)), 1: (mixv(OUT[1][0], HIP[0], smooth(0, 0.4, t) * (1 - smooth(0.75, 1, t))), mixv(OUT[1][1], HIP[1], k))}
        P.update(hips=Vector((0, -2 * k, -2)), Hips=(3 * k, 0, 10 * k), Spine=(3 + 3 * k, 0, 6 * k), Chest=(3 + 4 * k, 2 * k, 10 * k), Neck=(-3 * k, 0, -12 * k),
                 Head=(-2 * k, -3 * k, -14 * k))
        feet = {1: (Vector((-1.5, 2.0 * k - 3, 0)), 6 * k, 10), -1: (Vector((1.5, -6.0 * k + 3, 0)), 0, 8)}
    elif clip == 'Reveal':
        spin = 360 * smooth(0.06, 0.62, t)
        up = smooth(0.58, 0.82, t)
        dip = keys(t, [(0, 0), (0.08, 1), (0.2, 0), (0.6, 0), (0.7, 0.6), (0.82, 0), (1, 0)])
        hands = blend(blend(OUT, LOW, smooth(0.0, 0.2, t)), HIGH, up)
        P.update(spin=spin, hips=Vector((0, 0, -4 * dip + 1.5 * up)), Spine=(3 * dip - 4 * up, 0, -10 * dip), Chest=(4 * dip - 6 * up, 0, -8 * dip), Neck=(-3 * up, 0, 0),
                 Head=(-4 * dip - 14 * up, 0, 10 * dip), shrug=(5 * up, 5 * up))
        feet = {1: (Vector((-2.4 * up, -1.5, 0)), 10 * up, 6), -1: (Vector((2.4 * up, 1.5, 0)), 10 * up, 6)}
    elif clip == 'Brace':
        hit = keys(t, [(0, 0), (0.18, 1), (0.55, 0.8), (1, 0)])
        jolt = math.sin(t * 50) * (1 - t) * 0.6
        hands = blend(OUT, GUARD, hit)
        P.update(hips=Vector((0, 5 * hit, -3 * hit)), Hips=(-4 * hit, 0, 0), Spine=(-6 * hit + jolt, 0, 0), Chest=(-8 * hit, jolt, 6 * hit), Neck=(10 * hit, 0, 0),
                 Head=(14 * hit, 4 * hit, -16 * hit), shrug=(9 * hit, 9 * hit))
        feet = {1: (Vector((-1.5, 2 * hit - 3, 0)), 0, 10), -1: (Vector((1.5, 9 * hit + 3, 0)), 14 * hit, 10)}
    elif clip == 'Cheer':  # up on her toes, a fist and then the other
        bounce = abs(math.sin(math.pi * 2 * t))
        sL, sR = 0.5 + 0.5 * math.cos(a), 0.5 - 0.5 * math.cos(a)
        hands = {1: (mixv(LOW[1][0], FIST[1][0], sL), FIST[1][1]), -1: (mixv(LOW[-1][0], FIST[-1][0], sR), FIST[-1][1])}
        P.update(hips=Vector((0, 0, 2.5 * bounce)), Spine=(-3, 0, 3 * math.cos(a)), Chest=(-4, 0, 4 * math.cos(a)), Head=(-10 + 2 * bounce, 3 * math.sin(a), -4 * math.cos(a)),
                 shrug=(4 * sL, 4 * sR))
        feet = {1: (Vector((-1.6, -2, 0)), 14 + 6 * bounce, 8), -1: (Vector((1.6, 2, 0)), 14 + 6 * bounce, 8)}
    if SEATED:  # in the chair: down, back against it, knees out in front, feet on the floor; nothing that'd lift her off it
        h = P['hips']
        P['hips'] = Vector((h.x * 0.3, 3.0, -DROP + min(0.0, h.z) * 0.3))
        P['Hips'] = (0, 0, P['Hips'][2] * 0.3)
        P['Spine'] = (P['Spine'][0] - 5, P['Spine'][1], P['Spine'][2])
        P['spin'] = 0
        feet = {s: (Vector((s * 1.8, -40.0, 0)), 0, 6) for s in (1, -1)}
    return P, feet, hands


def aim(a0, a1, b0, b1, bend0, bend1):
    """the turn that takes the direction a0->a1 to b0->b1, the bend0 side of it to bend1"""
    def frame(v, w):
        v = v.normalized()
        w = (w - v * w.dot(v)).normalized()
        return Matrix((v, w, v.cross(w))).transposed()
    return (frame(b1 - b0, bend1) @ frame(a1 - a0, bend0).transposed()).to_quaternion()


def reach(root, goal, L1, L2, hint):
    """two bones from root, the far end at goal (or as near as it gets), bending towards hint"""
    d = goal - root
    far = min(d.length, (L1 + L2) * 0.9985)
    d.normalize()
    goal = root + d * far
    side = (hint - d * hint.dot(d)).normalized()
    along = (L1 * L1 - L2 * L2 + far * far) / (2 * far)
    return root + d * along + side * math.sqrt(max(0, L1 * L1 - along * along)), goal


def make(rig, B, K, u):
    rest = {n: rig.data.bones[n].matrix_local.to_quaternion() for n in B}
    head = {n: Vector(B[n][0]) for n in B}
    tail = {n: Vector(B[n][1]) for n in B}
    order = list(B)  # (parents come first)
    for pb in rig.pose.bones:
        pb.rotation_mode = 'QUATERNION'
    rig.animation_data_create()
    bpy.context.scene.render.fps = FPS

    for clip, (length, loop) in CLIPS.items():
        spring = {}  # skirt and veil carry on from the last time round, so a loop has no seam

        def swing(name, target, stiff, damp):
            v = spring.setdefault(name, [list(target), [0.0] * len(target)])
            for _ in range(4):
                dt = 1 / FPS / 4
                for i, g in enumerate(target):
                    v[1][i] += (stiff * (g - v[0][i]) - damp * v[1][i]) * dt
                    v[0][i] += v[1][i] * dt
            return v[0]

        frames = []
        for lap in range(4 if loop else 1):
            frames = []
            last = None
            for f in range(length + 1 if not loop else length):
                t = f / length
                P, feet, hands = body(clip, t)
                D, at = {'Root': Quaternion()}, {'Root': Vector()}  # each bone's turn from rest, and where its head is
                spin = Quaternion(Z, math.radians(P.get('spin', 0)))

                def child(n, d=None):
                    p = B[n][2]
                    at[n] = at[p] + D[p] @ (head[n] - head[p])
                    D[n] = d if d is not None else D[p].copy()

                D['Hips'] = spin @ rot(*P['Hips'])
                at['Hips'] = spin @ (head['Hips'] + P['hips'])
                for n in ('Spine', 'Chest', 'Neck', 'Head'):
                    child(n, D[B[n][2]] @ rot(*P[n]))
                chest = lambda p: at['Chest'] + D['Chest'] @ (Vector(p) - head['Chest'])
                for s, l in ((1, '.L'), (-1, '.R')):
                    sh, ua, fa, ha = [k + l for k in ('Shoulder', 'UpperArm', 'Forearm', 'Hand')]
                    child(sh, D['Chest'] @ rot(0, -s * P['shrug'][s < 0], 0))
                    child(ua)
                    goal, hint = hands[s]
                    L1, L2 = (head[fa] - head[ua]).length, (head[ha] - head[fa]).length
                    bend = D['Chest'] @ Vector(hint)
                    elbow, wrist = reach(at[ua], chest(goal), L1, L2, bend)
                    back = Vector((s * 0.3, 1, -0.2))  # (at rest, her elbows point back and out)
                    D[ua] = aim(head[ua], head[fa], at[ua], elbow, back, bend)
                    child(fa, aim(head[fa], head[ha], elbow, wrist, back, bend))
                    child(ha)
                    # the leg: the foot first
                    off, pitch, out = feet[s]
                    fd = spin @ rot(pitch, 0, s * out)
                    th, shn, fo, to = [k + l for k in ('Thigh', 'Shin', 'Foot', 'Toe')]
                    pivot = head[to] if pitch > 0 else Vector((head[fo].x, 4.4, 0.4))
                    goal = spin @ (pivot + off + rot(0, 0, s * out) @ rot(pitch) @ (head[fo] - pivot))
                    child(th)
                    hipj = at[th]
                    L1, L2 = (head[shn] - head[th]).length, (head[fo] - head[shn]).length
                    ahead = spin @ rot(0, 0, P['Hips'][2] * 0.5 + s * out * 0.6) @ Vector((-s * 0.05, -1, 0))
                    knee, goal = reach(hipj, goal, L1, L2, ahead)
                    front = Vector((0, -1, 0))
                    D[th] = aim(head[th], head[shn], hipj, knee, front, ahead)
                    child(shn, aim(head[shn], head[fo], knee, goal, front, ahead))
                    child(fo, fd)
                    child(to, fd @ rot(-max(0, pitch) if off.z < 3 else -min(18, max(0, pitch))))

                # the veil: it follows her head, late, and hangs back towards straight down
                turn = P['Hips'][2] + P['Spine'][2] + P['Chest'][2] + P['Neck'][2] + P['Head'][2] + P.get('spin', 0)
                roll = P['Hips'][1] + P['Spine'][1] + P['Chest'][1] + P['Neck'][1] + P['Head'][1]
                nod = P['Hips'][0] + P['Spine'][0] + P['Chest'][0] + P['Neck'][0] + P['Head'][0]
                bounce = P['hips'].z
                was = last or (turn, roll, nod, bounce)
                vt, vr, vn, vz = [(p - q) * FPS for p, q in zip((turn, roll, nod, bounce), was)]
                last = (turn, roll, nod, bounce)
                for n, k, give in (('Veil.1', 0.5, 1.0), ('Veil.2', 0.7, 1.5), ('Veil.3', 0.8, 2.0)):
                    x = -nod * k * 0.7 - give * vz * 0.2 + min(40, abs(vt) * 0.06) * give  # (out behind her when she turns)
                    y = -roll * k * 0.8 - give * vr * 0.05
                    z = -vt * 0.012 * give
                    x, y, z = swing(n, (x, y, z), 150 if n == 'Veil.1' else 90, 11 if n == 'Veil.1' else 8)
                    child(n, D[B[n][2]] @ rot(max(-6, x), max(-25, min(25, y)), max(-30, min(30, z))))

                # skirt: eight strips, each let hang, swung by her hips, and pushed out by whatever leg's behind it
                Hq = D['Hips'].inverted()
                legs = []
                for s, l in ((1, '.L'), (-1, '.R')):
                    A, Kn, F = [Hq @ (at[n + l] - at['Hips']) + head['Hips'] for n in ('Thigh', 'Shin', 'Foot')]
                    for q in range(9):
                        legs.append((A.lerp(Kn, q / 8), lerp(7.4, 4.6, q / 8)))
                        legs.append((Kn.lerp(F, q / 8), lerp(5.0, 3.6, q / 8)))
                hang = D['Hips'].inverted() @ Vector((0, 0, -1))
                for c in range(8):
                    a = TAU * c / 8
                    uv = Vector((math.sin(a), -math.cos(a), 0))
                    n1, n2 = f'Skirt.{c}', f'Hem.{c}'
                    h, md, end = head[n1], head[n2], tail[n2]
                    flat = lambda p: p.x * uv.x + p.y * uv.y
                    want = [0, 0]
                    for k, (p0, p1) in enumerate(((h, md), (md, end))):
                        z0, z1 = (p1.z + p0.z) / 2 + 3, p1.z - 5
                        need = 0
                        for q, r in legs:
                            if q.z < z1 - 2 or q.z > z0 + 4:
                                continue
                            wide = abs(q.x * uv.y - q.y * uv.x)
                            if wide > 15 or flat(q) < 0:
                                continue
                            k2 = min(1, max(0, (h.z - q.z) / (h.z - end.z)))
                            if k2 < 0.18:
                                continue
                            cloth = lerp(flat(h), flat(end), k2)
                            need = max(need, (flat(q) + r + 4.2 - cloth) / max(0.35, k2))
                        want[k] = need
                    L = h.z - end.z
                    v0 = (flat(hang) * 0.75) * 57
                    flare = 15 * math.sin(math.pi * smooth(0.06, 0.7, t)) if P.get('spin') else 0
                    soft = v0 * 0.8 + flare - vz * 0.05
                    out1 = math.degrees(math.atan2(want[0], L))
                    out2 = math.degrees(math.atan2(want[1], L))
                    got = swing(n1, (soft, -vt * 0.02), 150, 12)
                    got2 = swing(n2, (soft * 0.35 - vz * 0.06, -vt * 0.03), 90, 8)
                    s1 = swing(n1 + 'leg', (max(out1, out2 * 0.8),), 700, 40)[0]
                    x1 = max(got[0], max(out1, out2 * 0.8), s1, -13)
                    x2 = max(min(got2[0], 14), -10 if x1 > 6 else -4, (out2 - x1) * 1.2)
                    if SEATED:  # (her lap: the front of the gown out over her knees, then down to her ankles)
                        f = max(0.0, -uv.y) ** 0.35
                        x1 = lerp(x1, 96 + got[0] * 0.2, f)
                        x2 = lerp(x2, -x1 * 0.97 + got2[0] * 0.3, f)
                    across = Vector((0, 0, 1)).cross(uv)
                    turn_ = lambda q, tw: Quaternion(across, -math.radians(q)) @ Quaternion(Z, math.radians(max(-9, min(9, tw))))
                    child(n1, D['Hips'] @ turn_(x1, got[1]))
                    child(n2, D[n1] @ turn_(x2, got2[1]))
                frames.append((D, at['Hips']))
        if loop:
            frames.append(frames[0])

        act = bpy.data.actions.new(clip)
        act.use_fake_user = True
        rig.animation_data.action = act
        prev = {}
        for f, (D, hips) in enumerate(frames):
            for n in order:
                pb = rig.pose.bones[n]
                p = B[n][2]
                Dp = D[p] if p else Quaternion()
                q = rest[n].inverted() @ Dp.inverted() @ D[n] @ rest[n]
                if n in prev and prev[n].dot(q) < 0:
                    q.negate()
                prev[n] = q
                pb.rotation_quaternion = q
                if n != 'Root':
                    pb.keyframe_insert('rotation_quaternion', frame=f + 1)
                if n == 'Hips':
                    pb.location = rest[n].inverted() @ ((hips - head[n]) * u)
                    pb.keyframe_insert('location', frame=f + 1)
        rig.animation_data.action = None
    for pb in rig.pose.bones:
        pb.matrix_basis.identity()
