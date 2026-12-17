from itertools import combinations
from functools import lru_cache

E40=tuple(sorted(tuple(map(int,x.split('-'))) for x in """
0-1 0-2 0-39 1-3 1-12 2-3 2-4 3-5 4-6 5-6 5-7 6-8 7-9 7-10 8-9 8-10
11-12 11-13 11-22 12-14 13-14 13-15 14-16 15-17 16-17 16-18 17-19 18-20 18-21 19-20 19-21
22-24 22-30 23-25 23-30 24-25 24-26 25-27 26-28 26-29 27-28 27-29
30-31 31-32 31-39 32-34 33-34 33-35 33-39 34-36 35-37 35-38 36-37 36-38
""".split()))

def adj(E):
    n=max(max(e) for e in E)+1
    A=[set() for _ in range(n)]
    for v,w in E:A[v].add(w);A[w].add(v)
    return A

def norm(E,kill=None):
    nodes=sorted({v for e in E for v in e})
    k={v:i for i,v in enumerate(nodes)}
    return tuple(sorted({tuple(sorted((k[v],k[w]))) for v,w in E if v!=w}))

def contract(E,v,w):
    return norm([(v if a==w else a,v if b==w else b) for a,b in E if not (a in (v,w) and b in (v,w))])

def valid(E):
    A=adj(E);n=len(A)
    if any(not 2<=len(s)<=3 for s in A):return False
    for v in range(n):
        r=(v+1)%n; Q=[r]; seen={r,v}
        for u in Q:
            for w in A[u]:
                if w not in seen:seen.add(w);Q.append(w)
        if len(seen)!=n:return False
    return True # inputs are minors of a two-connected series-parallel witness.

def cnf(E):
    A=adj(E); C=set()
    bit=lambda i:1<<i
    for v,N in enumerate(A):
        C.add((sum(map(bit,N)),bit(v)))
        for x,y in combinations(N,2):C.add((bit(x)|bit(y)|bit(v),0))
    for b,c in E:
        for a in A[b]-{c}:
            for d in A[c]-{b,a}:C.add((0,bit(a)|bit(b)|bit(c)|bit(d)))
    return len(A),tuple(sorted(C))

@lru_cache(None)
def sat(E):
    n,C=cnf(E); full=(1<<n)-1
    def dfs(T,F):
        while True:
            p=m=0
            U=full & ~(T|F)
            rem=[]
            for a,b in C:
                if a&T or b&F:continue
                a &= U;b &= U
                v=a|b
                if not v:return False
                if v&(v-1)==0:p|=a;m|=b
                else:rem.append((a,b))
            if p&m:return False
            if not (p|m):break
            T|=p;F|=m
        if not rem:return True
        count=[0]*n
        bestv=0;best=-1
        for a,b in rem:
            v=a|b; w=3 if v.bit_count()==2 else 1
            while v:
                x=v&-v; v^=x;i=x.bit_length()-1
                count[i]+=w
                if count[i]>best:best=count[i];bestv=x
        return dfs(T|bestv,F) or dfs(T,F|bestv)
    return dfs(0,0)

assert len(E40)==54 and valid(E40) and not sat(E40)
print("Published 40-vertex witness independently verified.")
layer={E40}; best=E40
for depth in range(1,4):
    new=set()
    for E in layer:
        for a,b in E:
            H=contract(E,a,b)
            if valid(H):new.add(H)
    yes=no=0
    for E in sorted(new):
        if sat(E):yes+=1
        else:
            no+=1
            if len(adj(E))<len(adj(best)):
                best=E
                print("smaller",len(adj(E)),E,flush=True)
    print("depth",depth,"distinct labeled",len(new),"colorable",yes,"obstructions",no,flush=True)
    layer=new
    if len(new)>30000:break
print("best",len(adj(best)),len(best))


def compose_ring(names,lens):
    Q=[(0,1),(0,2),(1,3),(2,4),(3,4),(3,5),(4,6),(5,7),(5,8),(6,7),(6,8)]
    def module(name):
        E=Q.copy(); terminals=(0,1);N=9
        if name[0]=='R':
            E.extend([(9,0),(9,10),(10,1)]);terminals=(9,10);N=11
        if name[-1]=='r':terminals=terminals[::-1]
        return E,terminals,N
    E=[];ends=[];n=0
    for name in names:
        A,(a,b),m=module(name)
        E.extend((u+n,v+n) for u,v in A)
        ends.append((a+n,b+n));n+=m
    for i,ell in enumerate(lens):
        a,b=ends[i][1],ends[(i+1)%len(names)][0]
        if ell==2:E.append((a,n));a=n;n+=1
        E.append((a,b))
    return norm(E)

