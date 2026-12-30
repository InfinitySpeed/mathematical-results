"""Constructive replay for even-wheel four-color transfer proof.
All checks are integer. Group colorings are built from actual bipartite matchings.
Spoke roots assigned to a parity; no prescribed source matching contents used.
"""
from collections import Counter,deque
from itertools import product
import random,sys
from transfer import selectF,gen
r=random.Random(3012302)
stats=Counter()

def degree(col,n):
    d=[0]*(n+1)
    for (u,v),m in col.items():
        d[u]+=m;d[v]+=m
    return d

def check(cols,x,a,n):
    total=Counter()
    for c in cols:
        d=degree(c,n)
        assert max(d)<=1,(c,d)
        assert all(m>0 for m in c.values())
        total.update(c)
    assert total==make_graph(x,a), (total,make_graph(x,a))
    stats['literal_coloring_checks']+=1

def edge(u,v):return tuple(sorted((u,v)))
def make_graph(x,a):
    n=len(x);H=Counter()
    for i,m in enumerate(x):
        if m:H[edge(i,(i+1)%n)]=m
    for i,m in enumerate(a):
        if m:H[edge(i,n)]=m
    return H

def bipartite_color(H,k,n,par):
    """Integer regularization and repeated bipartite perfect matching on edge copies."""
    left=list(range(par,n,2)); right=list(range(1-par,n,2))+[n]
    # parity par vertices adjacent to hub. Pad smaller side with dummy vertices.
    size=len(right);left+=[n+1]
    L={v:i for i,v in enumerate(left)};R={v:j for j,v in enumerate(right)}
    X=[[0]*size for _ in range(size)];orig=[[0]*size for _ in range(size)]
    for (u,v),m in H.items():
        if u not in L:u,v=v,u
        assert u in L and v in R
        X[L[u]][R[v]]=orig[L[u]][R[v]]=m
    dl=[k-sum(row) for row in X];dr=[k-sum(X[i][j] for i in range(size)) for j in range(size)]
    assert min(dl+dr)>=0
    j=0
    for i in range(size):
        while dl[i]:
            while not dr[j]:j+=1
            q=min(dl[i],dr[j]);X[i][j]+=q;dl[i]-=q;dr[j]-=q
    cols=[]
    for t in range(k):
        matching=[-1]*size
        # exact alternating matching DFS
        def dfs(i,seen):
            for j in range(size):
                if not X[i][j] or j in seen:continue
                seen.add(j)
                if matching[j]<0 or dfs(matching[j],seen):
                    matching[j]=i;return True
            return False
        for i in range(size):
            assert dfs(i,set()),(n,k,par,X,i)
        c=Counter()
        for j,i in enumerate(matching):
            X[i][j]-=1
            if orig[i][j]>0:
                orig[i][j]-=1;c[edge(left[i],right[j])]=1
        cols.append(c)
    assert not any(map(any,orig))
    stats['bipartite_decompositions']+=1
    return cols

def delta(x,a,k):
    n=len(x)
    return [k-x[i-1]-x[i]-a[i] for i in range(n)]

def valid(x,a,k): return min(x)>=0 and min(delta(x,a,k))>=0 and sum(a)<=k

def group_move(x,a,k,M,N,par,cycle=False):
    """Produce before and after proper colorings with ≤2 changed classes.
    M,N are underlying rim-edge sets removed and inserted."""
    n=len(x)
    y=[x[i]-(i in M)+(i in N) for i in range(n)]
    assert valid(x,a,k) and valid(y,a,k)
    H=make_graph(x,a);Hp=make_graph(y,a)
    def em(S):return Counter({edge(i,(i+1)%n):1 for i in S})
    m=em(M);nn=em(N)
    if k==0:
        assert not M and not N
        return [],[]
    if cycle:
        # Independent literal solver: find selected F by bounded-degree enumeration DP
        # then construct actual before/after two-color unions by König.
        count=min(2,k)
        F_data=selectF(x,a,k,[int(i in M) for i in range(n)],[int(i in N) for i in range(n)],count,True)
        assert F_data is not None, (x,a,k,M,N)
        f,z=map(list,zip(*F_data))
        F=make_graph(f,z);Q=H-F
        assert F+Q==H and m<=F
        Fp=F-m+nn
        pre=bipartite_color(F,count,n,par)+bipartite_color(Q,k-count,n,par)
        post=bipartite_color(Fp,count,n,par)+pre[count:]
        stats['cycle_group_moves']+=1
    else:
        inc=degree(nn,n);dec=degree(m,n)
        gains=[i for i in range(n) if inc[i]>dec[i]]
        if len(gains)>1 or not M:
            # Work backwards if both ends gain (or one inserted edge and no M).
            p,q=group_move(y,a,k,N,M,par,False)
            check(q,x,a,n);check(p,y,a,n)
            return q,p
        before=bipartite_color(H,k,n,par)
        # Reconstruct the path order literally via edge adjacency.
        S=M|N;ordr=[]
        edeg=degree(em(S),n)
        endpoints=[i for i in range(n) if edeg[i]==1]
        assert len(endpoints)==2
        v=endpoints[0];past=-1
        while len(ordr)<len(S):
            j=next(j for j in [v,(v-1)%n] if j in S and j!=past)
            ordr.append(j);v=(v+1)%n if j==v else (v-1)%n;past=j
        # Test both orientations, but use structural root parity to choose direction.
        # Root at N-to-M internal vertex => phase switch M->N.
        def forward(order):
            for i,j in zip(order,order[1:]):
                v=next(iter(set(edge(i,(i+1)%n))&set(edge(j,(j+1)%n))))
                if v%2==par:
                    return i in N
            return True # no possible internal spoke root
        order=ordr if forward(ordr) else ordr[::-1]
        assert forward(order)
        all_m=[edge(i,(i+1)%n) for i in order if i in M]
        # All potential colors at the last M edge must cover every preceding M edge.
        cand=[i for i,c in enumerate(before) if all_m[-1] in c]
        assert cand
        for i in cand:
            assert all(e in before[i] for e in all_m),('PHASE FAIL',n,k,par,x,a,M,N,order,cand,before)
            stats['phase_literal_checks']+=len(all_m)
        chosen={cand[0]}
        for v in gains:
            if all(degree(before[i],n)[v]>0 for i in chosen):
                chosen.add(next(i for i,c in enumerate(before) if degree(c,n)[v]==0))
        assert len(chosen)<=2
        F=Counter()
        for i in chosen:F.update(before[i])
        assert m<=F
        Fp=F-m+nn
        assert max(degree(Fp,n))<=len(chosen)
        Q=H-F
        after=bipartite_color(Fp,len(chosen),n,par)
        pre=[before[i] for i in sorted(chosen)]+[before[i] for i in range(k) if i not in chosen]
        post=after+pre[len(chosen):]
        stats['path_group_moves']+=1
    check(pre,x,a,n);check(post,y,a,n)
    assert sum(c!=d for c,d in zip(pre,post))<=2
    return pre,post

