"""The Intern, from the Groom's concept (Dec 25): mesh, rig and clips, from this file and Intern.png.
    python build.py            (Python 3.13 with `pip install bpy==5.3.1`)
Writes ../Intern.glb and ../Intern.blend. It faces -Y, its left is +X, metres, 2 m tall and bent over. Four arms.
There are dozens on screen at once, so: few triangles, few bones."""
import math
import os
import sys

import bpy
import bmesh  # (only there once bpy is)
from mathutils import Matrix, Quaternion, Vector as V

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from atlas import CUT, FLAT_AT  # noqa: E402

sin, cos, pi = math.sin, math.cos, math.pi
pts, wts, faces, uvs = [], [], [], []


def uv(n, u, v):
    a, b, c, d = CUT[n][0]
    return ((a + min(0.97, max(0.03, u)) * (c - a)) / 128, 1 - (b + min(0.97, max(0.03, v)) * (d - b)) / 128)


FLAT = {n: ((x + 4) / 128, 1 - (y + 4) / 128) for n, (x, y) in FLAT_AT.items()}


def pt(p, w):
    pts.append(V(p))
    wts.append({w: 1.0} if isinstance(w, str) else dict(w))
    return len(pts) - 1


def face(ix, m):
    faces.append(list(ix))
    uvs.append([m] * len(ix) if isinstance(m, tuple) else list(m))


mix = lambda a, b, t: {k: v for k, v in {a: 1 - t, b: t}.items() if v > 0}
mid = lambda a, b, t: a + (b - a) * t


def tube(js, n, pic, shut=None):
    """[(place, radius, weights, how far down the picture)]"""
    last = None
    for k, (c, r, w, v) in enumerate(js):
        d = V(js[min(len(js) - 1, k + 1)][0]) - V(js[max(0, k - 1)][0])
        q = d.normalized().to_track_quat('-Z', 'Y')
        ring = [pt(V(c) + q @ V((r * sin(2 * pi * (i + 0.5) / n), -r * cos(2 * pi * (i + 0.5) / n), 0)), w) for i in range(n)]
        if last:
            f = lambda t: 0.1 + 0.8 * (1 - abs(2 * ((t + 0.25) % 1) - 1))
            for i in range(n):
                j = (i + 1) % n
                face([last[0][i], last[0][j], ring[j], ring[i]], pic if isinstance(pic, tuple) else [uv(pic, f(i / n), last[1]), uv(pic, f((i + 1) / n), last[1]), uv(pic, f((i + 1) / n), v), uv(pic, f(i / n), v)])
        last = (ring, v)
    if shut:
        face(last[0], shut)
    return last[0]


# --- the coat -------------------------------------------------------------------------------------------------------
N = 8
ROWS = [(1.555, -0.11, 0.12, 0.10, 'Chest'), (1.50, -0.055, 0.25, 0.145, 'Chest'), (1.27, 0.02, 0.215, 0.15, mix('Chest', 'Spine', 0.4)), (1.06, 0.03, 0.205, 0.145, mix('Spine', 'Hips', 0.5)), (0.665, 0.02, 0.285, 0.20, 'Hips')]
prev = None
for r, (z, y, rx, ry, w) in enumerate(ROWS):
    ring = []
    for k in range(N):
        a = 2 * pi * k / N
        x, yy = rx * sin(a), -ry * cos(a)
        ww = w
        if r == 4:
            s = min(1, max(0, 0.5 + x / 0.4))
            ww = {'Hips': 0.45, 'Thigh.L': 0.55 * s, 'Thigh.R': 0.55 * (1 - s)}
            z = 0.665 + (0.05 if k == 0 else 0.03 * (k % 2))
        ring.append(pt((x, y + yy, z), ww))
    if prev:
        for k in range(N):
            j = (k + 1) % N
            ix = [prev[k], prev[j], ring[j], ring[k]]
            front = k in (0, 1, 6, 7)
            face(ix, [uv('front', 0.5 + pts[i].x / 0.56, (1.555 - pts[i].z) / 0.89) for i in ix] if front else [uv('cloth', (0.5 + pts[i].y / 0.42) if k in (2, 5) else 0.5 + pts[i].x / 0.5, (1.555 - pts[i].z) / 0.89) for i in ix])
    prev = ring

