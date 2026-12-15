import math
from collections import Counter
import smooth
def phi_gcd(n):return sum(math.gcd(i,n)==1 for i in range(1,n+1))
def fixed_supports():
    P=[0]+[phi_gcd(n) for n in range(1,151)]
    pairs=0;good=0
    for n in range(1,151):
        for m in range(1,151):
            d=n+m
            if (P[n]**2+P[m]**2)%d:continue
            pairs+=1
            for k in range(1,81):
                S=[];v=k
                for p in (2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79):
                    if v%p==0:
                        S.append(p)
                        while v%p==0:v//=p
                assert v==1
                U=math.prod(x for x in S if n%x);V=math.prod(x for x in S if m%x)
                D=math.lcm(U,V)
                An=D//U*P[n]*math.prod(x-1 for x in S if n%x)
                Am=D//V*P[m]*math.prod(x-1 for x in S if m%x)
                ex=(k*(An*An+Am*Am))%(D*D*d)==0
                t=smooth.phi(k*n);z=smooth.phi(k*m)
                assert ex==((t*t+z*z)%(k*d)==0)
                good+=ex
    return pairs,pairs*80,good
def reversed_norm():
    P=[0]+[phi_gcd(n) for n in range(1,901)]
    pairs=hits=0;examples=[]
    for a in range(1,31):
        for p in range(2,31):
            if a%p==0 or P[p]!=p-1:continue
            n=a*p
            for m in range(1,301):
                pairs+=1
                z=P[n]*P[n]+P[m]*P[m]
                D=n+m
                g=math.gcd(a,m);t=a//g;b=m//g
                R=(t*P[m])**2+(P[a]*(t+b))**2
                assert (R%(D//g)==0)==(z%(D//g)==0)
                if z%D==0:hits+=1
                elif R%(D//g)==0 and len(examples)<3:examples.append((a,p,m))
    return pairs,hits,examples
def smooth_check():
    S=(2,3,5,7);B=10000;nrange=range(1,51)
    P=[0]+list(range(1,B+1))
    for j in range(2,B+1):
        if P[j]!=j:continue
        for i in range(j,B+1,j):P[i]-=P[i]//j
    ns=[]
    for m in range(1,B+1):
        u=m
        for p in S:
            while u%p==0:u//=p
        if u==1:ns.append(m)
    hits=0
    for n in nrange:
        direct=[m for m in ns if (P[n]**2+P[m]**2)%(n+m)==0]
        symbolic=[m for m in smooth.admissible(n,S)[-1] if m<=B]
        assert direct==symbolic
        hits+=len(direct)
    return len(nrange),len(ns),hits
if __name__=='__main__':print('reverse',reversed_norm());print('scaling',fixed_supports());print('smooth',smooth_check())
