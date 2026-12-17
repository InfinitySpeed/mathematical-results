"""Exact minimum deterministic states for bounded cyclic k-block queries."""
from argparse import ArgumentParser
from fractions import Fraction
from functools import cache
from itertools import combinations, product
from math import comb
import json
import sys

def word_profile(word,q,k):
    n=len(word)
    x=[0]*(q**k)
    for i in range(n):
        pos=0
        for t in range(k):
            pos=q*pos+word[(i+t)%n]
        x[pos]+=1
    return tuple(x)

def necklaces(n,q):
    # Every cyclic orbit has a lexicographically minimal representative.
    # This generation is independently compared with all words in --test.
    a=[0]*(n+1)
    def visit(t,p):
        if t>n:
            if n%p==0:
                yield tuple(a[1:])
            return
        a[t]=a[t-p]
        yield from visit(t+1,p)
        for j in range(a[t-p]+1,q):
            a[t]=j
            yield from visit(t+1,t)
    yield from visit(1,1)

def from_words(n,q,k):
    return {word_profile(w,q,k) for w in necklaces(n,q)}

def compositions(n,m):
    for bars in combinations(range(n+m-1),m-1):
        p=-1; cs=[]
        for j in bars:
            cs.append(j-p-1);p=j
        cs.append(n+m-2-p)
        yield tuple(cs)

def is_cyclic_profile(x,q,k):
    v=q**(k-1)
    balance=[0]*v
    neigh={}
    for e,w in enumerate(x):
        if not w:continue
        a,b=e//q,e%v
        balance[a]+=w
        balance[b]-=w
        neigh.setdefault(a,set()).add(b)
        neigh.setdefault(b,set()).add(a)
    if any(balance) or not neigh:return False
    seen={next(iter(neigh))}
    todo=list(seen)
    while todo:
        for j in neigh[todo.pop()]:
            if j not in seen:
                seen.add(j);todo.append(j)
    return len(seen)==len(neigh)

def from_flows(n,q,k):
    return {x for x in compositions(n,q**k) if is_cyclic_profile(x,q,k)}

