from PIL import Image,ImageDraw
from math import *
import random
random.seed(8)
im=Image.new('RGB',(128,128));d=ImageDraw.Draw(im)
def pixel(x,y,base,v):
 im.putpixel((x,y),tuple(max(0,min(255,int(k+v))) for k in base))
def line(p,c,w=1):d.line(p,'#'+c,w)
def poly(p,c):d.polygon(p,'#'+c)
for y in range(128):
 for x in range(128):
  noise=random.uniform(-3,3)
  if x<64:
   t=x+1.5*sin(y*.045+x*.3)
   v=8*cos(.72*t)+4*cos(t*1.4)+2*sin(y*.06+x)-12*(cos(.72*t)<-.85)
   if y<11:v=12-abs(x-32)*.35
   if y<96:v-=.33*y+9*(y>90)
   else:v+=7*sin((y-96)*.28+x*.2)
   pixel(x,y,(54,53,56),v+noise)
  elif y<111:
   pixel(x,y,(185,160,147),noise+5*sin(x*.47+y*.19)+7*cos(y*.21)-abs((x%16)-8)*1.6)
  else:pixel(x,y,(99,96,98),noise+68*cos((y-116)*.49)+22*cos((x-66)*.17))
line([(0,10),(63,10)],'1e1b1d');line([(0,11),(63,11)],'555255')
poly([(30,92),(32,25),(35,95),(27,95)],'08070c')
line([(32,0),(32,79)],'100e12');line([(33,0),(33,32)],'494445')
for x in [6,16,22,42,48,58]:line([(x,11),(x+1,22),(x,36)],'1d1c21')
def eye(x,y,r,h):
 for a,b,c in [(r+1,h+1,'907367'),(r,h,'38282c'),(r-1,h-1,'c79856'),(r-2,h-1,'fae8a0')]:
  poly([(x-a,y),(x-a*.46,y-b*.85),(x,y-b),(x+a*.46,y-b*.85),(x+a,y),(x+a*.5,y+b*.8),(x,y+b),(x-a*.5,y+b*.8)],c)
 line([(x-r+1,y+1),(x,y+h+1),(x+r-1,y+1)],'e8d1b2')
 line([(x-r//2,y),(x+r//2,y)],'271a22',1 if r<7 else 2)
 line([(x-1,y-1),(x,y-1)],'fffada')
for j in range(7):
 for k in range(4):eye(69+16*k+6*(j%2),6+10*j,5,3)
eye(96,94,13,7)
d.rectangle((64,78,78,110),fill='#151219')
for y in [84,95,105]:eye(71,y,4,3)
d.rectangle((112,79,127,110),fill='#161418')
for y in [86,101]:eye(120,y,6,4)
im.save('PeerReview.png')
