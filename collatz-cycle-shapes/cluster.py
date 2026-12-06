"""Exact no-four-consecutive-small-minima lemma for the shortcut Collatz map."""
from itertools import product
from fractions import Fraction
F=2**71
H=32*F//31
def up(a,b):
    return -((-a)//b)
def trans(k,e):
    return (3**k, 2**(k+e), 3**k-2**k)
# n+1 divisible by 2**k, and next>=F while n<=H, bounding e.
T=[]
for k in range(1,(H+1).bit_length()+1):
    for e in range(1,(3**k*(H+1)//F).bit_length()+1):
        a,b,c=trans(k,e)
        if F*b>a*(H+1) or F*a>(H+1)*b: continue
        T.append((k,e,a,b,c))
assert [(k,e) for k,e,*_ in T]==[(12,7),(24,14),(29,17),(41,24),(53,31),(65,38)]
for d in range(1,4):
    total=shapes=0
    for blocks in product(T,repeat=d):
        a=b=1
        c=0
        lo,hi=F,H
        for k,e,aa,bb,cc in blocks:
            c=aa*c+cc*b
            a*=aa
            b*=bb
            lo=max(lo,up(F*b-c,a))
            hi=min(hi,(H*b-c)//a)
        if lo>hi: continue
        r=(b-c)*pow(a,-1,2*b)%(2*b)
        start=lo+(r-lo)%(2*b)
        n=max(0,(hi-start)//(2*b)+1)
        if n>0:
            shapes+=1
            total+=n
    print(d,shapes,total)
    if d==3: assert total==0
