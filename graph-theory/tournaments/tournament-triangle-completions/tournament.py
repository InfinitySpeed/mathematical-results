"""Exact algorithms used in the audit. Vertices are integers 0,...,n-1."""
from collections import Counter
from itertools import combinations, product
from math import comb

def c2(k): return k*(k-1)//2

def components(n,edges):
    adj=[[] for _ in range(n)]
    for u,v in edges: adj[u].append(v);adj[v].append(u)
    remaining=set(range(n));out=[]
    while remaining:
        x=min(remaining);remaining.remove(x);Q=[x]
        for u in Q:
            for v in adj[u]:
                if v in remaining:remaining.remove(v);Q.append(v)
        out.append(Q)
    return out

def scc(n,arcs):
    # Independent transitive-reachability implementation for small audits;
    # use Kosaraju/Tarjan for the stated O(n^2) setup bound on larger inputs.
    row=[1<<i for i in range(n)]
    for u,v in arcs:row[u]|=1<<v
    for v in range(n):
        for u in range(n):
            if row[u]>>v&1:row[u]|=row[v]
    remaining=set(range(n));out=[]
    while remaining:
        u=min(remaining);C=tuple(v for v in sorted(remaining) if row[u]>>v&1 and row[v]>>u&1)
        out.append(C);remaining.difference_update(C)
    return out

def minimum(n,arcs,K=None):
    """Return exact minimum or None if provably greater than optional cap K."""
    C=scc(n,arcs);cost=0
    if K is not None and sum(max(0,len(v)-2) for v in C)>K:return None
    arcs=set(arcs)
    for part in C:
        s=len(part)
        if s<3:continue
        obs=[0]*s;missing=[0]*s
        for i,u in enumerate(part):
            for j,v in enumerate(part):
                if u==v:continue
                if (u,v) in arcs:obs[i]+=1
                elif (v,u) not in arcs:missing[i]|=1<<j
        dp=[0]*(1<<s)
        for mask in range(1,1<<s):
            best=-1;want=mask
            while want:
                bit=want&-want;i=(bit.bit_length()-1)
                w=c2(obs[i]+(missing[i]&mask).bit_count())+dp[mask^bit]
                if w>best:best=w
                want^=bit
            dp[mask]=best
        cost+=comb(s,3)-dp[-1]
    return cost if K is None or cost<=K else None

def _merge(u,v):
    c=Counter()
    for a,x in u.items():
        for b,y in v.items():c[a+b]+=x*y
    return c

def forest_scores(n,observed,edges):
    """Histogram of sum of binomial degrees; assumes missing edges form a forest."""
    A=[[] for _ in range(n)]
    for u,v in edges:A[u].append(v);A[v].append(u)
    seen=set()
    def root(v,p):
        seen.add(v);table=[Counter({0:1})]
        for w in A[v]:
            if w==p:continue
            if w in seen:raise ValueError("input not a forest")
            f=root(w,v);later=[Counter() for _ in range(len(table)+1)]
            for k,g in enumerate(table):
                for out in (0,1):
                    # out=1 means v points to w, so w has no outgoing parent edge.
                    later[k+out].update(_merge(g,f[1-out]))
            table=later
        hist=[Counter(),Counter()]
        for p_out in (0,1):
            for k,g in enumerate(table):
                for s,c in g.items():hist[p_out][s+c2(observed[v]+k+p_out)]+=c
        return hist
    res=Counter({0:1})
    for i in range(n):
        if i not in seen:res=_merge(res,root(i,-1)[0])
    return res

def exact_hist_near_forest(n,arcs):
    """Complete cycle-count histogram; exponential only in missing cyclomatic excess."""
    aset=set(arcs);obs=[0]*n
    for i,j in arcs:obs[i]+=1
    m=[(i,j) for i,j in combinations(range(n),2) if (i,j) not in aset and (j,i) not in aset]
    parent=list(range(n))
    def find(a):
        while parent[a]!=a:a=parent[a]
        return a
    hist=Counter({0:1})
    # Process missing connected components independently to avoid multiplying cycle cases.
    for C in components(n,m):
        ix={v:i for i,v in enumerate(C)};s=len(C)
        local=[(ix[i],ix[j]) for i,j in m if i in ix and j in ix]
        parent=list(range(s));forest=[];feedback=[]
        for i,j in local:
            u,v=find(i),find(j)
            if u!=v:parent[u]=v;forest.append((i,j))
            else:feedback.append((i,j))
        base=[obs[v] for v in C];out=Counter()
        for mask in range(1<<len(feedback)):
            a=base[:]
            for k,e in enumerate(feedback):a[e[(mask>>k)&1]]+=1
            out.update(forest_scores(s,a,forest))
        hist=_merge(hist,out)
    return Counter({comb(n,3)-s:c for s,c in hist.items()})

def minimum_forest(n,arcs):
    """Minimum directed triangles in O(n^2 + h log(n)) arithmetic operations."""
    seen=set();aset=set(arcs);A=[[] for _ in range(n)];obs=[0]*n
    for u,v in arcs:obs[u]+=1
    for u,v in combinations(range(n),2):
        if (u,v) not in aset and (v,u) not in aset:A[u].append(v);A[v].append(u)
    def visit(v,p):
        seen.add(v);res=[0,0];deltas=[];base=0
        for w in A[v]:
            if w==p:continue
            if w in seen:raise ValueError("input not a forest")
            m0,m1=visit(w,v);base+=m1;deltas.append(m0-m1)
        deltas.sort(reverse=True)
        for s in (0,1):
            z=base;best=z+c2(obs[v]+s)
            for k,d in enumerate(deltas,1):
                z+=d;best=max(best,z+c2(obs[v]+s+k))
            res[s]=best
        return res
    score=0
    for v in range(n):
        if v not in seen:score+=visit(v,-1)[0]
    return comb(n,3)-score

