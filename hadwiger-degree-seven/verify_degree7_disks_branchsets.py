from itertools import combinations as C, combinations_with_replacement as CR
from functools import lru_cache

def hask6(edges,n):
    V=tuple(i for i in range(n) if i!=2)
    A=[0]*len(V); ix={x:i for i,x in enumerate(V)}
    for x,y in edges:
        if x!=2 and y!=2:
            i,j=ix[x],ix[y]; A[i]|=1<<j; A[j]|=1<<i
    N=1<<len(V); nbr=[0]*N;good=[False]*N
    for s in range(1,N):
        lb=s&-s
        nbr[s]=nbr[s^lb]|A[lb.bit_length()-1]
        reach=lb
        while reach!=s:
            new=s & (reach|nbr[reach])
            if new==reach:break
            reach=new
        good[s]=reach==s
    def search(s,need,prior):
        if need==1:
            if good[s] and all(s&m for m in prior):return (s,)
            return None
        lb=s&-s
        avail=s^lb
        cur=avail
        while True:
            B=lb|cur
            if (s^B).bit_count()>=need-1 and good[B] and all(B&m for m in prior):
                ans=search(s^B,need-1,prior+(nbr[B],))
                if ans:return (B,)+ans
            if cur==0:break
            cur=(cur-1)&avail
        return None
    parts=search(N-1,6,())
    if not parts:return False
    assert all(good[s] and all(t&nbr[s] for t in parts if t!=s) for s in parts)
    return True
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
