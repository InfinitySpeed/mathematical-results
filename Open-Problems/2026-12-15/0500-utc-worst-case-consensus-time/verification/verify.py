#!/usr/bin/env python3
"""Independent exact controls for the graph-copying bound. Stdlib only."""
from collections import Counter, defaultdict, deque
from fractions import Fraction as F
from itertools import combinations
from math import lcm
from random import Random

def graph(n,E):
    A=[set() for _ in range(n)]
    for x,y in E:
        assert x!=y and y not in A[x]
        A[x].add(y);A[y].add(x)
    return A

def bfs(A,z,ban=-1):
    dist={z:0}; pred={}; Q=deque([z])
    while Q:
        x=Q.popleft()
        for y in A[x]:
            if y!=ban and y not in dist:dist[y]=dist[x]+1;pred[y]=x;Q.append(y)
    return dist,pred

def arrows(A,pull):
    n=len(A);d=[len(a) for a in A]
    return [(x,y,F(1,n*d[x if pull else y])) for x in range(n) for y in A[x]]

def duality(A,pull,T):
    n=len(A);ar=arrows(A,pull);L=lcm(*(q.denominator for _,_,q in ar))
    move=[(x,y,int(L*q)) for x,y,q in ar];assert sum(w for _,_,w in move)==L
    a={tuple(range(n)):1}; b={(1<<n)-1:1}
    def canon(s):
        d={}
        return tuple(d.setdefault(v,len(d)) for v in s)
    for t in range(T+1):
        aC=Counter();bC=Counter()
        for s,w in a.items():aC[len(set(s))]+=w
        for s,w in b.items():bC[s.bit_count()]+=w
        assert aC==bC and sum(aC.values())==L**t
        if t==T:break
        U=defaultdict(int);V=defaultdict(int)
        for s,z in a.items():
            for x,y,w in move:
                t=list(s);t[x]=s[y];U[canon(t)]+=w*z
        for s,z in b.items():
            for x,y,w in move:
                t=(s & ~(1<<x))|(1<<y) if s>>x&1 else s
                V[t]+=w*z
        a,b=U,V
    return T+1

def solve(M,rhs):
    L=[list(map(F,row))+[F(y)] for row,y in zip(M,rhs)]
    d=len(L)
    for i in range(d):
        p=next(j for j in range(i,d) if L[j][i]);L[i],L[p]=L[p],L[i]
        v=L[i][i];L[i]=[x/v for x in L[i]]
        for j in range(d):
            if j==i:continue
            u=L[j][i]
            if u:L[j]=[x-u*y for x,y in zip(L[j],L[i])]
    return [row[-1] for row in L]

def commute(A,pull):
    n=len(A);d=list(map(len,A));W={}
    for x,y,q in arrows(A,pull):W[x,y]=q*(d[x] if pull else F(1,d[x]))
    assert all(w==W[y,x] for (x,y),w in W.items())
    mu=[F(x) if pull else F(1,x) for x in d]
    # Compare independently formulated generator hitting systems and grounded resistor flows.
    H=[]
    for z in range(n):
        U=[x for x in range(n) if x!=z]
        M=[[((sum(W[x,a] for a in A[x]) if y==x else -W.get((x,y),0))/mu[x]) for y in U] for x in U]
        h=solve(M,[1]*len(U))
        H.append({x:z for x,z in zip(U,h)})
    for x,y in combinations(range(n),2):
        U=[u for u in range(n) if u!=y]
        M=[[(sum(W[u,a] for a in A[u]) if u==v else -W.get((u,v),0)) for v in U] for u in U]
        v=solve(M,[u==x for u in U]);res=v[U.index(x)]
        assert res*sum(mu)==H[y][x]+H[x][y]
        assert res*sum(mu)<=3*max(d)*n**3
    return n*(n-1)//2

def make_pair(n,Delta):
    d=min(Delta,n//32);assert d>=3
    m=s=n//8;k=n//(16*d)
    ids=iter(range(n));E=[]
    def new(t):return [next(ids) for _ in range(t)]
    def path(seq):E.extend(zip(seq,seq[1:]))
    R=[];H=[];J=[]
    for arm in [0,1]:
        C=new(m);T=new(s);h=new(k+1);ls=[new(d-2) for _ in h]
        q=min(d-1,m-1)//2
        for i,x in enumerate(C):
            E.extend((x,C[(i+j)%m]) for j in range(1,q+1))
        path([C[1]]+T);path([C[0]]+h)
        for x,L in zip(h,ls):E.extend((x,y) for y in L)
        R.append(C+T);H.append(h);J.append(ls)
    P=list(ids);path([H[0][-1]]+P+[H[1][-1]])
    A=graph(n,E);z=P[len(P)//2]
    return A,R,H,P,z

def construct_controls():
    count=0
    for n in list(range(96,171))+[192,255,320,512,1024]:
        for d in range(3,n):
            A,R,H,P,z=make_pair(n,d); D=list(map(len,A));delta=min(d,n//32)
            assert max(D)<=d and len(bfs(A,0)[0])==n
            assert not (set(R[1])&set(bfs(A,R[0][0],z)[0]))
            for i in range(2):
                distance,pred=bfs(A,z)
                x=H[i][0];high=0;low=0
                while x!=z:
                    y=pred[x];high+=int(D[x]==D[y]==delta);low+=1
                    x=y
                # Check the series claim by literal edge deletion for representative cases.
                if (d,n) in [(3,96),(17,128),(121,128),(64,320)]:
                    x=H[i][0]
                    while x!=z:
                        y=pred[x]; A[x].remove(y); A[y].remove(x)
                        assert z not in bfs(A,x)[0]
                        A[x].add(y); A[y].add(x); x=y
                assert high>=n//(16*delta) and low>=n//8
                assert sum(D[v]<=2 for v in R[i])>=n//8
                assert sum(D[v]>=delta//2 for v in R[i])>=n//8
            count+=1
    return count

def small_controls():
    rng=Random(712720); g=0; h=0; g2=0; geo=0
    for n in range(2,8):
        for j in range(14):
            E=[(rng.randrange(v),v) for v in range(1,n)]
            known={tuple(sorted(e)) for e in E}
            for u,v in combinations(range(n),2):
                if (u,v) not in known and rng.random()<j/15:E.append((u,v))
            A=graph(n,E)
            for x in range(n):
                ds,ps=bfs(A,x)
                for y in range(x+1,n):
                    P=[y]
                    while P[-1]!=x:P.append(ps[P[-1]])
                    S=set(P)
                    assert len(P)==1+ds[y]
                    assert max((len(A[u]&S) for u in range(n) if u not in S),default=0)<=3
                    assert sum(len(A[u]) for u in S)<=3*n-2
                    geo+=1
            for b in [False,True]:
                g+=duality(A,b,9)
                h+=commute(A,b)
            g2+=1
    print(f'{g2} graph records, {g} exact distribution checks, {h} exact commute identities, {geo} geodesic checks')
if __name__=='__main__':
    small_controls()
    print(construct_controls(),'degree-constrained joint-construction controls')
