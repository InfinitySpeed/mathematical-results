#!/usr/bin/env python3
from itertools import combinations, permutations
from collections import deque

R={(1<<(3*i))-(1<<(3*j)) for i in range(5) for j in range(5) if i!=j}
def val(ab): return (1<<(3*int(ab[0])))-(1<<(3*int(ab[1])))
def accepts(w):
    s=[0]
    for v in w: s.append(s[-1]+v)
    return not s[-1] and any(all(z+x in R for x in s) for z in R)

for i,j,seq in [(0,1,"01 12 10 21"),(0,2,"01 12 30 23"),(0,3,"01 02 10 20")]:
    w=list(map(val,seq.split()))
    assert not sum(w) and w[i]+w[j] in R and not accepts(w)
print("All three 4-port tree-cap obstructions verified.")

r=val("01")
for dist in range(2,101):
    base=["12","02"] if dist%2==0 else ["12","32","02"]
    X=list(map(val,["12","02"]*((dist-len(base))//2)+base))
    assert len(X)==dist and r+X[0] in R and r-X[-1] in R
    assert all(v-u in R for u,v in zip(X,X[1:]))
print("Exact signed path certificates verified through distance 100.")

def trees(n):
    if n==3:
        yield ((0,100),(1,100),(2,100)); return
    j=97+n
    for old in trees(n-1):
        for i,(u,v) in enumerate(old):
            yield old[:i]+old[i+1:]+((u,j),(v,j),(n-1,j))

for n in range(5,9):
    count=0
    for T in trees(n):
        S={a if a<n else b:b if a<n else a for a,b in T if min(a,b)<n}
        E=set(T)|{(b,a) for a,b in T}
        assert any(S[i]!=S[(i+1)%n] and (S[i],S[(i+1)%n]) not in E for i in range(n))
        count+=1
    assert count=={5:15,6:105,7:945,8:10395}[n]
    print(f"{n} ports: all {count} labelled trees have distant consecutive ports.")

def girth(n,E):
    A=[[] for _ in range(n)]
    for u,v in E: A[u].append(v); A[v].append(u)
    best=n+1
    for u in range(n):
        d=[-1]*n; p=[-1]*n; q=[u]; d[u]=0
        for v in q:
            for w in A[v]:
                if d[w]==-1: d[w]=d[v]+1;p[w]=v;q.append(w)
                elif p[v]!=w and p[w]!=v: best=min(best,d[v]+d[w]+1)
    return best

def distinct_terminal_hex():
    D=[frozenset(d) for d in combinations(range(6),2)]
    S=[b for b in combinations(range(15),3) if len(set().union(*(D[i] for i in b)))==6]
    assert len(S)==15
    p,q=next((p,q) for p,q in combinations(range(15),2) if not set(S[p])&set(S[q]))
    rem=[i for i in range(15) if i not in (p,q)]
    B=[(j,15+i) for i,k in enumerate(rem) for j in S[k]]
    seq=next(w for w in permutations(S[p]+S[q]) if girth(34,B+[(w[i],28+i) for i in range(6)]+[(28+i,28+(i+1)%6) for i in range(6)])==6)
    E=B+[(seq[i],28+i) for i in range(6)]+[(28+i,28+(i+1)%6) for i in range(6)]
    A=[[] for _ in range(34)]
    for j,(u,v) in enumerate(E): A[u].append((v,j)); A[v].append((u,j))
    assert all(len(a)==3 for a in A)
    for cut in combinations(range(len(E)),3):
        seen={0}; Q=[0]
        for u in Q:
            for v,j in A[u]:
                if v not in seen and j not in cut: seen.add(v);Q.append(v)
        assert len(seen) in (1,33,34)
    # Pick opposite cycle edges (0,1) and (3,4), which leave ports 2 and 5 for spokes.
    remain=[x for x in range(15) if x not in (seq[2],seq[5])]
    N={x:[v for u,v in B if u==x] for x in remain}; J={}
    def augment(x,seen):
        for y in N[x]:
            if y not in seen:
                seen.add(y)
                if y not in J or augment(J[y],seen): J[y]=x;return True
        return False
    assert all(augment(x,set()) for x in remain)
    M={frozenset((u,v)) for v,u in J.items()}
    for e in [(seq[2],30),(seq[5],33),(28,29),(31,32)]: M.add(frozenset(e))
    assert sorted(x for e in M for x in e)==list(range(34))
    unseen=set(range(34)); lengths=[]
    while unseen:
        u=min(unseen); prev=None; v=u; n=0
        while v in unseen:
            unseen.remove(v); n+=1
            prev,v=v,next(w for w,_ in A[v] if w!=prev and frozenset((v,w)) not in M)
        assert v==u and n%2==0
        lengths.append(n)
    print(f"34-vertex 6+0 hexagon example: cyclic cut tests passed; even 2-factor {lengths}.")

distinct_terminal_hex()
