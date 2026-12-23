from PIL import Image,ImageDraw
from math import *
import random as R
R.seed(5)
im=Image.new('RGB',(128,128),'#383639');d=ImageDraw.Draw(im)
def box(a,c):d.rectangle(a,'#'+c)
def oval(x,y,r,h,c):d.ellipse((x-r,y-h,x+r,y+h),'#'+c)
def line(p,c,w=1):d.line(p,'#'+c,w)
def paint(x,y,c,k):im.putpixel((x,y),tuple(max(0,min(255,int(v+k))) for v in bytes.fromhex(c)))
def bolt(x,y):
 oval(x,y,1,1,'413536');paint(x,y,'b09875',25)
for y in range(128):
 for x in range(128):
  noise=6*cos(x*.75-y*.17)+5*sin(x*.46+y*.3)+6*cos(.77*y)
  if x<49 and y<62:paint(x,y,'e7dabc',noise-33*(y/60)**2-34*(abs(x-24)/24)**4)
  if y>=62 and x<50:
   if x<20:paint(x,y,'969696',noise*.6+55*cos((x-8)*.27)-34*(y%31==0))
   elif x<32:paint(x,y,'4d4948',noise-21*(y%6<2))
   else:paint(x,y,'d0c19f',noise-45*(x in (32,48,49)))
  if 50<=x<=93 and y>=80:paint(x,y,'467c72' if x<71 else 'b4d5d1' if y<105 else 'f4ebd5',noise+17*cos(x*1.1))
for j in range(95):
 x=R.randrange(48);y=R.randrange(126)
 line([(x,y),(x+R.randrange(2),min(127,y+R.randrange(4)))],R.choice(['a58067','ab9282','92887a','dcc597']))
for p in [(0,0,48,60),(3,9,45,56)]:
 d.rectangle(p,outline='#534132')
box((4,10,44,55),'302324')
for x in (3,45):
 for y in (4,58):bolt(x,y)
for r,c in [(19,'8a5641'),(17,'452b26'),(14,'a34d20'),(12,'562a21'),(10,'ed6922'),(8,'ffad33'),(6,'ffda58'),(4,'fff4b1')]:oval(24,34,r,r,c)
for j in range(8):
 a=tau*j/8
 def p(r):return (24+r*cos(a),34+r*sin(a))
 line([p(12),p(19)],'3b2321',4);line([p(12),p(18)],'bc7349',2)
for k in range(60):
 x,y=R.randrange(-8,9),R.randrange(-8,9)
 if x*x+y*y<60:paint(x+24,y+34,'ffdf71',R.randrange(-10,46))
for r,c in [(22,'373636'),(21,'aaa599'),(19,'646969'),(18,'d1d7c9'),(16,'b4c6bc'),(14,'dde6d8'),(11,'f7f9e4'),(6,'797969'),(5,'aeaf97')]:oval(72,22,r,r,c)
for a in [.2,1.04,2.6,3.58,4.4,5.4]:
 line([(72+r*cos(t),22+r*sin(t)) for r,t in [(6,a),(10,a+.16),(13,a+.05),(18,a+.23)]],'85877f')
line([(83,11),(81,16),(84,18),(89,17)],'65605d')
box((96,0,127,24),'ac9275')
oval(111,12,13,9,'362a23');oval(111,12,11,7,'675449')
for j in range(-6,7,2):
 for k in range(-10,11,2):
  if j*j*2+k*k<108:paint(111+k+(j//2)%2,12+j,'201c1e',0)
line([(104,14),(109,17),(114,17),(119,14)],'272023',2)
for x in (98,125):
 for y in (2,21):bolt(x,y)
for y in range(26,45):
 for x in range(96,128):paint(x,y,'98dc40',42*cos((x-107)*.17))
for y in range(27,44,3):line([(120,y),(124,y)],'50771b')
for y in range(46,79):
 for x in range(50,94):paint(x,y,'948f89',32*cos(x*.19)+6*(y%6)-61*(y%6==0))
box((65,74,78,78),'493a32');box((66,75,77,78),'281f1e')
for r,c in [(15,'2c2625'),(13,'696563'),(11,'bbb4a5'),(9,'494647'),(7,'958d81'),(4,'39373a')]:oval(111,62,r,r,c)
line([(108,64),(114,60)],'88847a',2)
for y in range(-16,16):
 for x in range(-16,16):
  r=hypot(x,y)
  paint(x+112,y+97,'a6a3a1',43*sin(2*atan2(y,x))+8*cos(r*3)-45*(r>12))
for r,c in [(5,'4a4240'),(4,'9e978c'),(2,'483a36')]:oval(112,97,r,r,c)
for y in (82,89,96,102):line([(72,y),(93,y)],'699592')
for x in range(51,70,3):line([(x,83),(x+1,110)],'355953')
box((96,115,110,127),'fffbde');box((111,115,127,127),'ffca54')
for x in range(128):
 for y in range(128):im.putpixel((x,y),tuple(min(255,max(0,k+R.randint(-5,5))) for k in im.getpixel((x,y))))
im.save('SecondOpinion.png')
