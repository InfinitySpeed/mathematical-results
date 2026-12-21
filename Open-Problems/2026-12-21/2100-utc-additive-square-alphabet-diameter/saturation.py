from experiment import *
H=(11,-23,-11)
sets={}
for i,j in [(-1,1),(0,1)]:
 u,v=plus(U,H,1,i),plus(V,H,1,j)
 w=cross(u,v);d=math.gcd(*w)
 assert d==5
 for k in range(d):
  vv=plus(v,u,1,k)
  if all(b%d==0 for b in vv):
   v=tuple(b//d for b in vv);break
 else:raise AssertionError((u,v))
 assert cross(u,v)==tuple(a//d for a in w)
 ts=targets(u,v)
 print('saturated',i,j,label(u,v),u,v,'targets +/-',None if ts is None else len(ts),flush=True)
 sets[u,v]=ts
if all(s is not None for s in sets.values()):
 s=set.union(*sets.values());s|={tuple(-k for k in z) for z in s}
 W=catalogs(s);req={}
 for d in W.values():req.update(d)
 print('saturated projections',len(req),len(s),flush=True)
 found,_=fwd({k:0 for k in req})
 bad={z for z,d in W.items() if any(v&found.get(k,0) for k,v in d.items())}
 for k,ss in sets.items():print('saturated result',label(*k),len(bad & (ss|{tuple(-x for x in z) for z in ss})),flush=True)
