"""The young people strapped down in the biolab, and what happens to them: four of them, each with an Intern folded up
inside (../Intern.blend: run ../Intern/build.py first), so it's one mesh that turns itself inside out.
    python build.py            (Python 3.13 with `pip install bpy==5.3.1 pillow`)
Writes ../Person1.glb to ../Person4.glb. Made up, all of them."""
import math
import os
import random

import bpy
import bmesh  # (only there once bpy is)
from mathutils import Matrix, Quaternion, Vector as V
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
sin, cos, pi = math.sin, math.cos, math.pi
# skin, hair, eyes, shirt, legs (or skin: a skirt), shoes, hair ('long', 'bob', 'short', 'curly'), lipstick
PEOPLE = [
    dict(skin='#d9a583', hair='#3a2418', eyes='#4a6a3a', shirt='#3f8f86', legs='#2f3f5e', shoes='#e8e4da', style='long', lips='#b8505a'),
    dict(skin='#9a6846', hair='#17120f', eyes='#3a2416', shirt='#d8a23a', legs='#3a3d42', shoes='#7a2f2a', style='short', lips='#7a4038'),
    dict(skin='#c08a62', hair='#1c1614', eyes='#3a2416', shirt='#c8455a', legs='#24262e', shoes='#1d1d20', style='bob', lips='#a83a48'),
    dict(skin='#ecc0a4', hair='#a8522a', eyes='#4a78a0', shirt='#4f6fb0', legs='#54628a', shoes='#d8d4c8', style='curly', lips='#b86a60'),
]
BOX = {'face': (0, 0, 48, 56), 'front': (48, 0, 104, 64), 'coat': (104, 0, 128, 40), 'legs': (0, 56, 20, 100), 'hair': (20, 56, 48, 84)}
FLAT = {n: (8 * k, 112) for k, n in enumerate(('skin', 'shade', 'flesh', 'shoe', 'dark'))}
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
dim = lambda c, k: tuple(max(0, min(255, int(v * k))) for v in c)


