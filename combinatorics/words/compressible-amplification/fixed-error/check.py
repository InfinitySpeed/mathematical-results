"""Exact controls for ±1 formulas and finite-lattice density bounds."""
from collections import Counter
from fractions import Fraction
from itertools import product
from functools import cache

def direct(n,q,k):
    H=set()
    for w in product(range(q),repeat=n):
        h=[0]*(q**k)
        for i in range(n):
            pos=0
            for j in range(k):
                pos=q*pos+w[(i+j)%n]
            h[pos]+=1
        H.add(tuple(h))
    return H

def tol1_triples(n):
    if n==1:return 1
    return (2*n**4+4*n**3+188*n*n-6*n+9*(-1)**n*(6*n+35)+3168)//1152

def tol1_gf(n):
    if n==1:return 1
    total=2+(n%2==0)
    for x in range(1,n//3+1):
        total+=2*((n-3*x)//2+1)
    for x in range(1,n//3+1):
        for y in range(1,min(x,n-3*x)+1):
            for u in range((n-3*x-y)//2+1):
                L=n-3*x-y-2*u
                total+=(1 if x==y else 2)*((L+2)//2)
    return total

def tol1_bin_direct(P,n):
    if n==1:return 1
    groups=Counter(h[1:-1] for h in P)
    return sum((c+1)//2 for a,c in groups.items() if any(a))+2

def dist(x,y):
    return sum(abs(a-b) for a,b in zip(x,y,strict=True))

def cover(L,r):
    P=list(product(range(L),repeat=2))
    def adj(i,j):
        a,b=P[i];x,y=P[j]
        return max(abs(a-x),2*abs(b-y),abs(a-x+2*(b-y)))<=r
    def bits(S):
        while S:
            b=S&-S
            yield b.bit_length()-1
            S^=b
    G=[sum(1<<j for j in range(len(P)) if i!=j and adj(i,j)) for i in range(len(P))]
    def enumerate_cliques(R,P,X):
        if not(P|X):
            yield R
            return
        i=max(bits(P|X),key=lambda j:(P&G[j]).bit_count())
        for j in bits(P&~G[i]):
            z=1<<j
            yield from enumerate_cliques(R|z,P&G[j],X&G[j])
            P^=z;X|=z
    U=(1<<len(P))-1
    C=list(enumerate_cliques(0,U,0))
    bags=[[c for c in C if c>>i&1] for i in range(len(P))]
    @cache
    def opt(S):
        if not S:return 0
        i=min(bits(S),key=lambda i:len(bags[i]))
        return 1+min(opt(S&~c) for c in bags[i])
    return opt(U)

def check_tile(q,k,n):
    P=direct(n,q,k)
    loops=[sum(a*q**i for i in range(k)) for a in range(q)]
    imap={j:i for i,j in enumerate(loops)}
    idx=lambda h: not any(h[j] for j in range(len(h)) if j not in imap)
    for h in P:
        for h2 in P:
            if dist(h,h2)==2:
                diff={j for j,(u,v) in enumerate(zip(h,h2,strict=True)) if u!=v}
                assert diff<=set(loops)
    # Unique colour-zero representative in each translated q-point clique.
    tile={}
    for h in P:
        rho=sum(i*h[j] for i,j in enumerate(loops))%q
        x=list(h);x[loops[rho]]-=1;x[loops[0]]+=1
        x=tuple(x)
        assert sum(i*x[j] for i,j in enumerate(loops))%q==0
        tile.setdefault(x,[]).append(h)
    assert all(len(T)<=q and all(dist(x,y)<=2 for x in T for y in T) for T in tile.values())

if __name__=="__main__":
    for n in range(1,151): assert tol1_triples(n)==tol1_gf(n)
    for n in range(1,15): assert tol1_triples(n)==tol1_bin_direct(direct(n,2,3),n)
    for q,k,n in [(2,2,8),(2,3,7),(2,4,8),(3,2,5),(3,3,5),(4,2,4)]:
        check_tile(q,k,n)
    for r,A in [(0,1),(1,2),(2,4),(3,6),(4,11)]:
        for L in range(1,5):
            H=cover(L,r)
            assert Fraction(H,(L+r)**2)<=Fraction(1,A)<=Fraction(H,L*L)
    print("PASS: 150 coefficient checks, all binary words up to length 14, six multi-alphabet lattice checks and 20 exact box covers.")
    print("100 letters, binary triples, ±1:",tol1_triples(100))
    print("1000 letters, binary triples, ±1:",tol1_triples(1000))
