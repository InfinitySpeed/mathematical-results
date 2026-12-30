"""Independent direct enumeration of complete coloring fibers (root-restricted spoke labels).
Components tested via retaining k-r whole projected matching factors, not the proof's strategy.
"""
from collections import defaultdict,Counter
from itertools import combinations
import random,time
R=random.Random(3012304)
stats=Counter()

def matchings(n,root):
    masks=[]
    def f(i,m):
        if i==n:
            if (m&1) and (m>>(n-1)&1):return
            masks.append(m);return
        f(i+1,m)
        if i and m>>(i-1)&1:return
        if root>=0 and root in (i,(i+1)%n):return
        f(i+1,m|(1<<i))
    f(0,0)
    return masks

def enum_fiber(n,roots,tot,limit=30000):
    k=len(roots)
    # Choose rooted colors first with sparse domains; free colors canonical nondecreasing masks.
    available=sum(1<<i for i,t in enumerate(tot) if t)
    domains=[]
    for root in roots:
        masks=[m for m in matchings(n,root) if m&~available==0]
        domains.append([(m,[i for i in range(n) if m>>i&1]) for m in masks])
    order=sorted(range(k),key=lambda j:(roots[j]<0,len(domains[j]),j))
    # Preserve canonical free-color order; no identical spoke roots in test (one spoke each).
    vals=tot[:];sol=[];nodes=0
    remavail=[]
    for j in range(k+1):
        a=[0]*n
        for c in order[j:]:
            u=0
            for m,es in domains[c]:u|=m
            for i in range(n):a[i]+=u>>i&1
        remavail.append(a)
    out=[0]*k
    def dfs(j,last):
        nonlocal nodes
        nodes+=1
        if nodes>500000 or len(sol)>limit:raise OverflowError
        if j==k:
            if not any(vals):sol.append(tuple(out))
            return
        c=order[j]
        for m,es in domains[c]:
            if roots[c]<0 and m<last:continue
            if any(not vals[i] for i in es):continue
            for i in es:vals[i]-=1
            if all(vals[i]<=remavail[j+1][i] for i in range(n)):
                out[c]=m
                dfs(j+1,m if roots[c]<0 else 0)
            for i in es:vals[i]+=1
    try:dfs(0,0)
    except OverflowError:return None,nodes
    return sol,nodes

def components(sol,roots,r):
    k=len(roots);parent=list(range(len(sol)))
    def find(x):
        while parent[x]!=x:parent[x]=parent[parent[x]];x=parent[x]
        return x
    # Match factors: rooted color includes its spoke vertex; free factors only rim bits.
    # All roots distinct, all free masks canonically sorted.
    postings={}
    for i,c in enumerate(sol):
        tokens=tuple((root,m) for root,m in zip(roots,c))
        for idx in combinations(range(k),max(0,k-r)):
            key=tuple(sorted(tokens[j] for j in idx))
            a=postings.setdefault(key,i);parent[find(a)]=find(i)
    return len({find(i) for i in range(len(sol))}),len(postings)

