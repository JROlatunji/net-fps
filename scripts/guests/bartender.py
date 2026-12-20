"""One-handed wine club with a sliding grip for Skull the Bottle."""
def model():
 bone('Wine',(21,45.15,-10.6),'Wrist_R')
 rows=[]
 for h,r in [(-10,1.85),(-9,1.93),(-8.6,1.38),(4,1.6),(7,4.13),(9,4.76),(25,4.76),(26,4.24)]:
  rows.append([vert((21-h,45.15+r*sin(i*tau/8-tau/4+.74),-10.6-r*cos(i*tau/8-tau/4+.74)),'Wine') for i in range(8)])
 strip(rows,[(89,98),(98,108),(108,118),(118,127)],[1,4,6,25,30,34,82,86])
 for end in [rows[0],rows[-1]]:
  face(end,[(92+3*sin(i*tau/8),27+2*cos(i*tau/8)) for i in range(8)])
 bone('Pour',(31,45.15,-10.6),'Wine')
 stream=[]
 for h,y,r in [(0,0,.58),(5,-2,.47),(10,-3,.68)]:
  stream.append([vert((31+h,45.15+y+r*sin(i*tau/3),-10.6+r*cos(i*tau/3)),'Pour') for i in range(3)])
 strip(stream,[(93,93),(102,102)],[8,14,19])

def animate(key,ctx):
 # Wrist, club angle, roll, grip travel up the bottle, and finger curl.
 rest=(22,46,-16,107,113,0,1)
 wind=(22,41,-9,135,110,0,1)
 contact=(15,57,-17,42,97,0,1)
 sip=(14,38,6,113,117,11,.53)
 for action,poses in [
  ('Idle',[(i,rest) for i in range(0,61,5)]),
  ('Strike',[(0,rest),(4,wind),(6,(21,47,-12,84,105,0,1)),(7,contact),
    (11,(4,50,-19,9,86,0,1)),(16,(13,44,-24,34,79,0,1)),(23,(22,44,-18,87,94,0,1)),(30,rest)]),
  ('Drink',[(0,rest),(3,(25,42,-19,120,110,4,.74)),(7,(18,40,1,118,114,11,.53)),
    (9,sip),(12,(14,37,7,111,115,11,.53)),(15,sip),(18,(14,37,7,111,115,11,.53)),(21,sip),
    (24,(21,42,-3,123,114,10,.55)),(27,(24,42,-21,113,109,3,.83)),(33,rest)])]:
  clip=b.data.actions.new(action);clip.use_fake_user=True;rig.animation_data.action=clip
  for f,(x,y,z,a,roll,slide,curl) in poses:
   ctx['f']=f+1
   wave=sin(tau*f/60) if action=='Idle' else 0
   q=ry(a+1.7*wave)@rx(-roll)
   key('Wrist_R',q,(x-21+.36*wave,y-43,z+19+.53*wave))
   direction=Vector((47-x,15-y,-45-z))
   key('Sleeve_R',q.inverted()@Vector((0,0,-1)).rotation_difference(direction.normalized()))
   for j,n in enumerate(['Index','Middle','Ring','Little']):
    key(n+'_R',ry(-(j-1.5)*7*curl)@rx(-(65+j*1.7)*curl))
    key(n+'Tip_R',rx(-98*curl))
   key('Thumb_R',ry(47*curl-7)@rx(-curl*30))
   key('ThumbTip_R',ry(22*curl)@rx(-39*curl))
   key('Wine',rx(0),(slide,slide*.23,.09*slide))
   tap=rig.pose.bones['Pour']
   tap.scale=(1,)*3 if action=='Drink' and 9<=f<=21 else (.0001,)*3
   tap.keyframe_insert('scale',frame=f+1)
  rig.animation_data.action=None
