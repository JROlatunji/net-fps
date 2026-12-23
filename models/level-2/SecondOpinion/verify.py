import json,struct
for path in ['SecondOpinion.glb','Detailed/SecondOpinion.glb']:
 f=open(path,'rb').read()
 size=struct.unpack_from('<I',f,12)[0]
 g=json.loads(f[20:20+size]);data=f[28+size:]
 def read(i):
  a=g['accessors'][i];b=g['bufferViews'][a['bufferView']]
  offset=b.get('byteOffset',0)+a.get('byteOffset',0)
  return list(struct.iter_unpack('<'+{'VEC4':'4f','VEC3':'3f','SCALAR':'f'}[a['type']],data[offset:offset+b['byteLength']]))
 print(path,len(g['skins'][0]['joints']))
 for a in g['animations']:
  if a['name']in ('Slam','Operate','Death'):continue
  errors=[]
  for c in a['channels']:
   samples=read(a['samplers'][c['sampler']]['output'])
   errors.append(max(abs(x-y) for x,y in zip(samples[0],samples[-1])))
  print(a['name'],max(errors))
  assert max(errors)<.00001
