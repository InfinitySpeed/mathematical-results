"""Finite controls: independent infection, exhaustive tiny minima and witness lifting."""
from itertools import product,combinations
from pathlib import Path
import subprocess as sp
from answer import minimum,perfect

def infected(m,n,S):
    A=set(S)
    candidates=set(product(range(n),range(m)))-A
    while candidates:
        B={ (i,j) for i,j in candidates if
          sum(v in A for v in ((i-1,j),(i+1,j),(i,(j-1)%m),(i,(j+1)%m)))>=3}
        if not B:return False
        candidates-=B
        A|=B
    return True

def seeds(m,rows):
    return {(i,j) for i,r in enumerate(rows) for j in range(m) if not(r>>j&1)}

def expand(m,n,S):
    return {(y,x) for y,x in product(range(2*n+1),range(2*m)) if (x+y)%2 and
            not (y%2 and x%2==0 and ((y-1)//2,x//2) not in S)}

def brute(m,n):
    V=tuple(product(range(n),range(m)))
    A=[]
    for i,j in V:
        A.append(sum(1<<(x*m+y) for x,y in
            ((i-1,j),(i+1,j),(i,(j-1)%m),(i,(j+1)%m)) if 0<=x<n))
    M=(1<<(m*n))-1
    for s in range(m*n+1):
        for P in combinations(range(m*n),s):
            B=sum(1<<j for j in P)
            while B!=M:
                C=B
                for j,a in enumerate(A):
                    if (a&B).bit_count()>=3:C|=1<<j
                if C==B:break
                B=C
            if B==M:return s

tiny=[(m,n) for m in range(3,14) for n in range(1,8) if m*n<=18]
for m,n in tiny: assert minimum(m,n)==brute(m,n),(m,n)
print(len(tiny),'tiny boards: exact unrestricted enumeration')

sp.run(['g++','-std=c++17','-O3','independent-width-sweep.cpp','-o','wide'],check=True)
direct=pos=lifts=0
for m in (6,8,10,12,14,16,18):
    lines=sp.check_output(['./wide',str(m),'0','40','full'],text=True).splitlines()
    assert lines[-1].startswith('REPEAT')
    for line in lines[:-1]:
        k,n,d,_,*r=map(int,line.split())
        assert k==m and (d==0)==perfect(m,n),(m,n,d)
        direct+=1
        if d:
            assert not r
            continue
        S=seeds(m,r)
        assert len({(i+j)%2 for i,j in S})==1
        assert n==len(r) and len(S)==m*(n+1)//3 and infected(m,n,S),(m,n)
        pos+=1
        a,b=m,n
        for _ in range(2):
            S=expand(a,b,S)
            a,b=2*a,2*b+1
            assert perfect(a,b) and len(S)==a*(b+1)//3 and infected(a,b,S),(a,b)
            lifts+=1
print(direct,'direct cap-zero decisions; positive witnesses:',pos,'literal lifts to larger odd lengths:',lifts)
for n in (5,7,9,11,13,15,17,19,21,23,25,27,29,31,33):
 print('n =',n,': positive even m in [6,60]',[m for m in range(6,61,2) if perfect(m,n)])
