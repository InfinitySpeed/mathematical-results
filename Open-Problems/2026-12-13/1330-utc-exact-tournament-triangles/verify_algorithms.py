import json,itertools,random,subprocess,sys
from collections import Counter
from math import comb
from tournament import *

def masks(n):
    E=list(combinations(range(n),2));ix={e:j for j,e in enumerate(E)}
    tr=[(1<<ix[i,j],1<<ix[j,k],1<<ix[i,k]) for i,j,k in combinations(range(n),3)]
    def score(w):
        return sum((not w&a and not w&b and bool(w&c)) or (bool(w&a) and bool(w&b) and not w&c) for a,b,c in tr)
    return E,[score(w) for w in range(1<<len(E))]
def brute(H,M,F):
    ret=Counter()
    w=M
    while True:
        ret[H[w|F]]+=1
        if not w:return ret
        w=(w-1)&M
def code(E,t):
    D=[];M=F=0
    for j,(e,v) in enumerate(zip(E,t)):
        if v==0:M|=1<<j
        elif v==1:D.append(e)
        else:D.append(e[::-1]);F|=1<<j
    return D,M,F
def all_small():
    L=[]
    for n in range(1,6):
        E,H=masks(n);ncase=ncomp=0;ranked=0
        best=(0,1,None)
        for t in product(range(3),repeat=len(E)):
            D,M,F=code(E,t)
            h=brute(H,M,F)
            got,active=exact_hist_width(n,D)
            width=max(h)-min(h)
            assert got==h and active<=3*width,(D,got,h,active,width)
            if width and active*best[1]>best[0]*width:best=(active,width,t)
            g=minimum(n,D)
            assert g==min(h),(D,h,g)
            assert minimum(n,D,g)==g
            if g:assert minimum(n,D,g-1) is None
            if n<=4:
                for k in range(max(H)+1):
                    assert exact_xp(n,D,k)==(k in h),(n,D,k,h)
                    ranked+=1
            ncase+=1;ncomp+=1<<M.bit_count()
        L.append((n,ncase,ncomp,ranked,best))
    print("ALL-ORIENTED-INPUTS",json.dumps(L),flush=True)

def forests():
    rng=random.Random(92127)
    tested=Counter()
    for n in range(2,7):
        E,H=masks(n)
        if n<6:MM=range(1<<len(E))
        else:
            MM=list(range(1<<len(E)));rng.shuffle(MM);MM=MM[:500]
        for M in MM:
            unknown=[E[i] for i in range(len(E)) if M>>i&1]
            r=len(unknown)-n+len(components(n,unknown))
            if r>2:continue
            profiles=[0,((1<<len(E))-1)^M]+[rng.getrandbits(len(E))&~M for _ in range(2)]
            for F in profiles:
                D=[e[::-1] if F>>i&1 else e for i,e in enumerate(E) if not M>>i&1]
                want=brute(H,M,F)
                got=exact_hist_near_forest(n,D)
                assert want==got,(n,D,want,got)
                if r==0:assert minimum_forest(n,D)==min(want)
                tested[r]+=1
    print("FOREST-AND-CYCLE-HISTOGRAMS",dict(sorted(tested.items())),flush=True)

def maxcut(n,E):
    masks=[(1<<u)|(1<<v) for u,v in E]
    return max(sum((b&e).bit_count()==1 for e in masks) for b in range(1<<(n-1)))
def cut_with_bridges(n,E):
    bridges=[]
    for e in E:
        if len(components(n,[f for f in E if f!=e]))>1:bridges.append(e)
    rem=[e for e in E if e not in bridges]
    z=len(bridges)
    for C in components(n,rem):
        ix={v:i for i,v in enumerate(C)}
        z+=maxcut(len(C),[(ix[u],ix[v]) for u,v in rem if u in ix and v in ix])
    return z,len(bridges)
def generate_cubic_examples():
    k4=list(combinations(range(4),2));k33=list(product(range(3),range(3,6)))
    prism=[(0,1),(0,2),(1,2),(3,4),(3,5),(4,5),(0,3),(1,4),(2,5)]
    cube=[(i,i^(1<<j)) for i in range(8) for j in range(3) if not i>>j&1]
    pet=[(i,(i+1)%5) for i in range(5)]+[(5+i,5+(i+2)%5) for i in range(5)]+[(i,i+5) for i in range(5)]
    big=[(4+u,4+v) for u,v in k4]+k4
    return [(4,k4),(6,k33),(6,prism),(8,cube),(10,pet),(8,big)]
def cubic_tests():
    rows=[]
    for n,E in generate_cubic_examples():
        m=len(E);assert 2*m==3*n
        A=equal_observed_complement(n,E)
        assert len(A)==comb(n,2)-m
        assert set(tuple(sorted(e)) for e in A).isdisjoint(set(tuple(sorted(e)) for e in E))
        assert set(Counter(u for u,v in A).values()) in ({(n-4)//2},set())
        target=maxcut(n,E)-n//2
        pure=set();hist=Counter()
        obs=Counter(u for u,v in A)
        for t in product((0,1),repeat=m):
            cnt=Counter(E[i][b] for i,b in enumerate(t))
            s=sum(cnt[v] in (0,3) for v in range(n));pure.add(s)
            T=comb(n,3)-sum(comb(obs[v]+cnt[v],2) for v in range(n))
            assert T==n*(n*n-4)//24-s
            hist[T]+=1
        assert max(pure)==target
        if target<n:assert pure==set(range(target+1))
        else:assert pure==set(range(n+1))-{n-1}
        N,F,b=connect_cubic(n,E)
        assert len(components(N,F))==1 and Counter(v for e in F for v in e)=={v:3 for v in range(N)}
        assert any(sum(x in F or x[::-1] in F for x in combinations(t,2))==3 for t in combinations(range(N),3))
        q,j=cut_with_bridges(N,F)
        assert q==maxcut(n,E)+b
        if N<=18:assert q==maxcut(N,F)
        O=equal_observed_complement(N,F)
        assert len(O)==comb(N,2)-len(F) and set(Counter(u for u,v in O).values())=={(N-4)//2}
        rows.append((n,sorted(pure),sorted(hist),N,j,q))
    print("CUBIC-COMPLETIONS-AND-GADGETS",json.dumps(rows),flush=True)

def small_strong():
    R=random.Random(934)
    out={}
    for n in (3,4,5,7,9,12):
        cyc=0;lo=None
        for _ in range(24):
            E=list(combinations(range(n),2))
            A=[(u,v) if R.randrange(2) else (v,u) for u,v in E]
            X=set(A)
            counts=sum(((i,j) in X and (j,k) in X and (k,i) in X) or ((j,i) in X and (k,j) in X and (i,k) in X)
                       for i,j,k in combinations(range(n),3))
            if len(scc(n,A))==1:
                assert counts>=n-2
                lo=counts if lo is None else min(lo,counts)
                cyc+=1
        out[n]=(cyc,lo)
    print("STRONG-LOWER-CONTROLS",out,flush=True)

if __name__=="__main__":
    all_small()
    forests()
    cubic_tests()
    small_strong()
