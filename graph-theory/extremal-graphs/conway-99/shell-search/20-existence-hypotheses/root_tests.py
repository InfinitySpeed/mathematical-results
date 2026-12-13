from itertools import combinations
from collections import Counter
import numpy as np
from sympy import Matrix
from controls_graph import rook,golay_graph
def blocks(A):
 for o in range(len(A)):
  N=set(np.flatnonzero(A[o]));R=sorted(set(range(len(A)))-N-{o})
  S=[sorted(set(np.flatnonzero(A[v]))&N)for v in R]
  near=sorted(N)
  pp={x:(x,next(y for y in near if A[x,y]))for x in near}
  match=sorted({tuple(sorted(x))for x in pp.values()})
  axis={x:i for i,t in enumerate(match) for x in t}
  yield o,near,R,S,match,axis
def controls(A):
 from math import comb
 n=len(A);k=int(A[0].sum());F=tri=diag=rep=0
 assert np.array_equal(A@A,(k-2)*np.eye(n,dtype=np.int16)-A+2)
 for o,N,R,S,axes,axis in blocks(A):
  assert len(R)==4*comb(len(axes),2) and len({tuple(s)for s in S})==len(R)
  K=A[np.ix_(R,R)]
  by={x:{i for i,t in enumerate(S) if x in t}for x in N}
  cs=[]
  for u,v in axes:
   inds=by[u]|by[v]
   rem=inds.copy()
   for i in inds:
    friends=set(np.flatnonzero(K[i]))&inds
    assert len(friends)==2 and len(friends&by[u])==1 and len(friends&by[v])==1
   while rem:
    i=rem.pop();q=[i];l=1
    while q:
     i=q.pop()
     for j in np.flatnonzero(K[i]):
      if j in rem:rem.remove(j);q.append(j);l+=1
    assert l%4==0
   F+=1
  for i,j in zip(*np.where(np.triu(K,1))):
   if {axis[x]for x in S[i]}=={axis[x]for x in S[j]}and not(set(S[i])&set(S[j])):
    w=[x for x in np.flatnonzero(K[i]&K[j])]
    assert len(w)==1 and not ({axis[x]for x in S[w[0]]}&{axis[x]for x in S[i]})
    diag+=1
  part=Counter(); O=0;side=0
  for u,v in axes:
   O+=int(K[np.ix_(sorted(by[u]),sorted(by[v]))].sum())
  for i,j in zip(*np.where(np.triu(K,1))):
   z=set(S[i])&set(S[j])
   p={axis[x]for x in S[i]} & {axis[x]for x in S[j]}
   side+=bool(z and len(p)==2)
   for w in np.flatnonzero(K[i]&K[j]):
    if w<=j:continue
    U={i,j,w}
    assert len(set.union(*(set(S[t])for t in U)))==6
    ha=Counter(axis[x] for t in U for x in S[t])
    assert max(ha.values())<=2
    part[sum(a==2 for a in ha.values())]+=1
    neighbors=set.union(*(set(np.flatnonzero(K[t]))for t in U))-U
    assert len(neighbors)==3*(k-4)
    for x in N:
     hits=sum(x in S[y] for y in neighbors)
     assert hits==6-ha[axis[x]]-2*sum(x in S[t]for t in U)
  assert sum(i*f for i,f in part.items())==O-side
  tri+=sum(part.values());rep+=sum(i*f for i,f in part.items())
 print('controls',n,'axis factors',F,'remote triangles',tri,'axis repeats',rep,'body diagonals',diag,flush=True)
def exact_schur():
 E=[(i,j)for i,j in combinations(range(14),2)if i//2!=j//2]
 A=np.zeros((15,15),dtype=np.int64)
 for j in range(1,15): A[0,j]=A[j,0]=1;A[j,1+((j-1)^1)]=1
 Y=np.zeros((15,len(E)),dtype=np.int64)
 for i,(u,v)in enumerate(E):Y[[u+1,v+1],i]=1
 out=[]
 for diag,s,f in [(27,-9,1),(44,11,-2)]:
  P=diag*np.eye(15,dtype=np.int64)+s*A+f
  _,basis=Matrix(P).rref()
  M=Matrix(P[np.ix_(basis,basis)]);L,U=M.LDLdecomposition(hermitian=False)
  assert all(U[z,z]>0 for z in range(len(basis)))
  Z=Matrix((s*Y+f)[list(basis)]); inverse=M.inv()
  G=Z.T*inverse*Z
  assert Matrix(P[:,list(basis)])*inverse*Z==Matrix(s*Y+f)
  d=diag+f
  # Candidate triangle all three remote edges specified.
  R=Matrix(np.full((len(E),len(E)),s+f,dtype=np.int64))-G
  for i in range(len(E)):R[i,i]+=d-s-f
  out.append(R)
 stats=Counter();passed=Counter()
 # Classify by axis counts. Compute exact integer 3x3 minors once per Schur shape.
 seen={}
 for i,j,k in combinations(range(len(E)),3):
  u=E[i]+E[j]+E[k]
  if len(set(u))!=6:continue
  t=6-len(set(a//2 for a in u));stats[t]+=1
  rs=tuple(tuple(r[a,b]for a,b in [(i,i),(j,j),(k,k),(i,j),(i,k),(j,k)]) for r in out)
  if rs not in seen:
   checks=[]
   for a,b,c,x,y,z in rs:
    checks.append(min(a,b,c)>=0 and min(a*b-x*x,a*c-y*y,b*c-z*z)>=0 and a*b*c+2*x*y*z-a*z*z-b*y*y-c*x*x>=0)
   seen[rs]=all(checks)
  passed[t]+=seen[rs]
 print('exact root triangle Schur',dict(stats),dict(passed),'distinct Schur profiles',len(seen),flush=True)
if __name__=='__main__':
 exact_schur();controls(rook());controls(golay_graph())
