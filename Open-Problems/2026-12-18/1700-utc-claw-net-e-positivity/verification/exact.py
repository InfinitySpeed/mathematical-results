#!/usr/bin/env python3
from collections import defaultdict
from functools import lru_cache
from random import Random
import subprocess,sys

def add(C, B, u=1, k=0):
    for p,c in B.items():
        q=tuple(sorted(p+( (k,) if k else () ),reverse=True))
        C[q]+=u*c

def times(A,B):
    C=defaultdict(int)
    for p,a in A.items():
        for q,b in B.items():
            C[tuple(sorted(p+q,reverse=True))]+=a*b
    return C

@lru_cache(None)
def newton(n):
    C=defaultdict(int,{(n,):(-1)**(n-1)*n})
    for j in range(1,n):
        add(C,newton(n-j),(-1)**(j-1),j)
    return C

@lru_cache(None)
def parts(n,u):
    return [()] if n==0 else [(i,)+p for i in range(min(n,u),0,-1) for p in parts(n-i,i)]

def exact(g):
    n=ord(g[0])-63
    b=''.join(format(ord(c)-63,'06b') for c in g[1:])
    E=[(1<<i)|(1<<j) for k,(i,j) in enumerate((i,j) for j in range(n) for i in range(j)) if b[k]=='1']
    whole=(1<<n)-1
    A=[not any(S&e==e for e in E) for S in range(whole+1)]
    c=[0]*(whole+1)
    for S in range(1,whole+1):
        t=S&-S
        Y=S^t
        V=Y
        z=int(A[S])
        # subtract terms in which the first connected component is a strict subset
        while V:
            z-=A[V]*c[S^V]
            V=(V-1)&Y
        c[S]=z
    @lru_cache(None)
    def F(S):
        if S==0:return {():1}
        t=S&-S
        Y=S^t
        V=Y
        out=defaultdict(int)
        while True:
            w=c[V|t]
            if w:add(out,F(Y^V),w,1+V.bit_count())
            if not V:break
            V=(V-1)&Y
        return out
    q=defaultdict(int)
    for p,x in F(whole).items():
        if x:
            r={():x}
            for j in p:r=times(r,newton(j))
            add(q,r)
    return [q[tuple(sum(j>=i for j in mu) for i in range(1,mu[0]+1))] for mu in parts(n,n)]

for path in sys.argv[1:]:
    a=open(path).read().splitlines()
    n=ord(a[0][0])-63
    s=Random(741919+n).sample(a,min(len(a),36))
    v=subprocess.run(['./census',str(n),'dump'],input='\n'.join(s)+'\n',text=True,capture_output=True,check=True)
    rows=[r.split() for r in v.stdout.splitlines()]
    assert len(rows)==len(s)
    for g,*co in rows:
        ex=exact(g)
        assert ex==list(map(int,co)) and min(ex)>=0,(g,ex,co)
    print(n,len(rows),'complete elementary-basis coefficient vectors matched',flush=True)
