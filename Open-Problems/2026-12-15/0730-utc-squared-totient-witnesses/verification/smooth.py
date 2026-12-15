import math,sys,subprocess
from itertools import combinations
from collections import Counter

def mr64(n):
    assert n<2**64
    if n<2:return False
    for p in (2,3,5,7,11,13,17,19,23,29,31,37):
        if n%p==0:return n==p
    d=n-1;s=0
    while d%2==0:d//=2;s+=1
    for a in (2,325,9375,28178,450775,9780504,1795265022):
        a%=n
        if not a:continue
        x=pow(a,d,n)
        if x in (1,n-1):continue
        for j in range(1,s):
            x=x*x%n
            if x==n-1:break
        else:return False
    return True
def phi(n):
    v=n;y=n;p=2
    while p*p<=v:
        if v%p==0:
            y-=y//p
            while v%p==0:v//=p
        p+=1
    return y if v==1 else y-y//v
from functools import lru_cache
@lru_cache(None)
def prime(p):
    if p<2**64:return mr64(p)
    zz,fs=factor_batch([p-1])[0]
    assert zz==p-1 and all(prime(q) for q in set(fs))
    for q in set(fs):
        assert any(pow(a,p-1,p)==1 and math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for a in range(2,1000))
    return True
def factor_batch(Z):
    out=[]
    for i in range(0,len(Z),100):
        p=subprocess.check_output(['factor',*map(str,Z[i:i+100])],text=True).splitlines()
        for row in p:
            a,b=row.split(':');fs=list(map(int,b.split()));assert math.prod(fs)==int(a)
            out.append((int(a),fs))
    return out
def admissible(n,S):
    a=phi(n)
    subsets=[s for k in range(len(S)+1) for s in combinations(S,k)]
    R=[math.prod(s) for s in subsets]
    H=[math.prod(p-1 for p in s) for s in subsets]
    Z=[(r*a)**2+(h*n)**2 for r,h in zip(R,H)]
    F=factor_batch(Z)
    max_factor=0;bad=0;hits=[];sizes=0;stats=[]
    for (z,fs),w,ss,r,h in zip(F,Z,subsets,R,H,strict=True):
        assert z==w
        assert all(prime(k) for k in fs)
        max_factor=max(max_factor,max(fs))
        ds=[1]
        for p,e in Counter(fs).items():
            old=ds[:]
            for j in range(1,e+1): ds.extend(x*p**j for x in old)
        sizes+=len(ds)
        for d in ds:
            m=d-n
            if m<1 or m%r:continue
            u=m
            for p in ss:
                while u%p==0:u//=p
            if u!=1:continue
            bad+=1
            v=m//r*h
            if (v*v+a*a)%d==0:hits.append(m)
        stats.append((ss,z,fs))
    return (len(Z),sizes,bad,max_factor,sorted(hits))
if __name__=='__main__':
    S=(2,3,5,7,11,13,17,19,23,29,31,37)
    for n in (33,482254):
        try: print(n,admissible(n,S if n==482254 else S+(41,43,47)),flush=True)
        except AssertionError:print(n,'need larger primality certificate',flush=True)
