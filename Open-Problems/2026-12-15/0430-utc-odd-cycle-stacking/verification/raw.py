#!/usr/bin/env python3
from functools import lru_cache
from minima import st
from itertools import product

def literal(c):
    n=len(c)
    @lru_cache(None)
    def dfs(x):
        if sum(i>0 for i in x)==1:return ()
        for v in range(n):
            if x[v]<2:continue
            for w in ((v+1)%n,(v-1)%n):
                a=list(x);a[v]-=2;a[w]+=1
                t=dfs(tuple(a))
                if t is not None:return ((v,w),)+t
        return None
    return dfs(tuple(c))

if __name__=="__main__":
    comparisons=0
    for n in range(3,8):
        for bits in product(range(2),repeat=n-1):
            xs=[i+1 for i,b in enumerate(bits) if b]
            minima,_=st(n,xs)
            for m in range(0,13):
                if not(m+sum(bits)):continue
                got=m>=minima[0 if m==0 else 1+m%3]
                assert got==(literal((m,*bits)) is not None),(n,m,bits)
                comparisons+=1
    print(comparisons,'literal controls')
    c=[18,0,0,1,1,0,0]
    seq=literal(c)
    assert seq is not None
    for x,y in seq:
        assert c[x]>=2 and (x-y)%7 in [1,6]
        c[x]-=2;c[y]+=1
    assert sum(x>0 for x in c)==1
    print('cut counterexample moves:',seq)

    assert literal((1,1,1,2,1,1,2)) is None
    print("fully occupied C7 obstruction verified")
    assert literal((0,0,1,0,0)) == () and literal((3,0,1,0,0)) is None
    print("zero category obstruction verified")