# --- the head: split down the middle, with an eye in it --------------------------------------------------------------------
HEAD = V((0, -0.26, 1.60))
HR = [(1.985, (0.085, -0.335), (0.150, -0.285), (0.060, -0.215)), (1.885, (0.112, -0.425), (0.205, -0.290), (0.0, -0.105)), (1.765, (0.108, -0.460), (0.205, -0.300), (0.0, -0.090)), (1.640, (0.078, -0.440), (0.150, -0.325), (0.0, -0.150)), (1.525, (0.018, -0.385), (0.050, -0.345), (0.0, -0.265))]
eye = V((0, -0.405, 1.765))
for s, P in ((1, 'Petal.L'), (-1, 'Petal.R')):
    g = []
    for z, e, m, b in HR:
        g.append([pt((s * e[0], e[1], z), P), pt((s * m[0], m[1], z), P), pt((s * b[0], b[1], z), 'Head' if b[0] == 0 else P), pt((s * max(0.012, e[0] * 0.42), e[1] + 0.135, z - (0.03 if z > 1.9 else 0)), 'Head')])
    for r in range(4):
        v0, v1 = r / 4, (r + 1) / 4
        for k, (u0, u1) in enumerate(((0.0, 0.5), (0.5, 1.0))):
            face([g[r][k], g[r][k + 1], g[r + 1][k + 1], g[r + 1][k]], [uv('petal', u0, v0), uv('petal', u1, v0), uv('petal', u1, v1), uv('petal', u0, v1)])
        face([g[r][0], g[r][3], g[r + 1][3], g[r + 1][0]], [uv('maw', 0, v0), uv('maw', 1, v0), uv('maw', 1, v1), uv('maw', 0, v1)])
    face([g[0][0], g[0][1], g[0][2], g[0][3]], FLAT['flesh'])
    # teeth, off the edge and pointing in
    for z in (1.93, 1.86, 1.70, 1.63, 1.57):
        for (z0, e0, *_), (z1, e1, *_) in zip(HR, HR[1:]):
            if z1 <= z <= z0:
                t = (z0 - z) / (z0 - z1)
                x, y = e0[0] + (e1[0] - e0[0]) * t, e0[1] + (e1[1] - e0[1]) * t
        a = [pt((s * x, y + 0.004, z + 0.021), P), pt((s * x, y + 0.004, z - 0.021), P), pt((s * (x - 0.004), y + 0.035, z), P), pt((s * max(0.004, x - 0.055), y - 0.012, z + 0.005), P)]
        face([a[0], a[1], a[3]], FLAT['tooth'])
        face([a[1], a[2], a[3]], FLAT['tooth'])
        face([a[2], a[0], a[3]], FLAT['tooth'])
# (what you see behind the eye)
back = [pt((s * max(0.012, e[0] * 0.42), e[1] + 0.135, z - (0.03 if z > 1.9 else 0)), 'Head') for z, e, *_ in HR for s in (1, -1)]
for r in range(4):
    face([back[2 * r], back[2 * r + 1], back[2 * r + 3], back[2 * r + 2]], FLAT['throat'])
rim = [pt(eye + V((0.062 * sin(2 * pi * k / 7), 0.03, 0.062 * cos(2 * pi * k / 7))), 'Eye') for k in range(7)]
hub = [pt(eye + V((0.036 * sin(2 * pi * k / 7), -0.032, 0.036 * cos(2 * pi * k / 7))), 'Eye') for k in range(7)]
E = lambda i: uv('eye', 0.5 + (pts[i].x - eye.x) / 0.13, 0.5 - (pts[i].z - eye.z) / 0.13)
for k in range(7):
    j = (k + 1) % 7
    face([rim[k], rim[j], hub[j], hub[k]], [E(i) for i in (rim[k], rim[j], hub[j], hub[k])])
face(hub, [E(i) for i in hub])
tube([((0, -0.07, 1.50), 0.075, 'Chest', 0.1), ((0, -0.25, 1.60), 0.062, 'Head', 0.4)], 5, FLAT['skin'])

