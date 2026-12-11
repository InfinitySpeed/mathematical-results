#!/usr/bin/env python3
"""Replay boundary-word, Helly, Heawood and flower-family certificates."""
from itertools import permutations, combinations, product
from collections import Counter
import sys

R={8**i-8**j for i,j in permutations(range(5), 2)}
rs=sorted(R)
label={8**i-8**j:(i,j) for i,j in permutations(range(5),2)}
def lift(P):
    return [z for z in R if all(z+p in R for p in P)]

def helly():
    D={a-b for a in R for b in R}-{0}
    assert len(D)==130
    possible={sum(1<<i for i,r in enumerate(rs) if r+p in R) for p in D}
    for witnesses in combinations(range(20),5):
        W=sum(1<<i for i in witnesses)
        individually=0
        for A in possible:
            j=W&~A
            if j and j&(j-1)==0: individually|=j
        assert individually!=W
    P=[8**i-1 for i in range(5)]
    assert not lift(P)
    assert all(lift([p-Q[0] for p in Q]) for Q in (P[:i]+P[i+1:] for i in range(5)))
    print("Helly: all 15,504 five-witness sets checked; threshold 5 is sharp")

def words(n):
    cnt=Counter()
    for initial in product(rs,repeat=n-1):
        last=-sum(initial)
        if last not in R: continue
        w=initial+(last,)
        P=[0]
        for x in initial: P.append(P[-1]+x)
        Z=lift(P)
        pure=any(any(len({label[z+p][t] for p in P})==1 for t in (0,1)) for z in Z)
        cnt["balanced"]+=1
        cnt["lift"]+=bool(Z)
        cnt["pure"]+=pure
        if all(w[i]+w[(i+1)%n] in R for i in range(n)):
            cnt["adjacent"]+=1
            cnt["adjacent_lift"]+=bool(Z)
    return dict(cnt)

def flower():
    for n in range(5,102,2):
        v=lambda i,t: 4*i+t
        E=[]; M=[]
        for i in range(n):
            for t in (1,2,3):
                E.append((v(i,0),v(i,t)))
                E.append((v(i,t),v((i+1)%n,5-t if i==n-1 and t!=1 else t)))
            M.append((v(i,0),v(i,1)))
            if i<n-1: 
                t=3 if i%2 else 2
                M.append((v(i,t),v(i+1,t)))
        M.append((v(0,3),v(n-1,2)))
        assert len({v for e in M for v in e})==4*n
        T={frozenset(e) for e in M}
        A=[[] for _ in range(4*n)]
        for a,b in E:
            if frozenset((a,b)) not in T: A[a].append(b); A[b].append(a)
        prev={}; nxt={}
        def go(a,b):
            u,w=a,b
            while True:
                assert u not in nxt
                nxt[u]=w; prev[w]=u
                u,w=w,next(x for x in A[w] if x!=u)
                if u==a: break
        go(v(0,1),v(n-1,1)); go(v(0,0),v(0,2))
        alpha=lambda i:2 if i==n-1 else i%2
        color={}
        for i in range(n):
            color[v(i,0)]=alpha((i+1)%n); color[v(i,1)]=alpha(i)
            color[v(i,2)]=alpha(i) if i%2 else 3
            color[v(i,3)]=3 if i%2 else alpha(i)
        assert all(color[a]!=color[prev[a]] for a in range(4*n))
        for a,b in M: assert color[a]==color[prev[b]] and color[b]==color[prev[a]]
    print("Explicit flower construction: J5 through J101 verified")

