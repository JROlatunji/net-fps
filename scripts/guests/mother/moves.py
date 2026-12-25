"""How the Mother of the Groom moves (body.py runs it). A pose is a dict:
 hips (across, back, up: cm off standing), h/s/n: turns of her hips, spine and head (yaw to her left, forward,
 sideways to her left: degrees, each on top of the last), footL/footR (x, y, toe down in degrees, off the floor),
 wristL/wristR off that shoulder in her chest's own space (outward, back, up), elbowL/R which way it sticks out,
 palm (how much, fingers, palm) for her left hand, bag which way its bottom hangs and bagw its handles run (hers,
 not her hand's: it swings), hair how far that's blown (forward, sideways), spin: all of her, round.
The game reads these by name and time (js/game.js CAST_MOVES, js/mother.js)."""
from math import cos, pi, radians, sin, sqrt, tau
from mathutils import Quaternion, Vector
from kit import V, swing, track

ORDER = ['Root', 'Hips', 'Spine', 'Neck', 'Head', 'Hair', 'UpperArm.L', 'Forearm.L', 'Hand.L', 'UpperArm.R', 'Forearm.R', 'Hand.R', 'Bag',
         'Thigh.L', 'Shin.L', 'Foot.L', 'Thigh.R', 'Shin.R', 'Foot.R']


def turn(yaw=0, fwd=0, side=0):
    return Quaternion((0, 0, 1), radians(yaw)) @ Quaternion((1, 0, 0), radians(fwd)) @ Quaternion((0, 1, 0), radians(side))


def bend(a, b, la, lb, pole):
    """where the joint between goes"""
    d = b - a
    D = min(d.length, la + lb - 0.05)
    u = d.normalized()
    x = (la * la - lb * lb + D * D) / (2 * D)
    p = (pole - u * pole.dot(u)).normalized()
    return a + u * x + p * sqrt(max(0, la * la - x * x)), a + u * D


def sole(p):
    """how high her ankle is with the foot pitched p and the shoe on the floor: on its toe, or its heel"""
    r = radians(abs(p))
    return (12 if p > 0 else 4.5) * sin(r) + 12.5 * cos(r)


add = lambda a, *b: tuple(x + y for x, y in zip(a, b))

STAND = dict(hips=(1.2, 0, -0.8), h=(-5, 0, 2.5), s=(3, -1, -3.5), n=(4, -4, 2), footL=(10, -4, 0, 0), footR=(9.5, 4, 0, 0),
             wristL=(3.4, -5.5, -32), elbowL=(1, 0.55, 0.1), wristR=(7, -3, -44), elbowR=(0.7, 0.9, 0),
             palm=(1.0, (-0.42, -0.85, -0.3), (-0.8, 0.45, -0.25)), bag=(0, 0, -1), bagw=(0.1, -1, 0), hair=(0, 0), spin=0)
RAGE = {**STAND, **dict(hips=(0, 4, -9), h=(0, 14, 0), s=(0, 20, 0), n=(0, -26, 0), footL=(18, -6, 0, 0), footR=(17, 7, 0, 0),
                        wristL=(17, -15, -33), elbowL=(1, 0.5, 0.35), wristR=(18, -13, -34), elbowR=(1, 0.5, 0.35), palm=(0, (0, 0, -1), (-1, 0, 0)), hair=(-14, 0))}


