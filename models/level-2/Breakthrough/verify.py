import json,struct
for path in ['Breakthrough.glb','Lite/Breakthrough.glb']:
 f=open(path,'rb').read()
 size=struct.unpack_from('<I',f,12)[0]
 g=json.loads(f[20:20+size]);data=f[28+size:]
 def read(i):
  a=g['accessors'][i];b=g['bufferViews'][a['bufferView']]
  offset=b.get('byteOffset',0)+a.get('byteOffset',0)
  return list(struct.iter_unpack('<'+{'VEC4':'4f','VEC3':'3f','SCALAR':'f'}[a['type']],data[offset:offset+b['byteLength']]))
 print(path,len(g['skins'][0]['joints']))
 for a in g['animations']:
  if a['name']!='Idle':continue
  moving=[];worst=0
  for c in a['channels']:
   name=g['nodes'][c['target']['node']]['name'];rows=read(a['samplers'][c['sampler']]['output'])
   worst=max(worst,max(abs(x-y) for x,y in zip(rows[0],rows[-1])))
   if c['target']['path']=='translation' and len(set(rows))>10:moving.append(name)
  print(worst,moving)
  assert worst<1e-5 and sum(n.startswith(('Palm','Digits')) for n in moving)==20
