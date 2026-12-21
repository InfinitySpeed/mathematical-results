from experiment import *
rng=random.Random(44434)
out={}
for i in range(12000):
 k=(1,3,10,40,120,400)[i%6]
 s=(.97,.985,.995,1,1,1)[i%6]
 u,v=[tuple(round(s*x)+rng.randrange(-k,k+1) for x in t) for t in (U,V)]
 ts=targets(u,v)
 if ts is not None and max(label(u,v))<D0 and len(ts)<=4:
  out[u,v]=i%6
chosen={(U,V):'control'}
for mode in range(6):
 data=sorted((k for k in out if out[k]==mode),key=lambda k:max(label(*k)))
 for k in (data[:1]+data[len(data)//2:len(data)//2+1]):chosen[k]=mode
sets={k:targets(*k) for k in chosen}
for k in sets:print('labels',label(*k),'basis',k,'candidates +/-',len(sets[k]),flush=True)
signed=set.union(*sets.values());signed|={tuple(-x for x in z) for z in signed}
wants=catalogs(signed)
union={}
for wa in wants.values():union.update(wa)
print('Forward demands',len(union),'targets',len(wants),flush=True)
found,_=fwd({k:0 for k in union})
bad=set()
for z,wa in wants.items():
 if any(m&found.get(k,0) for k,m in wa.items()):bad.add(z);bad.add(tuple(-x for x in z))
for k,ts in sets.items():print('RESULT',max(label(*k)),label(*k),k,len(ts),len(bad&ts),chosen[k],flush=True)
assert not bad&sets[U,V]
