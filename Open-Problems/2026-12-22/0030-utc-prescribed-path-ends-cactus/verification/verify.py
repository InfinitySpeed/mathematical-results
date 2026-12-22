from itertools import combinations,product
from functools import lru_cache
from collections import Counter
import sys
def graph6(t):
 n=ord(t[0])-63
 flags=[(ord(c)-63)>>j&1 for c in t[1:] for j in range(5,-1,-1)]
 return n,[(i,j) for (j,i),x in zip(((j,i) for i in range(1,n) for j in range(i)),flags) if x]
def adj(n,E):
 A=[[] for _ in range(n)]
 for k,(i,j) in enumerate(E):A[i].append((j,k));A[j].append((i,k))
 return A
@lru_cache(None)
def pathdata(n,E):
 A=adj(n,E);P=[set() for _ in E];C=set()
 def dfs(s,v,V,M):
  for j,k in A[v]:
   if j==s and M.bit_count()>=2 and not (M>>k&1):C.add(M|1<<k)
   if V>>j&1:continue
   N=M|1<<k
   if s<j:
    b=(1<<(4*s))+(1<<(4*j));z=N
    while z:
     h=z&-z;z^=h;P[h.bit_length()-1].add((N,b))
   dfs(s,j,V|1<<j,N)
 for s in range(n):dfs(s,s,1<<s,0)
 return P,C
def oracle(n,E):
 P,_=pathdata(n,E)
 @lru_cache(None)
 def solve(m):
  if not m:return {0}
  j=(m&-m).bit_length()-1
  return {x+b for z,b in P[j] if z&m==z for x in solve(m^z)}
 return {tuple((b>>(4*v))&15 for v in range(n)) for b in solve((1<<len(E))-1)}
def cuts(D,E,b):
 n=len(b)
 for m in range(1,1<<n):
  lhs=max((D[i]+b[i] for i in range(n) if m>>i&1))
  rhs=sum(b[i] for i in range(n) if m>>i&1)+sum((m>>i^m>>j)&1 for i,j in E)
  if lhs>rhs:return False
 return True
def profiles(D):return product(*(range(d%2,d+1,2) for d in D))
def verts(E,z):
 return {v for k,e in enumerate(E) if z>>k&1 for v in e}
def cactus(D,E,C,b):
 return all(sum(D[v]>=3 or b[v]>0 for v in verts(E,z))>=2 for z in C)
def theta(n,E,D):
 poles=[i for i,d in enumerate(D) if d>=3];A=adj(n,E)
 if len(poles)!=2 or D[poles[0]]!=D[poles[1]] or any(d not in (0,2) and i not in poles for i,d in enumerate(D)):return
 s,t=poles;L=[];total=0
 for v,k in A[s]:
  p=s;W=[]
  while v not in (s,t):
   assert len(A[v])==2
   W.append(v); (j,_),=filter(lambda u:u[0]!=p,A[v]);p,v=v,j
  if v!=t:return
  L.append(W);total+=len(W)+1
 if total==len(E):return s,t,L
def theta_ok(T,b):
 s,t,L=T;h=sum(any(b[v] for v in W) for W in L)
 return 2*h+min(b[s],b[t])>=len(L)
def blocks(E,C):
 L=[1<<k for k in range(len(E))]
 for M in C:
  R=[]
  for x in L:
   if M&x:M|=x
   else:R.append(x)
  L=R+[M]
 return [tuple(e for k,e in enumerate(E) if M>>k&1) for M in L]
def transfer(n,E,B):
 Dk=[tuple(len(a) for a in adj(n,F)) for F in B]
 for bs in product(*(oracle(n,F) for F in B)):
  vals=[]
  for j in range(n):
   z=sum(x[j] for x in bs);m=max(x[j] for x in bs)
   vals.append(range(max(2*m-z,z%2),z+1,2))
  yield from product(*vals)
def check():
 counts=Counter();examples={}
 for row in sys.stdin:
  n,E=graph6(row.strip());E=tuple(E);D=[len(a) for a in adj(n,E)]
  _,C=pathdata(n,E);W=oracle(n,E);BC=blocks(E,C)
  ca=sum(x.bit_count() for x in C)==sum(bool(any(x>>i&1 for x in C)) for i in range(len(E)))
  T=theta(n,E,D)
  if ca or T:
   cnt=0
   for b in profiles(D):
    y=b in W; z=cuts(D,E,b)
    if ca:assert cactus(D,E,C,b)==y==z,(E,b,y,z)
    if T:assert theta_ok(T,b)==y==z,(E,b,y,z,T)
    cnt+=1
   if ca:counts['cactus_graphs']+=1;counts['cactus_profiles']+=cnt
   if T:counts['theta_graphs']+=1;counts['theta_profiles']+=cnt
  if len(BC)>1:
   assert set(transfer(n,E,BC))==W,(E,BC)
   counts['composite_graphs']+=1;counts['composite_realizable_profiles']+=len(W)
   if not ca and all(len(F)==1 or theta(n,F,[len(a) for a in adj(n,F)]) or all(d in (0,2) for d in [len(a) for a in adj(n,F)]) for F in BC):
    counts['mixed_cycle_theta_composites']+=1
    for b in profiles(D):
     if cuts(D,E,b)!=(b in W):counts['mixed_rooted_cut_false_positive']+=1;examples.setdefault('mixed',(E,b))
     counts['mixed_profiles']+=1
  counts['graphs']+=1;pathdata.cache_clear()
 print(dict(counts));print(examples)
if __name__=='__main__':check()
