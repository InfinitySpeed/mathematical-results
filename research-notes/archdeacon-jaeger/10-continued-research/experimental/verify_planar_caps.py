"""Standard-library independent checks of the local caps and arbitrary root replay."""
from itertools import permutations
import random,json
PALETTE=range(5)
ROOTS=tuple(permutations(PALETTE,2))
NEG=lambda r:r[::-1]
def wf(F):
    d={}
    for i,f in enumerate(F):
        for a,b in zip(f,f[1:]+f[:1]):
            e=tuple(sorted((a,b)))
            d.setdefault(e,[]).append((i,(a,b)==e))
    assert all(len(v)<=2 and (len(v)==1 or v[0][1]!=v[1][1]) for v in d.values())
    return d
def caps():
    yield 'k3',[(0,1,2)],3
    yield 'k4',[(0,1,2),(0,2,3)],4
    yield 'k5 free',[(0,1,2),(0,2,3),(0,3,4)],5
    yield 'k5 hub',[(j,(j+1)%5,5) for j in range(5)],5
    yield 'k6 free',[(0,i,i+1) for i in range(1,5)],6
    yield 'k6 hub',[(j,j+1,6) for j in range(4)]+[(4,5,6),(5,0,6)],6
    yield 'k6 pair',[(i,(i+1)%6,6 if i<3 else 7) for i in range(6)]+[(3,7,6),(0,6,7)],6
    yield 'k6 triangle',[(i,(i+1)%6,6+i//2) for i in range(6)]+[(2,7,6),(4,8,7),(0,6,8),(6,7,8)],6
def normalized_flows(F):
    d=wf(F)
    ee=list(d)
    f2e=[[(tuple(sorted((a,b))),a<b) for a,b in zip(f,f[1:]+f[:1])] for f in F]
    assert all(len(t)==3 for t in f2e)
    # First face is a directed triangle of roots. Fix its three colors and both orientations.
    vals={}
    def rec(done):
        if len(done)==len(F):
            yield dict(vals);return
        i=max((i for i in range(len(F)) if i not in done),key=lambda j:sum(e in vals for e,_ in f2e[j]))
        dom=permutations(PALETTE,3) if done else [(0,1,2)]
        for a,b,c in dom:
          for flip in (0,1):
            rr=((a,b),(b,c),(c,a))
            if flip:rr=tuple(NEG(t) for t in rr)
            ee=[(e,t if plus else NEG(t)) for (e,plus),t in zip(f2e[i],rr)]
            if any(e in vals and vals[e]!=t for e,t in ee):continue
            add=[(e,t) for e,t in ee if e not in vals]
            vals.update(add)
            yield from rec(done|{i})
            for e,_ in add: del vals[e]
    yield from rec(set())
def color(triangle,z):
  for flip in (0,1):
    for p in permutations(PALETTE,3):
        m=dict(zip(triangle,p))
        if all(z[tuple(sorted(e))]==((m[min(e)],m[max(e)]) if not flip else (m[max(e)],m[min(e)])) for e in zip(triangle,triangle[1:]+triangle[:1])):
            return m,flip
  raise AssertionError((triangle,z))
def boundary(d):
    return {e for e,h in d.items() if len(h)==1}
def independent(F,g):
    d=wf(F)
    assert set(d)==set(g) and all(t in ROOTS for t in g.values())
    for i,(a,b,c) in enumerate(F):
        ways=[(g[tuple(sorted((p,q)))] if p<q else NEG(g[tuple(sorted((p,q)))])) for p,q in [(a,b),(b,c),(c,a)]]
        for j in PALETTE: assert sum((u==j)-(v==j) for u,v in ways)==0
def replay(F,g,seed,steps):
    import collections
    rng=random.Random(seed)
    children=list(range(len(F)))
    groups=[[tri] for tri in F]
    nextv=1+max(max(t) for t in F)
    for it in range(steps):
        group=groups[rng.choice(children)]
        j=rng.randrange(len(group))
        a,b,c=group.pop(j)
        group.extend([(a,b,nextv),(b,c,nextv),(c,a,nextv)])
        nextv+=1
    merged={}
    for j in range(len(F)):
        group=groups[j][:]
        c,flip=color(F[j],g)
        m={}
        vertices=sorted({u for f in group for u in f}-set(F[j]),reverse=True)
        for u in vertices:
            ix=[i for i,t in enumerate(group) if u in t]
            assert len(ix)==3
            cc={}
            for i in ix:
                t=group[i];q=t.index(u)
                cc[t[(q+1)%3]]=t[(q+2)%3]
            a=next(iter(cc));b=cc[a];c1=cc[b]
            assert cc[c1]==a
            for i in reversed(ix):group.pop(i)
            group.append((a,b,c1));m[u]=(a,b,c1)
        assert len(group)==1 and set(group[0])==set(F[j])
        for u,t in sorted(m.items()):
            c[u]=next(v for v in PALETTE if v not in {c[a] for a in t})
        for f in groups[j]:
            for a,b in zip(f,f[1:]+f[:1]):
                e=tuple(sorted((a,b)));r=(c[e[0]],c[e[1]])
                if flip:r=NEG(r)
                assert merged.setdefault(e,r)==r
    FF=sum(groups,[])
    independent(FF,merged)
    assert all(merged[e]==g[e] for e in g)
    return len(FF)
def main():
  for n,F,k in caps():
    d=wf(F);assert len(boundary(d))==k
    count=0;bad=0;last=0
    for i,g in enumerate(normalized_flows(F)):
        independent(F,g);count+=1
        # A non-facial root flow proves that treating all cap flows as one global potential is invalid.
        pot={}
        for (u,v),(x,y) in g.items():
            for a,b in [(u,x),(v,y)]:
                if pot.setdefault(a,b)!=b:bad+=1;break
            else:continue
            break
        if i<120:last=replay(F,g,i,31)
    print(n,len(F),'normalized',count,'non-facial',bad,'expanded vertices',last,flush=True)
if __name__=='__main__':main()