def exact_xp(n,arcs,K):
    """Reference XP algorithm for deciding whether exactly K triangles are feasible."""
    fixed=set(arcs)
    def partitions(U):
        if not U:yield ();return
        for m in range(3,len(U)+1):
            if m-2>K:break
            for other in combinations(U[1:],m-1):
                b=(U[0],)+other;B=set(b)
                for q in partitions(tuple(v for v in U if v not in B)):
                    if sum(len(x)-2 for x in q)+m-2<=K:yield (b,)+q
    def acyclic(N,es):
        incoming=[0]*N;out=[[] for _ in range(N)]
        for a,b in es:incoming[b]+=1;out[a].append(b)
        Q=[i for i,x in enumerate(incoming) if not x]
        for x in Q:
            for y in out[x]:
                incoming[y]-=1
                if not incoming[y]:Q.append(y)
        return len(Q)==N
    def counts(block):
        ix={v:i for i,v in enumerate(block)};s=len(block)
        a=[(ix[u],ix[v]) for u,v in arcs if u in ix and v in ix]
        miss=[(i,j) for i,j in combinations(range(s),2) if (i,j) not in a and (j,i) not in a]
        bas=[0]*s
        for u,v in a:bas[u]+=1
        H=set()
        for mask in range(1<<len(miss)):
            b=a+[e if (mask>>j&1)==0 else e[::-1] for j,e in enumerate(miss)]
            d=bas[:]
            for u,v in b[len(a):]:d[u]+=1
            t=comb(s,3)-sum(c2(v) for v in d)
            if t<=K and len(scc(s,b))==1:H.add(t)
        return H
    for s in range(min(n,3*K)+1):
        for U in combinations(range(n),s):
            for pieces in partitions(U):
                b=pieces+tuple((v,) for v in range(n) if v not in U)
                ix={v:i for i,p in enumerate(b) for v in p}
                C={0}
                if not acyclic(len(b),{(ix[u],ix[v]) for u,v in arcs if ix[u]!=ix[v]}):continue
                for p in pieces:C={a+b for a in C for b in counts(p) if a+b<=K}
                if K in C:return True
    return False

def connect_cubic(n,edges):
    """Connected nonbipartite cubicization for already cubic input."""
    C=components(n,edges);E=set(tuple(sorted(e)) for e in edges);N=n;ports=[]
    for group in C:
        S=set(group);u,v=next((u,v) for u,v in sorted(E) if u in S and v in S)
        E.remove((u,v));a,b=N,N+1;N+=2
        E.update(tuple(sorted(e)) for e in [(u,a),(a,b),(b,v)])
        ports.append((a,b))
    ends=[]
    for j in range(2):
        W=list(range(N,N+4));N+=4;a,b=W[:2];u=N;N+=1
        E.update(e for e in combinations(W,2) if e!=(a,b))
        E.update(((a,u),(b,u)));ends.append(u)
    chain=[(None,ends[0])]+ports+[(ends[1],None)]
    for q,r in zip(chain,chain[1:]):E.add(tuple(sorted((q[1],r[0]))))
    return N,sorted(E),3*len(C)+13

def equal_observed_complement(n,edges):
    """Eulerian direction of the complement of the cubic missing graph."""
    E=set(tuple(sorted(e)) for e in edges)
    M=[set() for _ in range(n)]
    for u,v in combinations(range(n),2):
        if (u,v) not in E:M[u].add(v);M[v].add(u)
    a=[]
    for i in range(n):
        Q=[i];walk=[]
        while Q:
            u=Q[-1]
            if M[u]:
                v=min(M[u]);M[u].remove(v);M[v].remove(u);Q.append(v)
            else:walk.append(Q.pop())
        a.extend(zip(walk,walk[1:]))
    return a

def exact_hist_width(n,arcs):
    """Complete histogram in O(2^(3w) poly(n)) where w is the attainable range."""
    aset=set(arcs);obs=[0]*n
    for u,v in arcs:obs[u]+=1
    miss=[(u,v) for u,v in combinations(range(n),2) if (u,v) not in aset and (v,u) not in aset]
    total=Counter({0:1});active=0
    for C in components(n,miss):
        ix={u:i for i,u in enumerate(C)};s=len(C)
        local=[(ix[u],ix[v]) for u,v in miss if u in ix and v in ix]
        d=[obs[u] for u in C]
        if len(local)==1 and d[0]==d[1]:
            piece=Counter({c2(d[0]+1)+c2(d[1]):2})
        else:
            active+=len(local);piece=Counter()
            def visit(i):
                if i==len(local):
                    piece[sum(c2(a) for a in d)]+=1
                    return
                for u in local[i]:
                    d[u]+=1;visit(i+1);d[u]-=1
            visit(0)
        total=_merge(total,piece)
    return Counter({comb(n,3)-score:c for score,c in total.items()}),active
