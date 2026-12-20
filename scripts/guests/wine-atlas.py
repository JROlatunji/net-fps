"""Pixel art for the Bartender's reserved 40 px atlas column."""
def paint(im,d,rng):
 for y in range(128):
  for x in range(88,128):
   v=[-13,13,38,9,1,10,49,9,-9,-18][(x-88)//4]+rng.randrange(-4,5)
   c=(18,54,27)
   if 6<=y<23:c=(112,21,42)
   if y in (4,7,21,22):c=(186,134,65)
   if y in (1,32,82):v+=45
   if y>88:
    c=(199,190,174)
    v=[-30,14,4,-5,22][(x+y//4)//8%5]+rng.randrange(-4,5)
    if y in (94,102,114,115):v-=35
   im.putpixel((x,y),tuple(max(0,k+v) for k in c))
 for i,c in enumerate(['#d4a156','#872238','#ffedbc','#be995a','#f0d49e']):
  d.rectangle((90+i,37+i,125-i,74-i),c)
 d.ellipse((100,34,115,48),'#92283b','#ffc564')
 d.line((104,43,107,38,111,43,104,43),'#ffce78')
 d.line((99,63,116,63),'#9e583d')
 d.line((102,65,113,65),'#9e583d')
 for i,rows in enumerate([[5,5,5,5,2],[7,2,2,2,7],[5,7,7,7,5],[7,2,2,2,2],[2,5,7,5,5],[7,4,5,5,7],[7,4,6,4,7]]):
  for y,row in enumerate(rows):
   for x in range(3):
    if row & (4>>x):
     u=94+i*4+x
     d.line((u,51+2*y,u,52+2*y),'#592323')
 d.line((97,29,97,35),'#bfd594',2)
 d.line((98,76,98,80),'#dae9af',2)
 for _ in range(90):
  x=rng.randrange(4,59);y=rng.randrange(95,124)
  d.line((x,y,x+2,y+3),'#bf7955')