# --- arms, hands, legs ----------------------------------------------------------------------------------------------------------
J = {}
for s, n in ((1, '.L'), (-1, '.R')):
    J['High0' + n], J['High1' + n], J['High2' + n] = V((s * 0.235, -0.055, 1.455)), V((s * 0.485, -0.02, 1.215)), V((s * 0.60, -0.11, 0.985))
    J['Low0' + n], J['Low1' + n], J['Low2' + n] = V((s * 0.185, 0.02, 1.20)), V((s * 0.36, 0.07, 1.06)), V((s * 0.425, -0.02, 0.85))
    for k, R in (('High', (0.078, 0.066, 0.043, 0.030)), ('Low', (0.05, 0.043, 0.036, 0.026))):
        a, b, c = (J[k + str(i) + n] for i in range(3))
        A_, F_, H_ = k + 'Arm' + n, k + 'Fore' + n, k + 'Hand' + n
        if k == 'High':
            tube([(a + V((-s * 0.05, 0, 0.02)), R[0], 'Chest', 0), (mid(a, b, 0.62), R[1] * 1.12, A_, 1)], 5, 'sleeve')
            tube([(mid(a, b, 0.5), R[2] * 1.05, A_, 0), (b, R[2], mix(A_, F_, 0.5), 0.45), (c, R[3], F_, 1)], 4, 'arm')
        else:
            tube([(a + V((-s * 0.04, 0, 0.01)), R[0], 'Spine', 0), (b, R[2], mix(A_, F_, 0.5), 0.45), (c, R[3], F_, 1)], 4, 'arm')
        # the hand: a flat palm, three long fingers and a thumb
        d = (c - b).normalized()
        pn = V((-s, 0.25, 0)) - V((-s, 0.25, 0)).dot(d) * d
        pn.normalize()
        o = d.cross(pn).normalized()
        if o.y > 0:
            o = -o
        z = 1.0 if k == 'High' else 0.9
        at = lambda x, y, h: c + (d * x + o * y + pn * h) * z
        q = [pt(at(x, y, h), H_) for x, y, h in ((-0.01, -0.03, 0.012), (-0.01, 0.03, 0.012), (0.10, 0.045, 0.01), (0.10, -0.045, 0.01), (-0.01, 0, -0.018), (0.10, 0, -0.016))]
        face([q[0], q[1], q[2], q[3]], [uv('hand', 0, 0), uv('hand', 1, 0), uv('hand', 1, 1), uv('hand', 0, 1)])
        face([q[1], q[4], q[5], q[2]], [uv('hand', 0, 0), uv('hand', 1, 0), uv('hand', 1, 1), uv('hand', 0, 1)])
        face([q[4], q[0], q[3], q[5]], [uv('hand', 0, 0), uv('hand', 1, 0), uv('hand', 1, 1), uv('hand', 0, 1)])
        for y, L in ((-0.036, 0.15), (0, 0.17), (0.036, 0.155)):
            f = [pt(at(0.092, y - 0.014, 0.004), H_), pt(at(0.092, y + 0.014, 0.004), H_), pt(at(0.17, y * 1.45, 0.022), H_), pt(at(0.092 + L, y * 1.7, 0.062), H_)]
            face([f[0], f[1], f[2]], FLAT['skin'])
            face([f[0], f[2], f[3]], FLAT['nail'])
            face([f[1], f[3], f[2]], FLAT['skin'])
        f = [pt(at(0.02, 0.03, 0.0), H_), pt(at(0.055, 0.04, 0.0), H_), pt(at(0.115, 0.095, 0.045), H_)]
        face(f, FLAT['skin'])
    hip, knee, ank = V((s * 0.115, 0.03, 0.76)), V((s * 0.165, -0.035, 0.45)), V((s * 0.195, 0.045, 0.085))
    J['hip' + n], J['knee' + n], J['ank' + n] = hip, knee, ank
    tube([(hip, 0.075, 'Thigh' + n, 0), (knee, 0.055, mix('Thigh' + n, 'Shin' + n, 0.5), 0.22), (mid(knee, ank, 0.45), 0.05, 'Shin' + n, 0.6), (ank, 0.032, 'Shin' + n, 1)], 5, 'leg')
    a = [pt((ank.x + x * s, y, z), 'Foot' + n) for x, y, z in ((-0.035, 0.09, 0), (0.035, 0.09, 0), (0, 0.075, 0.10), (-0.055, -0.15, 0), (0.06, -0.14, 0), (0, -0.10, 0.045))]
    F = [uv('foot', *q) for q in ((0.2, 0), (0.8, 0), (0.5, 0.1), (0, 1), (1, 1), (0.5, 0.8))]
    for f in ((0, 1, 4, 3), (0, 2, 1), (0, 3, 5, 2), (1, 2, 5, 4), (3, 4, 5)):
        face([a[i] for i in f], [F[i] for i in f])

# ================= into Blender ========================================================================================
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 24
arm_ = bpy.data.armatures.new('Intern.rig')
rig = bpy.data.objects.new('Intern', arm_)
sc.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode='EDIT')


def bone(n, h, t, parent=None):
    b = arm_.edit_bones.new(n)
    b.head, b.tail = V(h), V(t)
    b.roll = 0
    if parent:
        b.parent = arm_.edit_bones[parent]


