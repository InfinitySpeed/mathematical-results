import math,sys,subprocess
from collections import Counter
from sympy import isprime

def phi(n):
    v=n;o=n;p=2
    while p*p<=v:
        if v%p==0:
            o-=o//p
            while v%p==0:v//=p
        p += 1 if p==2 else 2
    return o if v==1 else o-o//v
def make(n,w,t,f):
    g=math.gcd(n,t);a=n//g;b=t//g
    z=(b*w)**2+(f*(a+b))**2
    while (d:=math.gcd(z,b))>1:z//=d
    return g,a,b,z
def go(src,cap,already='-',mode='any'):
    wanted={n:phi(n) for n,m in (map(int,l.split()) for l in open(src)) if not m}
    if already!='-':
        for line in open(already):
            n,m=map(int,line.split())
            if m and (mode!='bounded' or m<=n*n) and n in wanted:
                del wanted[n];print(n,m,flush=True)
    for t in range(1,cap+1):
        f=phi(t)
        A=[(n,w,*make(n,w,t,f)) for n,w in wanted.items()]
        for st in range(0,len(A),500):
            ix=A[st:st+500]
            got=subprocess.check_output(['factor',*(str(z) for n,w,g,a,b,z in ix)],text=True).splitlines()
            assert len(got)==len(ix)
            for block,(n,w,g,a,b,z) in zip(got,ix,strict=True):
                zz,F=block.split(':');assert int(zz)==z
                V=list(map(int,F.split()));assert math.prod(V)==z
                ds=[1]
                for p,e in Counter(V).items():
                    old=ds[:]
                    for j in range(1,e+1):
                        ds.extend(x*p**j for x in old)
                for d in sorted(ds):
                    if d<=a or (d-a)%b:continue
                    p=(d-a)//b;m=t*p
                    if (mode=='bounded' and m>n*n) or p<2 or t%p==0 or (w*w+(f*(p-1))**2)%(m+n)!=0 or not isprime(p):continue
                    print(n,m,flush=True);del wanted[n];break
        if not wanted:break
        if t & (t-1)==0:print(t,len(wanted),file=sys.stderr,flush=True)
    for n in wanted:print(n,0)
if __name__=='__main__':go(sys.argv[1],int(sys.argv[2]),*sys.argv[3:])
