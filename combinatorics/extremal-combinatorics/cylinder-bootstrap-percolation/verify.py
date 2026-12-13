import os
import subprocess as sp
from itertools import product

def lower(m,n):return (m*(n+1)+2*(m%2)+2)//3
def upper(m,n):
    return lower(m,n)+int(m%2==0 and n%2==1 and m*(n+1)%3==0)
def valid(w,P):
    n=len(P)
    S={(i,j) for i,j in product(range(n),range(w)) if not(P[i]>>j&1)}
    A=set(S)
    while len(A)<w*n:
        B={ (i,j) for i,j in product(range(n),range(w)) if (i,j) not in A and
          sum(v in A for v in ((i-1,j),(i+1,j),(i,(j-1)%w),(i,(j+1)%w)))>=3}
        assert B; A|=B
    return len(S)

def insert(w,P,odd):
    n=len(P)
    Q=([42,21,63,42]+[23,58]*((n-5)//2)+[21]) if odd else [42]+[23,58]*((n-2)//2)+[21]
    # New first and last columns match the old first and last columns.
    assert all((u&1)==(v&1) and (u>>5)==(v>>(w-1)&1) for u,v in zip(Q,P))
    assert all(((v&1)+(v>>(w-1)&1))==(2 if odd and i==2 else 1) for i,v in enumerate(P))
    return [(v<<6)|q for q,v in zip(Q,P)]

def get(exe,*args):
    lines=sp.check_output(['./'+exe,*map(str,args)],text=True).splitlines()
    assert lines[-1].startswith('REPEAT'), (exe,args,lines[-1])
    a,b=map(int,lines[-1].split()[1:])
    vals={};
    for line in lines[:-1]:
        k,q,d,states,*W=map(int,line.split())
        assert k==args[0]
        vals[q]=(d,W)
    assert max(vals)==b-1 and a<b
    return a,b,vals

for exe in ('ring','strip'):
    sp.run(['g++','-std=c++17','-O3',exe+'.cpp','-o',exe],check=True)
ncheck=0
for w,odd in [(w,o) for w in (6,8,9,10,11,13) for o in (0,1)]:
    a,b,V=get('strip',w,4,50,*([2] if odd else []))
    assert (b-a)%6==0 or (w%3==0 and (b-a)%2==0)
    for n,(d,P) in V.items():
        if n%2!=odd or n<(5 if odd else 2):continue
        k=lower(w,n) if n==2 else upper(w,n)
        assert d==3*k-w*(n+1),(w,n,d,k)
        assert len(P)==n and valid(w,P)==k
        for c in range(1,4):
            P=insert(w+6*(c-1),P,odd)
            assert valid(w+6*c,P)==upper(w+6*c,n)
        ncheck+=1
    print('Width and odd-length flag',w,odd,'repeat',(a,b),flush=True)

for n,cap,answer,test in (
    (6,5,lambda m:lower(m,6),lambda v,m:v==3*lower(m,6)-7*m),
    (7,5,lambda m:lower(m,7)+(m%6==0),lambda v,m:v==3*(lower(m,7)+(m%6==0))-8*m),
    (9,0,None,lambda v,m:(v==0)==(m%12==0)),
    (11,0,None,lambda v,m:(v==0)==(m%8==0))):
    a,b,V=get('ring',n,cap,40)
    assert (b-a)%(6 if n in (6,7) else 12 if n==9 else 8)==0
    assert all(test(v,m) for m,(v,_) in V.items() if m>=3)
    print('Length',n,'repeat',(a,b),flush=True)

a,b,V=get('strip',12,0,40,'full')
assert (b-a)%4==0
for n,(d,P) in V.items():
    if d==0:assert valid(12,P)==4*(n+1)
    assert (d==0)==(n%2==0 or n%4==1 and n>=5)
print('Circumference 12 zero-defect repeat',a,b)
print(ncheck,'literal representatives plus',3*ncheck,'literal splices')
