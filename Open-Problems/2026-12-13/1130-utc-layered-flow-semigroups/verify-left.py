#!/usr/bin/env python3
"""Independent left-composition BFS; powerset copy and ordinal composition controls."""
import itertools, json, collections, hashlib, sys, pathlib
def arcset(n, only_up):
    return [(u,v) for u in range(n) for v in range(n) if (u<v if only_up else u!=v)]
def digraphs(n,only_up):
    es=arcset(n,only_up)
    for k in range(1<<len(es)):
        yield k, [e for i,e in enumerate(es) if (k>>i)&1]
def bfs(n,E):
    f=tuple(range(n)); Q=[f]; reach={f:0}
    for f in Q:
        for i,j in E:
            if f[i]==f[j]:
                continue
            g=f[:i]+(f[j],)+f[i+1:]
            if g not in reach:
                Q.append(g);reach[g]=reach[f]+1
    return reach
def height_ok(n,E):
    outs=[set() for _ in range(n)]
    for i,j in E:outs[i].add(j)
    return not any(outs[c] for a,b in E for c in outs[b])
def fibres(view,n,E):
    for r in range(n):
        S={1<<r};Q=list(S)
        for B in Q:
            for i,j in E:
                made=(B&~(1<<i))|(((B>>j)&1)<<i)
                if made not in S: S.add(made);Q.append(made)
        T={sum(1<<i for i in range(n) if F[i]==r) for F in view}
        assert S==T
        yield len(S)
def DAG_table(n):
    h=hashlib.sha256(); nmap=0; ng=0; fl=0;mc={}
    for k,E in digraphs(n,True):
        if not height_ok(n,E):continue
        X=bfs(n,E)
        ng+=1;nmap+=len(X)
        S=n-len({u for u,v in E});mc[S]=max(mc.get(S,0),max(X.values()))
        if n<=5 or k%211==0:fl+=sum(fibres(X,n,E))
        for f,l in sorted(X.items()):h.update((str(k)+':'+''.join(map(str,f))+':'+str(l)+'\n').encode())
    return dict(n=n,graphs=ng,maps=nmap,raw_length_sha256=h.hexdigest(),attainablePreimageSets=fl,peaks=mc)
def arbitrary_table(n):
    C=collections.Counter()
    for k,E in digraphs(n,False):
        X=bfs(n,E)
        C['graphs']+=1; C['maps']+=len(X)
        C['supports']+=sum(fibres(X,n,E))
        S=n-len({u for u,v in E})
        P={sum(1<<i for i,(a,b) in enumerate(zip(f,g)) if a==b) for f in X for g in X}
        assert len(P)==1<<(n-S)
        C['equalizerSets']+=len(P)
    return dict(n=n,**C)
def R():
    return {'dag':[DAG_table(i) for i in range(1,7)],'all':[arbitrary_table(i) for i in range(1,5)]}
if __name__=='__main__':
    out=R()
    if len(sys.argv)>1:assert out==json.loads(pathlib.Path(sys.argv[1]).read_text())
    print(json.dumps(out,sort_keys=True))
