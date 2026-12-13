#!/usr/bin/env python3
"""Independent constrained transition search for the height-three arc-generated membership reduction."""
import itertools, json, random
def formula_clauses(n):
    return [tuple(2*i+sign-1 for i,sign in enumerate(P) if sign)
            for P in itertools.product(range(3),repeat=n) if any(P)]
def assignment(n,F):
    return next((t for t in range(1<<n)
                 if all(any(((t>>(v//2))&1)==v%2 for v in clause) for clause in F)),None)
def gadget(n,F):
    A=len(F);B=A;C=A+2*n;t=C+2*n
    E=[(i,B+v) for i,Q in enumerate(F) for v in Q]
    for v in range(2*n):E.extend(((B+v,C+v),(B+v,C+(v^1)),(C+v,t)))
    G=(t+1,E,(t,)*A+tuple(C+v for v in range(2*n))+(t,)*(2*n+1))
    return G
def apply(N,E,W):
    z=list(range(N))
    for a,b in W:
        assert (a,b) in E
        z=[b if x==a else x for x in z]
    return tuple(z)
def direct(n,F,x):
    A=len(F);B=A;C=A+2*n;t=C+2*n
    good=[2*k+((x>>k)&1) for k in range(n)]
    W=[(C+v,t) for v in range(2*n)]+[(B+v,C+v) for v in good]
    for a,Q in enumerate(F):
        v=next(v for v in Q if v in good)
        W.extend(((a,B+v),(B+v,C+(v^1)),(C+(v^1),t)))
    W.extend((B+(v^1),C+(v^1)) for v in good)
    return W
def exhaustive(N,E,target,cap=3000000):
    # Because vertex numbering increases on every arc, suffix dynamic closure suffices.
    out=[[] for _ in range(N)]
    for a,b in E:assert a<b;out[a].append(b)
    reach=[0]*N
    for a in range(N-1,-1,-1):
        reach[a]=1<<a
        for b in out[a]:reach[a]|=reach[b]
    # Tokens sharing a prescribed target are interchangeable in this search.
    # An occupied vertex records the common target of its whole cohort; the
    # empty marker is -1. Any accepted transition lifts to the same arc
    # operation on all original tokens, and does not erase any cohort.
    init=tuple(target);todo=[init];seen={init};nodes=0
    while todo:
        f=todo.pop();nodes+=1
        if all(x==-1 or i==x for i,x in enumerate(f)):return True,nodes
        if nodes>=cap:return None,nodes
        for a,b in E:
            u=f[a]
            if u==-1 or ((reach[b]>>u)&1)==0 or f[b] not in (-1,u):continue
            g=list(f);g[a]=-1;g[b]=u;g=tuple(g)
            if g not in seen:seen.add(g);todo.append(g)
    return False,nodes
def check(n,F,run=True):
    N,E,f=gadget(n,F);truth=assignment(n,F)
    assert max(map(lambda i:sum(u==i for u,v in E),range(N)))<=3
    assert sum(not any(u==i for u,v in E) for i in range(N))==1
    if truth is not None:assert apply(N,E,direct(n,F,truth))==f
    if run:
        ans,nodes=exhaustive(N,E,f)
        assert ans==(truth is not None),(n,F,ans,nodes,truth)
        return (int(ans),nodes)
    return int(truth is not None),0
def run():
    R=[]
    for n in (1,2):
        Q=formula_clauses(n);checks=sat=nodes=0
        for k in range(1<<len(Q)):
            F=[q for i,q in enumerate(Q) if (k>>i)&1]
            k1,n1=check(n,F)
            checks+=1;sat+=k1;nodes+=n1
        R.append(dict(n=n,formulas=checks,satisfiable=sat,exact_state_visits=nodes))
    n=3;Q=formula_clauses(3);direct_checks=sat=nodes=ex=0
    for k in range(1,4):
        for F in itertools.combinations(Q,k):
            ans,_=check(n,F,False);direct_checks+=1;sat+=ans
    rng=random.Random(3011330);samples=[[(0,),(1,),(2,),(3,),(4,),(5,)]]
    for k in range(1,8):
        for j in range(32):samples.append(rng.sample(Q,k))
    sampleSat=0
    for F in samples:
        k1,n1=check(n,F)
        ex+=1;nodes+=n1;sampleSat+=k1
    R.append(dict(n=3,formulas=direct_checks,satisfiable=sat,exhaustive_sample=ex,sample_satisfiable=sampleSat,exact_state_visits=nodes))
    print(json.dumps(R,sort_keys=True))
if __name__=="__main__":run()
