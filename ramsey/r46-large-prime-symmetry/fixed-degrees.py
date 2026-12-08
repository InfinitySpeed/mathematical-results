"""Append clauses forced by elementary Ramsey degree bounds at fixed vertices."""
from itertools import product,combinations
import sys
n,p,k=map(int,sys.argv[1:4])
def orbit(u,t):
    return u//p*p+(u+t)%p if u<p*k else u
pair=lambda u,v: (min(u,v),max(u,v))
rep={(u,v):min(pair(orbit(u,t),orbit(v,t)) for t in range(p))
     for u,v in combinations(range(n),2)}
repids={r:i+1 for i,r in enumerate(sorted(set(rep.values())))}
edge=lambda u,v: repids[rep[pair(u,v)]]
cs=[]
for u in range(p*k,n):
    vs=[edge(u,i*p) for i in range(k)]
    fixed=[edge(u,v) for v in range(p*k,n) if u!=v]
    for m in product([0,1],repeat=k):
        d=p*sum(m)
        forb=[-v if b else v for b,v in zip(m,vs)]
        if d>17 or d+len(fixed)<n-25:
            cs.append(forb)
            continue
        if d+len(fixed)>17:
            for t in combinations(fixed,18-d):
                cs.append(forb+[-v for v in t])
        if d<n-25:
            for t in combinations(fixed,len(fixed)-(n-25-d)+1):
                cs.append(forb+list(t))
head=sys.stdin.readline().split()
head[3]=str(int(head[3])+len(cs))
print(*head)
for row in sys.stdin:
    sys.stdout.write(row)
for c in cs:
    print(*c,0)
