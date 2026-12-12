"""Generate normalized two-fibre labels for the cyclic obstruction."""
import numpy as np
import sys
from itertools import product
def seeds(offsets):
    goal=[2]*12
    for j in offsets:goal[j]-=1
    def rec(a,left,q,edges):
        if not left:
            yield np.array([[int((i-k)%12 in (0,x)) for i in range(12)]+[int((i-k)%12 in (y,(y+b)%12)) for i in range(12)] for x,y,b in edges for k in range(12)])
            return
        for b in sorted(left):
            for y in range(12):
                g=q.copy()
                for z in (y,y+b,y-a,y+b-a):g[z%12]-=1
                if min(g)>=0:
                    yield from rec(a+1,left-{b},g,edges+[(a,y,b)])
    yield from rec(1,set(range(1,6)),goal,[])

def align(t):
    for bits in product(range(2),repeat=12):
        e=[None]*12
        for i in range(6):
            e[i+6*bits[i]]=i+6*bits[6+i]
            e[i+6*(1-bits[i])]=(i+t)%6+6*(1-bits[6+(i+t)%6])
        yield e
def representatives(offsets):
    # Affine relabelings preserving the offset multiset, optionally exchanging sides.
    seen=set()
    for A in seeds(offsets):
        key=lambda a:tuple(sorted(a @ (1<<np.arange(24))))
        if key(A) in seen:continue
        for swap in (False,True):
            for u in (1,5,7,11):
                for v in range(12):
                    if sorted(((1-2*swap)*u*t+v)%12 for t in offsets)!=sorted(offsets):continue
                    cols=[12*(j^swap)+(u*i+j*v)%12 for j in range(2) for i in range(12)]
                    R=np.empty_like(A)
                    R[:,cols]=A
                    seen.add(key(R))
        yield A

def rotations(perms):
    seen=set()
    for p in perms:
        if tuple(p) in seen:continue
        for k in range(12):
            seen.add(tuple((p[(i-k)%12]+k)%12 for i in range(12)))
        yield list(range(12))+[12+i for i in p]

def instances(case):
    if case=='baseline':
        for t in (0,4):
            yield from seeds((0,6,6,t))
    elif case=='paired':
        perms=tuple(rotations([(i+6*bits[i%6])%12 for i in range(12)] for bits in product(range(2),repeat=6)))
        for A in representatives((0,6,6,0)):
            for cols in perms:yield A[:,cols]
    elif case=='split':
        perms=tuple(rotations(align(2)))
        for A in representatives((0,6,2,8)):
            for cols in perms:yield A[:,cols]
    else: raise ValueError(case)

if __name__=='__main__':
    if sys.argv[1]=='counts':
        print([sum(1 for _ in seeds((0,6,6,t))) for t in range(12)])
        print([sum(1 for _ in seeds((0,6,t,t+6))) for t in range(6)])
        sys.exit(0)
    weights=1<<np.arange(24)
    for xy in instances(sys.argv[1]):
        print(*map(int,xy@weights))