def binary_pairs(n):
    return {(n,0,0,0),(0,0,0,n)}|{(a,b,b,n-a-2*b)
         for b in range(1,n//2+1) for a in range(n-2*b+1)}

def profiles(n,q,k):
    if (q,k)==(2,2):return sorted(binary_pairs(n))
    if k==1:return list(compositions(n,q))
    return sorted(from_flows(n,q,k) if comb(n+q**k-1,n)<q**n//n else from_words(n,q,k))

def distance(x,y):
    return sum(abs(u-v) for u,v in zip(x,y,strict=True))

def bits(s):
    while s:
        b=s&-s
        yield b.bit_length()-1
        s^=b

def compatibility(P,r):
    r2=2*Fraction(r)
    G=[0]*len(P)
    for i,x in enumerate(P):
        for j,y in enumerate(P[:i]):
            if distance(x,y)<=r2:
                G[i]|=1<<j;G[j]|=1<<i
    return G

def maxcliques(G):
    def bk(R,P,X):
        if not (P|X):
            yield R
            return
        p=max(bits(P|X),key=lambda j:(P&G[j]).bit_count())
        for j in bits(P&~G[p]):
            b=1<<j
            yield from bk(R|b,P&G[j],X&G[j])
            P^=b
            X|=b
    return list(bk(0,(1<<len(G))-1,0))

def pair_cliques(P,r):
    # On a+b+b+c=n, half-L1 equals max of the differences of a,2b,c.
    # A maximal clique is the intersection of 3 bands of width floor(r).
    n=sum(P[0]);r=r.numerator//r.denominator
    ix={(b,a):i for i,(a,b,_,c) in enumerate(P)}
    C=set()
    for b,a in ix:
        for al in range(max(0,a-r),a+1):
            c=n-2*b-a
            for cl in range(max(0,c-r),c+1):
                m=0
                for d in range(b,min(n//2,b+r//2)+1):
                    for y in range(max(al,n-2*d-cl-r),min(al+r,n-2*d-cl)+1):
                        i=ix.get((d,y))
                        if i is not None:m|=1<<i
                if m:C.add(m)
    buckets=[[] for _ in P]
    ans=[]
    for m in sorted(C,key=lambda m:(-m.bit_count(),m)):
        i=(m&-m).bit_length()-1
        if not any((c&m)==m for c in buckets[i]):
            ans.append(m)
            for j in bits(m):buckets[j].append(m)
    return ans

def exact_cover(G,C):
    count=len(G)
    pool=[[] for _ in G]
    for m in C:
        for i in bits(m):pool[i].append(m)
    sys.setrecursionlimit(max(sys.getrecursionlimit(),4*count+100))
    @cache
    def packing(S):
        # Greedily choose pairwise incompatible vertices. Each must occupy
        # a different state. This is a lower bound, even if not maximum.
        k=0
        while S:
            i=min(bits(S),key=lambda j:(G[j]&S).bit_count())
            k+=1
            S&=~(G[i]|1<<i)
        return k
    @cache
    def search(S):
        if not S:return ()
        i=min(bits(S),key=lambda j:len(pool[j]))
        sets=sorted({m&S for m in pool[i]},key=lambda m:(-m.bit_count(),m))
        A=(1<<i,)+search(S^(1<<i)) if len(sets)==1 and sets[0]==1<<i else None
        if A is not None:return A
        # A greedy cover is an upper bound and supplies a witness.
        cur=S
        upper=[]
        while cur:
            j=min(bits(cur),key=lambda j:len(pool[j]))
            m=max((x&cur for x in pool[j]),key=int.bit_count)
            upper.append(m);cur^=m
        best=tuple(upper)
        lb=packing(S)
        if lb==len(best):return best
        larger=[]
        for m in sets:
            if any((m&c)==m for c in larger):continue
            larger.append(m)
            rest=S^m
            if 1+packing(rest)>=len(best):continue
            w=(m,)+search(rest)
            if len(w)<len(best):best=w
            if len(best)==lb:break
        return best
    A=(1<<count)-1
    ans=search(A)
    assert sum(m.bit_count() for m in ans)==count
    assert A==sum(ans) # With the counts, this also verifies disjoint coverage.
    assert all(all((m^(1<<i))&~G[i]==0 for i in bits(m)) for m in ans)
    return ans,search.cache_info().currsize

def minimum(n,q,k,r,generic=False):
    r=Fraction(r)
    assert n>=1 and q>=1 and k>=1 and r>=0
    if r>=n or q==1:return 1, None, 1
    P=profiles(n,q,k)
    G=compatibility(P,r)
    C=pair_cliques(P,r) if (q,k)==(2,2) and not generic else maxcliques(G)
    ans,nodes=exact_cover(G,C)
    return len(ans),[[P[i] for i in bits(m)] for m in ans],nodes

def decode(group, weights):
    """Optimal worst-case output for a class and one rational score query."""
    weights=tuple(map(Fraction,weights))
    scores=[sum(a*b for a,b in zip(x,weights,strict=True)) for x in group]
    return (min(scores)+max(scores))/2

def inclusion_exclusion(count,C):
    # Independent exact formula; practical only for tiny universes.
    coefficients=[0]*(len(C)+1)
    for u in range(1<<count):
        z=sum(1 for c in C if not c&u)
        coefficients[z]+=(-1 if u.bit_count()%2 else 1)
    for j in range(count+1):
        ways=sum(a*z**j for z,a in enumerate(coefficients) if a)
        assert ways>=0
        if ways:return j
    raise AssertionError("no cover")

def embed_graph(count,edges):
    D=max(2,max(sum(i in e for e in edges) for i in range(count)))
    P=[]
    for i in range(count):
        v=[int(i in e) for e in edges]
        for j in range(count):
            d=sum(j in e for e in edges)
            v.extend([int(i==j)]*(D-d))
        P.append(tuple(v))
    return P,D-1

def brute_color(G):
    N=len(G)
    for lim in range(1,N+1):
        cols=[0]*lim
        def go(i,opened):
            if i==N:return True
            for c in range(min(lim,opened+1)):
                if cols[c]&~G[i]:continue
                cols[c]|=1<<i
                if go(i+1,max(opened,c+1)):return True
                cols[c]^=1<<i
            return False
        if go(0,0):return lim
    return 0

def test():
    tests=0
    for q in (2,3):
        for k in range(1,5 if q==2 else 4):
            for n in range(1,7 if q==2 else 5):
                if comb(n+q**k-1,n)>40000:continue
                P=sorted(from_flows(n,q,k))
                assert set(P)==from_words(n,q,k)
                assert set(P)=={word_profile(w,q,k) for w in product(range(q),repeat=n)}
                for r in range(n+1):
                    G=compatibility(P,r)
                    C=maxcliques(G)
                    if (q,k)==(2,2):assert set(C)==set(pair_cliques(P,Fraction(r)))
                    z, _=exact_cover(G,C)
                    if len(P)<=15:
                        assert len(z)==brute_color(G)
                        if len(P)<=10:assert len(z)==inclusion_exclusion(len(P),C)
                        tests+=1
    for n in range(3,23):
        D,_,_=minimum(n,2,2,2)
        assert D==2+(n*n//4+1)//4
    for n in range(4,23):
        for r in (n//2, (2*n)//3-(n%6 in (3,5)),n-1,n):
            v,_,_=minimum(n,2,2,r)
            assert v==(1 if r>=n else 2 if n%2 and r==n-1 else 3 if r>=2*n//3-(n%6 in (3,5)) else 4)
    N=5
    pairs=list(combinations(range(N),2))
    for mask in range(1<<len(pairs)):
        edges=[e for i,e in enumerate(pairs) if mask>>i&1]
        P,r=embed_graph(N,edges)
        G=compatibility(P,r)
        expected=[0]*N
        for i,j in edges:
            expected[i]|=1<<j;expected[j]|=1<<i
        assert G==expected
    print(f"PASS: {tests} independent coloring comparisons; all tested flow/profile, pair-clique and known-formula controls; 1024 exact graph embeddings.")

if __name__=="__main__":
    p=ArgumentParser()
    p.add_argument("n",type=int,nargs="?");p.add_argument("q",type=int,nargs="?")
    p.add_argument("k",type=int,nargs="?");p.add_argument("r",nargs="?")
    p.add_argument("--test",action="store_true");p.add_argument("--partition",action="store_true")
    a=p.parse_args()
    if a.test:test()
    else:
        z,w,ns=minimum(a.n,a.q,a.k,a.r)
        print(json.dumps({"minimum":z,"memo_states":ns,**({"partition":w} if a.partition else {})}))
