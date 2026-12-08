"""Independently verify every variable/constraint in n=39,p=13,k=3 proof."""
import gzip,itertools,sys
from collections import Counter,defaultdict
n,p,k=39,13,3
pairs=list(itertools.combinations(range(n),2))
def cyc(x,d): return 13*(x//13)+(x+d)%13
rep = {uv: min(tuple(sorted((cyc(uv[0],d),cyc(uv[1],d)))) for d in range(p))
       for uv in pairs}
ids={e:i+1 for i,e in enumerate(sorted(set(rep.values())))}
edge={uv:ids[r] for uv,r in rep.items()}
base=set()
for k0,s in [(4,-1),(6,+1)]:
    for block in itertools.combinations(range(n),k0):
        base.add(tuple(sorted({s*edge[uv] for uv in itertools.combinations(block,2)})))
src=sys.argv[1]
with gzip.open(src,'rt') if src.endswith('.gz') else open(src) as f:
    _,_,nv,nc=next(f).split()
    nv,nc=int(nv),int(nc)
    a=[tuple(sorted(set(map(int,row.split()[:-1])))) for row in f]
assert nc==len(a) and base==set(a[:len(base)])
assert a[len(base):len(base)+3]==[(edge[uv],) for uv in [(0,1),(0,13),(0,26)]]
defs=defaultdict(list)
end=[]
for c in a[len(base)+3:]:
    assert len(c)>0
    if len(c)==1:end.append(c[0])
    else: defs[max(map(abs,c))].append(c)
q=len(ids)
test_end=[]
def threshold(weights,L,U):
    global q
    def check_definition(v,A,B):
        global q
        q+=1
        args={v,q}
        for z in [A,B]:
            if isinstance(z,int) and not isinstance(z,bool):args.add(z)
        args=sorted(args)
        clauses=defs.pop(q)
        assert all(abs(z) in args for c in clauses for z in c)
        for bits in itertools.product([False,True],repeat=len(args)):
            val=dict(zip(args,bits))
            value=lambda x: x if isinstance(x,bool) else val[x]
            matches=all(any(val[abs(z)]==(z>0) for z in c) for c in clauses)
            assert matches == (val[q]==(value(A) or (val[v] and value(B))))
        return q
    thresholds={0:True}
    max_seen=0
    for v,w in sorted(weights.items()):
        max_seen+=w
        old=thresholds
        thresholds={0:True}
        for t in range(1,min(max_seen,U+1)+1):
            thresholds[t]=check_definition(v,old.get(t,False),old.get(max(t-w,0),False))
    if L: test_end.append(thresholds[L])
    test_end.append(-thresholds[U+1])
for u in [0,13,26]:
    threshold(Counter(edge[tuple(sorted((u,v)))] for v in range(n) if v!=u),14,17)
assert all(m==13 for m in Counter(edge.values()).values())
if 'NoCap' not in src: threshold({v:1 for v in ids.values()},0,24)
assert q==nv and not defs and Counter(end)==Counter(test_end)
print('Independent enumerated 4/6 constraints, three relabeling units, all weighted degree gates, and all degree/size units verified')
