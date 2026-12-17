#!/usr/bin/env python3
"""Exact bounded solver for cyclic word profiles scored by arbitrary weights in [-1,1]."""
import argparse, functools, json, math, sys, time
sys.setrecursionlimit(12000)

class Limit(Exception):
    pass

class Budget:
    def __init__(self, seconds=8, nodes=5000000):
        self.end=time.monotonic()+seconds
        self.left=nodes
        self.work=0
    def tick(self,n=1):
        self.work+=n; self.left-=n
        if self.left<0 or (self.work//128 != (self.work-n)//128 and time.monotonic()>self.end): raise Limit

def bits(x):
    while x:
        b=x&-x;yield b.bit_length()-1;x^=b

def capof(p,d):
    return tuple(min(x,d) for x in p)

def flows(q,k,n,d,limit,clock):
    """Enumerate q^k-q^(k-1) free coordinates of connected integer circulations."""
    v=q**(k-1);e=q*v
    if e>72: raise Limit
    if q==2 and k==2:
        out={capof((n,0,0,0),d),capof((0,0,0,n),d)}
        for t in range(1,n//2+1):
            for a in range(n-2*t+1):
                clock.tick();out.add(capof((a,t,t,n-2*t-a),d))
                if len(out)>limit: raise Limit
        return out
    src=[j//q for j in range(e)];dst=[j%v for j in range(e)]
    adj=[[] for _ in range(v)]
    for j,(a,b) in enumerate(zip(src,dst)):
        if a!=b:adj[a].append((b,j,1));adj[b].append((a,j,-1))
    seen={0};order=[0];par=[None]*v;tree=set()
    for a in order:
        for b,j,z in adj[a]:
            if b not in seen:
                seen.add(b);order.append(b);par[b]=(a,j,z);tree.add(j)
    assert len(order)==v
    free=[j for j in range(1,e) if j not in tree]  # 0 is a loop
    P=[0]*e;balance=[0]*v;out=set()
    def leaf(rest):
        z=balance[:]
        for b in reversed(order[1:]):
            a,j,sign=par[b]
            x=z[b]*sign
            if x<0 or x>rest:return
            P[j]=x;rest-=x;z[a]+=z[b]
        P[0]=rest
        if v>1:
            parents=list(range(v));active=set()
            def find(x):
                while parents[x]!=x:x=parents[x]
                return x
            for j,x in enumerate(P):
                if x:
                    a,b=src[j],dst[j];active.add(a);active.add(b)
                    parents[find(a)]=find(b)
            if len({find(a) for a in active})!=1:return
        out.add(capof(P,d))
        if len(out)>limit:raise Limit
    def visit(i,rest):
        clock.tick()
        if i==len(free):leaf(rest);return
        j=free[i];a,b=src[j],dst[j]
        for x in range(rest+1):
            P[j]=x;balance[a]+=x;balance[b]-=x
            visit(i+1,rest-x)
            balance[a]-=x;balance[b]+=x
    visit(0,n)
    return out

def necklaces(q,k,n,d,limit,clock):
    """Generate lexicographic least rotations by period-prefix extension."""
    a=[0]*(n+1);out=set();mod=q**k
    def add(t,p):
        clock.tick()
        if t==n+1:
            if n%p:return
            w=a[1:];h=[0]*mod;x=0
            for z in range(k-1):x=x*q+w[z]
            for z in range(n):
                x=(x*q+w[(z+k-1)%n])%mod
                if h[x]<d:h[x]+=1
            out.add(tuple(h))
            if len(out)>limit:raise Limit
            return
        a[t]=a[t-p];add(t+1,p)
        for j in range(a[t-p]+1,q):a[t]=j;add(t+1,t)
    add(1,1)
    return out

def minimal_supports(q,k,n,limit,clock):
    """Delta=1: eventually periodic graph support test, with exact domination."""
    v=q**(k-1);e=q*v
    assert n>=v*e+v*(v-1)
    anchors=[j*((e-1)//(q-1)) for j in range(q)]
    E=[j for j in range(e) if j not in anchors];kept=[];tested=0;skips=0
    edge=[(j,j//q,j%v) for j in E]
    from itertools import combinations
    for z in range(1,len(E)+1):
        for F in combinations(edge,z):
            clock.tick();tested+=1
            mask=sum(1<<j for j,a,b in F)
            if any(mask & m == m for m in kept):skips+=1;continue
            f=[0]*v;g=[0]*v;allv=0
            for j,a,b in F:
                f[a]|=1<<b;g[b]|=1<<a;allv|=(1<<a)|(1<<b)
            root=F[0][1];D=[-1]*v;D[root]=0
            layer=1<<root;S=layer;dd=0
            while layer:
                nxt=0
                for a in bits(layer):nxt|=f[a]
                layer=nxt&~S;S|=layer;dd+=1
                for b in bits(layer):D[b]=dd
            if S!=allv:continue
            layer=1<<root;S=layer
            while layer:
                nxt=0
                for a in bits(layer):nxt|=g[a]
                layer=nxt&~S;S|=layer
            if S!=allv:continue
            period=0
            for j,a,b in F:period=math.gcd(period,D[a]+1-D[b])
            if period and n%period==0:
                kept.append(mask)
                if len(kept)>limit:raise Limit
    P={tuple((m>>j)&1 for j in range(e)) for m in kept+[1<<j for j in anchors]}
    return P,dict(support_masks_tested=tested,dominated_supports=skips,profile_count_is_reduced=True)

def capped_walks(q,k,n,d,limit,clock):
    """Finite automaton on clipped counts; exact frontier repeats permit skipping lengths."""
    v=q**(k-1);e=v*q
    if e>72:raise Limit
    b=d+1;pw=[b**i for i in range(e)];out=set();actual=0;skips=0
    allsym=[]
    for a in range(v):
        allsym.append([(j%v,pw[j]) for j in range(q*a,q*a+q)])
    for start in range(v):
        F={(0,start)};snap={};depth=0
        while depth<n:
            if len(F)<=750 and len(snap)<256:
                key=frozenset(F)
                if key in snap:
                    step=depth-snap[key];skip=(n-depth)//step
                    if skip:
                        depth+=step*skip;skips+=step*skip
                        if depth==n:break
                else:snap[key]=depth
            clock.tick(len(F));actual+=1
            F={(z+(p if z//p%b<d else 0),y) for z,x in F for y,p in allsym[x]}
            if len(F)>max(4096,limit*12):raise Limit
            depth+=1
        for z,y in F:
            if y!=start:continue
            out.add(tuple(z//p%b for p in pw))
            if len(out)>limit:raise Limit
    return out,dict(layers_computed=actual,layers_skipped=skips)

def shortcuts(q,k,n,r):
    if q==1 or r>=n:return 1,'single-state'
    if k==1:
        if r==0:return math.comb(n+q-1,q-1),'composition-count'
        if q==2:return n//(r+1)+1,'binary-letters'
        if n-r<=(n+q-1)//q:return q,'pure-state-threshold'
        if q*(n-r-1)-n<=r:return q+1,'pure-states-plus-core'
    if q==2 and k==2:
        h=n//2
        if r==0:return n*n//4+2 if n>1 else 2,'pair-profile-count'
        if r==1:return (3 if n==2 else h*(h+1)//2+2),'two-per-row'
        if r==2:return 2+(n*n//4+1)//4,'pair-radius-two'
        if n==2:return 3,'length-two'
        d=n-r
        if n%2 and d==1:return 2,'odd-loop'
        t=(2*(d-1)+2*((d-1)//2)+1) if n%2==0 else (3*d-3 if d%2==0 else 3*d-4)
        if n>=t:return 3,'pair-three'
        if r>=h or (n%4==2 and r==h-1):return 4,'pair-four'
        if r==h-1:return 5,'pair-five'
        if n>=40 and 5*r>=2*n-(5 if n%2 else 4):return 6,'pair-six'
    if k<=100:
        def phi(a):
            y=sum(math.gcd(a,j)==1 for j in range(1,a+1));return y
        S=sum(phi(j)*q**(k//j) for j in range(1,k+1) if k%j==0)//k
        L=q**k-S+1
        if q==2 and 1<=k<=5:L=(1,2,4,6,12)[k-1]
        d=n-r
        if (n%k==0 or d>=2*k-1) and d<=(n+S*L-1)//(S*L):return S,'necklace-bound-attained'
    return None

def overlap_graph(P,d,clock):
    """Incompatibility, stored as bit sets. Disjoint supports fast-path."""
    n=len(P);A=[0]*n
    sparse=[tuple((j,x) for j,x in enumerate(p) if x) for p in P]
    masks=[sum(1<<j for j,x in a) for a in sparse]
    for i,p in enumerate(P):
        z=0;a=sparse[i];m=masks[i]
        for j in range(i):
            t=0
            if m&masks[j]:
                o=P[j]
                u=a if len(a)<=len(sparse[j]) else sparse[j]
                other=o if u is a else p
                for k,x in u:
                    y=other[k];t+=x if x<y else y
                    if t>=d:break
            if t<d:A[j]|=1<<i;z|=1<<j
        A[i]|=z;clock.tick(i+1)
    return A

def components(A,V,flip=False):
    while V:
        todo=V&-V; reached=0
        while todo:
            b=todo&-todo;todo^=b
            if reached&b:continue
            reached|=b
            a=A[b.bit_length()-1];a=~a if flip else a
            todo|=a&V&~reached
        yield reached
        V^=reached

def reduce_dom(A,V,clock):
    # Safe even for unequal neighborhoods: u inherits v's color.
    S=sorted(bits(V),key=lambda j:(A[j]&V).bit_count())
    for i,u in enumerate(S):
        hu=A[u]&V
        for v in S[i+1:]:
            if hu&~A[v]==0:
                V^=1<<u;break
        clock.tick(len(S)-i)
    return V

def bounds(A,V,clock):
    deg={u:(A[u]&V).bit_count() for u in bits(V)}
    # Clique witnesses: choose by current remaining degree, use several starts.
    best=[]
    for start in sorted(deg,key=deg.get,reverse=True)[:12]:
        W=A[start]&V;C=[start]
        while W:
            a=max(bits(W),key=lambda j:(A[j]&W).bit_count());C.append(a);W&=A[a]
        if len(C)>len(best):best=C
    # Greedy DSATUR upper; color masks are graph independent sets by construction.
    forbidden={u:0 for u in deg};W=V;used=0
    while W:
        u=max(bits(W),key=lambda j:(forbidden[j].bit_count(),deg[j]))
        W^=1<<u;color=(~forbidden[u])&-(~forbidden[u]);used=max(used,color.bit_length())
        for v in bits(A[u]&W):forbidden[v]|=color
        clock.tick()
    return best,used,deg

def decide(A,V,k,C,deg,clock):
    dict_mask=[0]*len(A);W=V
    for i,u in enumerate(C):
        b=1<<i;W^=1<<u
        for v in bits(A[u]&W):dict_mask[v]|=b
    full=(1<<k)-1
    def rec(W,used):
        clock.tick()
        forced=[]
        for _ in range(V.bit_count()):
            if not W:
                for v,m in reversed(forced):dict_mask[v]=m
                return True
            u=-1;score=(-1,-1)
            for x in bits(W):
                f=dict_mask[x]
                if f==full:
                    for v,m in reversed(forced):dict_mask[v]=m
                    return False
                z=(f.bit_count(),deg[x])
                if z>score:u=x;score=z
            W^=1<<u
            avail=full&~dict_mask[u]&((1<<min(k,used+1))-1)
            if not avail:
                for v,m in reversed(forced):dict_mask[v]=m
                return False
            if avail&(avail-1):break
            used=max(used,avail.bit_length())
            for v in bits(A[u]&W):
                old=dict_mask[v]
                if not old&avail:
                    forced.append((v,old));dict_mask[v]=old|avail
        else:
            for v,m in reversed(forced):dict_mask[v]=m
            return not W
        while avail:
            b=avail&-avail;avail^=b;undo=[]
            for v in bits(A[u]&W):
                old=dict_mask[v]
                if not old&b:undo.append((v,old));dict_mask[v]=old|b
            ans=rec(W,max(used,b.bit_length()))
            for v,m in reversed(undo):dict_mask[v]=m
            if ans:
                for v,m in reversed(forced):dict_mask[v]=m
                return True
        for v,m in reversed(forced):dict_mask[v]=m
        return False
    return rec(W,len(C))

def peel_simplicial(A,V,clock):
    """One color may cover an entire compatible neighborhood if it is independent."""
    used=0
    while V:
        cand=sorted(bits(V),key=lambda j:(A[j]&V).bit_count(),reverse=True)
        for u in cand[:min(len(cand),52)]:
            W=V&~A[u]
            clock.tick()
            if all(A[j]&W==0 for j in bits(W)):
                used+=1;V^=W;break
        else:break
    return used,V

def color(A,clock,known=(1,None)):
    # 3 sparse/bitset structural reductions are exact independently of the search.
    def go(V,known=(1,None)):
        m=V.bit_count()
        if m<=1:return m,m
        off,W=peel_simplicial(A,V,clock)
        if off:
            a,b=go(W,(max(1,known[0]-off),None if known[1] is None else known[1]-off))
            return a+off,b+off
        ds=list(components(A,V))
        if len(ds)>1:
            p=[go(x) for x in ds];return max(x[0] for x in p),max(x[1] for x in p)
        ds=list(components(A,V,True))
        if len(ds)>1:
            p=[go(x) for x in ds];return sum(x[0] for x in p),sum(x[1] for x in p)
        if m<=900:
            W=reduce_dom(A,V,clock)
            if W!=V:return go(W,known)
        C,hi,deg=bounds(A,V,clock)
        lo=max(known[0],len(C))
        if known[1] is not None:hi=min(hi,known[1])
        assert lo<=hi
        while lo<hi:
            k=(lo+hi)//2
            try:ok=decide(A,V,k,C,deg,clock)
            except Limit:return lo,hi
            if ok:hi=k
            else:lo=k+1
        return lo,hi
    return go((1<<len(A))-1,known)

def solve(q,k,n,r,seconds=8,limit=2600,use_shortcuts=True,known=(1,None),raw=None):
    assert q>=1 and 1<=k<=n and r>=0
    if use_shortcuts and (fast:=shortcuts(q,k,n,r)):
        z,method=fast;return dict(exact=z,lower=z,upper=z,route=method)
    if r>=n:return dict(exact=1,lower=1,upper=1,route='single-state')
    C=Budget(seconds); d=n-r; meta={}
    try:
        # Fixed small delta can be much cheaper in the clipped automaton.
        e=q**k;v=e//q
        lex=False
        if n<=30 and e<=4096 and q**n<=250000:
            dim=e-v
            est=math.comb(n+dim,dim)
            lex=est>4*max(1,q**n//n)
        if raw is not None:
            P={capof(p,d) for p in raw};route='cached-circulations'
        elif d==1 and q>1 and e-q<=16 and n>=v*e+v*(v-1):
            try:
                inner=Budget(min(2,seconds*.8),500000)
                P,meta=minimal_supports(q,k,n,limit,inner);route='eventual-support-periods'
            except Limit:
                P,meta=capped_walks(q,k,n,d,limit*2,C);route='clipped-automaton'
        elif lex:
            P=necklaces(q,k,n,d,limit*4,C);route='rotation-necklaces'
        elif d<=3 and e<=27 and (n>9 or d==1):
            try:
                inner=Budget(min(2,seconds/3),800000)
                P,meta=capped_walks(q,k,n,d,limit*2,inner);route='clipped-automaton'
            except Limit:P=flows(q,k,n,d,limit*4,C);route='connected-circulations'
        else:P=flows(q,k,n,d,limit*4,C);route='connected-circulations'
        P=sorted(P)
        if r==0:
            z=len(P);return dict(exact=z,lower=z,upper=z,profiles=z,route=route)
        size=len(P)
        anchors=[j*((q**k-1)//(q-1)) for j in range(q)] if q>1 else [0]
        P=[p for p in P if all(p[j]<d for j in anchors)]
        if not P:return dict(exact=q,lower=q,upper=q,profiles=size,after_anchors=0,route=route,work=C.work,**meta)
        if len(P)>limit:raise Limit
        A=overlap_graph(P,d,C)
    except Limit:return dict(exact=None,lower=q,upper=None,route='profile/graph budget reached')
    lower=max(1,known[0]-q); upper=None if known[1] is None else known[1]-q
    try:lo,hi=color(A,C,(lower,upper))
    except (Limit,RecursionError):lo,hi=lower,min(len(P),upper or len(P))
    lo+=q;hi+=q
    return dict(exact=lo if lo==hi else None,lower=lo,upper=hi,profiles=size,after_anchors=len(P),route=route,work=C.work,**meta)

def curve(q,k,n,seconds,limit):
    """Exploit monotonicity: an entire interval is exact if endpoint values meet."""
    if n>5000:raise ValueError('curve supports lengths up to 5000; use single-query mode')
    memo={};intervals=[];clock=time.monotonic()
    raw=None
    try:
        if q**k<=32 and n<=500:
            raw=flows(q,k,n,n,limit*4,Budget(min(2,seconds/3),800000))
    except Limit:pass
    def at(r,lo=1,hi=None):
        if r not in memo:
            left=max(0.01,seconds-(time.monotonic()-clock))
            memo[r]=solve(q,k,n,r,min(left,max(0.05,seconds/5)),limit,known=(lo,hi),raw=raw)
        return memo[r]
    def fill(a,b,x,y):
        if x['exact']==y['exact'] and x['exact'] is not None:
            intervals.append(dict(first=a,last=b,exact=x['exact']));return
        if a+1>=b or time.monotonic()-clock>=seconds:
            intervals.append(dict(first=a,last=b,lower=y['lower'],upper=x['upper']));return
        t=(a+b)//2;z=at(t,y['lower'],x['upper'])
        fill(a,t,x,z);fill(t,b,z,y)
    fill(0,n,at(0),at(n))
    return dict(evaluations=memo,intervals=intervals,profile_cache_size=None if raw is None else len(raw))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('q',type=int);p.add_argument('k',type=int);p.add_argument('n',type=int);p.add_argument('r',type=int,nargs='?')
    p.add_argument('--seconds',type=float,default=8);p.add_argument('--limit',type=int,default=2600)
    p.add_argument('--no-shortcuts',action='store_true');p.add_argument('--curve',action='store_true')
    a=p.parse_args()
    if not (a.q>=1 and 1<=a.k<=a.n and a.seconds>0 and a.limit>0 and (a.curve or a.r is not None and a.r>=0)):p.error('Require q≥1, 1≤k≤n, r≥0, positive budgets')
    started=time.monotonic()
    ans=curve(a.q,a.k,a.n,a.seconds,a.limit) if a.curve else solve(a.q,a.k,a.n,a.r,a.seconds,a.limit,not a.no_shortcuts)
    print(json.dumps(ans|{'seconds':time.monotonic()-started},indent=2))