bone('Root', (0, 0, 0), (0, 0, 0.2))
bone('Hips', (0, 0.03, 0.80), (0, 0.03, 0.95), 'Root')
bone('Spine', (0, 0.03, 0.98), (0, 0.03, 1.18), 'Hips')
bone('Chest', (0, 0.025, 1.22), (0, -0.04, 1.48), 'Spine')
bone('Head', (0, -0.15, 1.54), (0, -0.27, 1.80), 'Chest')
bone('Petal.L', (0.03, -0.20, 1.56), (0.09, -0.24, 1.95), 'Head')
bone('Petal.R', (-0.03, -0.20, 1.56), (-0.09, -0.24, 1.95), 'Head')
bone('Eye', eye + V((0, 0.06, 0)), eye + V((0, -0.04, 0)), 'Head')
bone('HeadSocket', (0, -0.25, 1.955), (0, -0.25, 2.055), 'Head')
bone('NeckSocket', (0, -0.235, 1.475), (0, -0.235, 1.575), 'Chest')
for n in ('.L', '.R'):
    bone('Thigh' + n, J['hip' + n], J['knee' + n], 'Hips')
    bone('Shin' + n, J['knee' + n], J['ank' + n], 'Thigh' + n)
    bone('Foot' + n, J['ank' + n], J['ank' + n] + V((0, -0.16, -0.05)), 'Shin' + n)
    for k, p in (('High', 'Chest'), ('Low', 'Spine')):
        a, b, c = (J[k + str(i) + n] for i in range(3))
        bone(k + 'Arm' + n, a, b, p)
        bone(k + 'Fore' + n, b, c, k + 'Arm' + n)
        bone(k + 'Hand' + n, c, c + (c - b).normalized() * 0.18, k + 'Fore' + n)
c = J['High2.L']
bone('HandSocket', c + V((0, 0, 0.0)), c + V((0, 0, 0.1)), 'HighHand.L')
bpy.ops.object.mode_set(mode='OBJECT')

me = bpy.data.meshes.new('Intern.mesh')
me.from_pydata(pts, [], faces)
lay = me.uv_layers.new(name='UV')
i = 0
for u in uvs:
    for q in u:
        lay.data[i].uv = q
        i += 1
ob = bpy.data.objects.new('Intern.body', me)
sc.collection.objects.link(ob)
for k, w in enumerate(wts):
    t = sum(w.values())
    for n, v in w.items():
        (ob.vertex_groups.get(n) or ob.vertex_groups.new(name=n)).add([k], v / t, 'REPLACE')
bm = bmesh.new()
bm.from_mesh(me)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bm.to_mesh(me)
bm.free()
ob.parent = rig
ob.modifiers.new('rig', 'ARMATURE').object = rig
img = bpy.data.images.load(os.path.join(HERE, 'Intern.png'))
img.pack()
mat = bpy.data.materials.new('Intern')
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
print('TRIS', sum(len(f) - 2 for f in faces), 'BONES', len(arm_.bones), 'HEIGHT', round(max(p.z for p in pts), 2))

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
    """From its rest pose, in degrees about ITS axes: x nods it forwards (+), y leans it to its left (+), z turns it to its left (+)."""
    R = Matrix.Rotation(math.radians(z), 3, 'Z') @ Matrix.Rotation(math.radians(y), 3, 'Y') @ Matrix.Rotation(math.radians(x), 3, 'X')
    m = rest[n].to_3x3()
    P[n].rotation_quaternion = (m.inverted() @ R @ m).to_quaternion()


def point(n, to):
    upd()
    b = P[n]
    m = b.matrix.copy()
    d = (V(to) - m.translation).normalized()
    q = (m.to_3x3() @ V((0, 1, 0))).rotation_difference(d) @ m.to_quaternion()
    b.matrix = Matrix.LocRotScale(m.translation, q, V((1, 1, 1)))
    upd()


def two(u, f, to, bend):
    P[u].rotation_quaternion = P[f].rotation_quaternion = (1, 0, 0, 0)
    upd()
    a = P[u].matrix.translation.copy()
    l1, l2 = arm_.bones[u].length, arm_.bones[f].length
    d = V(to) - a
    L = max(abs(l1 - l2) + 0.02, min(d.length, (l1 + l2) * 0.995))
    d.normalize()
    k = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    s = V(bend) - V(bend).dot(d) * d
    s.normalize()
    point(u, a + d * k + s * math.sqrt(max(0, l1 * l1 - k * k)))
    point(f, a + d * L)


