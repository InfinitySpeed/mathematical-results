from random import Random
from functools import lru_cache
from itertools import combinations
import json
R=Random(20261228)
def c4free(A):
    return all(len(A[i]&A[j])<=1 for i in range(len(A)) for j in range(i))
def cubic(n):
    bag=list(range(n))*3; R.shuffle(bag); A=[set() for _ in range(n)]
    for a,b in zip(bag[::2],bag[1::2]):
        if a==b or b in A[a]:return
        A[a].add(b);A[b].add(a)
    return A if c4free(A) else None
def contract(A,u,v):
    B=[set(s) for s in A]; B[u]=(B[u]|B[v])-{u,v};
    for x in B[v]-{u}:B[x].remove(v);B[x].add(u)
    inds=[i for i in range(len(B)) if i!=v]; mp={i:j for j,i in enumerate(inds)}
    return [{mp[x] for x in B[i] if x!=v} for i in inds]
def legal(A):
    return c4free(A) and min(map(len,A))>=3 and all(len(A[j])==3 for i in range(len(A)) if len(A[i])>3 for j in A[i])
def maximum(A):
    n=len(A)
    G=[[] for _ in A]
    for u in range(n):
        for v in A[u]:
            if u<v and not A[u]&A[v]:
                m=(1<<u)|(1<<v)
                G[u].append(m);G[v].append(m)
            if u<v:
                for w in A[u]&A[v]:
                    if v<w:
                        m=(1<<u)|(1<<v)|(1<<w)
                        for i in (u,v,w):G[i].append(m)
    @lru_cache(None)
    def solve(mask):
        if not mask:return ()
        ids=[i for i in range(n) if mask>>i&1]
        v=min(ids,key=lambda i:sum(m&mask==m for m in G[i]))
        best=solve(mask^(1<<v))
        if len(best)==mask.bit_count()//2:return best
        for m in G[v]:
            if m&mask==m:
                alt=(m,)+solve(mask^m)
                if len(alt)>len(best):best=alt
                if len(best)==mask.bit_count()//2:break
        return best
    return [set(i for i in range(n) if m>>i&1) for m in solve((1<<n)-1)]
def check(A,S):
    n=len(A);Y=set().union(*S);U=set(range(n))-Y
    H={i for i in Y if len(A[i])>=4}
    C=Y-H
    def avail(x):
        return any(not A[x]&A[u] or (A[x]&A[u]&U) for u in A[x]&U)
    active={h for h in H if avail(h)}
    edges=set(); HH=0
    for u in U:
        N=A[u]&Y
        assert len(N)>=2
        off=N&(H-active)
        if off:
            h=min(off);c=min(A[u]&A[h]&Y);assert c in C
            a,b=h,c
        else:a,b=sorted(N)[:2]
        e=tuple(sorted((a,b)));assert e not in edges;edges.add(e)
        if a in H and b in H:assert {a,b}<=active;HH+=1
    cubic_hits=sum(len(A[x]&U) for x in C)
    assert len(U)<=cubic_hits+HH
    for s in S:
        charge=len(s)+sum(len(A[x]&U) for x in s&C)+2*len(s&active)
        assert charge<=5,(A,S,s,charge)
    assert n<=5*len(S)+HH-2*len(active)
    return len(U),len(active),HH
stats={'cubic':0,'irregular':0,'max_packing_checks':0,'nonzero_active_high':0,'violations':0,'total_uncovered':0}
for i in range(200000):
    A=cubic(R.choice([14,16,18,20,22,24,26,28,30]))
    if A is None:continue
    for _ in range(R.randrange(4)):
        opts=[(u,v) for u in range(len(A)) for v in A[u] if u<v and len(A[u])==len(A[v])==3 and not A[u]&A[v]]
        R.shuffle(opts)
        for u,v in opts:
            B=contract(A,u,v)
            if legal(B):A=B;break
        else:break
    S=maximum(A); u,a,hh=check(A,S);stats['max_packing_checks']+=1;stats['total_uncovered']+=u;stats['nonzero_active_high']+=bool(a)
    stats['cubic' if all(len(s)==3 for s in A) else 'irregular']+=1
    if stats['max_packing_checks']>=1200:break
print(json.dumps(stats,indent=2))
