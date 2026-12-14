#!/usr/bin/env python3
"""Exhaust symbolic affine chambers, with no external solver."""
from functools import lru_cache, reduce
from itertools import product
from math import gcd

class E(tuple):
    def __add__(self,x): return E(a+b for a,b in zip(self,ex(x)))
    __radd__=__add__
    def __neg__(self): return self*(-1)
    def __sub__(self,x): return self+-ex(x)
    def __rsub__(self,x): return ex(x)+-self
    def __mul__(self,n): return E(a*n for a in self)
    __rmul__=__mul__
def ex(x): return x if isinstance(x,E) else E((0,0,0,0,x))
V,I,B,U=(E(int(k==j) for k in range(5)) for j in range(4))
A=2*V+1

def add(X,e):
    return None if X is None else normal((*X,tuple(e)))
def normal(rows):
    D={}
    for *v,c in rows:
        g=reduce(gcd,v,0)
        if not g:
            if c>0: return None
            continue
        a=tuple(z//g for z in v)
        # a*x + c/g <=0, with integer a*x, iff a*x + ceil(c/g)<=0.
        b=-((-c)//g)
        if b>D.get(a,b-1): D[a]=b
    return tuple(sorted((*a,b) for a,b in D.items()))

@lru_cache(maxsize=250000)
def feasible(X):
    """False certifies impossibility; True only means not eliminated."""
    if X is None:return False
    while X:
        options=[(sum(r[j]>0 for r in X)*sum(r[j]<0 for r in X),j)
                 for j in range(4) if any(r[j] for r in X)]
        if not options: break
        _,j=min(options)
        up=[r for r in X if r[j]>0]
        dn=[r for r in X if r[j]<0]
        z=[r for r in X if r[j]==0]
        z.extend(tuple((-s[j])*u+s0*p[j] for u,s0 in zip(p,s))
                 for p in up for s in dn)
        X=normal(z)
        if X is None:return False
    return True

def choose(e,y,n):
    if all(c==0 for c in e[:4]):return y if e[-1]<=0 else n
    return (e,y,n)
def lt(e,j,y,n): return choose(e-j+1,y,n)
def eq(e,j,y,n): return choose(e-j,choose(j-e,y,n),n)

def F(b,s,r,p):
    d=2*I
    if s==0:
        pre=lt(r,2*b-1,p,eq(r,2*b-1,2,0));post=lt(r,d,p,0)
    elif s==1:
        pre=lt(r,2*b,1-p,1);post=lt(r,d,1-p,1)
    elif s==2:
        pre=lt(r,2*b+1,p,2)
        post=eq(b,I,lt(r,d,1 if p else 2,eq(r,d,4,2)),
            lt(r,d,lt(r,2*(b-I),p,1 if p else 2),eq(r,d,3,2)))
    else:
        pre=lt(r,2*b+1,1-p,3)
        post=lt(r,d,lt(r,2*(b-I),1-p,0 if p else 3),eq(r,d,2,3))
    return lt(b,0,-1,lt(b,I+(s<2),pre,post))

def cells(X,T):
    if isinstance(T,int):
        yield X,T;return
    e,y,n=T
    P=add(X,e)
    if feasible(P):yield from cells(P,y)
    Q=add(X,1-e)
    if feasible(Q):yield from cells(Q,n)

def mex(a):
    s=set(a);m=0
    while m in s:m+=1
    return m
def iterate(X,T,acc=()):
    if not T:
        if acc[0]!=mex(acc[1:]):
            raise Exception(("Unexcluded mismatch",X,acc))
        return 1
    return sum(iterate(Y,T[1:],(*acc,v)) for Y,v in cells(X,T[0]))
def main():
    out=[]
    for s,p,bound in product(range(4),range(2),range(3)):
        R=2*U+p
        X=normal(tuple(tuple(e) for e in [2*I+3-A,1-I,-B,-R,R-A+1]))
        extras=[[R,-R],[1-R,R-A+2],[R-A+1,A-1-R]][bound]
        for e in extras:X=add(X,e)
        if not feasible(X): continue
        def at(off,rr,pp,extra=0):
            q,s0=divmod(s+off,4); return F(B+q+extra,s0,rr,pp)
        minus2=at(-3,A-1,0) if bound==0 else at(-2,R-1,1-p)
        minusC=at(-1,ex(0),0,-I) if bound==2 else at(-2,R+1,1-p,-I)
        n=iterate(X,[at(0,R,p),at(-1,R,p),minus2,at(-3,R,p),minusC])
        out.append((s,p,bound,n))
    print("chambers",out)
    print("total",sum(t[-1] for t in out),"cache",feasible.cache_info())
if __name__=="__main__": main()
