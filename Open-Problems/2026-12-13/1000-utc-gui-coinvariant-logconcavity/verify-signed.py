
import os
for k in ("OMP_NUM_THREADS","OPENBLAS_NUM_THREADS","MKL_NUM_THREADS","NUMEXPR_NUM_THREADS"): os.environ[k]=os.environ.get("GUI_THREADS","2")
import numpy as np
from math import factorial,isqrt,prod
from functools import lru_cache
import sys,time,json,random
from collections import Counter

@lru_cache(None)
def parts(n,k=None):
    if n==0:return ((),)
    if k is None:k=n
    return tuple((i,)+p for i in range(min(n,k),0,-1) for p in parts(n-i,i))

def trial(x):
    return x>=2 and all(x%j for j in range(2,isqrt(x)+1))

def prime_basis(bound):
    P=[];q=1;x=2**20-1
    while q<=2*bound:
        if trial(x):P.append(x);q*=x
        x-=2
    return P,q

def hook_dimension(lam):
    n=sum(lam);d=1
    for i,li in enumerate(lam):
        for j in range(li):
            d*=li-j+sum(k>j for k in lam[i+1:])
    return factorial(n)//d

def centralizer(mu):
    C=Counter(mu)
    return prod(r**c*factorial(c) for r,c in C.items())

def rim(lam,k,r,book):
    beta=[(lam[i] if i<len(lam) else 0)+k-1-i for i in range(k)]
    present=set(beta);results=[]
    for j,b in enumerate(beta):
        c=b-r
        if c<0 or c in present:continue
        pos=j+1
        while pos<k and beta[pos]>c:pos+=1
        mu=beta[:j]+beta[j+1:pos]+[c]+beta[pos:]
        v=tuple(z-k+1+i for i,z in enumerate(mu) if z-k+1+i)
        results.append((book[v],-1 if (pos-j-1)%2 else 1))
    return results

def characters(maxn):
    X=[np.ones((1,1),dtype=np.int64)]
    books=[{p:i for i,p in enumerate(parts(0))}]
    for n in range(1,maxn+1):
        ps=parts(n);I={p:i for i,p in enumerate(ps)};books.append(I)
        K=len(I);Y=np.zeros((K,K),dtype=np.int64)
        gs={}
        for i,mu in enumerate(ps):
            a,b=gs.setdefault(mu[0],([],[]));a.append(i);b.append(books[n-mu[0]][mu[1:]])
        for r,(a,b) in gs.items():
            T=np.ascontiguousarray(X[n-r][:,b]);V=np.empty((K,len(a)),dtype=np.int64)
            for i,la in enumerate(ps):
                rows=rim(la,len(la),r,books[n-r])
                v=V[i];v.fill(0)
                for j,sign in rows:
                    if sign==1:v+=T[j]
                    else:v-=T[j]
            Y[:,a]=V
        idcol=I[(1,)*n]
        for j,la in enumerate(ps):
            if Y[j,idcol]!=hook_dimension(la):raise AssertionError(('hook',n,la))
        if not np.all(Y[I[(n,)],:]==1):raise AssertionError(('trivial',n))
        signs=np.array([(-1)**(n-len(mu)) for mu in ps])
        if not np.all(Y[idcol,:]==signs):raise AssertionError(('sign',n))
        for i,la in enumerate(ps):
            if not np.all(Y[I[tuple(sum(t>k for t in la) for k in range(la[0]))],:]==Y[i,:]*signs):raise AssertionError(('transpose',n,la))
        if n>1 and not np.all(Y[I[(n-1,1)],:]==[p.count(1)-1 for p in ps]):raise AssertionError(('standard',n))
        X.append(Y)
        if n>=7: print(json.dumps({'characterTableRank':n,'classes':K}),flush=True)
        yield n,Y

def graded(n):
    M=n*(n-1)//2
    # The unnormalized quotient requires the finite numerator through degree M.
    base=[1]+[0]*M
    for i in range(1,n+1):
        for j in range(M,i-1,-1):base[j]-=base[j-i]
    alltrace=[]
    for mu in parts(n):
        S=base.copy()
        for r in mu:
            for j in range(r,M+1):S[j]+=S[j-r]
        if S[-1]!=(-1)**(n-len(mu)) or any(x!=(-1)**(n-len(mu))*y for x,y in zip(S,reversed(S))):raise AssertionError(('duality',n,mu))
        if sum(S)!=(factorial(n) if len(mu)==n else 0):raise AssertionError(('ungraded',n,mu))
        alltrace.append(S)
    return alltrace

