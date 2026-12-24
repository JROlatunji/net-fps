"""The psycho: an Intern that's lost its mind (the Groom, Dec 25). Built out of ../Intern.blend (run ../Intern/build.py first):
soaked red, its head split four ways, a tongue, claws half as long again, its own ribs out through its back, and it never
stands up straight.
    python build.py            (Python 3.13 with `pip install bpy==5.3.1 pillow`)
Writes ../Psycho.glb."""
import math
import os
import random

import bpy
import bmesh  # (only there once bpy is)
from mathutils import Matrix, Quaternion, Vector as V
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sin, cos, pi = math.sin, math.cos, math.pi
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, '..', 'Intern.blend'))
sc = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
ob = next(o for o in bpy.data.objects if o.type == 'MESH')
arm_ = rig.data
rig.animation_data_clear()
for a in list(bpy.data.actions):
    bpy.data.actions.remove(a)

# --- the picture: the Intern's, after a bad morning -----------------------------------------------------------
R = random.Random(6)
im = Image.open(os.path.join(HERE, '..', 'Intern', 'Intern.png')).convert('RGB')
px = im.load()
BLOOD, DRY = (150, 10, 18), (74, 8, 14)
blobs = [(R.randrange(128), R.randrange(108), R.uniform(3, 10)) for _ in range(34)]
runs = [(R.randrange(0, 104), R.randrange(0, 40), R.randrange(14, 46)) for _ in range(44)]
for y in range(128):
    for x in range(128):
        r, g, b = px[x, y]
        if y >= 112:
            continue
        lum = (r + g + b) / 3
        eye = 108 <= x and 32 <= y < 52
        maw = 108 <= x and y < 32
        k = 0.30  # (all of it's pink by now)
        for bx, by, s in blobs:
            d = math.hypot(x - bx, y - by)
            if d < s:
                k = max(k, 0.9 if d < s * 0.8 else 0.7)
        for rx, ry, n in runs:
            if rx <= x <= rx + 1 and ry <= y <= ry + n:
                k = max(k, 0.85)
        if 72 <= x < 102 and 40 <= y < 72:
            k = max(k, 0.55 + 0.45 * ((y - 40) / 32))  # (up to its elbows in it)
        if maw:
            k = 0.55
        if eye:
            k = 0
            if lum > 120:
                r, g, b = 255, 214, 60
        c = BLOOD if lum > 90 else DRY
        f = 0.35 + 0.75 * lum / 255
        px[x, y] = tuple(int(o * (1 - k) + min(255, q * f * 1.5) * k) for o, q in zip((r, g, b), c))
for n, (x0, c) in enumerate(((0, (236, 214, 160)), (8, (30, 4, 8)), (16, (166, 16, 26)), (24, (176, 104, 98)), (32, (28, 14, 16)), (40, (24, 14, 16)))):
    for y in range(112, 120):
        for x in range(x0, x0 + 8):
            px[x, y] = c
for y in range(120, 128):
    for x in range(128):
        px[x, y] = (214, 206, 186) if x < 64 else (196, 40, 74)  # (bone; tongue)
png = os.path.join(bpy.app.tempdir, 'Psycho.png')
im.save(png, optimize=True)
img = bpy.data.images.load(png)
img.name = 'Psycho'
img.pack()
mat = ob.data.materials[0]
mat.name = 'Psycho'
next(n for n in mat.node_tree.nodes if n.type == 'TEX_IMAGE').image = img
BONE, TONGUE, FLESH = (20 / 128, 1 - 124 / 128), (100 / 128, 1 - 124 / 128), (20 / 128, 1 - 116 / 128)

# --- more bones: two more petals, and a tongue
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')
E = arm_.edit_bones
MID = V((0, -0.24, 1.70))


def bone(n, h, t, parent):
    b = E.new(n)
    b.head, b.tail, b.roll, b.parent = V(h), V(t), 0, E[parent]


for q in ('HeadSocket', 'NeckSocket', 'HandSocket'):
    E.remove(E[q])
bone('Petal.U', (0, -0.18, 1.82), (0, -0.30, 1.98), 'Head')
bone('Petal.D', (0, -0.20, 1.62), (0, -0.36, 1.50), 'Head')
bone('Tongue1', (0, -0.32, 1.70), (0, -0.50, 1.64), 'Head')
bone('Tongue2', (0, -0.50, 1.64), (0, -0.70, 1.56), 'Tongue1')
bpy.ops.object.mode_set(mode='OBJECT')

