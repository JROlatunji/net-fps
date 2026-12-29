#!/usr/bin/env python3
"""Jamal's hair covers the back of his head: his skull came through it (the Groom, Dec 29).
The skull's tucked in under the hair, and the hair's a little fuller behind the crown.
Same triangles, picture, bones and moves. Run once, on the model as it was before:
  jamal-hair.py before.glb models/roster/Jamal.glb"""
import json, struct, sys
import numpy as np

b = bytearray(open(sys.argv[1], 'rb').read())
n = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + n])


def view(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]
    c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    t = {5126: '<f4', 5123: '<u2'}[a['componentType']]
    return np.frombuffer(b, t, a['count'] * c, 28 + n + v.get('byteOffset', 0)).reshape(-1, c)


p = j['meshes'][0]['primitives'][0]
P, N, I = view(p['attributes']['POSITION']), view(p['attributes']['NORMAL']), view(p['indices']).reshape(-1, 3)

# (x either side, y, z) as it was → as it is
SKULL = [((.037, 1.700, -.101), (.034, 1.700, -.088)), ((.090, 1.700, -.041), (.080, 1.700, -.036)),
         ((.028, 1.774, -.086), (.024, 1.774, -.072)), ((.068, 1.774, -.035), (.060, 1.774, -.030))]
HAIR = [((.024, 1.798, -.079), (.027, 1.792, -.097)), ((.060, 1.798, -.050), (.067, 1.792, -.060))]
moved = np.zeros(len(P), bool)
for was, now in SKULL + HAIR:
    hit = np.linalg.norm(np.c_[abs(P[:, 0]), P[:, 1:]] - was, axis=1) < .003
    assert hit.sum() >= 4, (was, hit.sum())
    P[hit] = np.c_[np.sign(P[hit, 0]) * now[0], np.full(hit.sum(), now[1]), np.full(hit.sum(), now[2])]
    moved |= hit

# Every face is flat: the ones that moved face a new way
new = np.zeros_like(P)
for t in I[moved[I].any(1)]:
    new[t] += np.cross(P[t[1]] - P[t[0]], P[t[2]] - P[t[0]])
on = np.linalg.norm(new, axis=1) > 0
new[on] /= np.linalg.norm(new[on], axis=1)[:, None]
print('moved', moved.sum(), 'corners; least a face has turned (cos):', (new[on] * N[on]).sum(1).min().round(2))
N[on] = new[on]
open(sys.argv[2], 'wb').write(b)
