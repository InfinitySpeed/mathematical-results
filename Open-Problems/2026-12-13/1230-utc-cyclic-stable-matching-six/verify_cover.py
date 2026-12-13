import json,itertools,sys
D=json.load(open("certificates.json"))
P=list(itertools.permutations(range(6)))
K={(i,j):sum(1<<d for d,p in enumerate(P) if p.index(i)<p.index(j)) for i in range(6) for j in range(6)}
ALL=(1<<720)-1
def profile(data,i):
    deleted=(i//49,i//7%7,i%7)
    z=[]
    for s in range(3):
        a,b=deleted[s],deleted[(s+1)%3]
        for j in range(7):
            if a==j:continue
            R=[x-(x>b) for x in data[s*7+j] if x!=b]
            z.append(tuple(R.index(k) for k in range(6)))
    return z
def parts(i):
    p,q=P[i//720],P[i%720]
    return p+tuple(q[p.index(j)] for j in range(6))+tuple(q.index(j) for j in range(6))
def support(R,m,v):
    # Compute independently from comparisons on explicit triples, not from old blocking triples.
    mr=tuple(row[p] for row,p in zip(R,m))
    must=0
    for a in range(6):
        for b in range(6):
            if b==m[a]:continue
            for c in range(6):
                if c==m[6+b] or a==m[12+c]:continue
                if v not in (a,6+b,12+c):
                    if R[a][b]<mr[a] and R[6+b][c]<mr[6+b] and R[12+c][a]<mr[12+c]:return 0
                elif v==a:
                    if R[6+b][c]<mr[6+b] and R[12+c][a]<mr[12+c]:must|=1<<b
                elif v==6+b:
                    if R[a][b]<mr[a] and R[12+c][a]<mr[12+c]:must|=1<<c
                elif R[a][b]<mr[a] and R[6+b][c]<mr[6+b]:must|=1<<a
    out=ALL
    for j in range(6):
        if must>>j&1:out&=K[m[v],j]
    return out
data=D[sys.argv[1]]["lists"]
seen=set()
cache={};nw=0
for line in sys.stdin:
    if not line.startswith("W "):continue
    _,i,v,*mid=line.split()
    i,v=int(i),int(v)
    assert (i,v) not in seen and 0<=i<343 and 0<=v<18
    seen.add((i,v))
    if i not in cache:cache={i:profile(data,i)}
    R=cache[i]
    union=0
    for j in map(int,mid):
        assert 0<=j<518400
        union|=support(R,parts(j),v);nw+=1
    assert union==ALL,(i,v,union.bit_count())
assert len(seen)==343*18
print(sys.argv[1],len(seen),"certified deletion/agent families;",nw,"positive matching certificates")