# --- and more of it
me = ob.data
G = {g.index: g.name for g in ob.vertex_groups}
who = [{G[g.group]: g.weight for g in v.groups} for v in me.vertices]
pts = [v.co.copy() for v in me.vertices]
faces = [list(p.vertices) for p in me.polygons]
lay = me.uv_layers.active.data
uvs = [[tuple(lay[i].uv) for i in p.loop_indices] for p in me.polygons]
# (hands: half as big again, from the wrist)
for i, w in enumerate(who):
    for n in w:
        if 'Hand' in n and w[n] > 0.5:
            h = arm_.bones[n].head_local
            pts[i] = h + (pts[i] - h) * (1.5 if 'High' in n else 1.25)
        if n == 'Eye':
            h = V((0, -0.40, 1.765))
            pts[i] = h + (pts[i] - h) * 1.35
# (the same two halves of its head again, top and bottom, a bit smaller)
turn90 = Matrix.Rotation(pi / 2, 3, 'Y')
new = {}
for f, u in list(zip(faces, uvs)):
    side = [next((n for n in who[i] if n.startswith('Petal')), None) for i in f]
    if None in side or len(set(side)) > 1:
        continue
    to = 'Petal.U' if side[0] == 'Petal.R' else 'Petal.D'
    ix = []
    for i in f:
        if i not in new:
            q = turn90 @ (pts[i] - MID)
            new[i] = len(pts)
            pts.append(MID + V((q.x * 0.92, q.y * 0.94 + 0.015, q.z * 0.92)))
            who.append({to: 1.0})
        ix.append(new[i])
    faces.append(ix)
    uvs.append(u)


def pt(p, w):
    pts.append(V(p))
    who.append({w: 1.0} if isinstance(w, str) else dict(w))
    return len(pts) - 1


def spike(root, tip, r, w, m, n=4):
    root, tip = V(root), V(tip)
    q = (tip - root).normalized().to_track_quat('Z', 'Y')
    ring = [pt(root + q @ V((r * cos(2 * pi * k / n), r * sin(2 * pi * k / n), 0)), w) for k in range(n)]
    t = pt(tip, w)
    for k in range(n):
        faces.append([ring[k], ring[(k + 1) % n], t])
        uvs.append([m] * 3)


# ribs, out through the back of its coat, in pairs, and curling round
for k, (z, L, b) in enumerate(((1.47, 0.34, 'Chest'), (1.36, 0.42, 'Chest'), (1.24, 0.38, 'Chest'), (1.12, 0.28, 'Spine'))):
    for s in (1, -1):
        a, m, t = V((s * 0.09, 0.10, z)), V((s * (0.20 + L * 0.25), 0.22 + L * 0.35, z + 0.07)), V((s * (0.10 + L * 0.42), 0.16 + L * 0.95, z + 0.26))
        q = (m - a).normalized().to_track_quat('Z', 'Y')
        r0 = [pt(a + q @ V((0.032 * cos(2 * pi * i / 3), 0.032 * sin(2 * pi * i / 3), 0)), b) for i in range(3)]
        r1 = [pt(m + q @ V((0.022 * cos(2 * pi * i / 3), 0.022 * sin(2 * pi * i / 3), 0)), b) for i in range(3)]
        e = pt(t, b)
        for i in range(3):
            j = (i + 1) % 3
            faces.append([r0[i], r0[j], r1[j], r1[i]])
            uvs.append([FLESH, FLESH, BONE, BONE])
            faces.append([r1[i], r1[j], e])
            uvs.append([BONE] * 3)
# its tongue
last = None
for (y, z, r, w) in ((-0.30, 1.705, 0.034, 'Head'), (-0.50, 1.64, 0.030, {'Tongue1': 0.6, 'Tongue2': 0.4}), (-0.70, 1.56, 0.020, 'Tongue2')):
    ring = [pt((r * 1.4 * x, y, z + r * 0.6 * h), w) for x, h in ((-1, 0), (0, 1), (1, 0), (0, -1))]
    if last:
        for k in range(4):
            j = (k + 1) % 4
            faces.append([last[k], last[j], ring[j], ring[k]])
            uvs.append([TONGUE] * 4)
    last = ring
t = pt((0, -0.80, 1.51), 'Tongue2')
for k in range(4):
    faces.append([last[k], last[(k + 1) % 4], t])
    uvs.append([TONGUE] * 3)
# what's left of its coat, in strips
for s in (1, -1):
    for a in (0.35, 0.8, 1.25):
        x, y = s * 0.27 * sin(a * 1.7), 0.02 + 0.20 * cos(a * 1.7)
        i = [pt((x - 0.05, y, 0.70), 'Hips'), pt((x + 0.05, y, 0.70), 'Hips'), pt((x * 1.35, y * 1.3, 0.36 - 0.08 * a), {'Hips': 0.4, ('Thigh.L' if s > 0 else 'Thigh.R'): 0.6})]
        faces.append(i)
        uvs.append([(70 / 128, 1 - 8 / 128), (76 / 128, 1 - 8 / 128), (72 / 128, 1 - 34 / 128)])

