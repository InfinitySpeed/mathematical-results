"""Normalize internal orbit 0 and two cross links; justified by known R(4,3)."""
import itertools,sys
n,p,k=39,13,3
def perm(v,d):return v//p*p+(v+d)%p
def pair(a,b):return tuple(sorted((a,b)))
rep={(a,b):min(pair(perm(a,d),perm(b,d)) for d in range(p))
     for a,b in itertools.combinations(range(n),2)}
repids={r:i+1 for i,r in enumerate(sorted(set(rep.values())))}
edge=lambda a,b:repids[rep[pair(a,b)]]
units=[edge(0,1),edge(0,13),edge(0,26)]
h=sys.stdin.readline().split()
h[3]=str(int(h[3])+len(units))
print(*h)
for row in sys.stdin:sys.stdout.write(row)
for v in units:print(v,0)
