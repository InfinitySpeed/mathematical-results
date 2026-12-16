import sys,json,time
from pathlib import Path
from itertools import product
from functools import lru_cache
from collections import Counter
d=int(sys.argv[1]); z=int(sys.argv[2]); V=[v for v in product((-1,0,1) if z else (-1,1), repeat=d) if any(v)]
def reorder(H,L):
 W=[V[i] for i,x in enumerate(H) if x];E=tuple(x for x in H if x)
 @lru_cache(None)
 def solve(I):
  if not any(I):return ()
  s=[sum(x*v[j] for x,v in zip(I,W)) for j in range(d)]
  for i,c in enumerate(I):
   if c and all(abs(x-y)<=L for x,y in zip(s,W[i])):
    p=solve(I[:i]+(c-1,)+I[i+1:])
    if p is not None:return (W[i],)+p
  return None
 Q=solve(E)
 if Q is not None:
  assert Counter(Q)==Counter({v:e for v,e in zip(W,E)})
  S=[0]*d
  for v in Q:
   for j in range(d):S[j]+=v[j]
   assert max(map(abs,S))<=L
 return Q,solve.cache_info().currsize
def main():
 t=time.monotonic();B=json.loads(Path(f'hilbert-{d}-{z}.json').read_text());data=Counter();count=0;high={};lower=None
 for H in B:
  for k in range(1,d+1):
   Q,ct=reorder(H,k);count+=ct
   if Q is not None:
    data[k]+=1
    if k not in high:high[k]={"multiset":[[list(v),x] for x,v in zip(H,V) if x],"verify_path":Q}
    break
  else:raise RuntimeError('exceeds Steinitz')
 print("ordering",d,z,len(B),data,"states",count,"seconds",time.monotonic()-t)
 print("hardest",json.dumps(high[max(high)]))
if __name__=="__main__":main()