def scan(n,Y,tmax=None):
    start=time.monotonic();ps=parts(n);K=len(ps);N=n*(n-1)//2
    variables=graded(n);dim=max(int(z) for z in Y[:,-1]);P,Q=prime_basis(factorial(n)*dim)
    if K*(max(P)-1)**2>=2**53:raise AssertionError('unsafe float dot bound')
    Z=list(map(centralizer,ps))
    B=[(a,b) for a in range(1,N+1) for b in range(1,a+1) if a+b<=N and (tmax is None or a+b<=tmax)]
    if not B:return {'rank':n,'tested':0}
    # b=1 is also checked; semisimple multiplication already proves it.
    X=[np.array([[v%p for v in S] for S in variables],dtype=np.int64) for p in P]
    D=[np.asarray(((Y % p)*np.array([pow(z,-1,p) for z in Z],dtype=np.int64))%p,dtype=np.float64) for p in P]
    # Character column orthogonality checked for every pair of classes modulo p.
    p=P[0]; U=np.array(Y%p,dtype=np.float64)
    G=(U.T@U).astype(np.int64)%p
    if not np.all(G==np.diag(np.array(Z,dtype=object)%p)):raise AssertionError(('orthogonality',n))
    del G,U
    co=[[pow(P[j],-1,P[i]) if j<i else 0 for j in range(len(P))] for i in range(len(P))]
    qs=0;bad=[];nz_by_degree={};verified=0
    for starti in range(0,len(B),256):
        block=B[starti:starti+256];AA,BB=np.array(block).T
        rs=[]
        for i,p in enumerate(P):
            F=X[i]
            z=(F[:,AA]*F[:,BB]-F[:,AA+1]*F[:,BB-1])%p
            M=np.ascontiguousarray(z,dtype=np.float64)
            val=(D[i]@M).astype(np.int64)%p
            rs.append(val)
        for i,p in enumerate(P):
            z=rs[i]
            for j in range(i):z[:]=((z-rs[j])*co[i][j])%p
        neg=np.zeros_like(rs[0],dtype=bool);ties=np.ones_like(neg);zero=np.ones_like(neg)
        for i in range(len(P)-1,-1,-1):
            z=rs[i];middle=(P[i]-1)//2
            neg|=ties&(z>middle);ties&=(z==middle);zero&=(z==0)
        qs+=np.count_nonzero(zero)
        for l,j in zip(*np.where(neg)):
            if len(bad)<16:
                v=0
                for i in range(len(P)-1,-1,-1):v=v*P[i]+int(rs[i][l,j])
                bad.append((ps[l],)+tuple(block[j])+(v-Q,))
        for row,j in [(0,0),(K-1,len(block)-1),((starti*17+2)%K,(starti*9+1)%len(block))]:
            a,b=block[j];v=0
            for i in range(len(P)-1,-1,-1):v=v*P[i]+int(rs[i][row,j])
            if v>Q//2:v-=Q
            # Integer rational reduction with denominator n! (no mod arithmetic).
            f=factorial(n)
            value=sum(int(Y[row,l])*(variables[l][a]*variables[l][b]-variables[l][a+1]*variables[l][b-1])*(f//Z[l]) for l in range(K))
            if value!=f*v:raise AssertionError(('CRT-vs-integer',n,row,(a,b),v,value))
            verified+=1
        if starti%2048==0:print(json.dumps({'scanRank':n,'scanned':min(starti+len(block),len(B)),'comparisons':len(B),'seconds':round(time.monotonic()-start,2)}),flush=True)
    return {'rank':n,'tmax':tmax,'classes':K,'comparisons':len(B),'tested':len(B)*K,'zeros':int(qs),'negatives':bad,'primes':P,'bounds':{'Q':str(Q),'maxAbs':str(factorial(n)*dim)},'integerCrosschecks':verified,'seconds':round(time.monotonic()-start,2)}


@lru_cache(None)
def biparts(n):
    return tuple((a,b) for i in range(n+1) for a in parts(i) for b in parts(n-i))

def signed_characters(hi):
    xs=[np.ones((1,1),dtype=np.int64)]
    bs=[{((),()):0}]
    ordinary=[{la:i for i,la in enumerate(parts(j))} for j in range(hi+1)]
    for n in range(1,hi+1):
        ps=biparts(n);I={mu:i for i,mu in enumerate(ps)};bs.append(I);k=len(ps);Z=np.zeros((k,k),dtype=np.int64)
        gs={}
        for i,(p,q) in enumerate(ps):
            if p:r=p[0];sign=1;tail=(p[1:],q)
            else:r=q[0];sign=-1;tail=(p,q[1:])
            a,b=gs.setdefault((r,sign),([],[]));a.append(i);b.append(bs[n-r][tail])
        for (r,sign),(a,b) in gs.items():
            T=np.ascontiguousarray(xs[n-r][:,b]);V=np.empty((k,len(a)),dtype=np.int64)
            for i,(alpha,beta) in enumerate(ps):
                v=V[i];v.fill(0)
                if sum(alpha)>=r:
                    subs=parts(sum(alpha)-r)
                    for j,epsilon in rim(alpha,len(alpha),r,ordinary[sum(alpha)-r]):v+=epsilon*T[bs[n-r][(subs[j],beta)]]
                if sum(beta)>=r:
                    subs=parts(sum(beta)-r)
                    for j,epsilon in rim(beta,len(beta),r,ordinary[sum(beta)-r]):v+=sign*epsilon*T[bs[n-r][(alpha,subs[j])]]
            Z[:,a]=V
        idcol=I[((1,)*n,())]
        for j,(a,b) in enumerate(ps):
            val=factorial(n)//(factorial(sum(a))*factorial(sum(b)))*hook_dimension(a)*hook_dimension(b)
            if Z[j,idcol]!=val:raise AssertionError(('B dimension',n,a,b))
        if not np.all(Z[I[((n,),())],:]==1):raise AssertionError(('B trivial',n))
        if n>=2 and not np.all(Z[I[((n-1,), (1,))],:]==[p.count(1)-q.count(1) for p,q in ps]):raise AssertionError(('B reflection',n))
        for i,(a,b) in enumerate(ps):
            if not np.all(Z[I[(b,a)],:]==Z[i,:]*[(-1)**len(q) for _,q in ps]):raise AssertionError(('B epsilon',n,a,b))
        xs.append(Z)
        yield n,Z

def sgrade(n,isD):
    D=[2*j for j in range(1,n+1)] if not isD else [2*j for j in range(1,n)]+[n]
    M=sum(d-1 for d in D)
    base=[1]+[0]*M
    for i in D:
        for j in range(M,i-1,-1):base[j]-=base[j-i]
    T=[]
    for plus,minus in biparts(n):
        if isD and len(minus)%2:continue
        X=base.copy()
        for r in plus:
            for j in range(r,M+1):X[j]+=X[j-r]
        for r in minus:
            for j in range(r,M+1):X[j]-=X[j-r]
        g=(-1)**(n-len(plus))
        if X[-1]!=g or any(x!=g*y for x,y in zip(X,reversed(X))):raise AssertionError(('signed duality',n,isD,plus,minus))
        if sum(X)!=(2**(n-isD)*factorial(n) if len(plus)==n else 0):raise AssertionError(('signed regular',n,isD,plus,minus))
        T.append(X)
    return T

def ss(n,Y,isD):
    st=time.monotonic();ps=biparts(n);I={p:i for i,p in enumerate(ps)};K=len(ps);Z=[2**(len(a)+len(b))*centralizer(a)*centralizer(b) for a,b in ps]
    V=sgrade(n,isD);D=len(V[0])-1
    Irow=[i for i,(a,b) in enumerate(ps) if not isD or a>=b]
    Jcol=[i for i,(a,b) in enumerate(ps) if not isD or len(b)%2==0]
    sizes=[int(Y[i,I[((1,)*n,())]]) for i in Irow]
    Qgroup=2**(n-isD)*factorial(n); P,Q=prime_basis(Qgroup*max(sizes))
    if K*(max(P)-1)**2>=2**53:raise AssertionError('unsafe signed float dot')
    # Establish B-table orthogonality also for rows/columns dropped in type D.
    p=P[0];C=np.asarray(Y%p,dtype=np.float64)
    G=(C.T@C).astype(np.int64)%p
    if not np.all(G==np.diag(np.array(Z,dtype=object)%p)):raise AssertionError(('signed orthogonality',n))
    del G,C
    Y=Y[np.ix_(Irow,Jcol)];Z=[Z[j] for j in Jcol]; rlabels=[ps[i] for i in Irow]
    B=[(a,b) for a in range(1,D+1) for b in range(1,a+1) if a+b<=D]
    if not B:return {'group':'D' if isD else 'B','rank':n,'tested':0}
    X=[np.array([[v%p for v in S] for S in V],dtype=np.int64) for p in P]
    A=[np.asarray(((Y % p)*np.array([2**isD*pow(z,-1,p)%p for z in Z],dtype=np.int64))%p,dtype=np.float64) for p in P]
    C=[[pow(P[j],-1,P[i]) if j<i else 0 for j in range(len(P))] for i in range(len(P))]
    zeros=0;bad=[];spot=0
    F0=2**n*factorial(n)
    for start in range(0,len(B),256):
        block=B[start:start+256];AA,BB=np.array(block).T
        rs=[(u@np.ascontiguousarray((x[:,AA]*x[:,BB]-x[:,AA+1]*x[:,BB-1])%p,dtype=np.float64)).astype(np.int64)%p for p,u,x in zip(P,A,X)]
        for i,p in enumerate(P):
            for j in range(i):rs[i][:]=((rs[i]-rs[j])*C[i][j])%p
        neg=np.zeros_like(rs[0],dtype=bool);ties=np.ones_like(neg);zero=np.ones_like(neg)
        for i in range(len(P)-1,-1,-1):
            z=rs[i];middle=(P[i]-1)//2
            neg|=ties&(z>middle);ties&=(z==middle);zero&=(z==0)
        zeros+=np.count_nonzero(zero)
        for l,j in zip(*np.where(neg)):
            if len(bad)<16:
                v=0
                for i in range(len(P)-1,-1,-1):v=v*P[i]+int(rs[i][l,j])
                bad.append((rlabels[l],)+tuple(block[j])+(v-Q,))
        for row,j in [(0,0),(len(Irow)-1,len(block)-1),((start*17+2)%len(Irow),(start*9+1)%len(block))]:
            a,b=block[j];v=0
            for i in range(len(P)-1,-1,-1):v=v*P[i]+int(rs[i][row,j])
            if v>Q//2:v-=Q
            val=sum((2**isD)*int(Y[row,l])*(V[l][a]*V[l][b]-V[l][a+1]*V[l][b-1])*(F0//Z[l]) for l in range(len(Z)))
            if val!=F0*v:raise AssertionError(('signed CRT-vs-integer',n,isD,row,(a,b),v,val))
            spot+=1
        if start%4096==0:print(json.dumps({'running': 'D' if isD else 'B','n':n,'scanned':min(start+256,len(B)),'comparisons':len(B),'sec':round(time.monotonic()-st,2)}),flush=True)
    return {'group':'D' if isD else 'B','rank':n,'rows':len(Irow),'columns':len(Jcol),'comparisons':len(B),'tested':len(B)*len(Irow),'zeros':int(zeros),'negatives':bad,'primes':P,'crosschecks':spot,'sec':round(time.monotonic()-st,2)}


def verify_extra(n,Y,isD):
    ps=biparts(n);IJ={p:i for i,p in enumerate(ps)}
    rows=[i for i,(a,b) in enumerate(ps) if not isD or a>=b]
    cols=[i for i,(a,b) in enumerate(ps) if not isD or len(b)%2==0]
    group=2**n*factorial(n)
    z=[group//(2**(len(a)+len(b))*centralizer(a)*centralizer(b))*2**isD for a,b in (ps[j] for j in cols)]
    T=sgrade(n,isD)
    M=len(T[0])-1
    B=min(n+2,M)
    ev=np.array([Y[i,cols] for i in rows],dtype=object)
    C=ev*np.array(z,dtype=object)
    names=('adjacent','mixed','shift')
    count=dict.fromkeys(names,0)
    zero=dict.fromkeys(names,0)
    bad=[]
    for a in range(B+1):
        for b in range(0,min(a,B-a)+1):
            t=lambda k,x:x[k] if 0<=k<len(x) else 0
            rho=[]
            if b>0:
                rho.append(('adjacent',[t(a,x)*t(b,x)-t(a+1,x)*t(b-1,x) for x in T]))
                rho.append(('shift',[t(a,x)*t(b,x)-t(a+1,x)*t(b-1,x)-t(a-1,x)*t(b-1,x)+t(a,x)*t(b-2,x) for x in T]))
            rho.append(('mixed',[t(a,x)*t(b,x)-t(a-1,x)*t(b-1,x) for x in T]))
            for name,q in rho:
                col=C@np.array(q,dtype=object)
                for k,v in enumerate(col):
                    if v%group:raise AssertionError(('not integer',n,isD,name,ps[rows[k]],a,b,v))
                    count[name]+=1;zero[name]+=not v
                    if v<0 and len(bad)<16:bad.append([name,a,b,ps[rows[k]],int(v//group)])
    return {'group':'D' if isD else 'B','rank':n,'to':B,'checks':count,'zeros':zero,'negatives':bad}

if __name__=="__main__":
    lo,hi=int(sys.argv[1]),int(sys.argv[2])
    mode=sys.argv[3] if len(sys.argv)>3 else 'full'
    for n,Z in signed_characters(hi):
        if n>=lo:
            print(json.dumps(verify_extra(n,Z,False) if mode=='range' else ss(n,Z,False)),flush=True)
            if n>=4:print(json.dumps(verify_extra(n,Z,True) if mode=='range' else ss(n,Z,True)),flush=True)
