from itertools import combinations
from functools import lru_cache
def forms(n):
 return sorted({(1<<i)|(1<<j)|(1<<((i+j)//2))|(1<<((i+j)//2+1)) for i in range(n) for j in range(i+3,n,4)})
def literal(n,mask):
 O=[(i,i%2) for i in range(n) if not (mask>>i&1)]
 S=[(i,1-i%2) for i in range(n)]+[(i,i%2) for i in range(n) if mask>>i&1]
 def d(u,v):return abs(u[0]-v[0])+abs(u[1]-v[1])
 return all(any(d(u,s)==d(v,s) for s in S) for u,v in combinations(O,2))
def exact(n,reverse=False):
 E=forms(n)
 @lru_cache(None)
 def solve(k,unhit):
  if not unhit:return 0
  if not k:return None
  sets=[E[j] for j in range(len(E)) if unhit>>j&1]
  F=0; lower=0
  for e in (sets[::-1] if reverse else sets):
   if not F&e:F|=e;lower+=1
  if lower>k:return None
  freq=[(sum(1<<j for j,e in enumerate(E) if e>>i&1), i) for i in range(n)]
  edge=max(sets,key=lambda e:sum((mask&unhit).bit_count() for mask,i in freq if e>>i&1))
  for m,i in sorted(freq,key=lambda t:((t[0]&unhit).bit_count(),t[1] if reverse else -t[1]),reverse=True):
   if edge>>i&1:
    z=solve(k-1,unhit&~m)
    if z is not None:return z|(1<<i)
  return None
 for k in range(n+1):
  z=solve(k,(1<<len(E))-1)
  if z is not None:
   assert z.bit_count()==k and literal(n,z)
   return k,z
if __name__=='__main__':
 for n in range(2,36):
  k,z=exact(n)
  if n<=11:
   assert all(literal(n,m)==all(m&e for e in forms(n)) for m in range(1<<n))
  assert exact(n,True)[0]==k
  print(n,k,''.join('1' if z>>i&1 else '0' for i in range(n)),flush=True)