def make(B):
    HEAD, PARENT, REST, arm, rig = B.HEAD, B.PARENT, B.REST, B.arm, B.rig
    last = {}
    HANG = V(0, 0, -1)

    def setpose(p, f):
        D, X = {'Root': turn(p['spin'])}, {'Root': HEAD['Root']}

        def fk(n):
            q = PARENT[n]
            X[n] = X[q] + D[q] @ (HEAD[n] - HEAD[q])
            return X[n]
        R = D['Root']
        fk('Hips')
        X['Hips'] = X['Hips'] + R @ Vector(p['hips'])
        D['Hips'] = R @ turn(*p['h'])
        fk('Spine')
        D['Spine'] = D['Hips'] @ turn(*p['s'])
        fk('Neck')
        D['Neck'] = D['Spine'] @ turn(*(v * 0.35 for v in p['n']))
        fk('Head')
        D['Head'] = D['Spine'] @ turn(*p['n'])
        fk('Hair')
        D['Hair'] = D['Head'] @ turn(0, p['hair'][0], p['hair'][1])
        for l, a in (('.L', 1), ('.R', -1)):
            th, sh, ft = 'Thigh' + l, 'Shin' + l, 'Foot' + l
            fx, fy, pt, off = p['foot' + l[1]]
            la, lb = (HEAD[sh] - HEAD[th]).length, (HEAD[ft] - HEAD[sh]).length
            hip, ank, kp = fk(th), R @ V(a * fx, fy, sole(pt) + off), R @ V(a * 0.12, -1, 0)
            k, ank = bend(hip, ank, la, lb, kp)
            r = V(0, -1, 0)
            D[th] = swing(HEAD[sh] - HEAD[th], r, k - hip, kp)
            X[sh] = k
            D[sh] = swing(HEAD[ft] - HEAD[sh], r, ank - k, kp)
            X[ft] = ank
            D[ft] = R @ turn(a * 5, pt)
            up, fo, ha = 'UpperArm' + l, 'Forearm' + l, 'Hand' + l
            ch = D['Spine']
            la, lb = (HEAD[fo] - HEAD[up]).length, (HEAD[ha] - HEAD[fo]).length
            s = fk(up)
            w, e = V(*p['wrist' + l[1]]), V(*p['elbow' + l[1]])
            w.x *= a
            e.x *= a
            pole = ch @ e
            el, wr = bend(s, s + ch @ w, la, lb, pole)
            s0, e0, w0 = HEAD[up], HEAD[fo], HEAD[ha]
            r = e0 - (s0 + w0) / 2
            D[up] = swing(e0 - s0, r, el - s, pole)
            X[fo], X[ha] = el, wr
            D[fo] = swing(w0 - e0, r, wr - el, pole)
            D[ha] = D[fo]
            z = arm.bones[ha].tail_local - arm.bones[ha].head_local
            if a > 0:
                k, fi, pa = p['palm']
                if k > 0:
                    D[ha] = D[fo].slerp(swing(z, V(-1, 0, -0.6), ch @ V(*fi), ch @ V(*pa)), k)
            else:
                fk('Bag')
                D['Bag'] = swing(HANG, V(0, -1, 0), R @ Vector(p['bag']), R @ Vector(p['bagw']))
                # (her fist turns part of the way to go with what it's holding)
                D[ha] = D[fo].slerp(swing(z, V(0, -1, 0), (D[fo] @ z).normalized() + R @ Vector(p['bag']).normalized() * 0.55, R @ Vector(p['bagw'])), 0.7)
                X['Bag'] = X[ha] + D[ha] @ (HEAD['Bag'] - HEAD[ha])
        for n in ORDER:
            q, r, b = PARENT[n], REST[n], rig.pose.bones[n]
            P = D[q] if q else Quaternion()
            L = (P @ r).inverted() @ D[n] @ r
            if n in last and last[n].dot(L) < 0:
                L = -L
            last[n] = L.copy()
            b.rotation_quaternion = L
            b.keyframe_insert('rotation_quaternion', frame=f + 1)
            if n == 'Hips':
                b.location = (P @ r).inverted() @ (X[n] - X[q] - P @ (HEAD[n] - HEAD[q])) * 0.01
                b.keyframe_insert('location', frame=f + 1)

    def action(name, frames, pose):
        last.clear()
        B.action(name, frames, 24, lambda f: setpose(pose(f), f))

    # a hand on her hip, waiting for somebody to explain themselves
    def idle(f):
        a = tau * f / 60
        b = sin(a)
        p = dict(STAND)
        tap = max(0, sin(tau * f / 12)) * (1 if 24 <= f <= 48 else 0)  # (and her foot's going)
        p.update(hips=(1.2 + 0.4 * b, 0, -0.8 + 0.15 * b), s=(3, -1 - 0.9 * b, -3.5), n=(4 + 7 * sin(a + 0.5), -4 + 0.8 * sin(2 * a), 2 + 1.5 * b), wristR=add(STAND['wristR'], 0, 0, 0.5 * b),
                 wristL=add(STAND['wristL'], 0, 0, 0.3 * b), bag=(0.03 * sin(a - 0.7), 0.05 * sin(a), -1), hair=(1.2 * sin(a + 1), -2 * cos(a + 0.5)))
        p['footL'] = (10, -4, -14 * tap, 0)  # (the toe comes up, on its heel)
        return p
    action('Idle', 60, idle)

    def gait(f, n, stride, stance, lift, toe, heel):
        """one foot through its step: on the floor going back at a steady speed, then over"""
        t = (f / n) % 1
        if t < stance:
            k = t / stance
            return -stride + 2 * stride * k, -heel * max(0, 1 - k * 4) + toe * max(0, (k - 0.62) / 0.38) ** 1.5, 0
        k = (t - stance) / (1 - stance)
        s = k * k * (3 - 2 * k)
        return stride - 2 * stride * s, toe * (1 - k) ** 1.4 - heel * k ** 2, lift * sin(pi * k) ** 1.2

    # short quick steps, one foot nearly in front of the other: it's a tight skirt
    def walk(f):
        a = tau * f / 22
        c, p = cos(a), dict(STAND)
        for l, o in (('L', 0), ('R', 11)):
            y, pt, z = gait(f + o, 22, 19, 0.56, 4.5, 24, 12)
            p['foot' + l] = (5.6, y, pt, z)
        p.update(hips=(2.2 * sin(a), 0, -1.8 - 0.8 * cos(2 * a)), h=(-9 * c, 2, 4.5 * sin(a)), s=(12 * c, 0, -5.5 * sin(a)), n=(-4 * c, -5, 1.5 * sin(a)),
                 wristL=(8, -4 + 15 * c, -41 + 3 * abs(c)), elbowL=(0.7, 1, 0), palm=(0.7, (0.25, -0.35, -1), (-0.9, 0.2, -0.3)), wristR=(9, -4 - 9 * c, -43 + 1.5 * abs(c)),
                 bag=(0.04, 0.26 * cos(a - 0.7), -1), hair=(2.5 * cos(2 * a), -4 * sin(a - 0.6)))
        return p
    action('Walk', 22, walk)

    # flat out in heels: knees together, elbows in, the bag going like a pendulum
    def run(f):
        a = tau * f / 14
        c, p = cos(a - 0.35), dict(STAND)
        for l, o in (('L', 0), ('R', 7)):
            y, pt, z = gait(f + o, 14, 27, 0.38, 10, 62, 4)
            p['foot' + l] = (6.5, y + 6, pt, z)
        p.update(hips=(1.6 * sin(a), 0, -4 + 2.4 * cos(2 * a - 2.4)), h=(-12 * c, 7, 3 * sin(a)), s=(18 * c, 9, -3 * sin(a)), n=(-7 * c, -13, 0),
                 wristL=(3 - 4 * c, -14 + 17 * c, -22 - 6 * c), elbowL=(0.8, 1, -0.1), palm=(0.4, (0, -0.6, -0.6), (-1, 0, 0)),
                 wristR=(10, -9 - 14 * c, -34 + 4 * c), elbowR=(0.9, 0.9, 0), bag=(-0.12, 0.18 + 0.62 * cos(a - 1.0), -1), hair=(-9 + 6 * cos(2 * a - 1), -4 * sin(a)))
        return p
    action('Run', 14, run)

    # the bag, round from behind her and into their ear (on frame 5)
    wind = {**STAND, **dict(hips=(-2, 4, -4), h=(-28, 0, 0), s=(-34, 0, 4), n=(48, 0, 0), footL=(10, -12, 0, 0), footR=(12, 10, 8, 0), wristL=(4, -26, -12), elbowL=(0.8, 0.4, -0.5), palm=(0.6, (0, -1, 0.4), (-0.4, 0, -1)),
                            wristR=(26, 26, 6), elbowR=(0.5, 0.5, -0.8), bag=(-0.75, 0.75, 0.15), bagw=(0.5, 0.5, 0.7), hair=(4, 8))}
    hit = {**wind, **dict(hips=(2, -9, -6), h=(20, 6, 0), s=(24, 10, 0), n=(-32, -8, 0), footL=(10, -21, 0, 0), footR=(12, 14, 30, 0), wristL=(12, 14, -30), elbowL=(0.8, 1, 0), palm=(0, (0, 0, -1), (-1, 0, 0)),
                          wristR=(-2, -43, -2), elbowR=(0.9, 0.2, -0.3), bag=(0.15, -1, -0.05), bagw=(0.2, 0.1, 1), hair=(-6, -16))}
    past = {**hit, **dict(h=(34, 6, 0), s=(38, 10, 4), n=(-46, -6, 0), wristR=(-26, -32, -10), bag=(1, -0.4, -0.25), bagw=(0.2, 0.3, 1), hair=(-2, -20))}
    action('HandbagSwing', 18, lambda f: track([(0, STAND), (3, wind), (5, hit), (7, past), (10, {**past, 'bag': (0.9, -0.2, -0.6)}), (18, STAND)], f))
    # over the top with both hands (the game holds a quarter of the way in while she winds it up; frame 8's the blow)
    up = {**STAND, **dict(hips=(0, 5, -2), h=(-8, -6, 0), s=(-6, -16, 0), n=(8, 10, 0), footL=(10, -14, 0, 0), footR=(12, 9, 0, 0), wristL=(-11, -2, 35), elbowL=(1, -0.3, 0.3), palm=(0.8, (-0.2, 0.5, 1), (-0.8, -0.4, 0)),
                          wristR=(-9, 2, 36), elbowR=(1, -0.3, 0.3), bag=(0.05, 0.9, -0.1), bagw=(1, 0, 0), hair=(8, 0))}
    down = {**up, **dict(hips=(0, -10, -13), h=(4, 22, 0), s=(4, 26, 0), n=(-4, -24, 0), footL=(10, -25, 0, 0), footR=(12, 13, 34, 0), wristL=(-11, -36, -22), elbowL=(1, 0.3, 0), palm=(0.6, (-0.3, -0.7, -0.7), (-0.8, 0, -0.4)),
                         wristR=(-11, -35, -24), elbowR=(1, 0.3, 0), bag=(0, -0.62, -0.8), bagw=(1, 0, 0), hair=(-18, 0))}
    action('HandbagSlam', 24, lambda f: track([(0, STAND), (5, up), (6, {**up, 'hips': (0, 6, -3)}), (8, down), (11, {**down, 'hips': (0, -9, -11.5)}), (15, down), (24, STAND)], f))

    # her special. She goes very still, it goes up her like a kettle, and on frame 7 it's out (the other body's from there)
    still = {**STAND, **dict(hips=(0, 1, -3), h=(0, 4, 0), s=(0, 12, 0), n=(0, 16, 0), wristL=(4, -9, -37), elbowL=(1, 0.8, 0), palm=(0, (0, 0, -1), (-1, 0, 0)), wristR=(6, -8, -40), elbowR=(1, 0.8, 0))}
    out = {**RAGE, **dict(hips=(0, -4, -6), h=(0, -8, 0), s=(0, -20, 0), n=(0, -24, 0), footL=(19, -7, 0, 0), footR=(19, 6, 0, 0), wristL=(38, -10, -4), elbowL=(0.6, 0.6, -0.8), wristR=(38, -10, -2), elbowR=(0.6, 0.6, -0.8),
                          bag=(-1, -0.1, -0.1), bagw=(0.1, -1, 0.2), hair=(-40, 0))}

    def transform(f):
        p = track([(0, STAND), (3, still), (6, {**still, 'hips': (0, 2, -5), 'n': (0, 22, 0)}), (8, out), (18, out), (26, RAGE)], f)
        k = f / 6 if f < 7 else max(0, 1 - (f - 8) / 18)
        j = (1, -1, 0.4, -0.7)[f % 4] * k
        return {**p, 'n': add(p['n'], 5 * j, 2 * j, 4 * j), 's': add(p['s'], 2 * j, 0, 1.5 * j), 'hair': add(p['hair'], 0, 9 * j)}
    action('RageTransform', 26, transform)

    # in it: hunched, heaving, never quite still
    def fume(f):
        a = tau * f / 24
        b, j = sin(2 * a), (1, -0.6, 0.3, -1)[f % 4]
        p = dict(RAGE)
        p.update(hips=(0.6 * sin(a), 4, -9 + 1.6 * b), s=(4 * sin(a), 20 - 5 * b, 0), n=(9 * sin(a) + 1.5 * j, -26 + 4 * b, 5 * sin(a) + 1.2 * j), wristL=add(RAGE['wristL'], 2 * b, 0, 3 * b), wristR=add(RAGE['wristR'], 2 * b, 0, 3 * b),
                 bag=(-0.1 + 0.18 * sin(a), 0.2 * cos(a), -1), hair=(-16 + 7 * sin(3 * a), 9 * sin(2 * a + 1)))
        return p
    action('RageIdle', 24, fume)

    def charge(f):
        a = tau * f / 14
        c, p = cos(a - 0.3), dict(RAGE)
        for l, o in (('L', 0), ('R', 7)):
            y, pt, z = gait(f + o, 14, 34, 0.4, 22, 44, 10)
            p['foot' + l] = (13, y + 2, pt, z)
        p.update(hips=(3 * sin(a), 0, -9 + 3.4 * cos(2 * a - 2.4)), h=(-12 * c, 16, 5 * sin(a)), s=(20 * c, 24, -4 * sin(a)), n=(-9 * c, -34, 5 * sin(2 * a)),
                 wristL=(16, -18 + 20 * c, -26 - 6 * c), wristR=(20, -14 - 18 * c, -30 + 5 * c), bag=(-0.35, 0.3 + 0.6 * cos(a - 1), -0.9), hair=(-24 + 8 * cos(2 * a), 8 * sin(2 * a)))
        return p
    action('RageRun', 14, charge)

    # everything she's got, round from behind her and straight through whoever's in front (frame 5 again)
    coil = {**RAGE, **dict(hips=(-3, 8, -10), h=(-34, 8, 0), s=(-42, 10, 4), n=(62, -14, 0), footL=(17, -18, 0, 0), footR=(17, 14, 14, 0), wristL=(8, -34, -6), wristR=(30, 28, 10), elbowR=(0.5, 0.5, -0.8), bag=(-0.75, 0.7, 0.35), bagw=(0.5, 0.5, 0.7), hair=(6, 16))}
    slug = {**coil, **dict(hips=(3, -16, -11), h=(26, 14, 0), s=(34, 20, 0), n=(-46, -28, 0), footL=(17, -30, 0, 0), footR=(17, 16, 36, 0), wristL=(30, 20, -18), wristR=(-2, -44, 0), elbowR=(0.9, 0.2, -0.3), bag=(0.15, -1, 0), bagw=(0.2, 0.1, 1), hair=(-20, -24))}
    done = {**slug, **dict(h=(44, 16, 0), s=(52, 20, 6), n=(-62, -24, 0), wristR=(-28, -32, -14), bag=(1, -0.3, -0.3), bagw=(0.2, 0.3, 1), hair=(-12, -30))}
    action('RageSwing', 18, lambda f: track([(0, RAGE), (3, coil), (5, slug), (8, done), (11, {**done, 'bag': (0.9, 0, -0.6)}), (18, RAGE)], f))

    # it's over. Jacket straight, hair back where it was, and nobody saw anything
    tug = {**STAND, **dict(hips=(0, 0, -1), h=(0, 2, 0), s=(0, 4, 0), n=(0, 10, 0), wristL=(-9, -17, -27), elbowL=(1, 0.5, 0), palm=(0.8, (-0.5, -0.3, -1), (-0.4, 1, 0)), wristR=(6, -12, -40))}
    pat = {**STAND, **dict(hips=(1, 0, -1), h=(-4, 0, 2), s=(0, -3, -2), n=(6, -2, -7), wristL=(0, -8, 15), elbowL=(1, 0, -0.2), palm=(1, (-0.35, 0.35, 1), (-1, 0, 0.1)))}

    def compose(f):
        p = track([(0, RAGE), (7, tug), (10, {**tug, 'wristL': (-9, -16, -31)}), (13, tug), (20, pat), (23, {**pat, 'wristL': (2.5, -7, 12)}), (26, pat), (29, {**pat, 'wristL': (2.5, -7, 12)}), (38, STAND)], f)
        return p
    action('Compose', 38, compose)
