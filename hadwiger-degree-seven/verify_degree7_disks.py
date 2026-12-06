from itertools import combinations as C, combinations_with_replacement as CR
from functools import lru_cache

def hask6(edges,n):
    V=tuple(i for i in range(n) if i!=2)
    A=[0]*len(V); ix={x:i for i,x in enumerate(V)}
    for x,y in edges:
        if x!=2 and y!=2:
            i,j=ix[x],ix[y]; A[i]|=1<<j; A[j]|=1<<i
    def cl(A,i,j):
        n=len(A)
        # contract j into i, compact the j-th coordinate out
        low=(1<<j)-1
        Y=A[i]|A[j]
        B=[]
        for k,r in enumerate(A):
            if k==j: continue
            if k==i: r=Y &~(1<<i)
            elif r>>j&1:r|=1<<i
            B.append((r&low)|((r>>1)&~low))
        return tuple(B)
    @lru_cache(None)
    def f(A):
        n=len(A)
        if all(r.bit_count()==n-1 for r in A):return True
        if n==6:return False
        if sum(r.bit_count() for r in A)<30:return False
        for i,j in C(range(n),2):
            if A[i]>>j&1 and f(cl(A,i,j)):return True
        # deleting one vertex in graph order, preserving isolated vertices
        for j in range(n):
            low=(1<<j)-1
            if f(tuple((r&low)|((r>>1)&~low) for i,r in enumerate(A) if i!=j)):return True
        return False
    return f(tuple(A))
P=(5,6,7);Q=(8,9,10);S=tuple(range(2,11));Z=(6,7,9,10)
B=[(0,1),(2,3),(2,4)]+[(r,j) for r in (0,1) for j in (2,3,4)]+list(C(P,2))+list(C(Q,2))+[(i,j) for i,L in [(0,P),(1,Q),(2,P+Q)] for j in L]
def ext(i,miss):return [(i,j) for j in S if j not in miss]
try_types=0
for typ in (0,1):
    E=B+[(3,5),(4,6),(4,7)]+([(3,8),(4,9),(4,10)] if typ==0 else [(4,8),(3,9),(3,10)])
    for m in C(S,2):
        if not set(m)<=set(Z):
            assert hask6(E+ext(11,m),12),(typ,m)
            try_types+=1
    for A,D in CR(C(Z,2),2):
        allowed=set(A).isdisjoint(D) and len(set(A)&set(P))==1 and len(set(D)&set(P))==1
        if not allowed:
            assert hask6(E+ext(11,A)+ext(12,D),13),(typ,A,D)
            try_types+=1
    F=E+ext(11,(6,9))
    cases=[[(6,8),(6,10),(5,9),(7,9)]]+[[(6,9),(6,x),(y,9)] for x in (8,10) for y in (5,7)]
    for case in cases:
        assert hask6(F+case,12),(typ,case)
        try_types+=1
    F=E+ext(11,(7,10))+ext(12,(6,9))
    for i in P:
        for j in Q:
            assert hask6(F+[(i,j)],13),(typ,i,j)
            try_types+=1
print('verified',try_types)
