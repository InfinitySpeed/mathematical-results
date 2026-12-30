"""Direct combinatorial proof of full-cycle selected two-color subgraph:
split one hub edge, use König, merge. This independently avoids DP and TU."""
from collections import Counter
import random,sys
from transfer import r,gen

def edge(u,v):return tuple(sorted((u,v)))
def color_general(G,left,right,k):
    n=max(len(left),len(right))
    left=list(left)+[-i-1 for i in range(n-len(left))]
    right=list(right)+[-i-1-n for i in range(n-len(right))]
    L={v:i for i,v in enumerate(left)};R={v:j for j,v in enumerate(right)}
    X=[[0]*n for _ in range(n)];orig=[[0]*n for _ in range(n)]
    for (u,v),m in G.items():
        if u not in L:u,v=v,u
        assert u in L and v in R
        X[L[u]][R[v]]=orig[L[u]][R[v]]=m
    dl=[k-sum(row) for row in X];dr=[k-sum(X[i][j] for i in range(n)) for j in range(n)]
    assert min(dl+dr)>=0
    j=0
    for i in range(n):
        while dl[i]:
            while not dr[j]:j+=1
            q=min(dl[i],dr[j]);X[i][j]+=q;dl[i]-=q;dr[j]-=q
    for t in range(k):
        matching=[-1]*n
        def dfs(i,seen):
            for j in range(n):
                if not X[i][j] or j in seen:continue
                seen.add(j)
                if matching[j]<0 or dfs(matching[j],seen):matching[j]=i;return True
            return False
        for i in range(n):assert dfs(i,set())
        C=Counter()
        for j,i in enumerate(matching):
            X[i][j]-=1
            if orig[i][j]:
                orig[i][j]-=1;C[edge(left[i],right[j])]=1
        yield C
    assert not any(map(any,orig))

def check(x,a,k,M):
    n=len(x);h=n;dup=n+1
    Q=Counter({edge(i,(i+1)%n):x[i]-M[i] for i in range(n) if x[i]>M[i]})
    for i,m in enumerate(a):
        if m:Q[edge(i,h)]=m
    if sum(a)==k:
        i=next(i for i,v in enumerate(a) if v)
        Q[edge(i,h)]-=1
        Q[edge(i,dup)]=1
        right=list(range(1,n,2))+[h,dup]
        d_one=edge(i,dup)
    else:
        right=list(range(1,n,2))+[h];d_one=None
    C_list=list(color_general(Q,list(range(0,n,2)),right,k-1))
    union=Counter()
    for c in C_list:
        union.update(c)
        occ=Counter(v for e in c for v in e)
        assert all(m==1 for m in c.values()) and max(occ.values(),default=0)<=1
    assert union==Q
    R=next(c for c in C_list if d_one is None or d_one in c)
    if d_one is not None:
        del R[d_one];R[edge(i,h)]+=1
    F=Counter(R)
    for i,m in enumerate(M):
        if m:F[edge(i,(i+1)%n)]+=1
    H=Counter({edge(i,(i+1)%n):x[i] for i in range(n) if x[i]})
    for i,m in enumerate(a):
        if m:H[edge(i,h)]=m
    assert F<=H
    df=Counter();dr=Counter()
    for (u,v),m in F.items():df[u]+=m;df[v]+=m
    for (u,v),m in (H-F).items():dr[u]+=m;dr[v]+=m
    assert max(df.values(),default=0)<=2 and max(dr.values(),default=0)<=k-2
    # Checks before/after cycle transfer; all selected degrees remain exact.
    Fp=Counter(F)
    for i,m in enumerate(M):
        if m:Fp[edge(i,(i+1)%n)]-=1
        else:Fp[edge(i,(i+1)%n)]+=1
    dfp=Counter()
    for (u,v),m in Fp.items():dfp[u]+=m;dfp[v]+=m
    assert dfp==df
    return sum(len(c) for c in C_list)

def trial(N=20000):
    stats=Counter()
    for j in range(N):
        n=2*r.randrange(2,17);k=r.randrange(2,16)
        x,a=gen(n,k);M=[(i+j)%2 for i in range(n)]
        if any(m>t for m,t in zip(M,x)):continue
        checks=check(x,a,k,M)
        stats['cases']+=1;stats['color_class_edge_checks']+=checks
        if sum(a)==k:stats['split_hub_cases']+=1
    print(dict(stats))
if __name__=='__main__':trial(int(sys.argv[1]) if len(sys.argv)>1 else 20000)