m2 = bpy.data.meshes.new('Psycho.mesh')
m2.from_pydata(pts, [], faces)
L_ = m2.uv_layers.new(name='UV')
for i, q in enumerate(q for u in uvs for q in u):
    L_.data[i].uv = q
m2.materials.append(mat)
body = bpy.data.objects.new('Psycho', m2)
sc.collection.objects.link(body)
for i, w in enumerate(who):
    s = sum(w.values())
    for n, v in w.items():
        (body.vertex_groups.get(n) or body.vertex_groups.new(name=n)).add([i], v / s, 'REPLACE')
bm = bmesh.new()
bm.from_mesh(m2)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(m2)
bm.free()
bpy.data.objects.remove(ob)
body.parent = rig
body.modifiers.new('rig', 'ARMATURE').object = rig
rig.name = 'Psycho.rig'
print('TRIS', sum(len(f) - 2 for f in faces), 'BONES', len(arm_.bones))

# --- posing, with the Intern's own ways of doing it --------------------------------------------------------------
J = {}
for s in ('.L', '.R'):
    for k in ('High', 'Low'):
        J[k + '0' + s], J[k + '1' + s], J[k + '2' + s] = (arm_.bones[k + q + s].head_local.copy() for q in ('Arm', 'Fore', 'Hand'))
    J['hip' + s], J['knee' + s], J['ank' + s] = (arm_.bones[q + s].head_local.copy() for q in ('Thigh', 'Shin', 'Foot'))
src = open(os.path.join(HERE, '..', 'Intern', 'build.py')).read()
ns = dict(globals(), rig=rig, arm_=arm_, J=J)
exec(src.split('# ================= posing')[1].split('\n', 1)[1].split('for pose, length, step in')[0], ns)
P, turn, hips, leg, reach, clear, between, jerk, T, SIDES, soft = (ns[q] for q in ('P', 'turn', 'hips', 'leg', 'reach', 'clear', 'between', 'jerk', 'T', 'SIDES', 'soft'))
two = ns['maw']


def maw(k):
    """All four of them. 0 as they're made, 1 wide open."""
    two(k)
    turn('Petal.U', x=-30 * k)
    turn('Petal.D', x=30 * k)


ns['maw'] = maw


def lick(t, k=1.0):
    turn('Tongue1', x=12 * sin(T * t) * k, z=26 * sin(T * t + 1) * k)
    turn('Tongue2', x=26 * sin(T * t - 1) * k, z=44 * sin(T * t) * k)


def crouch(z=0.0, up=0.0):
    """Sat right down on its heels, its knees out like a frog's and its face shoved forward."""
    hips(z=-0.36 + z, y=0.10)
    turn('Hips', x=22 - 14 * up)
    turn('Spine', x=26 - 16 * up)
    turn('Chest', x=20 - 14 * up)
    turn('Head', x=-58 + 34 * up)


def feet(wide=0.30, y=0.02):
    for s, n in SIDES:
        leg(n, V((s * wide, y, 0.085)), fwd=(s * 1.3, -1, 0.5), pitch=6)


def Idle(t):
    # it can't keep still: rocking, scratching at itself, and its head jumping from one thing to the next
    q = sin(T * t * 6) * 0.012
    crouch(z=0.03 * sin(T * t * 2) + q)
    j = sum(jerk(t, a, 0.035) * d for a, d in ((0.12, 1), (0.22, -1), (0.45, 1), (0.52, 1), (0.70, -1), (0.88, 1)))
    turn('Head', x=-58 + 8 * j, y=34 * j, z=30 * sin(T * t * 2 + 1) - 26 * j)
    maw(0.35 + 0.35 * abs(j) + 0.12 * sin(T * t * 8))
    lick(t * 3 % 1)
    feet()
    for s, n in SIDES:
        reach('High', n, (s * 0.34, -0.62 + 0.03 * sin(T * t * 5 + s), 0.10 + 0.10 * max(0, j * s)), (s, 0.4, 0.8), (s * 0.3, -1, -0.3))
        w = sin(T * t * 8 + s)
        reach('Low', n, (s * (0.20 + 0.04 * w), -0.26, 0.86 + 0.07 * w), (s, 0.2, -0.4), (s * -0.8, -0.3, 0.4 * w))