from itertools import product
seen=set()
for k in range(2,5):
    count=bad=0
    for names in product(('Q','Qr','R','Rr'),repeat=k):
        for lens in product((1,2),repeat=k):
            if sum((9 if w[0]=='Q' else 11) for w in names)+sum(x-1 for x in lens)>40:continue
            E=compose_ring(names,lens)
            if E in seen:continue
            seen.add(E);assert valid(E);count+=1
            if not sat(E):
                bad+=1
                if len(adj(E))<len(adj(best)):
                    best=E
                    print("SMALLER RING",names,lens,len(adj(E)),E,flush=True)
    print("ring",k,count,bad,flush=True)
print("Ring best",len(adj(best)),len(best))


def subdivisions(E):
    w=len(adj(E))
    for a,b in E:
        yield norm([e for e in E if e!=(a,b)]+[(a,w),(b,w)])
def edge_deletions(E):
    for e in E:
        H=tuple(x for x in E if x!=e)
        if valid(H):yield H
C1={contract(E40,*e) for e in E40}
C1={E for E in C1 if valid(E)}
C2={contract(E,*e) for E in C1 for e in E}
C2={E for E in C2 if valid(E)}
stages=[
("delete from seed then contract",{contract(G,*e) for G in edge_deletions(E40) for e in G}),
("contract then delete",{H for G in C1 for H in edge_deletions(G)}),
("contract twice then subdivide",{H for G in C2 for H in subdivisions(G)}),
("contract twice then delete",{H for G in C2 for H in edge_deletions(G)}),
]
for name, SS in stages:
    T=sorted(E for E in SS if valid(E))
    neg=0
    for E in T:
        if not sat(E):
            neg+=1
            if len(adj(E))<len(adj(best)):
                best=E
                print("smaller mixed",name,len(adj(E)),E,flush=True)
    print("mixed",name,len(T),neg,flush=True)
print("mixed best",len(adj(best)),len(best))


def compose_ring2(names,lens):
    Q=[(0,1),(0,2),(1,3),(2,4),(3,4),(3,5),(4,6),(5,7),(5,8),(6,7),(6,8)]
    def module(name):
        E=Q.copy(); terminals=(0,1);N=9
        if name[0]=='R':
            E.extend([(9,0),(9,10),(10,1)]);terminals=(9,10);N=11
        if name[-1]=='r':terminals=terminals[::-1]
        return E,terminals,N
    E=[];ends=[];n=0
    for name in names:
        A,(a,b),m=module(name)
        E.extend((u+n,v+n) for u,v in A)
        ends.append((a+n,b+n));n+=m
    for i,ell in enumerate(lens):
        a,b=ends[i][1],ends[(i+1)%len(names)][0]
        for j in range(ell-1):E.append((a,n));a=n;n+=1
        E.append((a,b))
    return norm(E)

def allocations(k,S):
    if k==1:
        for i in range(S+1):yield (i,)
    else:
        for i in range(S+1):
            for rest in allocations(k-1,S-i):yield (i,)+rest

def sym(names,lens):
    k=len(names)
    a=tuple(zip(names,lens))
    b=tuple((names[i][0] if names[i].endswith('r') else names[i]+'r',lens[(i-1)%k]) for i in reversed(range(k)))
    return min(x[i:]+x[:i] for x in (a,b) for i in range(k))

for k in range(1,5):
    seen=set();neg=0
    for names in product(('Q','Qr','R','Rr'),repeat=k):
        budget=39-sum(9 if w[0]=='Q' else 11 for w in names)
        if budget<0:continue
        for extra in allocations(k,budget):
            lens=tuple(e+1 for e in extra)
            if k==1 and lens[0]==1:continue
            key=sym(names,lens)
            if key in seen:continue
            seen.add(key)
            E=compose_ring2(names,lens)
            assert valid(E)
            if not sat(E):
                neg+=1
                if len(adj(E))<len(adj(best)):
                    best=E
                    print("SMALLER long connector",names,lens,len(adj(E)),E,flush=True)
    print("full short-order rings",k,len(seen),neg,flush=True)
