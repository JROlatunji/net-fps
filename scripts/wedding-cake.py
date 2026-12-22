"""Build the Level 1 cake. Run from repo root with Python 3 and Pillow."""
from math import sin, cos, pi
import io, json, struct, random
from PIL import Image, ImageDraw

img = Image.new('RGB',(128,128),'#ffe8b4')
d = ImageDraw.Draw(img)
def box(x,y,w,h,c):
    d.rectangle((x,y,x+w-1,y+h-1),'#'+c)

# A frank down the middle of its bun, mustard squiggled along it
for y in range(64):
    for x,c in enumerate('6e1c14 8c281b a83522 c2442b d9583a ec7450 f58a62 ec7450 d9583a c2442b a83522 8c281b 6e1c14'.split()):
        box(x*32//13,y,3,1,c)
    x=16+round(7*sin(y*2*pi/16))
    box(x-3,y,6,1,'c98a12')
    box(x-2,y,4,1,'ffd92e')
    box(x-2,y,1,1,'fff08a')
# bun: toasted crust, paler toward the middle
for y in range(64):
    for x in range(32):
        k=abs(x-15.5)/16+max(0,abs(y-31.5)-22)/22
        box(32+x,y,1,1,['f6b85a','eda544','dd8c34','c37028','9c501f'][min(4,int(k*3.6))])
box(64,0,32,32,'fffaf0') # icing
box(64,32,32,16,'e8b542') # board
box(64,48,32,16,'d42a24') # cherries
box(64,64,32,32,'f7dfa8') # crumb, where the icing's been eaten off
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
# Three tiers, each a ring of a few big hotdogs stood on end under a slab of
# dripping icing. Bottom up: hotdogs, icing, hotdogs, icing, hotdogs, icing and
# the couple: the seven pieces the cake loses from the top.
ends=[0]
base=.7
FRANK,BUN,ICING=(1,1,31,63),(33,1,63,63),(66,2,94,30)
BOARD,CHERRY,CRUMB=(66,34,94,46),(66,50,94,62),(66,66,94,94)
def shade(nx,ny,nz):return min(1,.74+.2*ny+.12*nz+.1*nx)
def tube(cx,cz,out,r,y,h,rect,sides,cap,k=1):
    # an upright capsule; only the sides you can see from outside, `out` its front
    prof=[(.55,0),(1,.13*h),(1,.87*h),(.55,h)]
    span=pi*1.3
    X,Y,X2,Y2=rect
    for i in range(sides):
        A,B=[out-span/2+span*(i+j)/sides for j in (0,1)]
        m=(A+B)/2
        for (r0,h0),(r1,h1) in zip(prof,prof[1:]):
            def pt(a,q,t):return (cx+r*q*sin(a),y+t,cz+r*q*cos(a))
            u0,u1=X+(X2-X)*i/sides,X+(X2-X)*(i+1)/sides
            quad(pt(A,r0,h0),pt(B,r0,h0),pt(B,r1,h1),pt(A,r1,h1),
                 (u0,Y2-(Y2-Y)*h1/h,u1,Y2-(Y2-Y)*h0/h),k*shade(sin(m),(r0-r1)*.8,cos(m)))
        tri([(cx+r*.55*sin(A),y+h,cz+r*.55*cos(A)),(cx+r*.55*sin(B),y+h,cz+r*.55*cos(B)),(cx,y+h+.02,cz)],[(cap[0],cap[1]),(cap[2],cap[1]),(cap[0],cap[3])],k*.95)
def dome(cx,cz,y,r,h,rect,n=6):
    X,Y,X2,Y2=rect
    for i in range(n):
        A,B=[2*pi*(i+j)/n for j in (0,1)]
        def pt(a,q,t):return (cx+r*q*sin(a),y+h*t,cz+r*q*cos(a))
        l=shade(sin((A+B)/2),.3,cos((A+B)/2))
        quad(pt(A,1,0),pt(B,1,0),pt(B,.72,.6),pt(A,.72,.6),rect,l)
        tri([pt(A,.72,.6),pt(B,.72,.6),pt(0,0,1)],[(X,Y),(X2,Y),(X,Y2)],min(1,l+.15))
def disc(r,y,rect,l,n=24):
    for i in range(n):tri([polar(i,r,y,n),polar(i+1,r,y,n),(0,y,0)],[(rect[0],rect[1]),(rect[2],rect[1]),(rect[0],rect[3])],l)
def wall(r,y,h,rect,l,n=24):
    for i in range(n):quad(polar(i,r,y,n),polar(i+1,r,y,n),polar(i+1,r,y+h,n),polar(i,r,y+h,n),rect,l*shade(sin(2*pi*i/n),0,cos(2*pi*i/n)))
DRIP=[.05,.2,.09,.26,.07,.15]
for n,R,w,h,ice,dollops in [(6,.72,.36,.68,.12,6),(5,.43,.27,.56,.11,5),(4,.23,.2,.44,.1,0)]:
    if base==.7:
        wall(1.2,base,.04,BOARD,1)
        disc(1.2,base+.04,BOARD,.9)
        base+=.04
    front=R+w*.55
    for i in range(n):
        a=2*pi*i/n # (one always faces whoever's pushing)
        sx,sz=sin(a),cos(a)
        for side in (-1,1):
            tube(R*sx+side*w*.52*cos(a),R*sz-side*w*.52*sin(a),a+side*.45,w*.55,base,h,BUN,4,CRUMB)
        tube(front*sx,front*sz,a,w*.5,base+.03,h-.03,FRANK,5,CHERRY)
    disc(R+w*.35,base+h-.01,CRUMB,.86,12)
    base+=h
    ends.append(len(p))
    # icing: over the edge in fat drips, dolloped and cherried round the rim
    rim=front+w*.5
    N=24
    lip=lambda i:DRIP[i%N%6]*h*1.05
    for i in range(N):
        A=2*pi*i/N
        l=shade(sin(A),.1,cos(A))+.06
        quad(polar(i,rim,base-lip(i),N),polar(i+1,rim,base-lip(i+1),N),polar(i+1,rim+.015,base+ice*.55,N),polar(i,rim+.015,base+ice*.55,N),ICING,min(1,l))
        quad(polar(i,rim+.015,base+ice*.55,N),polar(i+1,rim+.015,base+ice*.55,N),polar(i+1,rim-.07,base+ice,N),polar(i,rim-.07,base+ice,N),ICING,min(1,l+.08))
    disc(rim-.07,base+ice,ICING,.93)
    base+=ice
    for i in range(dollops):
        a=2*pi*i/dollops
        q=rim-.13
        dome(q*sin(a),q*cos(a),base,.1,.09,ICING)
        dome(q*sin(a),q*cos(a),base+.07,.055,.09,CHERRY,5)
    ends.append(len(p))
ends.append(0)
# Figurines, front facing the guests coming up the island.
def big(x,y,z):return (x*1.45,base+(y-base)*1.45,z*1.45)
def block(x,y,w,t,h,rect,depth):
    def ring(j,a,b):return big(x+[-1,1,1,-1][j%4]*a,b,[1,1,-1,-1][j%4]*depth)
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
        quad(big(xx-.016,base+.17,.035),big(xx+.016,base+.17,.035),big(xx+.016,base+.32,.035),big(xx-.016,base+.32,.035),(tx+1,63,tx+3,80),.88)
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
