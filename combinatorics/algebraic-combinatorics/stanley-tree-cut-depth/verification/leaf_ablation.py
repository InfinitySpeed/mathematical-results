from discover import base,layers,key
from itertools import combinations
from collections import Counter
import json
def dep(A,B):return next((i for i,(l,r) in enumerate(zip(A,B)) if l!=r),None)
def shift(D,b):return [un(L,b) for L in D]
def un(L,b):
 O=Counter()
 for (s,P),m in L.items():O[tuple(sorted((s+b,*P)))]+=m
 return O
stats=Counter();first={}
for n in range(3,14):
 for n,E,g in base(n):
  D=layers(n,E,3,True);S=[[shift(D[u],b) for b in (1,2,3)] for u in range(n)]
  for u,v in combinations(range(n),2):
   if key(g,u)==key(g,v):continue
   t=dep(D[u],D[v])
   if not t:continue
   for i in range(3):
    q=dep(S[u][i],S[v][i])
    d=i+1; stats[n,t,d]+=(q==t)
    stats['total',t,d]+=1
    if q!=t and d not in first:
     F,G=(*E,*[(u,n+j) for j in range(d)]),(*E,*[(v,n+j) for j in range(d)])
     check=dep(layers(n+d,F,min(7,n+d-1)),layers(n+d,G,min(7,n+d-1)))
     first[d]={'n':n,'t':t,'t_after_shift':q,'t_after_actual_attachment':check,'edges':E,'u':u,'v':v}
 if len(first)==3:break
print('last n',n,'total',sum(v for k,v in stats.items() if k[0]=='total'),'counterexamples',first,flush=True)
with open('leaf-ablation.json','w') as f:json.dump({'last_n':n,'first_counterexamples':first,'counters':[(k,v) for k,v in stats.items()]},f,indent=2)
