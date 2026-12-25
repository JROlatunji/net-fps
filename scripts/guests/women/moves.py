"""How the three of them move: Idle, Walk, Run, Strike, Special (the clips js/game.js plays, 24 a second).

Every bone's turn is worked out in the body's own axes (cm, facing -Y): x tips it forward, y rolls it to her
right, z turns it to her left. The legs reach for the feet (so a planted foot doesn't slide); the hair and the
skirt hang on springs, and the skirt's pushed out of the way by her legs. The arms are only for looking at in
Blender: in the game js/party-view.js moves them, whatever's here.
"""
import bpy, math
from mathutils import Matrix, Quaternion, Vector

TAU = math.tau
FPS = 24
CLIPS = {'Idle': (96, True), 'Walk': (24, True), 'Run': (16, True), 'Strike': (10, False), 'Special': (26, False)}
X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))


def rot(x=0, y=0, z=0):
    r = math.radians
    return Quaternion(Z, r(z)) @ Quaternion(X, r(x)) @ Quaternion(Y, r(y))


def smooth(a, b, x):
    k = min(1, max(0, (x - a) / (b - a)))
    return k * k * (3 - 2 * k)


def lerp(a, b, k):
    return a + (b - a) * k


def keys(t, pts):  # eased from key to key
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t <= t1:
            return lerp(v0, v1, smooth(t0, t1, t))
    return pts[-1][1]


# a foot through a stride. p: how far through; hold: how much of it it's on the ground; reach: half its travel (cm)
# back: forward (+ is behind her), up, and its pitch (+ is toes down)
def step(p, hold, reach, lift, kick):
    p %= 1
    if p < hold:
        q = p / hold
        pitch = lerp(-13, 0, smooth(0, 0.18, q)) + 30 * smooth(0.6, 1, q)
        return lerp(-reach, reach, q), 0, pitch
    q = (p - hold) / (1 - hold)
    e = smooth(0, 1, q)
    y = lerp(reach, -reach, e) + kick * 0.35 * math.sin(math.pi * min(1, q * 1.6)) * (q < 0.625)
    return y, lift * math.sin(math.pi * q) ** 1.2 + kick * max(0, math.sin(math.pi * min(1, q * 1.7))) * 0.5, lerp(30 + kick * 1.2, -13, smooth(0.15, 0.9, q))


