"""Audit the two-loss compression on exact labelled graph controls."""
import itertools as I
from collections import Counter
from controls import G6,unpack,adj,find
def supports(A):
 def rec(cand,S):
  if S:yield S
  while cand:
   q=cand&-cand;cand^=q
   yield from rec(cand&~A[q.bit_length()-1],S|q)
 return rec((1<<len(A))-1,0)
def compress(A,S):
 V=[v for v in range(len(A)) if S>>v&1]
 ix={u:i for i,u in enumerate(V)}
 E=[];centers={};lost=0
 for u,a in enumerate(A):
  T=[v for v in V if a>>v&1]
  assert not (T and S>>u&1)
  if len(T)>3:return None
  if len(T)%2:lost+=1;T.pop()
  if len(T)==2:
   e=tuple(ix[v] for v in T); assert e not in centers
   E.append(e);centers[e]=u
 if lost>2:return None
 B=adj(len(V),E)
 assert len(V)>=4 and sum(max(0,3-b.bit_count()) for b in B)<=2
 return V,B,centers,lost
def review(name,A):
 assert min(a.bit_count() for a in A)>=3 and not find(A,4)
 CNT=Counter(); hits=0
 for S in supports(A):
  CNT["sets"]+=1
  T=compress(A,S)
  if T is None:continue
  V,B,C,lost=T;CNT[f"loss{lost}"]+=1
  q=find(B,4) or find(B,8)
  assert q
  lift=[]
  for u,v in zip(q,q[1:]+q[:1]):
   lift.extend([V[u],C[tuple(sorted((u,v)))]])
  assert len(set(lift))==len(lift) and all(A[u]>>v&1 for u,v in zip(lift,lift[1:]+lift[:1]))
  CNT[f"lift{len(lift)}"]+=1
 return name,dict(CNT)
def main():
 Gs=[(f"Markstrom{i+1}",adj(24,unpack(g))) for i,g in enumerate(G6)]
 for m,k in [(5,2),(10,2),(10,3)]:
  R=[(i,(i+1)%m) for i in range(m)]+[(m+i,m+(i+k)%m) for i in range(m)]+[(i,m+i) for i in range(m)];Gs.append((f"GP({m},{k})",adj(2*m,R)))
 Gs.append(("Heawood",adj(14,[(i,7+(i+d)%7) for i in range(7) for d in (0,1,3)])))
 for k,A in Gs:print(*review(k,A),flush=True)
if __name__=="__main__":main()
