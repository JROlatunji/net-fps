from PIL import Image,ImageDraw
from math import *
import random as R
R.seed(34)
im=Image.new('RGB',(128,128),'#ddd3c1');d=ImageDraw.Draw(im)
def oval(x,y,r,h,c):d.ellipse((x-r,y-h,x+r,y+h),'#'+c)
def line(p,c,w=1):d.line(p,'#'+c,w,joint='curve')
def poly(p,c):d.polygon(p,'#'+c)
def box(p,c):d.rectangle(p,'#'+c)
# Clumped hairs
for x,y,w,h in [(0,0,64,80),(65,0,63,48),(0,81,64,47),(65,81,31,47)]:
 for j in range(h):
  for i in range(w):
   k=int(240-71*(j/h)**1.9-31*(2*i/w-1)**4+6*sin(i+j*.53))
   im.putpixel((x+i,y+j),(k,k-5,k-14))
 for _ in range(w*h//18):
  a=x+R.randrange(w-5);b=y+R.randrange(h-7)
  line([(a,b),(a+R.randrange(1,6),b+R.randrange(2,7))],R.choice(['e4ddd0','a79b93','cbc4b9','ece9e0']))
def eye(x,y,r):
 for a,c in [(r+3,'a78980'),(r+2,'48232b'),(r,'711628'),(r-1,'ac232a')]:oval(x,y,a,a,c)
 oval(x+1,y+1,r//2,r//2,'5b111f');oval(x-1,y-2,1,1,'fff8df')
for s in [-1,1]:
 def mir(p):return [(32+s*x,y) for x,y in p]
 poly(mir([(4,25),(15,11),(26,11),(20,21),(28,32)]),'a58c86')
 eye(32+s*13,15,4)
 line(mir([(4,16),(10,9),(21,7)]),'fff8e7',2)
 line(mir([(4,21),(16,24),(27,29)]),'f7eee1',3)
 for j in range(3):oval(32+s*(5+j*2),23+j,0,0,'594343')
for r,h,c in [(24,28,'714849'),(22,27,'ca8e87'),(20,25,'733c45'),(18,23,'361823'),(15,20,'170d17')]:oval(32,51,r,h,c)
oval(32,64,12,8,'7b3a46');oval(31,63,9,6,'b06464');line([(31,61),(32,66)],'692838')
line([(32,20),(32,26)],'603637',2)
poly([(26,19),(31,17),(38,19),(32,24)],'75333a')
line([(28,19),(34,19)],'e48984',2)
# Secondary head in profile. Nose to the left.
poly([(66,18),(79,14),(101,22),(126,35),(110,29),(110,48),(67,42)],'997970')
poly([(66,23),(88,20),(103,29),(96,40),(76,45)],'391921')
oval(84,32,12,8,'180e18');oval(86,38,8,3,'bb6465')
for x in (71,78,86):
 poly([(x,22),(x+5,22),(x+3,30 if x<80 else 27)],'f6e09d')
poly([(66,17),(83,10),(97,20),(113,27),(94,22),(69,23)],'f0e9da')
eye(94,13,5)
line([(83,12),(94,5),(109,5)],'fff9ef',2)
oval(68,18,4,4,'70353a');line([(67,16),(70,16)],'ef9390',2)
for j in range(3):line([(75,18+j*2),(81+j,16+j*2)],'92716c')
# Inner ears and steel tag
for r,c in [(13,'41262b'),(12,'e4ada4'),(10,'ae6b66'),(8,'db8f86')]:oval(79,64,r,r+1,c)
line([(72,68),(76,60),(84,58)],'904c4c',2)
box((95,50,104,73),'332027');box((106,50,116,74),'f6df98');box((117,50,126,74),'63594c')
line([(119,51),(119,73)],'ddded6',3)
# Rib cage
for a,h,c in [(23,16,'766663'),(21,15,'c68a80'),(19,13,'602f38'),(17,11,'2f1721')]:oval(31,104,a,h,c)
for i in range(5):
 x=15+7*i;y=93+abs(2-i)*2
 p=[(x,y),(x+4,y+9),(x+1,117-abs(2-i)*2)]
 for w,c in [(6,'492632'),(4,'ac8265'),(2,'f7dfad')]:line(p,c,w)
for x in range(97,128):
 for y in range(80,128):
  k=int(182+40*cos((x%16-8)*.24)-27*(x>111 and y%6<2))
  im.putpixel((x,y),(k,k-70,k-72))
for x in range(128):
 for y in range(128):
  q=R.randrange(-6,7);im.putpixel((x,y),tuple(max(0,min(255,k+q)) for k in im.getpixel((x,y))))
im.save('ControlGroup.png')
