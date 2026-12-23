from PIL import Image,ImageDraw
from math import *
import random
random.seed(25)
im=Image.new('RGB',(128,128));d=ImageDraw.Draw(im)
def shade(h,v=0):return tuple(max(0,min(255,round(k+v))) for k in bytes.fromhex(h))
def ln(p,c,w=1):d.line(p,'#'+c,w,joint='curve')
def poly(p,c):d.polygon(p,'#'+c)
def ov(x,y,a,h,c):d.ellipse((x-a,y-h,x+a,y+h),'#'+c)
def box(p,c):d.rectangle(p,'#'+c)
for y in range(128):
 for x in range(128):
  v=8*sin(.69*x+.08*y)+7*cos(.4*x-.23*y)+5*sin(x*1.5+y*.28)
  c='dfd6c0'
  if x<80:
   if 21<=y<63 or 85<=y<119:
    s=y if y<80 else y-62
    g=max(0,1-((x-40)/43)**2-((s-36)/29)**2)
    c='877968';v=v*.47-12+g*97
    r,k,b=shade(c,v)
    im.putpixel((x,y),(min(255,r+int(g*9)),min(255,k+int(g*31)),b-int(31*g)));continue
   v-=max(0,y-62)*1.8 if y<80 else 13
  elif y<48:c='cab5a6';v=v*.4+9-abs(x-104)*2.1
  elif x<111:c='b6978e';v=v*.48+16*cos((x-93)*.22)+7*sin(y*.35)
  im.putpixel((x,y),shade(c,v))
for i in range(210):
 x=random.randrange(78);y=random.choice([random.randrange(19),random.randrange(66,78)])
 box((x,y,x+random.randrange(3),y+random.randrange(3)),random.choice(['bcab94','ede0c7','ada08d']))
def hand(x,y,a,r,side=1):
 def tr(u,v):return round(x+r*(side*u*cos(a)+v*sin(a))),round(y+r*(side*u*sin(a)-v*cos(a)))
 for j,(c,w,off) in enumerate([('66523f',3.4,1),('bca975',2.4,0),('f4eaa5',1.3,-1)]):
  for k in range(5):
   u=k-2;v=[5,9,11,10,8][k]
   ln([tr(u,0),tr(u*1.8,v*.68),tr(u*2.6,v)],c,max(1,round(w*r)))
  poly([tr(u,v) for u,v in [(-3,-4),(-4,2),(-1,5),(3,4),(4,1),(2,-4)]],c)
  if j==2:ln([tr(-2,1),tr(0,2),tr(2,2)],'fff9cc')
for a in [-1,1]:
 def mirror(p):return [(40+a*x,y) for x,y in p]
 poly(mirror([(0,0),(22,0),(18,7),(20,15),(15,21),(8,20),(0,18)]),'e3d8c3')
 ln(mirror([(0,21),(10,23),(18,21),(23,24),(26,17),(30,21),(37,16),(39,18)]),'776051',2)
 ln(mirror([(0,20),(10,22),(18,20),(23,23),(26,16),(30,20),(37,15),(39,17)]),'f7eed4')
 for u,v,t,r in [(23,34,-1.32,.98),(17,53,-.22,.85),(35,44,-1.4,.62),(30,26,-.85,.45),(27,56,-.4,.47),(7,99,-.9,.85),(21,102,.6,.96),(31,95,-.55,.7),(9,111,.1,.45),(30,112,.22,.67),(19,91,2.2,.48)]:
  hand(40+a*u,v,t*a,r,a)
# face beneath the membrane
for a in [-1,1]:
 ln(mirror([(1,34),(5,32),(9,34),(11,42),(7,54),(3,58)]),'b0a453',3)
 ln(mirror([(2,34),(6,32),(9,35),(11,42)]),'fdf4ac')
 poly(mirror([(1,37),(5,35),(8,37),(7,40),(4,41),(2,40)]),'84753e')
 ln(mirror([(2,38),(5,36),(8,37)]),'5c5332')
 ln(mirror([(3,41),(7,42),(9,40)]),'fff8b8')
 ln(mirror([(1,39),(2,43),(6,45),(7,51)]),'a08b4f',2)
 ln(mirror([(2,42),(7,44),(8,51)]),'ebe499')
for a,h,c in [(7,9,'efdf99'),(6,8,'8d723a'),(5,7,'50462c'),(4,6,'342e20')]:ov(40,51,a,h,c)
ln([(36,48),(40,46),(44,48)],'dace85');ln([(37,55),(40,54),(43,55)],'896e4a',2)
ln([(40,37),(39,42),(41,42)],'fff6ba',2)
for y in [0,1]:ln([(33,29+y),(38,28+y),(41,28+y)],'ffffce')
def belt(points,x,y):
 for c,w in [('342723',7),('6e4632',5),('986748',3)]:ln(points,c,w)
 box((x-5,y-3,x+4,y+3),'2c2427');box((x-4,y-3,x+4,y+2),'d0c9b3');box((x-3,y-2,x+3,y+1),'4a3026')
 ln([(x,y),(x+4,y)],'acac9e')
belt([(0,28),(22,20),(55,10),(59,0)],49,12)
belt([(0,58),(24,63),(44,65),(61,62),(79,56)],60,62)
belt([(0,108),(40,114),(79,108)],54,112)
ln([(56,9),(79,24)],'4d342d',5);ln([(56,9),(79,24)],'956740',3)
# neck and rolled eyes
ov(104,42,21,8,'766052');ov(104,41,18,6,'b9aa76')
for a in [-1,1]:
 hand(104+a*10,42,-.6*a,.9,a)
 def mir(p):return [(104+a*x,y) for x,y in p]
 ln(mir([(1,7),(5,8),(10,7)]),'977567')
 ln(mir([(2,11),(7,9),(14,12)]),'f0dac6',2)
 ln(mir([(1,15),(5,11),(11,13),(16,17)]),'71524e',3)
 ov(104+7*a,16,6,5,'6d4a48');ov(104+7*a,16,5,4,'33222a')
 ov(104+7*a,16,3,2,'e9e0cc');ov(104+6*a,15,1,1,'fffdfa')
 ln(mir([(4,20),(10,22),(15,18)]),'e7c9b3')
 ln(mir([(3,21),(10,25),(12,33)]),'73504a',2)
 ln(mir([(3,22),(8,26),(10,32)]),'ffdebb')
 ln(mir([(3,14),(2,18),(4,20),(1,20)]),'5c3c39',2)
ln([(104,14),(103,18),(105,18)],'ffe3cb',2)
for a,h,c in [(9,8,'80514e'),(8,7,'432529'),(7,6,'1c1016')]:ov(104,29,a,h,c)
for x in range(98,111,2):
 y=24+int(abs(x-104)*.39);ln([(x,y),(x,y+2)],'fce0b1')
 ln([(x,34-int(abs(x-104)*.2)),(x,33-int(abs(x-104)*.2))],'dbb795')
ln([(99,37),(104,38),(109,37)],'f4d3bf',2)
box((81,110,109,127),'352832');box((111,100,127,127),'e0d786')
for y in range(128):
 for x in range(128):
  v=random.randint(-6,6);im.putpixel((x,y),tuple(min(255,max(0,k+v)) for k in im.getpixel((x,y))))
im.save('Breakthrough.png')
