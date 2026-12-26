# The map of level 3's jumps, from docs/level-3-layout.b64 (export.mjs first): python3 scripts/jumps/map.py  (needs Pillow)
import base64, gzip, json, math, os
from PIL import Image, ImageDraw, ImageFont
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs')
d = json.loads(gzip.decompress(base64.b64decode(open(os.path.join(R, 'level-3-layout.b64')).read())))
W, H, K = 2000, 1560, 3.1
im = Image.new('RGB', (W, H), '#0b1428')
g = ImageDraw.Draw(im)
f = ImageFont.load_default
COL = ['#ffd21f', '#ff8a5c', '#7fdcff', '#c79bff', '#8fe08a', '#ff6f91', '#ffe9a8', '#59d3e8', '#7fc46a', '#ffb52e', '#ffffff']
X, Y = (lambda x: 70 + (x + 30) * K), (lambda z: 90 + (z + 235) * K)
g.text((40, 24), 'Level 3 jumping puzzle, from above (x across, z down). One square is 20 m', fill='#fff', font=f(30))
for i in range(22): g.line([(X(-20 + 20 * i), Y(-230)), (X(-20 + 20 * i), Y(90))], fill='#16233f')
for i in range(17): g.line([(X(-25), Y(-230 + 20 * i)), (X(402), Y(-230 + 20 * i))], fill='#16233f')
kinds = d['boxes']['kinds']
for r in sorted(d['boxes']['rows'], key=lambda r: r[5]):
    m = kinds[r[0]]
    if m not in ('post', 'panel') and not (m == 'rock'): g.rectangle([X(r[1]), Y(r[3]), X(r[4]), Y(r[6])], fill='#e9e2cf' if m in d['standable'] else '#33415f')
c = d['drum'][0]
g.ellipse([X(c['x'] - c['r']), Y(c['z'] - c['r']), X(c['x'] + c['r']), Y(c['z'] + c['r'])], fill='#33415f')
for o in d['moves']['portals']: x, y = X(o['at'][0]), Y(o['at'][2]); g.ellipse([x - 6, y - 6, x + 6, y + 6], outline='#59d3e8', width=3)
for o in d['moves']['pushing_blocks']: x, y, z = o['at']; g.line([(X(x), Y(z)), (X(x + o['out'][0] * 4), Y(z + o['out'][1] * 4))], fill='#e8693f', width=6)
for s in d['sections']:
    c, seg = COL[s['n'] - 1], []
    for p in s['path'] + [None]:
        if seg and (p is None or math.dist(seg[-1], p) > 25):
            if len(seg) > 1: g.line([(X(q[0]), Y(q[2])) for q in seg], fill=c, width=4)
            seg = []
        if p: seg.append(p)
for h in d['handrails']: x, y = X(h['at'][0]), Y(h['at'][2]); g.rectangle([x - 3, y - 3, x + 3, y + 3], fill='#ffd21f')
for s in d['sections']:
    q = s['path'][len(s['path']) // 3]; x, y, t = X(q[0]), Y(q[2]), str(s['n'])
    g.ellipse([x - 15, y - 15, x + 15, y + 15], fill=COL[s['n'] - 1]); g.text((x - g.textlength(t, font=f(21)) / 2, y - 13), t, fill='#000', font=f(21))
    g.text((1500, 110 + s['n'] * 34), f"{s['n']}. {s['name']}", fill=COL[s['n'] - 1], font=f(26))
for i, t in enumerate(['Pale: you can stand on it', 'Orange: pushing blocks', 'Rings: portals', 'Yellow squares: handrails', '8 to 9 is through the right portal']): g.text((1500, 560 + 28 * i), t, fill='#cfd8ea', font=f(21))
g.text((40, 1130), 'From the side: how high you are (m), all the way along', fill='#fff', font=f(26))
far, pts, last = 0, [], None
for s in d['sections']:
    for p in s['path']:
        if last: e = math.dist((last[0], last[2]), (p[0], p[2])); far += e if e < 25 else 6
        pts.append((far, p[1], s['n'])); last = p
sx, sy = (lambda v: 80 + v * (W - 140) / far), (lambda y: 1205 - y * 3.6)
for y in range(0, -100, -20): g.line([(80, sy(y)), (W - 60, sy(y))], fill='#16233f'); g.text((30, sy(y) - 10), str(y), fill='#8fa3c8', font=f(18))
for a, b in zip(pts, pts[1:]): g.line([(sx(a[0]), sy(a[1])), (sx(b[0]), sy(b[1]))], fill=COL[b[2] - 1], width=4)
seen = set()
for q in pts:
    if q[2] not in seen: seen.add(q[2]); g.text((sx(q[0]), sy(q[1]) - 32), str(q[2]), fill=COL[q[2] - 1], font=f(24))
im.save(os.path.join(R, 'images', 'level-3', 'jumps-map.png'))