def path_move(x,y,a,b,p,q,order,sgn):
    """Proof's recursive splitting followed by group transfer.
    x,y mutable rim vectors, sgn entries +1 for A gain, -1 for A loss.
    """
    n=len(x)
    for t in range(1,len(order)):
        i,j=order[t-1],order[t]
        v=next(iter(set(edge(i,(i+1)%n))&set(edge(j,(j+1)%n))))
        A=p-x[v-1]-x[v]-a[v];B=q-y[v-1]-y[v]-b[v]
        if A>0 or B>0:
            s=1 if A>0 else -1
            sections=[(order[:t],sgn[:t]),(order[t:],sgn[t:])]
            if sgn[t-1]!=s:sections.reverse()
            stats['splits']+=1
            for ord2,sg2 in sections:path_move(x,y,a,b,p,q,ord2,sg2)
            return
    M={i for i,s in zip(order,sgn) if s==-1};N=set(order)-M
    group_move(x,a,p,M,N,0)
    group_move(y,b,q,N,M,1)
    for i,s in zip(order,sgn):x[i]+=s;y[i]-=s
    assert valid(x,a,p) and valid(y,b,q)
    stats['elementary_paths']+=1

def transform(x,y,xt,a,b,p,q):
    """Directed discrepancy decomposition; fully verify each path/cycle step."""
    n=len(x)
    while x!=xt:
        z=[xt[i]-x[i] for i in range(n)]
        arcs=[]
        for i,zv in enumerate(z):
            if not zv:continue
            u,v=i,(i+1)%n
            if (u%2==0)!=(zv>0):u,v=v,u
            arcs.append((u,v,i,1 if zv>0 else -1,abs(zv)))
        out=[[] for _ in range(n)];div=[0]*n
        for u,v,i,s,m in arcs:out[u].append((v,i,s));div[u]+=m;div[v]-=m
        # Find simple path from positive to negative divergence, else directed cycle.
        starts=[i for i,v in enumerate(div) if v>0]
        if starts:
            start=starts[0];prev={start:None};Q=deque([start]);end=None
            while Q:
                v=Q.popleft()
                if div[v]<0:end=v;break
                for w,i,s in out[v]:
                    if w not in prev:prev[w]=(v,i,s);Q.append(w)
            assert end is not None
            order=[];sgn=[];v=end
            while v!=start:
                v,i,s=prev[v];order.append(i);sgn.append(s)
            order.reverse();sgn.reverse()
            stats['flow_paths']+=1
            path_move(x,y,a,b,p,q,order,sgn)
        else:
            assert len(arcs)==n and len({m for u,v,i,s,m in arcs})==1
            M={i for u,v,i,s,m in arcs if s<0};N=set(range(n))-M
            group_move(x,a,p,M,N,0,True);group_move(y,b,q,N,M,1,True)
            for i in M:x[i]-=1;y[i]+=1
            for i in N:x[i]+=1;y[i]-=1
            stats['flow_cycles']+=1
        assert sum(abs(xt[i]-x[i]) for i in range(n))<sum(map(abs,z))
    stats['complete_transformations']+=1

def trial(num):
    for it in range(num):
        n=2*r.randrange(2,12);p=r.randrange(1,8);q=r.randrange(1,8)
        x,a=gen(n,p); y,b=gen(n,q);y=y[-1:]+y[:-1];b=b[-1:]+b[:-1]
        d=[u+v for u,v in zip(x,y)]
        # Create target by random feasible paths/cycles; then recover decomposition from only allocations.
        xt=x[:];yt=y[:]
        for j in range(r.randrange(1,10)):
            st=r.randrange(n);length=r.randrange(1,n+1);sign=r.choice([-1,1])
            v=xt[:];w=yt[:]
            for t in range(length):i=(st+t)%n;v[i]+=sign*(-1)**t;w[i]-=sign*(-1)**t
            if valid(v,a,p) and valid(w,b,q):xt,yt=v,w
        transform(x,y,xt,a,b,p,q)
        assert all(u+v==s for u,v,s in zip(x,y,d))
    print('random',num,dict(stats),flush=True)

if __name__=='__main__':trial(int(sys.argv[1]) if len(sys.argv)>1 else 5000)