def Run(t):
    # bounding, on everything it's got
    w = sin(T * t)
    a = 0.5 - 0.5 * cos(T * t)  # 0 gathered up, 1 stretched out
    hips(z=-0.30 + 0.20 * max(0, sin(T * t)), y=0.12 - 0.10 * a)
    turn('Hips', x=20 + 30 * a)
    turn('Spine', x=34 - 26 * a, y=5 * w)
    turn('Chest', x=26 - 20 * a)
    turn('Head', x=-66 + 6 * a, y=10 * w)
    maw(0.6 + 0.5 * a)
    lick(t, 0.8)
    for s, n in SIDES:
        k = 0.05 * s
        leg(n, V((s * 0.24, -0.34 + 0.98 * a + k, 0.085 + 0.24 * max(0, -w) + 0.12 * max(0, w))), fwd=(s * 1.1, -1, 0.4), pitch=-30 * a)
        reach('High', n, (s * 0.30, -0.20 - 0.80 * a - k, 0.14 + 0.40 * max(0, w)), (s, 0.5, 0.8), (s * 0.2, -1, -0.2 + 0.4 * a))
        reach('Low', n, (s * 0.42, -0.06 - 0.44 * a + k, 0.42 + 0.20 * a), (s, 0.4, 0.4), (s * 0.4, -1, -0.3))


def Leap(t):
    # through the air at you, all of it open
    w = sin(T * t)
    hips(z=0.02, y=0.10)
    turn('Hips', x=52)
    turn('Spine', x=6 + 3 * w)
    turn('Chest', x=-4)
    turn('Head', x=-60, y=6 * w)
    maw(1.35 + 0.1 * w)
    lick(t, 1.2)
    for s, n in SIDES:
        leg(n, V((s * 0.30, 0.86, 0.50 + 0.05 * w * s)), fwd=(s * 1.4, -0.4, 0.4), pitch=-70)
        reach('High', n, (s * 0.44, -0.98, 1.38 + 0.05 * w * s), (s, 0.2, 0.6), (s * 0.2, -1, 0.35))
        reach('Low', n, (s * 0.52, -0.66, 1.00 - 0.05 * w * s), (s, 0.2, 0.2), (s * 0.4, -1, 0.1))


def Claw(t):
    # up at you off its heels, and all four hands down you, one after another
    a, b = ns['grab'](t, 0.45)
    k = 1 - max(a, b)
    crouch(z=0.24 * max(a, b), up=0.75 * max(a, b))
    maw(0.4 + 1.0 * a + 1.0 * b)
    lick(t * 2 % 1)
    feet(0.28, 0.05)
    for s, n in SIDES:
        d = 0.06 * s
        reach('High', n, V((s * 0.34, -0.62, 0.12)) * k + V((s * 0.60, -0.36, 1.62 + d)) * a * (1 - b) + V((s * -0.02, -0.92, 0.86 + d)) * b, (s, 0.4, 0.5), V((s * 0.3, -1, -0.3)) * k + V((s * 0.3, -0.5, 1)) * a + V((s * -0.5, -0.7, -0.9)) * b)
        reach('Low', n, V((s * 0.22, -0.26, 0.86)) * k + V((s * 0.56, -0.24, 1.16)) * a * (1 - b) + V((s * -0.02, -0.72, 0.70)) * b, (s, 0.4, -0.2), V((s * -0.8, -0.3, 0)) * k + V((s, -0.4, 0.3)) * a + V((s * -0.6, -0.9, -0.4)) * b)


def Hit(t):
    k = between(t, 0, 0.2) * (1 - between(t, 0.35, 1))
    Idle(0)
    crouch(z=-0.04 * k, up=0.5 * k)
    turn('Head', x=-58 + 60 * k, y=38 * k, z=-24 * k)
    maw(0.4 + 1.0 * k)
    feet()


def lash(pose):
    def f(t):
        pose(t)
        lick((t * 2) % 1)
    f.__name__ = pose.__name__
    return f


def clip(pose, length, step):
    act = bpy.data.actions.new(pose.__name__)
    rig.animation_data_create()
    rig.animation_data.action = act
    was = {}
    for f in sorted(set(list(range(0, length + 1, step)) + [length])):
        clear()
        pose(f / length)
        for b in P:
            q = b.rotation_quaternion.copy()
            if b.name in was and was[b.name].dot(q) < 0:
                q.negate()
            b.rotation_quaternion = was[b.name] = q
            b.keyframe_insert('rotation_quaternion', frame=f)
            if b.name in ('Hips', 'Root'):
                b.keyframe_insert('location', frame=f)
    act.use_fake_user = True


for pose, length, step in ((Idle, 48, 1), (Run, 10, 1), (Leap, 8, 1), (Claw, 16, 1), (lash(ns['Crawl']), 12, 1), (lash(ns['Fall']), 10, 2), (lash(ns['Land']), 10, 1), (Hit, 10, 1), (ns['Death'], 32, 2)):
    clip(pose, length, step)
clear()
rig.animation_data.action = bpy.data.actions['Idle']
bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, '..', 'Psycho.glb'), export_format='GLB', export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=False, export_optimize_animation_size=True, export_skins=True, export_def_bones=False, export_image_format='AUTO')
