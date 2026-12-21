from random import Random
from verify import graphs,setup,cover,direct
def module(H,sizes,X,r):
    n=len(H);whole=(1<<n)-1;total=0
    for S in range(1,1<<n):
        N=0
        for u in range(n):
            if S>>u&1:N|=H[u]^(1<<u)
        if N|S!=whole:continue
        y=1
        for u,s in enumerate(sizes):
            if S>>u&1:y*=(-r)**s if X>>u&1 and not N>>u&1 else (1-r)**s-1
        total+=y
    return total
def expand(k,E,W,X):
    R=[];j=0;H=[]
    for i,w in enumerate(W):
        R.append(range(j,j+w));j+=w
        if not X>>i&1:H.extend((a,b)for a in R[-1] for b in R[-1] if a<b)
    for a,b in E:H.extend((u,v) for u in R[a] for v in R[b])
    return j,H
def bip(a,types,r):
    tot=0
    for S in range(1<<a):
        forced=[u for u in types if not u&S];opt=[u for u in types if u&S]
        z=S
        for u in forced:z|=u
        Rm=((1<<a)-1)^z;R=Rm
        while True:
            tot+=(-1)**R.bit_count()*(-r)**(S.bit_count()+len(forced))*(1-r)**sum(not(t&R) for t in opt)
            if not R:break
            R=(R-1)&Rm
    return tot
rng=Random(284110)
pool=list(graphs('atlas.txt'))
for _ in range(120):
    n,E=rng.choice(pool);W=[1+rng.randrange(2) for i in range(n)];X=rng.randrange(1<<n)
    N,F=expand(n,E,W,X)
    r=rng.choice([4,6,8])
    assert module(setup(n,E),W,X,r)==direct(N,F,r)
for _ in range(180):
    a=rng.randrange(1,6);types=[rng.randrange(1,1<<a) for i in range(rng.randrange(2,10))]
    E=[(j,a+i) for i,t in enumerate(types) for j in range(a) if t>>j&1]
    r=rng.choice([4,6,8])
    assert bip(a,types,r)==direct(a+len(types),E,r)
print('120 twin expansions and 180 bipartite literal evaluations passed')
