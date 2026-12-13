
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


def custom_primes(bound,k):
    P=[];mod=1
    x=min(2**20-1,isqrt((2**53-1)//k));x|=1
    if k*(x-1)**2>=2**53:x-=2
    while mod<=2*bound:
        if trial(x):P.append(x);mod*=x
        x-=2
    return P,mod

def ordinal(n,Y):
    st=time.monotonic();ps=parts(n);M=n*(n-1)//2;K=len(ps);Z=[centralizer(p) for p in ps]
    orders=np.arange(1,M//2+1);G=graded(n);bound=factorial(n)*max(int(v) for v in Y[:,-1]);P,Q=custom_primes(bound,K)
    if K*(max(P)-1)**2>=2**53:raise AssertionError('unsafe ordinal double dot')
    Yrem=[]
    for p in P:
        W=np.array([[a%p for a in trace] for trace in G],dtype=np.int64)
        T=np.asarray(((W[:,orders]**2-W[:,orders+1]*W[:,orders-1])*(np.array([pow(z,-1,p) for z in Z],dtype=np.int64)[:,None]) )%p,dtype=np.float64,order='C')
        row=np.empty((K,len(orders)),dtype=np.int64)
        for i in range(0,K,192):
            C=np.asarray(Y[i:i+192]%p,dtype=np.float64,order='C')
            row[i:i+192]=(C@T).astype(np.int64)%p
        Yrem.append(row)
        print(json.dumps({'ordinalRank':n,'prime':p,'progress':len(Yrem),'of':len(P),'sec':round(time.monotonic()-st,2)}),flush=True)
    for i,p in enumerate(P):
        for j in range(i):Yrem[i][:]=((Yrem[i]-Yrem[j])*pow(P[j],-1,p))%p
    neg=np.zeros_like(Yrem[0],dtype=bool);ties=np.ones_like(neg);zero=np.ones_like(neg)
    for i in range(len(P)-1,-1,-1):
        a=Yrem[i];median=(P[i]-1)//2
        neg|=ties&(a>median);ties&=(a==median);zero&=(a==0)
    bad=[]
    for i,k in zip(*np.where(neg)):
        if len(bad)<16:
            v=0
            for j in range(len(P)-1,-1,-1):v=v*P[j]+int(Yrem[j][i,k])
            bad.append((ps[i],int(orders[k]),v-Q))
    F=factorial(n)
    audit=64
    for j in range(audit):
        i=(j*1723)%K;k=(j*23)%len(orders);a=int(orders[k]);v=0
        for t in range(len(P)-1,-1,-1):v=v*P[t]+int(Yrem[t][i,k])
        if v>Q//2:v-=Q
        y=sum(int(Y[i,t])*(G[t][a]**2-G[t][a+1]*G[t][a-1])*(F//Z[t]) for t in range(K))
        if y!=F*v:raise AssertionError(('ordinal CRT-vs-integer',n,i,a,v,y))
    return {'rank':n,'diagonalOnly':True,'classes':K,'comparisons':len(orders),'tested':int(K*len(orders)),'zeros':int(zero.sum()),'negatives':bad,'primes':P,'crosschecks':audit,'sec':round(time.monotonic()-st,2)}


def compact_characters(hi,lo):
    X=[np.ones((1,1),dtype=np.int64)];rows=[{():0}];columns=[{():0}]
    retained=1
    for n in range(1,hi+1):
        ps=parts(n);R={p:i for i,p in enumerate(ps)};rows.append(R);k=len(ps)
        produced=ps if n>=lo else tuple(mu for mu in ps if mu[0]<=hi-n)
        if not produced:raise AssertionError(('empty retained',n,hi,lo))
        tm={p:i for i,p in enumerate(produced)};Y=np.zeros((k,len(tm)),dtype=np.int64)
        gs={}
        for i,mu in enumerate(produced):
            r=mu[0]
            a,b=gs.setdefault(r,([],[]));a.append(i);b.append(columns[n-r][mu[1:]])
        for r,(a,b) in gs.items():
            T=np.ascontiguousarray(X[n-r][:,b]);V=np.empty((k,len(a)),dtype=np.int64)
            for i,la in enumerate(ps):
                v=V[i];v.fill(0)
                for j,sign in rim(la,len(la),r,rows[n-r]):
                    if sign==1:v+=T[j]
                    else:v-=T[j]
            Y[:,a]=V
        idcol=tm[(1,)*n]
        for j,la in enumerate(ps):
            if Y[j,idcol]!=hook_dimension(la):raise AssertionError(('hook',n,la))
        if not np.all(Y[R[(n,)],:]==1):raise AssertionError(('trivial',n))
        signs=np.array([(-1)**(n-len(mu)) for mu in produced])
        if not np.all(Y[R[(1,)*n],:]==signs):raise AssertionError(('sign',n))
        for i,la in enumerate(ps):
            if not np.all(Y[R[tuple(sum(t>q for t in la) for q in range(la[0]))],:]==Y[i,:]*signs):raise AssertionError(('transpose',n,la))
        if n>1 and not np.all(Y[R[(n-1,1)],:]==[p.count(1)-1 for p in produced]):raise AssertionError(('standard',n))
        kept=tuple(mu for mu in produced if mu[0]<=hi-n)
        if n<hi:
            X.append(Y[:,[tm[v] for v in kept]].copy(order='C'))
            columns.append({mu:i for i,mu in enumerate(kept)});retained+=k*len(kept)
        print(json.dumps({'compactRank':n,'classesProduced':len(produced),'classesRetained':len(kept),'totalRetainedCells':retained}),flush=True)
        if n>=lo:yield n,Y

if __name__=="__main__":
    lo,hi=int(sys.argv[1]),int(sys.argv[2])
    if max(hook_dimension(v) for n in range(hi+1) for v in parts(n))>=2**63:raise AssertionError('rank too large for int64 chars')
    for n,Y in compact_characters(hi,lo):
        print(json.dumps(ordinal(n,Y)),flush=True)