def reach(k, n, to, bend, along=None):
    two(k + 'Arm' + n, k + 'Fore' + n, to, bend)
    h = k + 'Hand' + n
    P[h].rotation_quaternion = (1, 0, 0, 0)
    if along is not None:
        upd()
        point(h, P[h].matrix.translation + V(along))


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


def maw(k):
    """Its head: 0 as drawn, 1 torn wide open, -1 nearly shut."""
    turn('Petal.L', y=24 * k, z=-10 * k)
    turn('Petal.R', y=-24 * k, z=10 * k)


def clear():
    for b in P:
        b.location = (0, 0, 0)
        b.rotation_quaternion = (1, 0, 0, 0)
        b.scale = (1, 1, 1)
    upd()


SIDES = ((1, '.L'), (-1, '.R'))


def clip(name, length, step, pose):
    act = bpy.data.actions.new(name)
    rig.animation_data_create()
    rig.animation_data.action = act
    was = {}
    for f in sorted(set(list(range(0, length + 1, step)) + [length])):
        clear()
        pose(f / length)
        for b in P:
            if b.name.endswith('Socket'):
                continue
            q = b.rotation_quaternion.copy()
            if b.name in was and was[b.name].dot(q) < 0:
                q.negate()
            b.rotation_quaternion = was[b.name] = q
            b.keyframe_insert('rotation_quaternion', frame=f)
            if b.name in ('Hips', 'Root'):
                b.keyframe_insert('location', frame=f)
            if name == 'Turning' and b.name in ('Eye', 'LowArm.L', 'LowArm.R'):
                b.keyframe_insert('scale', frame=f)
    act.use_fake_user = True


jerk = lambda t, a, w: max(0.0, 1 - abs(t - a) / w)  # (a twitch at a)


def Idle(t):
    # stood there, breathing through its face, till something in it jerks
    b = sin(T * t)
    j, k = jerk(t, 0.32, 0.05), jerk(t, 0.71, 0.04) + jerk(t, 0.80, 0.03)
    hips(x=0.02 * sin(T * t), z=-0.03 + 0.008 * b)
    turn('Spine', x=6 + 2 * b, y=-3 * j)
    turn('Chest', x=8 + 3 * b, z=8 * k, y=4 * sin(T * t))
    turn('Head', x=-6 - 2 * b, y=26 * j - 14 * k + 6 * sin(T * t + 1), z=10 * sin(T * t + 2) - 22 * k)
    maw(0.15 + 0.25 * b + 0.8 * j)
    for s, n in SIDES:
        leg(n, J['ank' + n])
        w = sin(T * t * 2 + s)
        reach('High', n, (s * (0.50 + 0.02 * w), -0.24 - 0.05 * w, 1.02 + 0.05 * w + 0.12 * (j if s > 0 else k)), (s, 0.6, 0.2), (s * 0.1, -0.5, -0.9))
        reach('Low', n, (s * (0.36 - 0.02 * w), -0.18 + 0.04 * w, 0.90 - 0.04 * w), (s, 0.7, 0.3), (s * -0.2, -0.6, -0.8))


def Walk(t):
    # one good leg and one it drags, and its hands feeling the way
    w = sin(T * t)
    hips(z=-0.06 + 0.03 * sin(2 * T * t + 0.8), x=-0.035 * w)
    turn('Hips', z=9 * w, y=5 * w)
    turn('Spine', x=12, z=-6 * w)
    turn('Chest', x=12 + 3 * sin(2 * T * t), z=-9 * w, y=-5 * w)
    turn('Head', x=-14, y=12 * sin(T * t + 0.9), z=9 * w)
    maw(0.25 + 0.2 * sin(2 * T * t))
    for n, ph, lift in (('.R', 0.0, 0.13), ('.L', 0.5, 0.035)):
        u = (t + ph) % 1
        y, z = (-0.26 + 0.52 * u / 0.6, 0.085) if u < 0.6 else (0.26 - 0.52 * soft((u - 0.6) / 0.4), 0.085 + lift * sin(pi * (u - 0.6) / 0.4))
        leg(n, V((J['ank' + n].x, y, z)), pitch=14 * max(0, z - 0.085) / 0.13)
    for s, n in SIDES:
        q = sin(T * t + (0 if s > 0 else 2.2))
        reach('High', n, (s * 0.42, -0.62 + 0.07 * q, 1.26 + 0.09 * q), (s, 0.3, -0.5), (s * -0.1, -1, -0.15))
        reach('Low', n, (s * 0.34, -0.40 - 0.08 * q, 0.98 - 0.05 * q), (s, 0.5, -0.3), (s * -0.1, -0.9, -0.5))


