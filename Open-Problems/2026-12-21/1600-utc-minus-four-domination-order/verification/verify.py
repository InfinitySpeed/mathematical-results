from itertools import combinations
from random import Random
from collections import Counter

def graphs(path):
    for line in open(path):
        n,m,*e=map(int,line.split())
        yield n,list(zip(e[::2],e[1::2]))
def setup(n,edges):
    A=[1<<i for i in range(n)]
    for u,v in edges:A[u]|=1<<v;A[v]|=1<<u
    return A
def cover(A):
    a=[0]*(1<<len(A))
    for S in range(1,len(a)):
        b=S&-S;a[S]=a[S^b]|A[b.bit_length()-1]
    return a
def tree_bound(A,r):
    n=len(A);F=(1<<n)-1;B=[F^a for a in A]
    w=[sum(r**j*__import__('math').comb(k,j) for j in range(n%2,k+1,2)) for k in range(n+1)]
    U=sum(w[b.bit_count()] for b in B)
    if n==0:return U,U
    used={0};score=0
    while len(used)<n:
        p,v=max((w[(B[u]&B[v]).bit_count()],v) for u in used for v in range(n) if v not in used)
        used.add(v);score+=p
    return U,U-score
def leaf_formula(n,E,ell,r):
    H=setup(n,E);A=cover(H);F=(1<<n)-1
    U=sum(1<<i for i,l in enumerate(ell) if l);L=sum(ell)
    total=0
    for S,a in enumerate(A):
        if (F^a)&~U:continue
        Ls=sum(ell[i] for i in range(n) if S>>i&1)
        total+=(-r)**(S.bit_count()+L-Ls)*(1-r)**Ls
    return total

def extend(k,E,ell):
    E=E[:];f=k
    for i,x in enumerate(ell):
        for j in range(x):E.append((i,f));f+=1
    return f,E
def direct(n,E,r):
    F=(1<<n)-1
    return sum((-r)**S.bit_count() for S,a in enumerate(cover(setup(n,E))) if a==F)
def case(q,path):
    checks=Counter(); rng=Random(62011)
    for n,E in graphs(path):
        A=setup(n,E);F=(1<<n)-1
        cov=cover(A)
        for r in (4,6,8,10,16):
            positive=sum(r**S.bit_count() for S,d in enumerate(cov) if d!=F and S.bit_count()%2==n%2)
            v=sum((-r)**S.bit_count() for S,d in enumerate(cov) if d==F)
            U,T=tree_bound(A,r);assert positive<=T<=U
            assert (-1)**n*v>=(r-1)**n-T
            if T<U:checks['strict overlap improvements']+=1
            if T<(r-1)**n<=U:checks['extra sign certificates']+=1
            checks['parity/tree cases']+=1
        if rng.randrange(4)==0:
            ell=[0]*n
            for _ in range(rng.randrange(1,6)):ell[rng.randrange(n)]+=1
            k,X=extend(n,E,ell)
            for r in (4,6,8):
                v=direct(k,X,r);assert v==leaf_formula(n,E,ell,r)
                Wmask=sum(1<<j for j,x in enumerate(ell) if not x)
                Q=[i for i in range(n) if Wmask>>i&1]; M={x:j for j,x in enumerate(Q)}; Z=[(M[u],M[v])for u,v in E if u in M and v in M]
                assert (v-(-r)**sum(ell)*direct(len(Q),Z,r))%((r-1)**min(x for x in ell if x))==0
                checks['direct leaf and modular checks']+=1
    return checks
if __name__=='__main__':
    import sys
    for n in (12,13,14,100,1000):
        d=max(k for k in range(n) if n*(5**k+(-1)**(n+k)*3**k)<2*3**n)
        print('order',n,'minimum degree sufficient',n-1-d)
    print(case(4,sys.argv[1] if len(sys.argv)>1 else 'atlas.txt'))
