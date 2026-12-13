
import sys,json,time
from fractions import Fraction
from math import factorial
B=1<<100
Q=10**16
ACCUR=4096
MAX_N=2000
assert (13**64)*B < (4**64)*factorial(64)
assert (13**65)*B < (4**65)*factorial(65)
# Each Taylor accumulator is in units 1/B. Rounding is directed to floor.
def sc(t):
    assert 0<=t<=13*B//4
    a=B; b=t; CS=a; SN=b; pp=t*t; bb=B*B
    for j in range(1,32):
        a=(-a*pp)//(bb*(2*j-1)*(2*j))
        b=(-b*pp)//(bb*(2*j)*(2*j+1))
        CS+=a; SN+=b
    return CS,SN

def angles(t,n):
    cx,sx=sc(t);u=B;v=0
    for _ in range(n):
        u,v=(u*cx-v*sx)//B,(u*sx+v*cx)//B
        yield u,v

def dual(n,atoms):
    A=[0]*n
    m0=0
    assert atoms
    for x,w in atoms:
        assert 0<=x<=13*Q//4 and w>=0
        m0+=w
        for j,(u,v) in enumerate(angles(x*B//Q,n)): A[j]+=w*u
    E=ACCUR*m0
    repair=2*(abs(A[0]-B*Q)+E)+2*sum(max(0,A[j]+E*(j+1)) for j in range(1,n))
    return (-m0*B-repair,Q*B)

def primal(n,b,lift):
    assert len(b)==n and all(v>=0 for v in b[1:]) and 0<=lift<Q
    err=[sum(abs(x)*ACCUR*j**(order+1) for j,x in enumerate(b,1)) for order in range(5)]
    m5=sum(abs(x)*j**5 for j,x in enumerate(b,1))
    v=[(x,-j*x,-j*j*x,j**3*x,j**4*x) for j,x in enumerate(b,1)]
    def evalp(T):
        a=(Q+lift)*B;d=0;c=0;d3=0;d4=0
        for (u,y),(p,q,r,s,w) in zip(angles(T,n),v):
            a+=p*u;d+=q*y;c+=r*u;d3+=s*y;d4+=w*u
        return a-err[0], abs(d)+err[1], c-err[2],abs(d3)+err[3],min(d4-err[4],0)
    def cert(a,d,c,d3,d4,h):
        c+=(-6*d3*B*B*h+3*d4*B*h*h-m5*h*h*h)//(6*B**3)
        if c>0 and d*B<=c*h:
            return 2*c*a>=d*d
        return 2*B*B*a-2*d*B*h+c*h*h>=0
    stack=[(0,13*B//4,0)]
    count=0;deep=0
    while stack:
        x,y,k=stack.pop()
        mid=(x+y)//2; h=max(mid-x,y-mid)
        v0=evalp(mid)
        if cert(*v0,h):
            count+=1;deep=max(deep,k);continue
        if k>=33:return None
        stack.extend([(x,mid,k+1),(mid,y,k+1)])
    return (b[0],Q+lift,count,deep)

def candidate(row):
    n,b,atoms,m=row
    l=max(0,round((-m+2.5e-9)*Q))
    return [n,[round(x*Q) for x in b],[[round(x*Q),round(w*Q)] for x,w in atoms],l]

def run(rows,discovery=False):
    prev=None; pass_=0
    for row in rows:
        if discovery:
            row=candidate(row)
        n,b,atoms,l=row
        assert 1<=n<=MAX_N
        p=primal(n,b,l)
        if not p:
            if discovery:
                row[3]+=round(3e-9*Q); p=primal(n,b,row[3])
            if not p:
                print("PRIMAL_FAIL",n,flush=True)
                prev=None;continue
        d=dual(n,atoms)
        width=float(Fraction(*p[:2])-Fraction(*d))
        print("BOUND", n, "width", width, "lower",float(Fraction(*d)), "upper",float(Fraction(*p[:2])),"cells",p[2:],flush=True)
        if prev and prev[0]+1==n:
            gap=Fraction(*prev[1])-Fraction(*p[:2])
            print("STEP",n-1,n,"PASS" if gap>0 else "FAIL",str(gap),float(gap),flush=True)
            pass_+=gap>0
        prev=(n,d)
        if discovery:print("CERT "+json.dumps(row,separators=(',',':')),flush=True)
    print("TOTAL strict",pass_,flush=True)


# Exact Machin enclosure, no floating point evaluation of any moment.
def atan_box(k):
    z=sum((Fraction((-1)**j,(2*j+1)*k**(2*j+1)) for j in range(80)), Fraction(0))
    return z,z+Fraction(1,161*k**161)

def pi_box():
    a,b=atan_box(5);c,d=atan_box(239)
    return 16*a-4*d,16*b-4*c

def grid(row):
    n,w,Y=row;m=2*n+1
    assert len(w)==n+1 and len(Y)==n-1 and all(v>=0 for v in w+Y)
    plo,phi=pi_box();p=(plo*B).numerator//(plo*B).denominator
    assert Fraction(p,B)<=plo<=phi<Fraction(p+2,B)
    cos=[sc(2*p*j//m)[0] for j in range(n+1)]
    cos += cos[:0:-1];assert len(cos)==m
    E=1024
    W=sum(w);Y0=sum(Y);assert W>0
    mom=[sum(x*cos[(k*j)%m] for j,x in enumerate(w) if x) for k in range(1,n+1)]
    H=max(0, max((-x+W*E+B-1)//B for x in mom[1:]))
    grU=Fraction(2*(H*B+mom[0]+W*E),(H+W)*B)
    L=min(2*Q*cos[j]-sum(y*cos[(k*j)%m] for k,y in enumerate(Y,2) if y)
          for j in range(n+1))-(2*Q+Y0)*E
    rho=sc(p//(n+2))[0]-E
    assert 0<rho<B and L<0 and grU<0
    low=Fraction(L,Q*rho)
    up=Fraction(rho,B)*grU
    print("GLOBAL",n,str(low),str(up),float(low),float(up),float(up-low))
if __name__=="__main__":
    for line in sys.stdin:
       if line.strip():grid(json.loads(line))
