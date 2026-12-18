import subprocess,sys,random,itertools as it
from functools import lru_cache
def parts(n,upper=None):
    if n==0: yield ()
    else:
        for i in range(min(n,upper or n),1-1,-1):
            for p in parts(n-i,i): yield (i,)+p
def control(n, path):
    a=open(path).read().splitlines()
    g=random.Random(3811+n).sample(a,min(160,len(a)))
    c=subprocess.run(['./census',str(n),'dump'],input='\n'.join(g)+'\n',text=True,capture_output=True,check=True)
    rows=[r for r in c.stdout.splitlines() if not r.startswith('NEGATIVE')]
    assert len(rows)==len(g) and not c.stdout.startswith('NEGATIVE')
    for row in rows:
        code,*coeff=row.split(); coeff=list(map(int,coeff))
        pairs=list(it.combinations(range(n),2))
        pairs.sort(key=lambda p:(p[1],p[0]))
        s=''.join(format(ord(b)-63,'06b') for b in code[1:])
        edges=[(1<<i)|(1<<j) for (i,j),b in zip(pairs,s) if b=='1']
        # Direct independent-set histogram by explicit edge containment.
        ind=[S for S in range(1,1<<n) if not any(S&e==e for e in edges)]
        bs=[[] for _ in range(n)]
        for S in ind:
            for i in range(n):
                if S>>i&1: bs[i].append(S)
        # The product basis is evaluated by an independent polynomial DP in x.
        # Evaluate both sides at many distinct integer colour weights.
        for q in (n-2,n,n+2):
            W=[(i*i+37*i+11)%31+1 for i in range(q)]
            e=[1]+[0]*n
            for x in W:
                for j in range(n,0,-1): e[j]+=x*e[j-1]
            ev=sum(c*__import__('math').prod(e[sum(j>=i for j in mu)] for i in range(1,mu[0]+1)) for mu,c in zip(parts(n),coeff))
            @lru_cache(None)
            def f(S,k):
                if not S:return 1
                if not k:return 0
                z=f(S,k-1)
                for A in ind:
                    if A&S==A:z+=W[k-1]**A.bit_count()*f(S^A,k-1)
                return z
            assert ev==f((1<<n)-1,q),(code,q,ev)
    print(n,'independent weighted evaluations',3*len(rows),flush=True)
for p in sys.argv[1:]:control(int(p.removeprefix('fixed').split('.')[0]),p)
