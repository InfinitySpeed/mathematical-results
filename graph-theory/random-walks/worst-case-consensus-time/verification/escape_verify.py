#!/usr/bin/env python3
"""Exact independent checks of reservoir escape and two-particle lower bounds."""
from verify import F, graph, solve, bfs, arrows
from itertools import combinations
from math import isqrt

def matrix(A,q):
    n=len(A)
    return [[(1-sum(q[x,z] for z in A[x])) if x==y else q.get((x,y),F(0)) for y in range(n)] for x in range(n)]

def capacity(A,q,mu,R,z):
    n=len(A)
    U=sorted(set(range(n))-R-{z})
    P=matrix(A,q)
    s=solve([[F(x==y)-P[x][y] for y in U] for x in U],[P[x][z] for x in U]) if U else []
    h={x:y for x,y in zip(U,s)}|{x:F(0) for x in R}|{z:F(1)}
    cap=sum(mu[x]*q[x,y]*h[y] for x in R for y in A[x] if y not in R)
    energy=sum(mu[x]*q[x,y]*(h[x]-h[y])**2 for x in range(n) for y in A[x] if x<y)
    assert cap==energy and cap>0
    return cap

def check(A,R,S,z,case):
    n=len(A);d=list(map(len,A))
    if case!='mid':
        q={(x,y):w for x,y,w in arrows(A,case=='pull')}
        mu=[F(x) if case=='pull' else F(1,x) for x in d]
    else:
        assert all(isqrt(x)**2==x for x in d)
        q={(x,y):F(1,n*isqrt(d[x])*isqrt(d[y])) for x in range(n) for y in A[x]}
        mu=[F(1)]*n
    assert all(mu[x]*r==mu[y]*q[y,x] for (x,y),r in q.items())
    P=matrix(A,q)
    assert all(sum(r)==1 and min(r)>=0 for r in P)
    assert sum(q.values())<=1
    assert not set(bfs(A,min(R),z)[0])&S
    constants=[]
    for I in [R,S]:
        cap=capacity(A,q,mu,I,z);m=sum(mu[x] for x in I)
        constants.append(m/cap)
        v=[mu[x]/m if x in I else F(0) for x in range(n)]
        for t in range(1,21):
            v=[sum(v[x]*P[x][y] for x in range(n)) if y!=z else F(0) for y in range(n)]
            assert 1-sum(v)<=t*cap/m
    # Independent first-step solve of two ancestral walkers killed on the meeting diagonal.
    ab=list(combinations(range(n),2));index={p:i for i,p in enumerate(ab)}
    M=[]
    for x,y in ab:
        row=[F(0)]*len(ab)
        row[index[x,y]]=sum(q[x,w] for w in A[x])+sum(q[y,w] for w in A[y])
        for a,b in [(x,y),(y,x)]:
            for w in A[a]:
                if w!=b:row[index[tuple(sorted((b,w)))]]-=q[a,w]
        M.append(row)
    meet=solve(M,[1]*len(ab))
    mean=sum(mu[x]*mu[y]*meet[index[tuple(sorted((x,y)))]] for x in R for y in S)
    mean/=sum(mu[x] for x in R)*sum(mu[y] for y in S)
    assert mean>=min(constants)/8
    return mean

if __name__=='__main__':
    tested=0
    for n in range(4,12):
        e=list(zip(range(n-1),range(1,n)))
        z=n//2;R={0,1};S={n-1} if n<6 else {n-2,n-1}
        for c in ['push','pull']:check(graph(n,e),R,S,z,c);tested+=1
    for n in range(7,12):
        # two triangles at the ends of a serial corridor
        e=[(0,1),(1,2),(0,2),(n-3,n-2),(n-3,n-1),(n-2,n-1)]
        e+=list(zip(range(2,n-3),range(3,n-2)))
        for c in ['push','pull']:check(graph(n,e),{0,1,2},{n-3,n-2,n-1},n//2,c);tested+=1
    e=[(0,i) for i in range(1,5)]
    check(graph(5,e),{1,2},{3,4},0,'mid');tested+=1
    print(tested,'exact killed two-walker systems and',40*tested,'reservoir escape checks')