def paint(p, out):
    R = random.Random(p['hair'])
    im = Image.new('RGB', (128, 128), (90, 80, 78))
    d = ImageDraw.Draw(im)
    skin, hair = rgb(p['skin']), rgb(p['hair'])
    # a face, screaming: 48 across is ear to ear, 56 down is the top of the head to the chin
    d.rectangle((0, 0, 47, 55), fill=skin)
    for x0, x1, k in ((0, 5, 0.72), (6, 9, 0.88), (38, 41, 0.88), (42, 47, 0.72)):
        d.rectangle((x0, 0, x1, 55), fill=dim(skin, k))
    d.rectangle((0, 50, 47, 55), fill=dim(skin, 0.75))
    for s in (-1, 1):
        x = 24 + s * 10
        d.ellipse((x - 7, 19, x + 7, 32), fill=dim(skin, 0.78))
        d.ellipse((x - 6, 20, x + 6, 30), fill=(244, 240, 232), outline=dim(skin, 0.4))
        d.ellipse((x - 3, 22, x + 3, 28), fill=rgb(p['eyes']))
        d.rectangle((x - 1, 24, x + 1, 26), fill=(12, 10, 10))
        d.point((x + 1, 23), fill=(255, 255, 255))
        d.polygon(((x + s * 6, 17), (x - s * 6, 12), (x - s * 6, 14), (x + s * 6, 19)), fill=dim(hair, 0.9))  # (brows up in the middle)
        d.line((x - s * 5, 31, x - s * 4, 42), fill=(214, 226, 232))  # (crying)
        d.ellipse((x + s * 2 - 3, 33, x + s * 2 + 3, 38), fill=(min(255, skin[0] + 14), int(skin[1] * 0.86), int(skin[2] * 0.84)))
    d.line((22, 30, 21, 35), fill=dim(skin, 0.7))
    d.line((21, 36, 27, 36), fill=dim(skin, 0.6))
    d.ellipse((15, 39, 33, 54), fill=rgb(p['lips']))
    d.ellipse((17, 41, 31, 53), fill=(48, 10, 14))
    d.rectangle((19, 41, 29, 43), fill=(240, 234, 220))
    d.ellipse((20, 48, 28, 53), fill=(170, 70, 76))
    # the coat's front: open over a shirt, a badge on a ribbon, a pen
    d.rectangle((48, 0, 103, 63), fill=(232, 236, 236))
    shirt = rgb(p['shirt'])
    d.polygon(((66, 0), (86, 0), (82, 63), (70, 63)), fill=shirt)
    d.polygon(((70, 0), (82, 0), (76, 9)), fill=skin)
    for x in (72, 79):
        d.line((x, 8, x - 1, 63), fill=dim(shirt, 0.85))
    for a, b in (((66, 0), (61, 22)), ((86, 0), (91, 22))):
        d.line((a, b), fill=(160, 170, 174), width=2)
        d.line((b, (70 if b[0] < 76 else 82, 30)), fill=(160, 170, 174))
    d.line((71, 5, 76, 22), fill=(40, 60, 110))
    d.line((81, 5, 76, 22), fill=(40, 60, 110))
    d.rectangle((71, 22, 81, 30), fill=(250, 250, 246), outline=(60, 70, 90))
    d.rectangle((73, 24, 75, 28), fill=skin)
    d.line((77, 25, 80, 25), fill=(60, 70, 90))
    d.line((77, 27, 80, 27), fill=(60, 70, 90))
    d.rectangle((89, 18, 98, 26), outline=(170, 180, 184))
    d.line((92, 14, 92, 20), fill=(190, 40, 50))
    for x0 in (51, 91):
        d.rectangle((x0, 40, x0 + 9, 51), outline=(170, 180, 184))
    d.rectangle((104, 0, 127, 39), fill=(226, 231, 232))
    for _ in range(9):
        x = R.randrange(104, 128)
        d.line((x, R.randrange(0, 20), x, R.randrange(20, 40)), fill=(206, 213, 216))
    legs = rgb(p['legs'])
    d.rectangle((0, 56, 19, 99), fill=legs)
    for x, k in ((0, 0.75), (1, 0.8), (18, 0.8), (19, 0.75), (9, 1.18), (10, 1.18)):
        d.line((x, 56, x, 99), fill=dim(legs, k))
    d.rectangle((3, 76, 16, 79), fill=dim(legs, 1.25))
    d.rectangle((20, 56, 47, 83), fill=hair)
    for _ in range(46):
        x, y = R.randrange(20, 48), R.randrange(56, 78)
        d.line((x, y, x + R.choice((-1, 0, 1)), min(83, y + R.randrange(4, 12))), fill=dim(hair, R.choice((0.7, 1.35, 1.6))))
    for n, c in (('skin', skin), ('shade', dim(skin, 0.78)), ('flesh', (150, 30, 40)), ('shoe', rgb(p['shoes'])), ('dark', (30, 26, 28))):
        x, y = FLAT[n]
        d.rectangle((x, y, x + 7, y + 7), fill=c)
    im.save(out, optimize=True)


