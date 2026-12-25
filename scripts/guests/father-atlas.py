"""The Father of the Bride's 128x128 atlas, taken off the Groom's own concept
sheet (docs/images/father-of-the-bride-concept.jpg) wherever it shows enough of
him, and his cheque drawn fresh, since the sheet's small print is gibberish.
Run from the repository root: python3 scripts/guests/father-atlas.py
Writes additions/FatherOfTheBride.png. father.py knows where each piece is."""
import math,os,random
from PIL import Image,ImageDraw,ImageFilter
rng=random.Random(4)
src=Image.open('docs/images/father-of-the-bride-concept.jpg').convert('RGB')
K=src.width/2000                                   # (everything below is measured on it 2000 wide)
soft=src.filter(ImageFilter.BoxBlur(.8))
def at(x,y):return soft.getpixel((min(src.width-1,int(x*K)),min(src.height-1,int(y*K))))
def clamp(c):return tuple(max(0,min(255,int(round(v)))) for v in c)
def tint(c,v):return clamp(k+v for k in c)
def line(keys,t):
 """piecewise straight through [(t, value)]"""
 for (a,A),(b,B) in zip(keys,keys[1:]):
  if t<=b:return A+(B-A)*max(0,(t-a)/(b-a))
 return keys[-1][1]
im=Image.new('RGB',(128,128),(40,42,48));d=ImageDraw.Draw(im)
def fill(box,f):
 x0,y0,x1,y1=box
 for y in range(y0,y1):
  for x in range(x0,x1):im.putpixel((x,y),clamp(f((x+.5-x0)/(x1-x0),(y+.5-y0)/(y1-y0),x,y)))
def noisy(c,g=3):return tint(c,rng.randint(-g,g))

# --- his face, ear to ear, from the left figure: he's turned a little, so the
# far temple's the near one again, the other way round
F=lambda x,y:at(340+x/5,365+y/5)
def face(u,v,X,Y):
 t=u*2-1;y=50+v*765
 if t<0:x=line([(-1,200),(-.46,352),(0,478)],t)
 elif t<.5 and 330<y<620:x=line([(0,478),(.42,552),(.5,574)],t)
 else:x=line([(-1,200),(-.46,352),(0,478)],-t)
 # (the hair's edge isn't upright: stay inside it at the top)
 if y<175:x=478-215*abs(t);y=95+(y-50)*.64+22*abs(t)
 if y>640:                                        # the jaw comes in: stay on it
  x=max(x,line([(640,195),(720,240),(815,390)],y)) if x<478 else x
  y=min(y,790)
 return F(x,y)
fill((0,0,48,48),face)
for y in range(9):                                  # (grey, not sandy)
 for x in range(48):
  c=im.getpixel((x,y));g=sum(c)/3
  if y<8 or c[0]-c[2]<60:im.putpixel((x,y),clamp((g*1.04+6,g*1.01+5,g*.98+5)))
# (his brows are their own piece, so they can come down; skin where they were)
brow=im.crop((9,20,22,25))
def skin(x,y):
 return im.getpixel((x,18))
for y in range(20,24):
 for x in range(8,40):
  if 22<=x<=25:continue
  im.putpixel((x,y),tint(noisy(im.getpixel((x,18)),2),-7*(y-19)))
# --- from his ear round to the back, off the right figure
S=lambda x,y:at(1550+(x-650)/4,325+y/4)
fill((48,0,64,48),lambda u,v,X,Y:S(line([(0,985),(1,730)],u),(lambda y:max(y,line([(0,80),(.5,75),(1,215)],u)) if y<300 else min(y,line([(0,600),(.45,470),(1,400)],u)))(38+v*580)))

# --- his front: jacket, ruffles, tie, rose, belt
def front(u,v,X,Y):
 y=474+v*396;t=u*2-1
 l=line([(474,952),(500,905),(540,886),(620,893),(700,896),(780,890),(870,884)],y)+7
 r=line([(474,1032),(500,1100),(540,1130),(620,1118),(700,1112),(780,1118),(870,1126)],y)-7
 m=line([(474,990),(620,975),(870,985)],y)
 return at(m+(m-l)*t if t<0 else m+(r-m)*t,y)
fill((0,48,64,128),front)

# --- sleeve and trouser cloth, along the limb
def limb(a,b,wa,wb):
 dx,dy=b[0]-a[0],b[1]-a[1];n=math.hypot(dx,dy);px,py=-dy/n,dx/n
 def f(u,v,X,Y):
  w=(wa+(wb-wa)*v)*(1-2*u)
  return at(a[0]+dx*v+px*w,a[1]+dy*v+py*w)
 return f
def cloth_(f):return lambda *a:tint((lambda c:(c[0],c[1]+2,c[2]+6))(f(*a)),9)
fill((104,0,128,40),cloth_(limb((1135,560),(1284,742),30,24)))
fill((104,40,128,80),cloth_(limb((945,900),(925,1245),42,34)))
# --- his back: the same cloth, a seam down it and a vent
cloth=limb((1545,520),(1545,690),24,24)
def back(u,v,X,Y):
 c=tint(cloth(u,v,X,Y),4)
 if X in(95,96):c=tint(c,-14 if X==95 else 7)
 if v>.72 and X in(94,95,96):c=tint(c,-10)
 return noisy(c,2)
fill((84,88,108,128),back)

# --- odds: brow, leather, cuff, cheque edge, plain hair
im.paste(brow,(104,81))
for x in range(104,117):
 for y in range(81,86):
  c=at(925,382);im.putpixel((x,y),noisy(tint((104,94,88),-14*(y-83)),7))
