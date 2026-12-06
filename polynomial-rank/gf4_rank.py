from itertools import combinations, product
from collections import Counter
def atom(fs):
    return sum(1<<z for z in range(1<<len(fs)) if all(f & (1<<((z>>j)&1)) for j,f in enumerate(fs)))
def trace_tensor(n):
    return sum(1<<z for z in range(1<<n) if z.bit_count()%3!=0)
A=[atom(p) for p in product((1,2,3),repeat=4)]
target=trace_tensor(4); frontier={0}; seen={0}; layer=0
while target not in frontier:
    assert frontier
    frontier={x^a for x in frontier for a in A}-seen; layer+=1; seen.update(frontier)
assert layer==6
print('Three inputs exact rank',layer)
N=14; mask=(1<<N)-1
four=[sum(1<<i for i in v) for v in combinations(range(N),4)]
five=[sum(1<<i for i in v) for v in combinations(range(N),5)]
def proj(w):
    return tuple(sum(1<<i for i,j in enumerate(w) if j==v) for v in range(3))
first=proj([0]*4+[1]*5+[2]*5); second=proj([0,0,1,2,0,1,1,2,2,0,1,1,2,2])
A6={p:atom(p) for p in product((1,2,3),repeat=6)}
orbit={sum(1<<z for z in range(64) if (g+z.bit_count()+(z&t).bit_count())%3) for g in range(3) for t in range(64)}
assert len(orbit)==96
count=Counter()
def rl(x,i):
    return next(j for j in range(3) if (x[j]>>i)&1)
def dfs(C):
    count[len(C)]+=1
    if len(C)==6:
        bits=0
        for i in range(N):bits ^= A6[tuple(1+rl(x,i) for x in C)]
        assert bits not in orbit
        return
    prev=[tuple(rl(x,i) for x in C) for i in range(N)]
    groups=tuple((u,v) for u in range(N) for v in range(u+1,N) if prev[u]==prev[v])
    for a in four:
        if any((a&u).bit_count()!=2 or (a&v).bit_count()!=1 for u,v,w in C):continue
        for b in five:
            if a&b:continue
            if any((b&u).bit_count()!=1 or (b&v).bit_count()!=2 for u,v,w in C):continue
            X=(a,b,mask^a^b)
            if any(rl(X,u)>rl(X,v) for u,v in groups):continue
            dfs(C+(X,))
dfs((first,second))
assert dict(count)=={2:1,3:31,4:152,5:96,6:192}
print('All rank-14 normalized arrays enumerated:',dict(count))
r15=[2726,3045,3943,2939,2539,1405,3575,3450,3769,1433,2030,1750,3677,2974,1695]
tt=0
for v in r15:tt ^= A6[tuple((v>>(2*i))&3 for i in range(6))]
assert tt==trace_tensor(6)
print('Five-input rank exactly 15; verified rank-15 witness')
