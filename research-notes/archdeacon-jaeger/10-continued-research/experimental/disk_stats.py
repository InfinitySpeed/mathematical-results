from disk_search import *
from collections import Counter
import json
from itertools import product
D0=tuple([0]*5)
SV=default=None
V=list(VEC)
def convert(v):return (v.index(1),v.index(-1))
S=sorted({can(tuple(map(convert,(a,b,c,ng)))) for a,b,c in product(V,repeat=3) if (ng:=tuple(-(i+j+k) for i,j,k in zip(a,b,c))) in VEC})
r=random.Random(5829); tested=Counter();states=set();specs={}
for v in range(5,16):
 F=W[:]
 while max(sum(F,()))+1<v:
  q=r.randrange(len(F));a,b,c=F.pop(q);w=1+max(max(a,b,c),max(sum(F,())))
  F.extend([(a,b,w),(b,c,w),(c,a,w)])
 for i in range(2200):
  F=trial(F,r)
  if down(F):continue
  t=tuple(sorted(tuple(sorted(f)) for f in F))
  if t in states:continue
  states.add(t);tested[v]+=1
  m=tuple(i for i,s in enumerate(S) if extend(F,s))
  specs.setdefault(m,(v,F))
 print(v,tested[v],len(specs),flush=True)
 if tested[v]==0 and v>11:break
print('ALL',len(S),S)
print('SPECTRA',sorted([(x[0],M) for M,x in specs.items()]))
json.dump({'S':S,'spectra':[(M,x) for M,x in specs.items()]},open('disk-spectra.json','w'))
