
import sys,json,time
from functools import lru_cache

R=int(sys.argv[1]) if len(sys.argv)>1 else 5
min_n=int(sys.argv[2]) if len(sys.argv)>2 else 23
min_r=int(sys.argv[3]) if len(sys.argv)>3 else 1
Max=4*R+8
S=Max+1
one={0:1}
def tr(A,M):
    return {i:x for i,x in A.items() if i//S<=M and x}
def prod(A,B,M):
    if not A or not B:return {}
    if A==one:return tr(B,M)
    if B==one:return tr(A,M)
    C={}
    for i,x in A.items():
        d=M-i//S
        if d<0:continue
        for j,y in B.items():
            if j//S<=d:C[i+j]=C.get(i+j,0)+x*y
    return {i:x for i,x in C.items() if x}
def add(A,B,c):
    for i,x in B.items():A[i]=A.get(i,0)+c*x

def prep():
    H=[{0:1}]+[{} for _ in range(Max//2)]
    for d in range(2,Max+1):
        for a in range(d+1):
            t=d*S+a
            for k in range(1,len(H)):
                A=H[k-1];B=H[k]
                for i,x in A.items():
                    if i//S<=Max-d:B[i+t]=B.get(i+t,0)+x
    def P(det):
        A=[[0]*(d+1) for d in range(Max+1)];A[0][0]=1
        for d in range(2,Max+1):
            for a in range(1,d):
                if not det and d==2:continue
                for tt in range(d,Max+1):
                    for aa in range(a,tt-d+a+1):
                        A[tt][aa]+=A[tt-d][aa-a]
        return A
    return H,(P(True),P(False))
H,PP=prep()
degrees=tuple(d for d in range(1,Max+1) for _ in range(d+1))
def mindeg(shape):return sum(x*d for x,d in zip(shape,degrees))

def h(k,M):
    return tr(H[k],M) if 0<=k<len(H) else {}

@lru_cache(35000)
def skew(lam,mu,M):
    if not lam:return one
    if sum(lam)-sum(mu)>M//2:return {}
    if len(lam)==1:return h(lam[0]-(mu[0] if mu else 0),M)
    s=mu[0] if mu else 0
    if s>=lam[1]:
        k=lam[0]-s
        return prod(h(k,M),skew(lam[1:],mu[1:],M-2*k),M)
    ll=len(lam);m=mu+(0,)*(ll-len(mu))
    ind=tuple(tuple(lam[i]-m[j]-i+j for j in range(ll)) for i in range(ll))
    @lru_cache(None)
    def det(mask,bound):
        if not mask:return one
        i=ll-mask.bit_count();out={}
        # sign uses chosen column position among remaining columns
        u=mask;flag=1
        while u:
            r=u&-u;u^=r;j=r.bit_length()-1;k=ind[i][j]
            if 0<=k<=bound//2:
                add(out,prod(h(k,bound),det(mask^r,bound-2*k),bound),flag)
            flag=-flag
        return {i:x for i,x in out.items() if x}
    return det((1<<ll)-1,M)

@lru_cache(30000)
def small(lam,mu,M):
    F=skew(lam,mu,M)
    W=[[0]*(M+1) for _ in range(2)]
    for u,x in F.items():
        d,a=divmod(u,S);left=M-d
        for mode,P in enumerate(PP):
            for v,y in enumerate(P[left]):
                if y: W[mode][a+v]+=x*y
    return tuple(tuple(Wm[M-b]-(Wm[M-b+1] if b else 0) for b in range(M//2+1)) for Wm in W)

@lru_cache(20000)
def component(shape,D): # S_shape(Y) times P or (1-qt)P, grade D
    n=sum(shape);E=D-n;out=[[0]*(D//2+1) for _ in range(2)]
    if E<0:return tuple(tuple(z) for z in out)
    w=shape[0] if shape else 0;z=shape[1] if len(shape)>1 else 0
    for a in range(max(0,w-E),w+1):
        for b in range(max(0,n-E-a),min(z,a)+1):
            mu=(a,b) if b else ((a,) if a else ())
            M=D-a-b
            for mode,V in enumerate(small(shape,mu,M)):
                for j,c in enumerate(V):
                    if c<0:raise AssertionError(('small-not-character',shape,mu,M,mode,V))
                    if c:
                        for k in range(min(a-b,M-2*j)+1):out[mode][b+j+k]+=c
    return tuple(tuple(z) for z in out)

@lru_cache(None)
def parts(n,k=None):
    if not n:return ((),)
    if k is None:k=n
    return tuple((i,)+u for i in range(min(k,n),0,-1) for u in parts(n-i,i))

def risk_labels(m,eps,r):
    n=2*m+eps;T=m+eps+r
    for j in range(r):
        b=m-j
        for s in range(eps+2*j+1):
            a=m+eps+j-s
            for tail in parts(s,b):yield (a,b)+tail

def verify(m,eps,r):
    n=2*m+eps;D=m+eps+r
    if D>n:raise AssertionError(('pure tail',n,D))
    labs=0;bad=[];nonzero=[0,0];checks=0;summary=[]
    for nu in risk_labels(m,eps,r):
        labs+=1
        if len(nu)>=2:
            rho=(nu[0]+1,)+nu[2:]
            minimum=sum(rho)
            if minimum>D:raise AssertionError('not at risk')
        V=[[0]*(D//2+1) for _ in range(2)]
        for k in range(len(nu)+1):
            rho=tuple(x+1 for x in nu[:k])+nu[k+1:]
            if mindeg(rho)>D:break
            W=component(rho,D)
            c=-1 if k%2 else 1
            for mode,U in enumerate(W):
                for b,z in enumerate(U):V[mode][b]+=c*z
        checks+=2*(D//2+1)
        for mode,row in enumerate(V):
            for b,c in enumerate(row):
                if c<0 and len(bad)<16:bad.append([nu,mode,D-b,b,c])
                if c:nonzero[mode]+=1
        summary.append((nu[1]-m,nu[2:],tuple(tuple((i,x) for i,x in enumerate(row) if x) for row in V)))
    return {'n':n,'degree':D,'gap':r,'labels':labs,'checks':checks,'nonzero':nonzero,'bad':bad},tuple(summary)


def one(m,eps,r,j,tail):
    s=sum(tail);nu=(m+eps+j-s,m-j)+tail;D=m+eps+r
    V=[[0]*(D//2+1) for _ in range(2)]
    for k in range(len(nu)+1):
        rho=tuple(x+1 for x in nu[:k])+nu[k+1:]
        if mindeg(rho)>D:break
        W=component(rho,D)
        c=-1 if k%2 else 1
        for mode,U in enumerate(W):
            for b,z in enumerate(U):V[mode][b]+=c*z
    return nu,V

def profile(r,minimum):
    ls=qs=0;bad=[];C=[];worst=0;patterns=0;skips=0
    for e in [0,1]:
        low=(minimum-e+1)//2
        for j in range(r):
            for s in range(e+2*j+1):
                for tail in parts(s):
                    if sum(x*(degrees[i+1]-1) for i,x in enumerate(tail))>r-j-1:
                        skips+=1;continue
                    t=tail[0] if tail else 0
                    E=e+r+j-s
                    threshold=max(low,r,j+t,r+t-1,j+3*E-s+2*t)
                    worst=max(worst,threshold);patterns+=1
                    for m in range(max(low,j+t,r),threshold+1):
                        nu,V=one(m,e,r,j,tail);ls+=1;qs+=sum(map(len,V))
                        for mode,row in enumerate(V):
                            for b,k in enumerate(row):
                                if k<0 and len(bad)<16:bad.append([2*m+e,nu,mode,m+e+r-b,b,k])
                    nu,W=one(threshold,e,r,j,tail);mu,U=one(threshold+1,e,r,j,tail)
                    if any(tuple((i,x) for i,x in enumerate(a) if x)!=tuple((i,x) for i,x in enumerate(b) if x) for a,b in zip(W,U)):raise AssertionError(('stable profile check',r,e,j,tail,threshold,nu,W,mu,U))
    return {'gap':r,'min_n':minimum,'profiles':patterns,'stableFormulaProfilesSkipped':skips,'labels':ls,'checks':qs,'maxCutoffM':worst,'negatives':bad}

if __name__=="__main__":
    start=time.monotonic()
    for r in range(min_r,R+1):
        z=profile(r,min_n);z['sec']=round(time.monotonic()-start,2);print(json.dumps(z),flush=True)
        component.cache_clear();small.cache_clear();skew.cache_clear()