def body(who, clip, t):
    """One moment of a clip: where her hips are, how each part's turned, where her feet are."""
    P = dict(hips=Vector((0, 0, 0)), Hips=(0, 0, 0), Spine=(0, 0, 0), Chest=(0, 0, 0), Neck=(0, 0, 0), Head=(0, 0, 0), shrug=(0, 0), arms=(0, 0), wind=0)
    feet = {1: (Vector((0, 0, 0)), 0, 0), -1: (Vector((0, 0, 0)), 0, 0)}  # (off where it stands, toes down, toes out)
    a = TAU * t
    limp = 1 if who == 'ex' else 0
    if clip == 'Idle':
        br = math.sin(2 * a)  # two breaths
        sway = math.sin(a)
        if who == 'maid':  # her weight on one hip, the other knee soft
            P.update(hips=Vector((2.6 + 0.5 * sway, 0, -1.2 + 0.12 * br)), Hips=(0, -5.5 - 0.8 * sway, 5), Spine=(-1.5, 4 + 0.6 * sway, -2), Chest=(-2.5 + 0.9 * br, 4, -4 - 1.5 * sway), Head=(1.5 - 0.6 * br, -5 - 1.5 * sway, 4 + 4 * math.sin(a + 0.8)))
            feet = {1: (Vector((-1.0, 0.5, 0)), 0, 4), -1: (Vector((3.2, -6.5, 0)), 9, 14)}
        elif who == 'flower':  # rocking on her heels, toes together
            up = max(0, math.sin(a)) ** 3
            P.update(hips=Vector((0.9 * sway, 0, -0.4 + 1.9 * up)), Hips=(0, -1.6 * sway, 7 * math.sin(a + 0.5)), Spine=(-1, 1.2 * sway, 0), Chest=(-2 + 0.8 * br, 0.8 * sway, 5 * math.sin(a + 0.2)), Head=(-1 - 0.5 * br, 7 * math.sin(a - 0.4), -4 * math.sin(a)))
            feet = {s: (Vector((-s * 1.6, 0, 0)), 15 * up, -7) for s in (1, -1)}
        else:  # weight thrown on one hip, tapping the other foot, glaring
            tap = max(0, math.sin(4 * a)) * (0.4 + 0.6 * (math.sin(a) > 0))
            P.update(hips=Vector((3.0, 0, -1.4 + 0.15 * br)), Hips=(2, -6.5, 8), Spine=(2, 4, -3), Chest=(3 + 1.4 * br, 5, -8 - 2 * sway), Head=(5 - 0.6 * br, 5 + 3 * math.sin(a + 1), 4 + 6 * sway), shrug=(3, 5))
            feet = {1: (Vector((-0.6, 1, 0)), 0, 6), -1: (Vector((-3.0, -6, 0)), 0, 20)}
            feet[-1] = (feet[-1][0], -11 * tap, 20)
    elif clip in ('Walk', 'Run'):
        run = clip == 'Run'
        hold = 0.36 if run else 0.6
        reach = {'maid': (25, 31), 'flower': (24, 32), 'ex': (26, 33)}[who][run]
        lift = {'maid': (3.5, 9), 'flower': (5, 13), 'ex': (3.5, 9)}[who][run]
        kick = {'maid': (3, 15), 'flower': (4, 13), 'ex': (3, 13)}[who][run]
        line = {'maid': 3.1, 'flower': 3.6, 'ex': 2.7}[who]  # (how near one line she puts her feet)
        for s in (1, -1):
            p = t + (0 if s > 0 else 0.5)
            y, z, pitch = step(p, hold, reach, lift, kick)
            feet[s] = (Vector((s * (line - 6.8), y - (3 if run else 0), z)), pitch, 3 if who != 'flower' else 0)
        # her left foot's in front at t=0 and under her at hold/2
        over = math.cos(TAU * (t - hold / 2))  # 1: her weight's on her left
        fwd = math.cos(a - (0.1 if run else 0.05) * TAU)  # 1: her left leg's in front
        bob = math.cos(2 * TAU * (t - hold / 2))
        hip = {'maid': (6.5, 6), 'flower': (4.5, 5), 'ex': (8, 6)}[who][run]
        turn = {'maid': (8, 10), 'flower': (7, 10), 'ex': (9, 11)}[who][run]
        rise = {'maid': (1.3, -3.0), 'flower': (1.9, -4.2), 'ex': (1.2, -2.8)}[who][run]
        low = -1.9 if not run else -4.0
        lean = {'maid': (0, 8), 'flower': (0, 6), 'ex': (4, 13)}[who][run]
        P.update(
            hips=Vector((over * (2.1 if not run else 1.2), 0, low + rise * bob)),
            Hips=(lean * 0.4 + 1.5, -hip * over, -turn * fwd),
            Spine=(lean * 0.35 - 1.5, hip * 0.75 * over, turn * 0.9 * fwd),
            Chest=(lean * 0.25 - 1.5 - 1.2 * bob * run, hip * 0.6 * over, turn * 1.0 * fwd),
            Neck=(-lean * 0.4, -hip * 0.1 * over, -turn * 0.4 * fwd),
            Head=(-lean * 0.45 + (0.8 * bob if who != 'ex' else 3), -hip * 0.35 * over + (2.5 * math.sin(a) if who == 'flower' else 0), -turn * 0.5 * fwd),
            arms=(-30 * fwd if run else -20 * fwd, 55 if run else 12))
        if limp:  # (one shoe: she comes down harder on that side)
            P['hips'].z -= 1.1 * max(0, -over)
            P['Chest'] = (P['Chest'][0], P['Chest'][1] - 2.0 * max(0, -over), P['Chest'][2])
    elif clip == 'Strike':
        # wound up on the back foot, then hips, chest and hair one after the other
        w = keys(t, [(0, 0), (0.28, 1), (0.5, 0), (1, 0)])
        h = keys(t, [(0, 0), (0.24, 0), (0.52, 1), (0.68, 1), (1, 0)])
        c = keys(t, [(0, 0), (0.3, 0), (0.6, 1), (0.72, 1), (1, 0)])
        big = {'maid': 1, 'flower': 0.75, 'ex': 1.2}[who]
        P.update(hips=Vector((-1.8 * w + 2.4 * h, 3 * w - 5 * h, -1.5 * w - 2.8 * h)), Hips=(3 * h, 3 * w - 4 * h, (-12 * w + 17 * h) * big), Spine=(4 * c, 0, (-8 * w + 11 * c) * big),
                 Chest=(-4 * w + 7 * c, -3 * w + 4 * c, (-12 * w + 16 * c) * big), Neck=(0, 0, (8 * w - 12 * c) * big), Head=(2 * w - 5 * c, 4 * w - 5 * c, (14 * w - 18 * c) * big), wind=w, arms=(-70 * c, 20))
        feet = {1: (Vector((-2, -11 * h - 2 * w, 2.5 * math.sin(math.pi * h) if t < 0.6 else 0)), 0, 6), -1: (Vector((2, 7 * h, 0)), 22 * h, 10 + 14 * h)}
    else:  # Special
        if who == 'maid':  # over her shoulder and away: down, up on her toes, and a leg kicked up behind
            w = keys(t, [(0, 0), (0.22, 1), (0.36, 0), (1, 0)])
            h = keys(t, [(0, 0), (0.2, 0), (0.4, 1), (0.66, 1), (1, 0)])
            P.update(hips=Vector((2.0 * h, -2.5 * h, -6 * w + 2.2 * h)), Hips=(-2 * w + 5 * h, 5 * w - 6 * h, -14 * w + 14 * h), Spine=(4 * w - 5 * h, 0, -8 * w + 8 * h), Chest=(5 * w - 7 * h, -5 * w + 6 * h, -10 * w + 10 * h),
                     Head=(-4 * w - 8 * h, 5 * w - 9 * h, 14 * w - 14 * h), arms=(-120 * h, 15), wind=w)
            feet = {1: (Vector((-3.0 * h, -3 * h, 0)), 14 * h, 4), -1: (Vector((3 * h, 17 * h, 19 * h)), 62 * h, 6)}
        elif who == 'flower':  # a dip, and a twirl that stops where it began
            w = keys(t, [(0, 0), (0.18, 1), (0.34, 0), (0.86, 0), (0.93, 0.35), (1, 0)])
            h = keys(t, [(0, 0), (0.18, 0), (0.42, 1), (0.7, 1), (0.92, 0), (1, 0)])
            P.update(spin=360 * smooth(0.14, 0.84, t), hips=Vector((0, 0, -6 * w + 3.2 * h)), Hips=(0, 0, 0), Spine=(3 * w - 3 * h, 0, -12 * w), Chest=(4 * w - 6 * h, 0, -10 * w), Head=(-3 * w - 9 * h, 6 * h, 12 * w + 10 * h), arms=(-60 * h, 10), wind=w)
            feet = {1: (Vector((-3.4 * h, -2.4 * h, 0)), 24 * h, 3), -1: (Vector((3.4 * h, 3.5 * h, 4.5 * math.sin(math.pi * h))), 30 * h, 8)}
        else:  # back, and then all of it out through her mouth
            w = keys(t, [(0, 0), (0.25, 1), (0.4, 0), (1, 0)])
            h = keys(t, [(0, 0), (0.24, 0), (0.42, 1), (0.74, 1), (1, 0)])
            j = math.sin(t * 60) * h
            P.update(hips=Vector((0.4 * j, 3 * w - 5 * h, -1.5 * w - 6.5 * h)), Hips=(-6 * w + 13 * h, 0, 0), Spine=(-9 * w + 12 * h, 0, 1.2 * j), Chest=(-11 * w + 10 * h, 0, 1.5 * j), Neck=(-4 * w - 8 * h, 0, 0), Head=(-12 * w - 20 * h, 0, 3.5 * j), shrug=(9 * w + 5 * h, 9 * w + 5 * h), arms=(-40 * h, 60), wind=w)
            feet = {1: (Vector((3.5 * h, -9 * h, 0)), 0, 6 + 8 * h), -1: (Vector((-3.5 * h, 8 * h, 0)), 14 * h, 8 + 8 * h)}
    return P, feet


