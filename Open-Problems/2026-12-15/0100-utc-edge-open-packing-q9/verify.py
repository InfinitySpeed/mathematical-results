"""Reproduce the exact integer upper-bound ledger and the 224 lower control."""
from itertools import combinations
from collections import Counter

def hood(x,d=8):
    return {x,*(x^(1<<j) for j in range(d))}

def harper(d=8):
    N=set();ans=[0]
    for k in range(d+1):
        for S in combinations(range(d),k):
            x=sum(1<<j for j in S);N.update(hood(x,d))
            ans.append(len(N))
    return ans

def profiles(major,minor):
    # b: nonunique positions; d: even multiplicity among them; c: centers.
    for b in range(257-major):
        m=max(m for m in range(1,10) if m*(m-1)//2+1<=b) if b else 1
        for d in range(b+1):
            for c in range(b+1):
                if c+d<62 or 9*c<256-b or c<256-9*d:continue
                delta=9*d-256+c
                k=max(1,9-(256-major-d))
                k+=k%2==0
                debt=minor*(k-1)
                if delta<debt:continue
                if 9*c>256-b+delta-debt+m*(b-d):continue
                yield b,d,c

def check_harper():
    H=harper()
    # Independent weight-then-binary order, reversing coordinate labels
    # and complementing to reproduce the same families.
    J=sorted(range(256),key=lambda x:(x.bit_count(),-int(f"{x:08b}"[::-1],2)))
    N=set();other=[0]
    for x in J:N.update(hood(x));other.append(len(N))
    assert H==other
    return H

def lower():
    labels=[1,2,3,4,5,6,7,0]
    def sigma(x):
        s=0
        for i,v in enumerate(labels):
            if x>>i&1:s^=v
        return s
    def vert(v,p):
        return v|(((p^v.bit_count())&1)<<8)
    C={x for x in range(256) if sigma(x)==0};edges=[]
    for y in range(256):
        s=C.intersection(hood(y))
        if len(s)==1:edges.append((vert(next(iter(s)),0),vert(y,1)))
    assert len(edges)==224
    for i,(a,b) in enumerate(edges):
        assert (a^b).bit_count()==1
        for c,d in edges[:i]:
            chosen={frozenset((a,b)),frozenset((c,d))}
            assert all((u^v).bit_count()!=1 or frozenset((u,v)) in chosen for u in (a,b) for v in (c,d))
    return len(edges)

if __name__=="__main__":
    H=check_harper()
    for total in (229,228):
        P={}
        for a in range(total//2+1):
            l=total-a
            if l>225 or H[a]+l>256:continue
            R=list(profiles(l,a))
            if R:P[a]=R
        print(total,P)
        assert P==({} if total==229 else {6:[(34,34,28)],9:list(profiles(219,9))})
    assert H[6]==34 and H[9]==37
    print("minimum closed-neighborhood sizes",H[:11])
    print("literal 9-cube edge-open packing control",lower())
