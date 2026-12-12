from itertools import combinations
from collections import defaultdict
from random import Random
r=Random(471)
trials=0
for n in range(3,10):
 for _ in range(100):
  V=set(range(n))
  E={frozenset(e) for e in combinations(V,2) if r.random()<0.45}
  def valid(S):
   return all(frozenset(e) not in E for e in combinations(S,2))
  C=set()
  for x in r.sample(sorted(V),len(V)):
   if valid(C|{x}):C.add(x)
  for k in range(min(4,len(C))+1):
   brute=any(valid(C-set(w)|set(a)) for j in range(k+1) for w in combinations(C,j) for a in combinations(V-C,j+1))
   B={x:frozenset(y for y in C if frozenset((x,y)) in E) for x in V-C}
   E0={b for b in B.values() if len(b)<=k}
   H=set(E0)
   while True:
    J=H|{u|v for u in H for v in E0 if u&v and len(u|v)<=k}
    if H==J:break
    H=J
   cert=any(valid(a) for w in H for a in combinations([x for x,b in B.items() if b<=w],len(w)+1))
   assert brute==cert,(n,C,k,brute,cert)
   trials+=1
print(trials, 'small exact comparisons agree')
