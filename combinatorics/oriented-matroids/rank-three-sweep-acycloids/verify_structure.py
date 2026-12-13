import itertools as I, math,json
from collections import Counter
with open("structural-receipt.json") as f:RECEIPT=json.load(f)
def permdata(n):
    E=list(I.combinations(range(n),2));P=list(I.permutations(range(n)))
    def mask(p):
        loc={a:i for i,a in enumerate(p)}
        return sum((loc[i]>loc[j])<<k for k,(i,j) in enumerate(E))
    W={mask(w):w for w in P}
    return E,W,(1<<len(E))-1
def isosimple(S,full):
    T=set(S)
    ar={x:[1<<i for i in range(full.bit_length()) if x^(1<<i) in T] for x in T}
    return all(x==y or any((x^y)&e for e in ar[x]) for x in T for y in T)
def rank(S,t):
    for k in range(1,t+1):
        for e in I.combinations(range(t),k):
            d=sum(1<<j for j in e)
            if len({x&d for x in S})==2**k:break
        else:return k-1
    return t
def check_small(n):
    E,W,F=permdata(n);rep=sorted(w for w in W if w<(w^F))
    index={k:i for i,k in enumerate(E)}
    count=Counter(); shapes=set()
    for w in W.values():
        for cuts in range(1<<(n-1)):
            block={};s=0
            for i,a in enumerate(w):
                block[a]=s
                if cuts>>i&1:s+=1
            d=sum(1<<j for j,(a,b) in enumerate(E) if block[a]!=block[b])
            x=sum(1<<j for j,(a,b) in enumerate(E) if block[a]>block[b])
            shapes.add((x,d))
    for b in range(1,1<<len(rep)):
        S=[w for i,r in enumerate(rep) if b>>i&1 for w in (r,r^F)]
        groups={}
        for i in range(len(E)):
            v=tuple((w>>i)&1 for w in S)
            v=tuple(x^v[0] for x in v)
            groups[v]=groups.get(v,0)|(1<<i)
        G=tuple(groups.values());kclass={i:j for j,d in enumerate(G) for i in range(len(E)) if d>>i&1}
        if any(len({kclass[index[e]] for e in I.combinations(t,2)})==2 for t in I.combinations(range(n),3)):continue
        X=set(S)
        adj={a:[d for d in G if a^d in X] for a in X}
        # Geodesics are checked independently by graph distances in the simple class quotient.
        okay=True
        for a in X:
            dist={a:0};front=[a]
            for u in front:
                for d in adj[u]:
                    v=u^d
                    if v not in dist:front.append(v);dist[v]=dist[u]+1
            if any(dist.get(v,-1)!=sum(bool(d&(a^v)) for d in G) for v in X):okay=False;break

        if okay:
            count[rank(S,len(E)),len(G),len(S)]+=1
            for x,d in shapes:
                inface={z for z in X if z&d==x}
                if not inface or any(z^(F^d) not in inface for z in inface):continue
                assert all(x|(z&~d) in X for z in X),(n,S,x,d)
    assert sum(count.values())=={2:1,3:4,4:56}[n]
    if n==4:
        expect={tuple(map(int,k.split(","))):v for k,v in RECEIPT["n4"].items()}
        assert count==expect
    print(n,"letters: exhaustive BFS, all potential sweeps checked;",sum(count.values()),"allowable families out of",2**len(rep)-1)

def local(F,U):
    for a in F:
        if not (all(a^k in F for k in range(1,U+1) if k&(k-1)==0 and a&k)
                or all(a|k in F for k in range(1,U+1) if k&(k-1)==0 and not a&k)):return False
        for b in F:
            if a&b!=a:continue
            d=a^b;s=d
            while s:
                if a|s not in F:return False
                s=(s-1)&d
    return True
def star(S,W,m):
    return {a for a,p in W.items() if sum(1<<u for u in p[:p.index(m)]) in S}
def check_failure(T,F,x,d,a):
    R={s for s in T if s&d==x}
    assert R and all(s^(F^d) in R for s in R)
    assert a in T and (x|(a&~d)) not in T
def check_star():
    counts={}
    for m in range(2,6):
        U=(1<<m)-1;E,W,F=permdata(m+1)
        got=[]
        for z in range(1,1<<(1<<(m-1))):
            S={y for i in range(1<<(m-1)) if z>>i&1 for y in (i,i^U)}
            if local(S,U):got.append(sorted(S))
        assert sorted(got)==sorted(RECEIPT["local"][str(m)])
        for G in got:assert isosimple(star(set(G),W,m),F)
        rows=[z for z in RECEIPT["nonmatroid"] if z[0]==m][0]
        bad=rows[3];assert len(got)==rows[1]
        theory={tuple(a for a in range(U+1) if a&h and a&h!=h) for h in range(1,U+1) if h.bit_count()>=3}
        theory.add(tuple(range(U+1)))
        assert set(map(tuple,got))-theory=={tuple(a[0]) for a in bad}
        for L,num,ob in bad:
            S=star(set(L),W,m)
            assert len(S)==num
            check_failure(S,F,*ob)
        counts[m]=(len(got),len(theory),len(bad))
    print("One-marker exact counts (allowable, matroidal, nonmatroidal):",counts)
def check_windows():
    E,W,F=permdata(7)
    for (a,b,c,g),n,kind,*extra in RECEIPT["n7_windows"]:
        def valid(w):
            p=[w.index(i) for i in (4,5,6)]
            return all(d<=x<=6-d for d,x in zip((a,b,c),p)) and max(p)-min(p)>=g
        S=[w for w in W if valid(W[w])]
        assert len(S)==n
        if kind=="empty":assert not S
        else:
            assert kind=="rank>=4"
            bit=extra[0];assert bit.bit_count()==4 and len({w&bit for w in S})==16
    print("Seven-letter three-position windows:",len(RECEIPT["n7_windows"]))
def check_w6():
    E,W,F=permdata(6);S={w for w,p in W.items() if p.index(5) in (2,3)}
    assert len(S)==240 and rank(S,len(E))==4
    assert isosimple(S,F)
    check_failure(S,F,*RECEIPT["w6"][4])
    print("Known Hughes upper witness: 240 words, rank 4, explicit nonsweep potential.")
for n in (2,3,4):check_small(n)
check_star()
check_windows()
check_w6()