def Run(t):
    # flat out, head first, every hand out in front
    w = sin(T * t)
    hips(z=-0.10 + 0.045 * sin(2 * T * t + 0.6), y=-0.04)
    turn('Hips', x=10, z=12 * w)
    turn('Spine', x=20, z=-8 * w)
    turn('Chest', x=20, z=-14 * w)
    turn('Head', x=-44, y=9 * sin(T * t + 1))
    maw(0.75 + 0.2 * sin(2 * T * t))
    for n, ph in (('.R', 0.0), ('.L', 0.5)):
        u = (t + ph) % 1
        y, z = (-0.50 + 1.0 * u / 0.42, 0.085) if u < 0.42 else (0.50 - 1.0 * soft((u - 0.42) / 0.58), 0.085 + 0.30 * sin(pi * (u - 0.42) / 0.58))
        leg(n, V((J['ank' + n].x * 0.8, y, z)), pitch=30 * max(0, z - 0.085) / 0.3)
    for s, n in SIDES:
        q = sin(T * t + (0 if s > 0 else pi))
        reach('High', n, (s * 0.33, -0.92 + 0.16 * q, 1.30 + 0.10 * q), (s, 0.2, 0.2), (s * -0.2, -1, 0.1))
        reach('Low', n, (s * 0.40, -0.62 - 0.14 * q, 0.95 - 0.06 * q), (s, 0.3, 0.1), (s * -0.2, -1, -0.2))


def low(z=0.0, x=0.0, up=0.0):
    """Down on every hand and both feet, belly to the floor and its face up."""
    hips(z=-0.36 + z, y=0.30, x=x)
    turn('Hips', x=62 - up * 40)
    turn('Spine', x=16 - up * 14)
    turn('Chest', x=8 - up * 10)
    turn('Head', x=-86 + up * 30)


# (where each hand and foot goes when it's down there)
DOWN = {('High', 1): (0.52, -0.62), ('High', -1): (-0.52, -0.62), ('Low', 1): (0.60, -0.08), ('Low', -1): (-0.60, -0.08)}


def Crawl(t):
    # like a spider: each limb takes its turn, and the head never moves
    w = sin(T * t)
    low(z=0.03 * sin(2 * T * t), x=0.03 * w)
    P['Hips'].rotation_quaternion = P['Hips'].rotation_quaternion @ Quaternion((0, 1, 0), 0.10 * w)
    maw(0.7 + 0.3 * sin(2 * T * t))
    step = 0.50
    for (k, s), (x, y0) in DOWN.items():
        ph = {('High', 1): 0, ('Low', -1): 0.06, ('High', -1): 0.5, ('Low', 1): 0.56}[(k, s)]
        u = (t + ph) % 1
        y, z = (y0 - step / 2 + step * u / 0.5, 0.05) if u < 0.5 else (y0 + step / 2 - step * soft((u - 0.5) / 0.5), 0.05 + 0.24 * sin(pi * (u - 0.5) / 0.5))
        reach(k, '.L' if s > 0 else '.R', (x, y, z + 0.04), (s, 0.1, 1.3), (s * 0.25, -1, -0.25))
    for n, s, ph in (('.L', 1, 0.5), ('.R', -1, 0.0)):
        u = (t + ph) % 1
        y, z = (0.55 - step / 2 + step * u / 0.5, 0.085) if u < 0.5 else (0.55 + step / 2 - step * soft((u - 0.5) / 0.5), 0.085 + 0.14 * sin(pi * (u - 0.5) / 0.5))
        leg(n, V((s * 0.34, y, z)), fwd=(s * 1.2, -0.6, 0.6), pitch=10)


def grab(t, hit):
    """Every hand flung wide, then all of them shut on you at once. Returns how wide, how shut."""
    wide = between(t, 0.0, hit * 0.72) * (1 - between(t, hit * 0.78, hit))
    shut = between(t, hit * 0.76, hit) * (1 - between(t, hit + 0.22, 1.0))
    return wide, shut