def heawood():
    E=[(i,7+(i+d)%7) for i in range(7) for d in (0,1,3)]
    A=[[] for _ in range(14)]
    f=[1,1,3,1,1,3,1,1,3,1,1,3,1,3,1,4,3,3,4,3,3]
    for (u,v),x in zip(E,f): A[u].append((v,x)); A[v].append((u,-x))
    assert all(sum(x for _,x in row)%5==0 for row in A)
    C=[[0,8,1,11,4,7],[0,8,5,12,4,7],[0,8,5,13,6,7],[0,10,2,12,4,7]]
    S=[(1,)+t for t in product((1,-1),repeat=13)]; counts=[]
    for c in C:
        row=[0]*14
        for i,v in enumerate(c):
            W=[w for w,_ in A[v]]
            j,k=W.index(c[i-1]),W.index(c[(i+1)%len(c)])
            row[v]=A[v][3-j-k][1]*(1 if (k-j)%3==1 else -1)
        S=[s for s in S if sum(a*b for a,b in zip(s,row))%5==0]; counts.append(len(S))
    assert counts==[1792,576,96,0]
    D=lambda C:Counter((u,c[(i+1)%len(c)]) for c in C for i,u in enumerate(c))
    faces2=[(0,7,6,9,1,11,3,10),(7,0,8,1,9,2,12,4),(8,0,10,2,9,6,13,3,11,4,12,5),(1,8,5,13,6,7,4,11),(2,10,3,13,5,12)]
    faces1=[(0,7,4,12,5,8),(7,0,10,2,9,6),(0,8,1,11,3,10),(1,8,5,13,6,9),(1,9,2,12,4,11),(2,10,3,13,5,12),(3,11,4,7,6,13)]
    actual=Counter(E+[(v,u) for u,v in E])
    assert D(faces2)==D(faces1)==actual
    # Ensure no parallel or missing adjacency in the torus dual.
    face={(u,c[(i+1)%len(c)]):j for j,c in enumerate(faces1) for i,u in enumerate(c)}
    assert len({frozenset((face[u,v],face[v,u])) for u,v in E})==21
    print("Heawood: arithmetic non-lift certificate and two face witnesses verified")

def flow_and_necklaces():
    cube=[[1,4,0,0,1,4,0,0],[2,0,0,3,1,0,0,4],[2,3,2,3,0,0,0,0],[0,3,2,0,0,4,1,0],[4,3,3,0,1,0,1,3]]
    moebius=[[3,2,0,0,0,4,1,0,0,0],[0,1,4,0,0,0,2,3,0,0],[1,0,0,0,3,2,0,0,0,4],[2,2,3,2,3,3,0,0,0,0],[3,2,3,3,0,0,0,0,2,2],[3,2,1,0,0,0,0,4,3,2]]
    def masks(rows):
        n=len(rows[0])
        return [b for b in range(1<<(n-1)) if all(sum(x*(-1 if i and (b>>(i-1))&1 else 1) for i,x in enumerate(row))%5==0 for row in rows)]
    assert masks(cube)==[0,75,120]
    assert masks(moebius)==[0]
    seeds=[
      ("01,12,20/02,10,21/01,12,20",(0,1,2)),
      ("01,02,03/02,03,01/03,01,02/01,02,03",(0,1,2)),
      ("01,01,12/21,02,02/01,12,01",(0,2,1)),
      ("01,01,12/31,03,02/41,02,04/01,12,01",(0,2,1)),
      ("01,01,12/21,02,02/01,12,01",(1,2,0)),
      ("01,02,03/02,03,01",(1,2,0))]
    val=lambda root:8**int(root[0])-8**int(root[1])
    for seed,perm in seeds:
        W=[tuple(map(val,w.split(','))) for w in seed.split('/')]
        assert all(sum(a)==sum(b) and all(y-x in R for x,y in zip(a,b)) for a,b in zip(W,W[1:]))
        assert tuple(W[0][j] for j in perm)==W[-1]
    print("Fixed-flow signs: cube and Möbius checked; six claw-necklace seed paths verified")

if __name__=="__main__":
    helly(); flower(); heawood(); flow_and_necklaces()
    for n in range(3,7 if '--full' in sys.argv else 6): print(n,words(n))