fill((118,80,128,88),lambda u,v,X,Y:noisy(tint((122,76,44),26 if Y==81 else -26 if Y==87 else 0),6))
fill((108,88,128,98),lambda u,v,X,Y:noisy(tint((226,227,224),-26 if Y>95 else 0),4))
fill((108,98,128,108),lambda u,v,X,Y:noisy((206,216,220),3))
fill((108,108,118,128),lambda u,v,X,Y:tint(S(750+u*170,130+v*150),8))
# (his ear's modelled: its own patch, and hair where it was painted on his head)
fill((118,108,128,128),lambda u,v,X,Y:S(line([(0,925),(1,840)],u),300+v*158))
fill((48,20,57,36),lambda u,v,X,Y:tint(S(760+u*60,200+v*110),-14))
# --- skin of his hands: a back with knuckles above, four fingers below
tone=(208,150,119)
def hand(u,v,X,Y):
 c=tint(tone,6-14*abs(u-.5))
 if v>.42:
  f=(u*4)%1
  if f<.17 or f>.95:c=tint(c,-52)
  elif f<.5:c=tint(c,12)
  if abs(v-.7)<.03:c=tint(c,-26)
 elif v>.32:c=tint(c,18 if (u*4)%1<.6 else -8)
 return noisy(c,3)
fill((64,88,84,108),hand)
# --- shoes: polished, laced
def shoe(u,v,X,Y):
 c=(38,37,37)
 if v<.36:
  c=(34,33,33)
  if Y%2 and .28<u<.72:c=(14,14,14)
 elif v<.8:c=(66,65,64) if .3<u<.62 and .45<v<.7 else (44,43,42)
 else:c=(18,17,17) if v<.9 else (58,56,54)
 return noisy(c,3)
fill((64,108,84,128),shoe)

# --- the cheque, drawn long ways (88x40), then stood on end at (64,0)
q=Image.new('RGB',(88,40),(222,231,234));e=ImageDraw.Draw(q)
ink,blue,pale=(28,44,58),(92,134,158),(188,211,221)
GLYPH={'A':(2,5,7,5,5),'B':(6,5,6,5,6),'D':(6,5,5,5,6),'E':(7,4,6,4,7),'F':(7,4,6,4,4),'H':(5,5,7,5,5),'K':(5,5,6,5,5),'N':(6,5,5,5,5),'O':(7,5,5,5,7),'P':(6,5,6,4,4),
 'T':(7,2,2,2,2),'Y':(5,5,2,2,2),'0':(7,5,5,5,7),'1':(2,6,2,2,7),'2':(6,1,2,4,7),'4':(5,5,7,1,1),'5':(7,4,6,1,6),'6':(3,4,7,5,7),'7':(7,1,2,2,2),'$':(3,6,2,3,6),',':(0,0,0,2,4),' ':(0,)*5}
def text(x,y,s,c):
 for ch in s:
  for j,row in enumerate(GLYPH[ch]):
   for i in range(3):
    if row&(4>>i):q.putpixel((x+i,y+j),c)
  x+=3 if ch in', ' else 4
for y in range(12,31):                              # the wavy paper money's printed on
 for x in range(3,85):
  if (y+int(1.6*math.sin(x*.7)))%3:q.putpixel((x,y),pale)
e.rectangle((1,1,86,38),outline=blue)
e.polygon([(4,6),(8,3),(12,6)],fill=blue)            # the bank
for x in(5,8,11):e.line((x,7,x,9),fill=blue)
e.line((4,10,12,10),fill=blue)
text(15,4,'THE BANK OF DAD',ink)
e.rectangle((55,14,83,22),fill=(236,241,242),outline=blue)
text(50,16,'$',ink);text(58,16,'20,000',ink)
text(4,14,'PAY',ink)
for y in(19,24,29):e.line((17 if y==19 else 4,y,47,y),fill=blue)
e.line((54,33,83,33),fill=blue)                      # signed, in a hurry
e.line([(56,31),(59,25),(60,29),(58,32),(63,28),(65,31),(67,28),(69,31),(71,29),(74,31),(82,27)],fill=ink)
text(5,32,'556 465 7',(70,84,96))
im.paste(q.transpose(Image.Transpose.ROTATE_270),(64,0))
q.save('additions/Cheque.png')
# --- the PlayStation's own way with it: every piece hard pixels out of sixteen colours of its
# own, more contrast than the sheet's soft shading, and cloth and skin dithered between them
BAYER=(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5)
for box,dots,punch in(((0,0,48,9),4,1.15),((0,9,48,48),5,1.22),((48,0,64,48),7,1.2),((0,48,64,128),5,1.18),((104,0,128,40),9,1.3),((104,40,128,80),9,1.3),
 ((84,88,108,128),8,1.25),((64,88,84,108),5,1.1),((64,108,84,128),4,1.2),((108,108,118,128),6,1.2),((118,108,128,128),4,1.15)):
 q=im.crop(box);px=[q.getpixel((x,y)) for y in range(q.height) for x in range(q.width)]
 mid=[sum(c[i] for c in px)/len(px) for i in range(3)]
 for y in range(q.height):
  for x in range(q.width):
   c=q.getpixel((x,y));n=(BAYER[(y%4)*4+x%4]-7.5)/7.5*dots
   q.putpixel((x,y),clamp(m+(v-m)*punch+n for v,m in zip(c,mid)))
 im.paste(q.quantize(16,Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB'),box[:2])
im=im.point([v>>3<<3|v>>5 for v in range(256)]*3)     # (15-bit colour)
im.save('additions/FatherOfTheBride.png')
