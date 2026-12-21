from validate import *
import random
from collections import Counter
rng=random.Random(801); sets={}
for n,r in [(20,6),(20,7),(20,8),(20,9),(20,10)]:
 a=[(x,y) for x,y,_ in shapes(n,r) if x[0]>=r]
 selected=rng.sample(a, min(80,len(a))); K=Counter()
 for l,m in selected:
  W=coeff(l,m);assert W==tableaux(l,m)
  d,t,g=oracle(W)
  if g==0:assert check(W)==(d==t)
  K[g]+=1
 print(n,r,len(a),dict(K),flush=True)