def make(who, rig, B, K, u):
    rest = {n: rig.data.bones[n].matrix_local.to_quaternion() for n in B}
    head = {n: Vector(B[n][0]) for n in B}
    tail = {n: Vector(B[n][1]) for n in B}
    order = list(B)  # (parents come first)
    for pb in rig.pose.bones:
        pb.rotation_mode = 'QUATERNION'
    rig.animation_data_create()
    bpy.context.scene.render.fps = FPS

    for clip, (length, loop) in CLIPS.items():
        # hair and skirt carry on from the last time round, so a loop has no seam
        spring = {}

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
                P, feet = body(who, clip, t)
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
                for s, l in ((1, '.L'), (-1, '.R')):
                    child('Shoulder' + l, D['Chest'] @ rot(0, -s * P['shrug'][s < 0], 0))
                    swing_, bend = P['arms']
                    child('UpperArm' + l, D['Chest'] @ rot(-swing_ * s if clip in ('Walk', 'Run') else swing_ * (s < 0), s * 20, 0))
                    child('Forearm' + l, D['UpperArm' + l] @ rot(-14 - bend, 0, 0))
                    child('Hand' + l, D['Forearm' + l] @ rot(0, -s * 8, 0))
                    # the leg: the foot first
                    off, pitch, out = feet[s]
                    fd = spin @ rot(pitch, 0, s * out)
                    th, sh, fo, to = [k + l for k in ('Thigh', 'Shin', 'Foot', 'Toe')]
                    # toes down turns it about the ball of the foot, toes up about the heel
                    pivot = head[to] if pitch > 0 else Vector((head[fo].x, 4.4, 0.4))
                    goal = spin @ (pivot + off + rot(0, 0, s * out) @ rot(pitch) @ (head[fo] - pivot))
                    child(th)
                    hipj = at[th]
                    L1, L2 = (head[sh] - head[th]).length, (head[fo] - head[sh]).length
                    d = goal - hipj
                    far = min(d.length, (L1 + L2) * 0.9985)
                    short = d.length - far
                    d.normalize()
                    if short > 0:
                        goal = hipj + d * far
                    ahead = spin @ rot(0, 0, P['Hips'][2] * 0.5 + s * out * 0.6) @ Vector((-s * 0.05, -1, 0))
                    ahead = (ahead - d * ahead.dot(d)).normalized()
                    along = (L1 * L1 - L2 * L2 + far * far) / (2 * far)
                    knee = hipj + d * along + ahead * math.sqrt(max(0, L1 * L1 - along * along))

                    def aim(a0, a1, b0, b1, bend0, bend1):
                        # the turn that takes the direction a0->a1 to b0->b1, keeping the front of the leg forward
                        def frame(v, w):
                            v = v.normalized()
                            w = (w - v * w.dot(v)).normalized()
                            return Matrix((v, w, v.cross(w))).transposed()
                        return (frame(b1 - b0, bend1) @ frame(a1 - a0, bend0).transposed()).to_quaternion()
                    front = Vector((0, -1, 0))
                    D[th] = aim(head[th], head[sh], hipj, knee, front, ahead)
                    child(sh, aim(head[sh], head[fo], knee, goal, front, ahead))
                    child(fo, fd)
                    # the toes stay flat on the floor while the heel comes up
                    child(to, fd @ rot(-max(0, pitch) if off.z < 3 else -min(18, max(0, pitch))))

                # hair: it follows her head, late, and hangs back towards straight down
                turn = P['Hips'][2] + P['Spine'][2] + P['Chest'][2] + P['Neck'][2] + P['Head'][2]
                roll = P['Hips'][1] + P['Spine'][1] + P['Chest'][1] + P['Neck'][1] + P['Head'][1]
                nod = P['Hips'][0] + P['Spine'][0] + P['Chest'][0] + P['Neck'][0] + P['Head'][0]
                bounce = P['hips'].z
                was = last or (turn, roll, nod, bounce)
                vt, vr, vn, vz = [(p - q) * FPS for p, q in zip((turn, roll, nod, bounce), was)]
                last = (turn, roll, nod, bounce)
                blow = {'Walk': 3, 'Run': 13}.get(clip, 0)
                fling = 26 * math.sin(math.pi * smooth(0.14, 0.9, t)) if P.get('spin') else 0
                for n, k, give in (('Hair.1', 0.45, 1.0), ('Hair.2', 0.75, 1.7), ('Lock.1.L', 0.45, 0.8), ('Lock.2.L', 0.7, 1.3), ('Lock.1.R', 0.45, 0.8), ('Lock.2.R', 0.7, 1.3)):
                    lockd = n.startswith('Lock')
                    side = 1 if n.endswith('L') else -1
                    x = -nod * k * 0.6 - give * (vz * 0.14) + (blow * give * (0.35 if lockd else 1))
                    y = -roll * k * 0.8 - give * vr * 0.045 - (side * fling * 0.8 if lockd else 0)
                    z = -vt * 0.03 * give
                    if not lockd:
                        x += fling * give * 0.7
                    x, y, z = swing(n, (x, y, z), 190 if n.split('.')[1] == '1' else 120, 13 if n.split('.')[1] == '1' else 10)
                    if lockd:  # (never back into her neck and chest)
                        x = min(x, 14)
                    else:
                        x = max(x, -5)
                    p = B[n][2]
                    child(n, D[p] @ rot(x, y, z))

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
                            need = max(need, (flat(q) + r + 2.4 - cloth) / max(0.35, k2))
                        want[k] = need
                    L = h.z - end.z
                    v0 = (flat(hang) * 0.75) * 57
                    flare = 24 * math.sin(math.pi * smooth(0.14, 0.95, t)) if P.get('spin') else 0
                    wind = blow * (0.5 if uv.y > 0.3 else -0.18 if uv.y < -0.3 else 0.1)
                    soft = v0 * 0.8 + flare + wind - vz * 0.05
                    out1 = math.degrees(math.atan2(want[0], L))
                    out2 = math.degrees(math.atan2(want[1], L))
                    got = swing(n1, (soft, -vt * 0.028), 150, 12)
                    got2 = swing(n2, (soft * 0.35 - vz * 0.06, -vt * 0.04), 90, 8)
                    s1 = swing(n1 + 'leg', (max(out1, out2 * 0.8),), 700, 40)[0]
                    x1 = max(got[0], max(out1, out2 * 0.8), s1, -13)
                    x2 = max(min(got2[0], 14), -10 if x1 > 6 else -4, (out2 - x1) * 1.2)
                    # out: about the level line across this strip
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
