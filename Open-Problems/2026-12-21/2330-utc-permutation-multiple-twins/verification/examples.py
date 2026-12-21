from itertools import combinations
from functools import lru_cache
from collections import Counter
def pat(p):return tuple(sorted(range(len(p)),key=p.__getitem__))
def profile(w,k):
 groups={}
 for v in combinations(range(len(w)),k):
  p=pat(tuple(w[i] for i in v));groups.setdefault(p,[]).append(sum(1<<j for j in v))
 def one(V):
  @lru_cache(None)
  def f(S):
   if S.bit_count()<k:return 0
   p=S&-S
   return max([f(S^p)]+[1+f(S^v) for v in V if p&v and (S&v)==v])
  return f((1<<len(w))-1)
 return {p:one(V) for p,V in groups.items()}
def orbit(p):
 n=len(p);v=[0]*n
 for i in range(n):v[p[i]]=i
 return { a if rev==0 else a[::-1] for u in (p,tuple(v)) for a in (u,tuple(n-1-x for x in u)) for rev in (0,1)}
def verify(r,k,n):
 W={tuple(map(int,l.split())) for l in open(f'avoid-{r}-{k}-{n}.txt')};C=Counter();P=Counter()
 for w in W:
  S=orbit(w);assert S<=W
  if w==min(S):
   d=profile(w,k);assert max(d.values())<r
   C[len(S)]+=1;P[tuple(sorted(d.values()))]+=1
 print(r,k,n,len(W),'orbits',sum(C.values()),'sizes',sorted(C.items()),'profiles',sorted(P.items()),'example',min(W))
for r,k,n in [(2,3,7),(2,4,11),(3,3,12)]:verify(r,k,n)
for f in ['r3k4-samples.log','r4k3-samples.log']:
 w=tuple(map(int,open(f).readline().split()));r=int(f[1]);k=int(f[3])
 assert max(profile(w,k).values())<r
 print('certified sample witness',f,w)
for r,k,n in [(2,5,14),(3,4,17),(4,3,16)]:
 w=tuple(map(int,open(f'samples-{r}-{k}-{n}.txt').read().split()))
 assert len(w)==n and len(set(w))==n and max(profile(w,k).values())<r
 print('certified extended witness',r,k,n,w)