def make(n, p):
    bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, '..', 'Intern.blend'))
    sc = bpy.context.scene
    rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    inner = next(o for o in bpy.data.objects if o.type == 'MESH')
    arm_ = rig.data
    rig.animation_data_clear()
    for a in list(bpy.data.actions):
        bpy.data.actions.remove(a)
    J = {}
    for s in ('.L', '.R'):
        for k in ('High', 'Low'):
            J[k + '0' + s], J[k + '1' + s], J[k + '2' + s] = (arm_.bones[k + q + s].head_local.copy() for q in ('Arm', 'Fore', 'Hand'))
        J['hip' + s], J['knee' + s], J['ank' + s] = (arm_.bones[q + s].head_local.copy() for q in ('Thigh', 'Shin', 'Foot'))

    # --- more bones: its skull, that can be small; and a skin over each part of it, that can come off
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    E = arm_.edit_bones

    def bone(n, h, t, parent):
        b = E.new(n)
        b.head, b.tail, b.roll, b.parent = V(h), V(t), 0, E[parent]

    for q in ('HeadSocket', 'NeckSocket', 'HandSocket'):
        E.remove(E[q])
    bone('Skull', (0, -0.245, 1.60), (0, -0.245, 1.80), 'Head')
    for q in ('Petal.L', 'Petal.R', 'Eye'):
        E[q].parent = E['Skull']
    over = {}
    for q in ('Hips', 'Spine', 'Chest') + tuple(a + s for s in ('.L', '.R') for a in ('HighArm', 'HighFore', 'HighHand', 'Thigh', 'Shin', 'Foot')):
        over[q] = 'x' + q
        bone('x' + q, E[q].head, E[q].tail, q)
    bone('xNeck', (0, -0.10, 1.48), (0, -0.23, 1.62), 'Chest')
    for s, q in ((1, 'Face.L'), (-1, 'Face.R')):
        bone(q, (0.012 * s, -0.17, 1.60), (0.012 * s, -0.17, 1.80), 'Head')
    bpy.ops.object.mode_set(mode='OBJECT')
    inner.vertex_groups['Head'].name = 'Skull'

    # --- them
    pts, wts, faces, uvs = [], [], [], []

    def pt(q, w):
        pts.append(V(q))
        wts.append({w: 1.0} if isinstance(w, str) else dict(w))
        return len(pts) - 1

    def uv(n, u, v):
        a, b, c, d = BOX[n]
        return ((a + min(0.98, max(0.02, u)) * (c - a)) / 128, 1 - (b + min(0.98, max(0.02, v)) * (d - b)) / 128)

    flat = lambda n: ((FLAT[n][0] + 4) / 128, 1 - (FLAT[n][1] + 4) / 128)

    def face(ix, m):
        faces.append(list(ix))
        uvs.append([m] * len(ix) if isinstance(m, tuple) else list(m))

    mix = lambda a, b, t: {k: v for k, v in {a: 1 - t, b: t}.items() if v > 0}

    def tube(js, n, pic, shut=None):
        last = None
        for k, (c, r, w, v) in enumerate(js):
            d = V(js[min(len(js) - 1, k + 1)][0]) - V(js[max(0, k - 1)][0])
            q = d.normalized().to_track_quat('-Z', 'Y')
            ring = [pt(V(c) + q @ V((r * sin(2 * pi * (i + 0.5) / n), -r * cos(2 * pi * (i + 0.5) / n), 0)), w) for i in range(n)]
            if last:
                for i in range(n):
                    j = (i + 1) % n
                    f = lambda t: 1 - abs(2 * t - 1)
                    face([last[0][i], last[0][j], ring[j], ring[i]], pic if isinstance(pic, tuple) else [uv(pic, f(i / n), last[1]), uv(pic, f((i + 1) / n), last[1]), uv(pic, f((i + 1) / n), v), uv(pic, f(i / n), v)])
            last = (ring, v)
        if shut:
            face(last[0], shut)

    # the coat, clean
    N, prev = 8, None
    for r, (z, y, rx, ry, w) in enumerate(((1.565, -0.10, 0.115, 0.105, 'xChest'), (1.505, -0.05, 0.262, 0.160, 'xChest'), (1.27, 0.02, 0.232, 0.168, mix('xChest', 'xSpine', 0.4)), (1.06, 0.03, 0.224, 0.163, mix('xSpine', 'xHips', 0.5)), (0.60, 0.02, 0.300, 0.218, 'xHips'))):
        ring = []
        for k in range(N):
            a = 2 * pi * k / N
            x, yy = rx * sin(a), -ry * cos(a)
            ring.append(pt((x, y + yy, z), w))
        if prev:
            for k in range(N):
                j = (k + 1) % N
                ix = [prev[k], prev[j], ring[j], ring[k]]
                face(ix, [uv('front', 0.5 + pts[i].x / 0.60, (1.565 - pts[i].z) / 0.965) for i in ix] if k in (0, 1, 6, 7) else [uv('coat', 0.5 + pts[i].x / 0.6, (1.565 - pts[i].z) / 0.965) for i in ix])
        prev = ring

    # the head, in two halves that nobody's meant to know about
    HR = ((1.868, 0.030, -0.262, -0.190), (1.830, 0.068, -0.312, -0.145), (1.765, 0.083, -0.340, -0.122), (1.695, 0.080, -0.350, -0.130), (1.632, 0.062, -0.352, -0.170), (1.580, 0.030, -0.335, -0.235))
    TURNS = (0, 0.23, 0.5, 0.78, 1)  # (round from the nose to the back)
    for s, F in ((1, 'Face.L'), (-1, 'Face.R')):
        g = [[pt((s * hw * sin(pi * a), (f + b) / 2 - (b - f) / 2 * cos(pi * a), z), F) for a in TURNS] for z, hw, f, b in HR]
        U = lambda i: uv('face', 0.5 + pts[i].x / 0.172, (1.868 - pts[i].z) / 0.288)
        for r in range(5):
            for k in range(4):
                ix = [g[r][k], g[r][k + 1], g[r + 1][k + 1], g[r + 1][k]]
                face(ix, [U(i) for i in ix] if k < 2 else flat('shade'))
            face([g[r][0], g[r][4], g[r + 1][4], g[r + 1][0]], flat('flesh'))
        face([g[0][k] for k in range(5)], flat('skin'))
        face([g[5][k] for k in range(5)], flat('shade'))
        nose = [pt(q, F) for q in ((0, -0.352, 1.745), (0, -0.382, 1.690), (s * 0.017, -0.350, 1.688))]
        face(nose, flat('skin'))
        ear = [pt(q, F) for q in ((s * 0.080, -0.245, 1.745), (s * 0.100, -0.225, 1.750), (s * 0.094, -0.225, 1.690), (s * 0.078, -0.245, 1.688))]
        face(ear, flat('shade'))
        # hair: (how high, how much further out than the head, how far round it starts)
        st = p['style']
        rows = {'long': [(1.885, .02, 0), (1.835, .018, .10), (1.765, .020, .36), (1.68, .024, .42), (1.55, .030, .46), (1.37, .024, .50)],
                'bob': [(1.888, .02, 0), (1.840, .022, .02), (1.795, .024, .05), (1.70, .032, .40), (1.60, .036, .42)],
                'short': [(1.890, .022, 0), (1.845, .018, .05), (1.775, .012, .46), (1.70, .008, .56), (1.655, .004, .66)],
                'curly': [(1.915, .035, 0), (1.860, .042, 0), (1.800, .040, .30), (1.72, .030, .50), (1.66, .014, .62)]}[st]
        last = None
        for z, out, a0 in rows:
            t = max(1.632, min(1.868, z))
            for q0, q1 in zip(HR, HR[1:]):
                if q1[0] <= t <= q0[0]:
                    k = (q0[0] - t) / (q0[0] - q1[0])
                    hw, f, b = (q0[i] + (q1[i] - q0[i]) * k for i in (1, 2, 3))
            if z < 1.632:
                b = -0.14  # (down past the neck)
                hw = 0.085
            ring = []
            for i in range(4):
                a = a0 + (1 - a0) * i / 3
                w = out * (1.25 if st == 'curly' and i % 2 else 1)
                ring.append(pt((s * (hw + w) * sin(pi * a), (f + b) / 2 - ((b - f) / 2 + w) * cos(pi * a), z), F))
            if last:
                for i in range(3):
                    face([last[0][i], last[0][i + 1], ring[i + 1], ring[i]], [uv('hair', i / 3, last[1]), uv('hair', (i + 1) / 3, last[1]), uv('hair', (i + 1) / 3, (1.9 - z) / 0.5), uv('hair', i / 3, (1.9 - z) / 0.5)])
            else:
                face(ring, [uv('hair', i / 3, 0.1) for i in range(4)])
            last = (ring, (1.9 - z) / 0.5)
    tube([((0, -0.075, 1.50), 0.080, 'xNeck', 0), ((0, -0.225, 1.635), 0.066, {'Face.L': 0.5, 'Face.R': 0.5}, 1)], 6, flat('shade'))

    for s, n_ in ((1, '.L'), (-1, '.R')):
        a, b, c = (J['High' + str(i) + n_] for i in range(3))
        A, F, H = ('x' + q + n_ for q in ('HighArm', 'HighFore', 'HighHand'))
        tube([(a + V((-s * 0.05, 0, 0.02)), 0.090, 'xChest', 0), (a.lerp(b, 0.62), 0.082, A, 0.45), (b, 0.066, mix(A, F, 0.5), 0.6), (b.lerp(c, 0.88), 0.056, F, 1)], 6, 'coat')
        d = (c - b).normalized()
        o = V((0, -1, 0)) - V((0, -1, 0)).dot(d) * d
        o.normalize()
        pn = d.cross(o).normalized()
        tube([(b.lerp(c, 0.8), 0.036, F, 0), (c, 0.030, F, 1)], 5, flat('skin'))
        # a hand: a palm, and four fingers and a thumb held out
        q = [pt(c + d * x + o * y + pn * h, H) for x, h in ((-0.01, 0.018), (0.095, 0.014), (0.095, -0.014), (-0.01, -0.018)) for y in (-0.038, 0.040)]
        for f in ((0, 1, 3, 2), (2, 3, 5, 4), (4, 5, 7, 6), (0, 2, 4, 6), (1, 7, 5, 3)):
            face([q[i] for i in f], flat('skin'))
        for y in (-0.032, -0.011, 0.010, 0.031):
            f = [pt(c + d * x + o * (y * m + e) + pn * h, H) for x, m, e, h in ((0.092, 1, -0.009, 0.010), (0.092, 1, 0.009, 0.010), (0.178, 1.5, 0, 0.004), (0.092, 1, 0, -0.012))]
            for t in ((0, 1, 2), (1, 3, 2), (3, 0, 2)):
                face([f[i] for i in t], flat('skin'))
        f = [pt(c + d * x + o * y, H) for x, y in ((0.02, 0.036), (0.06, 0.038), (0.095, 0.082))]
        face(f, flat('skin'))
        hip, knee, ank = J['hip' + n_], J['knee' + n_], J['ank' + n_]
        T, S, G = ('x' + q + n_ for q in ('Thigh', 'Shin', 'Foot'))
        tube([(hip, 0.100, T, 0), (knee, 0.080, mix(T, S, 0.5), 0.5), (ank + V((0, 0, -0.01)), 0.066, S, 1)], 6, 'legs')
        a = [pt((ank.x + x * s, y, z), G) for x, y, z in ((-0.052, 0.105, 0), (0.052, 0.105, 0), (0.05, 0.09, 0.105), (-0.05, 0.09, 0.105), (-0.052, -0.170, 0), (0.060, -0.165, 0), (0.045, -0.12, 0.06), (-0.040, -0.12, 0.06))]
        for f in ((0, 1, 2, 3), (4, 5, 6, 7), (0, 4, 7, 3), (1, 5, 6, 2), (3, 2, 6, 7), (0, 1, 5, 4)):
            face([a[i] for i in f], flat('shoe'))

    me = bpy.data.meshes.new('Person.mesh')
    me.from_pydata(pts, [], faces)
    lay = me.uv_layers.new(name='UV')
    for i, q in enumerate(q for u in uvs for q in u):
        lay.data[i].uv = q
    ob = bpy.data.objects.new('Person', me)
    sc.collection.objects.link(ob)
    for k, w in enumerate(wts):
        for g, v in w.items():
            (ob.vertex_groups.get(g) or ob.vertex_groups.new(name=g)).add([k], v / sum(w.values()), 'REPLACE')
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    ob.parent = rig
    ob.modifiers.new('rig', 'ARMATURE').object = rig
    png = os.path.join(bpy.app.tempdir, f'Person{n}.png')
    paint(p, png)
    img = bpy.data.images.load(png)
    img.pack()
    mat = bpy.data.materials.new('Person')
    mat.use_nodes = True
    nt = mat.node_tree
    bs = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED')
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image, tex.interpolation = img, 'Closest'
    nt.links.new(tex.outputs['Color'], bs.inputs['Base Color'])
    bs.inputs['Roughness'].default_value, bs.inputs['Metallic'].default_value = 1, 0
    mat.use_backface_culling = False
    me.materials.append(mat)

    # --- the Intern's own ways of posing itself, out of its own file
    src = open(os.path.join(HERE, '..', 'Intern', 'build.py')).read()
    ns = dict(globals(), rig=rig, arm_=arm_, J=J, math=math, bpy=bpy, V=V, Matrix=Matrix, Quaternion=Quaternion, sin=sin, cos=cos, pi=pi)
    exec(src.split('# ================= posing')[1].split('\n', 1)[1].split('for pose, length, step in')[0], ns)
    P, turn, maw, hips, leg, reach, clear, between, jerk, T, SIDES, Idle = (ns[q] for q in ('P', 'turn', 'maw', 'hips', 'leg', 'reach', 'clear', 'between', 'jerk', 'T', 'SIDES', 'Idle'))
    HIDE = ['Skull', 'LowArm.L', 'LowArm.R', 'HighHand.L', 'HighHand.R', 'Face.L', 'Face.R', 'xNeck'] + list(over.values())

    def size(q, k, along=None):
        k = max(0.01, k)
        P[q].scale = (k, k if along is None else along, k)

    def human():
        size('Skull', 0.33)
        for q in ('.L', '.R'):
            size('LowArm' + q, 0.01)
            size('HighHand' + q, 0.5)
            size('xHighHand' + q, 2.0)  # (it's inside a hand that's half the size)

    def held(t, hard=1.0):
        # wrists and ankles strapped, and everything else trying to get away
        w, q = sin(T * t), sin(3 * T * t)
        hips(z=0.015 * q, y=0.02 * hard * w)
        turn('Spine', x=-9 - 6 * w * hard, y=5 * q * hard)
        turn('Chest', x=-11 - 8 * w * hard, z=8 * q * hard)
        turn('Head', x=14 + 12 * w * hard, y=10 * sin(2 * T * t), z=34 * sin(2 * T * t + 1) * min(1.2, hard))
        for s, n_ in SIDES:
            leg(n_, V((s * 0.24, 0.05 + 0.02 * q * s, 0.12)), pitch=10)
            reach('High', n_, (s * 0.60, 0.05, 1.60 + 0.015 * q), (s, 0.1, -1), (s * (0.3 + 0.4 * w), -0.4 * s * q, 0.9))

    def Strapped(t):
        held(t)
        human()

    def Turning(t):
        # it's in there, and it wants out: the ribs go first, then the hands, then the head opens
        pop = lambda a, w=0.05: between(t, a, a + w) + 0.35 * jerk(t, a + w * 1.4, w)
        rage = 1 + 1.3 * between(t, 0, 0.2)
        held((t * 5) % 1, rage)
        human()
        turn('Chest', x=-14 - 26 * jerk(t, 0.14, 0.09) - 30 * jerk(t, 0.52, 0.12), y=16 * jerk(t, 0.26, 0.06) - 16 * jerk(t, 0.36, 0.06))
        for q, a, s in (('.L', 0.24, 1), ('.R', 0.34, -1)):
            k = pop(a)
            size('LowArm' + q, k)
            reach('Low', q, (s * (0.62 + 0.06 * sin(t * 50 + s)), -0.22 + 0.1 * sin(t * 37), 1.02 + 0.10 * sin(t * 43 + s)), (s, 0.2, -0.5), (s, -0.8 * sin(t * 40), 0.3))
            k = pop(a + 0.18)
            size('HighHand' + q, 0.5 + 0.5 * k)
            size('xHighHand' + q, 2.0 * (1 - k) + 0.01)
        # its head swells, one side and then the other, and comes apart down the middle
        g = between(t, 0.16, 0.54)
        o = between(t, 0.55, 0.63)
        for q, s in (('Face.L', 1), ('Face.R', -1)):
            size(q, (1 + 0.42 * g + 0.10 * g * sin(t * 70 + s * 1.5)) * (1 - 0.97 * between(t, 0.62, 0.74)))
            turn(q, y=s * 82 * o, z=-s * 30 * o, x=-10 * o)
        size('Skull', 0.33 + 0.14 * g + 0.53 * o + 0.22 * jerk(t, 0.66, 0.05))
        maw(-0.6 * (1 - o) + 1.5 * o + 0.12 * sin(t * 80) * o)
        # and the rest of them splits off it
        for n_, q in over.items():
            if 'HighHand' in n_:
                continue
            a = 0.44 if 'High' in n_ else 0.70 if n_ in ('Hips', 'Spine', 'Chest') else 0.76
            k = between(t, a, a + 0.05)
            size(q, (1 + 0.24 * jerk(t, a, 0.04)) * (1 - 0.62 * k), 1 - (0.55 * k if n_ == 'Hips' else 0))
        size('xNeck', 1 + 0.3 * g - 1.2 * between(t, 0.56, 0.64))
        # out of the straps
        k = between(t, 0.86, 1)
        if k:
            now = {b.name: (b.rotation_quaternion.copy(), b.location.copy()) for b in P}
            Idle(0)
            for b in P:
                q, l = now[b.name]
                if q.dot(b.rotation_quaternion) < 0:
                    q.negate()
                b.rotation_quaternion = q.slerp(b.rotation_quaternion.copy(), k)
                b.location = l.lerp(b.location, k)

    for pose, length, step in ((Strapped, 48, 2), (Turning, 96, 2)):
        rig.animation_data_create()
        rig.animation_data.action = bpy.data.actions.new(pose.__name__)
        was = {}
        for f in range(0, length + 1, step):
            clear()
            pose(f / length)
            for b in P:
                q = b.rotation_quaternion.copy()
                if b.name in was and was[b.name].dot(q) < 0:
                    q.negate()
                b.rotation_quaternion = was[b.name] = q
                if not (b.name.startswith('x') or b.name == 'Skull'):
                    b.keyframe_insert('rotation_quaternion', frame=f)
                if b.name == 'Hips':
                    b.keyframe_insert('location', frame=f)
                if b.name in HIDE and (pose is Turning or f == 0):
                    b.keyframe_insert('scale', frame=f)
        rig.animation_data.action.use_fake_user = True
    clear()
    rig.animation_data.action = bpy.data.actions['Strapped']
    print('PERSON', n, sum(len(f) - 2 for f in faces), 'and', sum(len(f.vertices) - 2 for f in inner.data.polygons), 'BONES', len(arm_.bones))
    bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, '..', f'Person{n}.glb'), export_format='GLB', export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=False, export_optimize_animation_size=True, export_skins=True, export_def_bones=False, export_image_format='AUTO')


for n, p in enumerate(PEOPLE):
    make(n + 1, p)