def Claw(t):
    a, b = grab(t, 0.458)
    k = 1 - max(a, b)
    hips(z=-0.03 - 0.10 * b + 0.03 * a, y=0.05 * a - 0.14 * b)
    turn('Spine', x=6 - 12 * a + 14 * b)
    turn('Chest', x=8 - 22 * a + 22 * b)
    turn('Head', x=-6 + 4 * a - 24 * b, y=6 * k)
    maw(0.15 + 1.15 * a + 0.9 * b)
    for s, n in SIDES:
        leg(n, J['ank' + n] + V((0, -0.10 if s < 0 else 0.06, 0)))
        home = V((s * 0.50, -0.24, 1.02))
        reach('High', n, home * k + V((s * 0.66, -0.10, 1.62)) * a * (1 - b) + V((s * 0.10, -0.78, 1.42)) * b, (s, 0.4, 0.2 - 0.6 * b), V((s * 0.1, -0.5, -0.9)) * k + V((s * 0.4, -0.5, 1)) * a + V((s * -0.7, -0.9, -0.1)) * b)
        home = V((s * 0.36, -0.18, 0.90))
        reach('Low', n, home * k + V((s * 0.58, -0.12, 1.12)) * a * (1 - b) + V((s * 0.08, -0.62, 1.12)) * b, (s, 0.4, -0.4), V((s * -0.2, -0.6, -0.8)) * k + V((s, -0.4, 0.3)) * a + V((s * -0.7, -0.9, 0.1)) * b)


def CrawlClaw(t):
    # up off its hands at you, and down again
    a, b = grab(t, 0.5)
    k = max(a, b)
    low(z=0.16 * k, up=0.55 * k)
    maw(0.7 + 0.7 * k)
    for (kk, s), (x, y0) in DOWN.items():
        n = '.L' if s > 0 else '.R'
        down = V((x, y0, 0.09))
        hi = 1.18 if kk == 'High' else 0.86
        reach(kk, n, down * (1 - k) + V((s * 0.58, -0.62, hi)) * a * (1 - b) + V((s * 0.09, -1.08 if kk == 'High' else -0.86, hi - 0.12)) * b, (s, 0.3, 1.0 - k), V((s * 0.25, -1, -0.25)) * (1 - k) + V((s * 0.6, -0.5, 0.7)) * a + V((s * -0.6, -1, 0)) * b)
    for n, s in (('.L', 1), ('.R', -1)):
        leg(n, V((s * 0.34, 0.55, 0.085)), fwd=(s * 1.2, -0.6, 0.6))


def Fall(t):
    # out of the ceiling, belly down, everything spread
    w = sin(T * t)
    low(z=0.22, up=0.1)
    maw(1.2)
    for (kk, s), (x, y0) in DOWN.items():
        reach(kk, '.L' if s > 0 else '.R', (x * 1.35, y0 - 0.12, 0.92 + 0.12 * sin(T * t * 2 + y0 * 5 + s)), (s, 0.2, 0.8), (s, -0.7, 0.5))
    for n, s in (('.L', 1), ('.R', -1)):
        leg(n, V((s * 0.52, 0.92, 0.72 + 0.10 * w * s)), fwd=(s, -0.4, 0.8), pitch=-50)


def Land(t):
    # flat to the floor, then up off it like it never happened
    d = 1 - between(t, 0.15, 0.75)
    low(z=-0.17 * d)
    P['Head'].rotation_quaternion = P['Head'].rotation_quaternion @ Quaternion((0, 1, 0), 0.9 * jerk(t, 0.55, 0.12))
    maw(0.2 + 0.7 * (1 - d))
    for (kk, s), (x, y0) in DOWN.items():
        reach(kk, '.L' if s > 0 else '.R', (x * (1 + 0.2 * d), y0, 0.09), (s, 0.1, 1.3), (s * 0.25, -1, -0.25))
    for n, s in (('.L', 1), ('.R', -1)):
        leg(n, V((s * (0.34 + 0.12 * d), 0.55, 0.085)), fwd=(s * 1.4, -0.5, 0.6))


def Hit(t):
    k = between(t, 0, 0.2) * (1 - between(t, 0.35, 1))
    Idle(0)
    hips(y=0.10 * k, z=-0.03 - 0.05 * k)
    turn('Spine', x=6 - 20 * k, y=8 * k)
    turn('Chest', x=8 - 22 * k, z=20 * k)
    turn('Head', x=-6 + 34 * k, y=30 * k, z=-20 * k)
    maw(0.15 + 1.2 * k)
    for s, n in SIDES:
        leg(n, J['ank' + n])
        reach('High', n, (s * (0.50 + 0.2 * k), -0.24 + 0.2 * k, 1.02 + 0.45 * k), (s, 0.6, 0.2), (s * (0.1 + k), -0.5, -0.9 + 1.5 * k))
        reach('Low', n, (s * (0.36 + 0.2 * k), -0.18, 0.90 + 0.2 * k), (s, 0.7, 0.3), (s * (-0.2 + k), -0.6, -0.8 + k))


