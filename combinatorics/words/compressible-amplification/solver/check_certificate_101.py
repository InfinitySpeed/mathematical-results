"""Independent integer-only verification. This file does not import compression.py."""
import itertools,json
with open('certificate_101.json') as f:w=json.load(f)
n,r=w['n'],w['r'];boxes=w['boxes'];C=w['mutually_incompatible']
P={(n,0,0),(0,n,0)}
for t in range(1,n//2+1):
    for a in range(n-2*t+1):P.add((a,n-2*t-a,2*t))
assert len(boxes)==len(C)==7
assert all(len(box)==3 and all(y-x<=r for x,y in box) for box in boxes)
assert all(any(all(x<=p[j]<=y for j,(x,y) in enumerate(box)) for box in boxes) for p in P)
assert all(tuple(c) in P for c in C)
assert all(max(abs(x-y) for x,y in zip(a,b))>r for a,b in itertools.combinations(C,2))
print(f'Exact minimum {len(C)}; {len(P)} profiles covered and 21 incompatible pairs verified.')
