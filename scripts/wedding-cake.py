"""Build the Level 1 cake. Run from repo root with Python 3 and Pillow."""
from math import sin, cos, pi
import io, json, struct, random
from PIL import Image, ImageDraw

img = Image.new('RGB',(128,128),'#ffe8b4')
d = ImageDraw.Draw(img)
def box(x,y,w,h,c):
    d.rectangle((x,y,x+w-1,y+h-1),'#'+c)

def bun(x,y,w,h,vertical=False,mustard=False):
    def paint(i,j,c):
        img.putpixel((x+j if vertical else x+i,y+i if vertical else y+j),tuple(bytes.fromhex(c)))
    for i in range(w):
        margin=min(i,w-i-1)
        for j in range(h):
            edge=min(j,h-j-1)
            if margin+edge<h*.21: continue
            k=j/h
            shade=['682821','bb652f','ffb954','ffdc82','cd7435','74231c','f88554','cd432c','8c2b20','64221b','e79049','ffbf58','b75528','70241d']
            c=shade[int(k*14)]
            if margin==0 or edge==0:c='642321'
            if mustard and margin>1 and abs(j-h*(.5+.098*sin(i*.78)))<.85:c='ffe54e'
            paint(i,j,c)

def pipe(y,amp,width,n,palette):
    for x in range(96):
        h=round(y+amp*sin(2*pi*n*(x+.5)/96))
        for j in range(width):box(x,h+j,1,1,palette[j*len(palette)//width])
red='6d211c f5815d d74d38 a73422 651818'.split()
gold='b66b2b fff19b ffc636 a96026'.split()
box(0,0,96,32,'792820')
for i in range(6):bun(16*i,0,32,16,True,i%2==0)
pipe(10,7,6,1,red)
for i in range(3):
    x=i*32
    d.ellipse((x+11,33,x+21,41),'#a4221f')
    bun(x,34,32,16)
bun(0,50,48,19,False,True)
for x in range(48,96):
    box(x,50,1,19,'fff3cc' if x%12<6 else 'ffdf99')
pipe(75,4.4,3,3,gold)
pipe(71,4.4,3,3,gold)
for x in (24,56,88):
    d.ellipse((x-4,68,x+4,76),'#9c161b')
    d.ellipse((x-3,69,x+2,74),'#da3327')
    box(x-2,70,2,2,'ff8660')
pipe(89,2.5,6,4,red)
pipe(89,-2.5,6,4,red)
for i in range(8):bun(i*12,99,16,12,True,i%2==1)
pipe(119,3,4,4,gold)
box(0,115,96,2,'a31e19')
# Linen, gold hem, piped rosettes and miniature wedding clothes.
box(96,0,32,128,'fff2d8')
box(96,27,32,2,'aa3920')
box(96,30,32,1,'e0aa63')
for y in range(5,26):
    box(111-y//3,y,1+y*2//3,1,'e4d2bd')
for x,c in [(96,'fff6e6'),(104,'e8c396'),(112,'b06b47'),(120,'46251e')]:
    box(x,34,8,8,c)
for x in [96,112]:
    box(x,44,16,16,'543324')
    box(x+1,49,14,11,'d28a60')
    box(x+4,52,2,2,'2a1920')
    box(x+10,52,2,2,'2a1920')
    box(x+6,57,4,1,'8a3325')
    box(x,62,16,20,'fff3cf' if x==96 else 'c0966a')
    for i in range(6):box(x+i*3,75,1,7,'b89975')
box(112,62,16,14,'d6ac7b')
d.polygon([(115,62),(124,62),(120,72)],'#ffffed')
box(117,63,6,2,'342021')
box(119,74,2,2,'573a24')
box(100,68,8,6,'a2221e')
box(102,67,3,4,'ff634c')
box(96,84,32,32,'fff1d1')
d.ellipse((106,87,118,90),'#921f16')
d.ellipse((107,87,116,89),'#dc3123')
box(110,87,4,1,'ff8464')
rng=random.Random(6)
for y in range(128):
    for x in range(128):
        shade=rng.choice([-6,-3,0,0,0,4,7])
        img.putpixel((x,y),tuple(max(0,min(255,v+shade)) & mask for v,mask in zip(img.getpixel((x,y)),(248,252,248))))

raw=bytearray()
doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0,1])],nodes=[],meshes=[],accessors=[],bufferViews=[],
         samplers=[dict(magFilter=9728,minFilter=9728)],textures=[dict(source=0,sampler=0)],
         materials=[dict(doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),metallicFactor=0,roughnessFactor=1))])
def view(data):
    doc['bufferViews'].append(dict(buffer=0,byteOffset=len(raw),byteLength=len(data)))
    raw.extend(data)
    raw.extend(bytes(-len(raw)%4))
    return len(doc['bufferViews'])-1
def accessor(values):
    n=len(values[0])
    data=b''.join(struct.pack('<'+'f'*n,*v) for v in values)
    doc['accessors'].append(dict(bufferView=view(data),componentType=5126,count=len(values),type='VEC'+str(n),
                                 min=list(map(min,zip(*values))),max=list(map(max,zip(*values)))))
    return len(doc['accessors'])-1
