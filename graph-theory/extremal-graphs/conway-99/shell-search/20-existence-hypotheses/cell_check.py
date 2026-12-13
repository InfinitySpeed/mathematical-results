from itertools import combinations
from collections import Counter
ports=[(a,b)for a in (0,1)for b in (2,3)]
E=list(combinations(range(4),2)); H=Counter(); c=0
for mask in range(64):
 S=[e for i,e in enumerate(E)if mask>>i&1]
 N=[{v for u,v in S if u==i}|{u for u,v in S if v==i}for i in range(4)]
 # Both occupied axis factors supply at most one neighbor with each sign.
 if any(sum(ports[v][d]==s for v in N[i])>1
     for i in range(4) for d in (0,1)
     for s in ({0,1}if d==0 else {2,3})):continue
 assert all(len(N[i]&N[j])+len(set(ports[i])&set(ports[j])) <= 2-int((i,j)in S) for i,j in E)
 sides=sum(bool(set(ports[i])&set(ports[j]))for i,j in S)
 d=len(S)-sides;H[sides,d]+=1
 for i,j in S:
  if set(ports[i])&set(ports[j]):continue
  # Candidate third vertex may be in any of 21 cells, but each diagonal
  # endpoint has spent its opposite transition in both occupied axes.
  for u,v in combinations(range(14),2):
   if u//2==v//2 or (u,v) in (ports[i],ports[j]):continue
   p=[u,v]
   can=all(q not in {x^1 for x in ports[e]} for e in (i,j)for q in p)
   assert can==all(x>=4 for x in p)
   c+=1
print('allowed four-cell edge patterns',sum(H.values()),'histogram',sorted(H.items()),'diagonal third-position checks',c)
assert H=={(0,0):1,(1,0):4,(0,1):2,(2,0):6,(3,0):4,(4,0):1,(0,2):1}
# Degree/slot checks alone admit 3-side paths, so the global no-three-side
# grid axiom is a genuinely separate condition; do not claim a new proof of it.