def Death(t):
    # over on its back, and its limbs curl up like a dead spider's
    f = min(1, t / 0.36) ** 1.8
    c = between(t, 0.42, 0.92)
    m = rest['Root'].to_3x3()
    P['Root'].rotation_quaternion = (m.inverted() @ Matrix.Rotation(math.radians(-88 * f), 3, 'X') @ m).to_quaternion()
    P['Root'].location = m.inverted() @ V((0, 0.25 * f, 0.20 * f + 0.05 * jerk(t, 0.42, 0.06)))
    turn('Spine', x=6 + 10 * c)
    turn('Chest', x=8 + 14 * c)
    turn('Head', x=-6 - 26 * f + 30 * c, z=24 * f)
    maw(1.3 * f - 1.0 * c)
    tw = 0.05 * sin(t * 60) * (1 - c) * f
    upd()
    M_ = P['Root'].matrix @ rest['Root'].inverted()
    g = lambda p: M_ @ V(p)
    d = lambda p: M_.to_3x3() @ V(p)
    for s, n in SIDES:
        two('Thigh' + n, 'Shin' + n, g(V((s * 0.20, 0.045, 0.085)).lerp(V((s * 0.13, -0.30, 0.62)), c) + V((0, tw, 0))), d((s * 0.3, -1, 0)))
        reach('High', n, g(V((s * 0.62, -0.10, 1.55)).lerp(V((s * 0.10, -0.46, 1.30)), c) + V((tw, 0, 0))), d((s, 0.1, 0.2)), d(V((s, 0, 0.6)).lerp(V((-s * 0.6, 0.5, -0.6)), c)))
        reach('Low', n, g(V((s * 0.55, -0.05, 1.05)).lerp(V((s * 0.09, -0.38, 1.02)), c)), d((s, 0.1, 0)), d(V((s, 0, 0)).lerp(V((-s * 0.6, 0.5, -0.6)), c)))


def Bound(t):
    # strapped to a machine, and it hurts
    w, q = sin(T * t), sin(3 * T * t)
    hips(z=0.02 * q)
    turn('Spine', x=-12 - 8 * w, y=6 * q)
    turn('Chest', x=-14 - 12 * w, z=9 * q)
    turn('Head', x=30 + 16 * w, y=30 * sin(2 * T * t + 1), z=22 * q)
    maw(0.9 + 0.5 * w)
    for s, n in SIDES:
        leg(n, V((s * 0.26, 0.05 + 0.02 * q * s, 0.12)), pitch=30)
        reach('High', n, (s * 0.62, 0.06, 1.58 + 0.015 * q), (s, 0.1, -1), (s * (0.4 + 0.5 * w), -0.4 * s * q, 0.8))
        reach('Low', n, (s * 0.52, 0.06, 0.98 + 0.015 * w), (s, 0.1, -0.6), (s, -0.6 * q, -0.4 * w))


def Turning(t):
    # and one who's still a person, near enough: a face with nothing on it. Till it opens
    k = between(t, 0.55, 0.66) * (1 - between(t, 0.97, 1.0))
    Bound((t * 3) % 1)
    maw(-0.62 * (1 - k) + 1.4 * k + 0.10 * sin(t * 90) * (between(t, 0.35, 0.55) - k))
    turn('Head', x=30 + 14 * sin(T * t * 4), y=26 * sin(T * t * 3 + 1), z=20 * sin(T * t * 5))
    for n in ('Eye', 'LowArm.L', 'LowArm.R'):
        P[n].scale = (max(0.02, k),) * 3


for pose, length, step in ((Idle, 60, 1), (Walk, 28, 2), (Run, 12, 1), (Crawl, 14, 1), (Claw, 24, 1), (CrawlClaw, 22, 1), (Fall, 12, 2), (Land, 14, 1), (Hit, 12, 1), (Death, 36, 2), (Bound, 36, 2), (Turning, 108, 3)):
    clip(pose.__name__, length, step, pose)
clear()
rig.animation_data.action = bpy.data.actions['Idle']
out = os.path.join(HERE, '..', 'Intern')
bpy.ops.wm.save_as_mainfile(filepath=out + '.blend', compress=True)
bpy.ops.export_scene.gltf(filepath=out + '.glb', export_format='GLB', export_yup=True, export_animations=True, export_animation_mode='ACTIONS', export_force_sampling=False, export_optimize_animation_size=True, export_skins=True, export_def_bones=False, export_image_format='AUTO')