p,u,c=[],[],[]
def mesh(name,extras):
    attrs=dict(POSITION=accessor(p),TEXCOORD_0=accessor(u),COLOR_0=accessor(c))
    doc['nodes'].append(dict(name=name,mesh=len(doc['meshes']),extras=extras))
    doc['meshes'].append(dict(primitives=[dict(attributes=attrs,material=0)]))
    p.clear();u.clear();c.clear()
def tri(points,uv,light=1):
    p.extend(points)
    u.extend(((x/128,y/128) for x,y in uv))
    c.extend([(light,light,light)]*3)
def quad(a,b,e,f,rect,l=1):
    x,y,X,Y=rect
    tri([a,b,e],[(x,Y),(X,Y),(X,y)],l)
    tri([a,e,f],[(x,Y),(X,y),(x,y)],l)
def polar(i,r,y,n=12):
    a=2*pi*(i-.5)/n
    return (r*sin(a),y,r*cos(a))
# Separate table so the same cake fits on the moving cart.
for i in range(24):
    def hem(j):return polar(j,1.38 if j%2 else 1.27,.04 if j%2 else 0,24)
    a,b=[polar(j,1.25,.7,24) for j in (i,i+1)]
    quad(hem(i),hem(i+1),b,a,(97,0,127,32),.84 if i%2 else .57)
    tri([a,b,(0,.7,0)],[(96,84),(127,84),(112,126)])
for i in (2,10,14,22):
    quad(polar(i-.045,1.14,.7,24),polar(i+.045,1.14,.7,24),
         polar(i+.045,1.31,1.29,24),polar(i-.045,1.31,1.29,24),(121,35,126,40))
mesh('Linen',{})
ends=[0]
base=.7
for k,(r,h,v,V,repeat) in enumerate([(1.05,.44,0,32,6),(.9,.27,32,50,4),(.86,.27,51,67,3),
                                      (.58,.32,69,86,3),(.47,.21,86,99,3),(.397,.29,99,115,3),(.30,.25,115,128,3)]):
    for i in range(12):
        a,b=[polar(j,r,base+h) for j in (i,i+1)]
        stride=96*repeat//12
        x=i*stride%96
        rect=(x+.2,v+.2,x+stride-.2,V-.2) if k!=2 else (49,51,94,68)
        quad(polar(i,r,base),polar(i+1,r,base),b,a,rect,.65+.22*cos(i*pi/6+.75))
        tri([a,b,(0,base+h,0)],[(50,51),(92,51),(72,67)],.86)
        if k==2:
            # Split buns fanning out from the icing.
            def pt(offset,radius,y):return polar(i+.5+offset,radius,base+y)
            left,right=pt(-.33,.954,.14),pt(.33,.954,.14)
            l2,r2=pt(-.33,.58,.36),pt(.33,.58,.36)
            quad(right,r2,l2,left,(1,51,47,68))
            quad(pt(-.33,.954,0),pt(.33,.954,0),right,left,(3,51,17,66),.79)
            tri([left,l2,pt(-.33,.954,0)],[(1,52),(46,52),(1,57)],.65)
            tri([right,pt(.33,.954,0),r2],[(1,52),(1,57),(46,52)],.7)
    base+=h
    ends.append(len(p))
# Figurines, front facing the guests coming up the island.
def block(x,y,w,t,h,rect,depth):
    def ring(j,a,b):return (x+[-1,1,1,-1][j%4]*a,b,[1,1,-1,-1][j%4]*depth)
    for j in range(4):
        face=rect if j==0 else (rect[0]+1,rect[1],rect[0]+2,rect[3])
        quad(ring(j,w,y),ring(j+1,w,y),ring(j+1,t,y+h),ring(j,t,y+h),face,[1,.57,.66,.83][j])
    quad(*(ring(j,t,y+h) for j in range(4)),(121,35,126,40) if rect[1]==44 else rect)
for side in (-1,1):
    x=side*.106
    tx=96 if side<0 else 112
    for sign in (-1,1):
        block(x+.036*sign,base,.029,.029,.18,(105,35,110,40),.036)
    block(x,base if side<0 else base+.16,.104 if side<0 else .074,.063,.33 if side<0 else .17,(tx,62,tx+16,82),.061)
    block(x,base+.33,.059,.058,.12,(tx,44,tx+16,60),.055)
    for sign in (-1,1):
        xx=x+.082*sign
        quad((xx-.016,base+.17,.035),(xx+.016,base+.17,.035),(xx+.016,base+.32,.035),(xx-.016,base+.32,.035),(tx+1,63,tx+3,80),.88)
ends[-1]=len(p)
mesh('Cake',dict(ends=ends))
png=io.BytesIO()
img.save(png,'PNG')
doc['images']=[dict(bufferView=view(png.getvalue()),mimeType='image/png')]
doc['buffers']=[dict(byteLength=len(raw))]
def chunk(data,tag):return struct.pack('<I4s',len(data),tag)+data
js=json.dumps(doc,separators=(',',':')).encode()
body=chunk(js+b' '*(-len(js)%4),b'JSON')+chunk(raw,b'BIN\0')
open('models/roster/WeddingCake.glb','wb').write(struct.pack('<4sII',b'glTF',2,len(body)+12)+body)
print('Triangles',ends[-1]//3+80)
