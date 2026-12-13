
import os,runpy,sys
D=os.path.dirname(os.path.abspath(__file__))
os.environ["GUI_THREADS"]="1"
A=runpy.run_path(os.path.join(D,"verify-rank.py"))
args=sys.argv[:];sys.argv=["verify-stable.py","9","8","1"]
B=runpy.run_path(os.path.join(D,"verify-stable.py"));sys.argv=args

def rim_alt(lam,k,r,book):
    out=[]
    for a in range(k):
        old=0
        for b in range(a,k):
            # For rows a..b-1, two successive skew row segments must overlap
            # in exactly one cell. This uniquely fixes the surviving upper row.
            if b>a:old+=lam[b-1]-lam[b]+1
            q=r-old
            if q<=0:break
            if q>lam[b]:continue
            u=list(lam)
            for i in range(a,b):u[i]=lam[i+1]-1
            u[b]-=q
            if any(x<0 for x in u) or any(x<y for x,y in zip(u,u[1:])):continue
            mu=tuple(i for i in u if i)
            out.append((book[mu],(-1)**(b-a)))
    return out

def poly(A,B):
    C=[0]*(len(A)+len(B)-1)
    for i,x in enumerate(A):
        if not x:continue
        for j,y in enumerate(B):
            if y:C[i+j]+=x*y
    return C

def monicdiv(A,B):
    C=A.copy();R=[0]*(len(A)-len(B)+1);d=len(B)-1
    for j in range(len(R)-1,-1,-1):
        R[j]=a=C[j+d]
        if a:
            for i,b in enumerate(B):C[j+i]-=a*b
    if any(C):raise AssertionError(('not an exact cyclotomic factor',A,B))
    return R

def cyclograde(n):
    P=[[],[-1,1]]
    for r in range(2,n+1):
        Z=[-1]+[0]*(r-1)+[1]
        for j in range(1,r):
            if r%j==0:Z=monicdiv(Z,P[j])
        P.append(Z)
    M=n*(n-1)//2
    for mu in parts(n):
        X=[(-1)**(n-len(mu))]
        for k in range(1,n+1):
            e=n//k-sum(r%k==0 for r in mu)
            if e<0:raise AssertionError(('negative cyclotomic exponent',n,mu,k))
            for _ in range(e):X=poly(X,P[k])
        if len(X)!=M+1:raise AssertionError(('wrong trace length',n,mu))
        yield X

def independence(hi):
    R=0;T=0
    for n,Y in characters(hi):
        bs=[{p:i for i,p in enumerate(parts(j))} for j in range(n)]
        for r in range(1,n+1):
            for la in parts(n):
                u=sorted(rim(la,len(la),r,bs[n-r]));v=sorted(rim_alt(la,len(la),r,bs[n-r]))
                if u!=v:raise AssertionError(('strip',n,la,r,u,v))
                R+=1
        for x,y in zip(cyclograde(n),graded(n)):
            if x!=y:raise AssertionError(('trace factorization',n,x,y))
            T+=1
        if n>=8:print(json.dumps({'rank':n,'stripTransitionsChecked':R,'tracePolynomialsChecked':T}),flush=True)

def cross(hi,schurhi):
    R=0;T=0;W=0;Q=0
    for n,Y in characters(hi):
        bs=[{p:i for i,p in enumerate(parts(j))} for j in range(n)]
        for r in range(1,n+1):
            for la in parts(n):
                u=sorted(rim(la,len(la),r,bs[n-r]));v=sorted(rim_alt(la,len(la),r,bs[n-r]))
                if u!=v:raise AssertionError(('strip',n,la,r,u,v))
                R+=1
        G=graded(n)
        for x,y in zip(cyclograde(n),G):
            if x!=y:raise AssertionError(('trace factorization',n,x,y))
            T+=1
        if n<=schurhi and n>=4:
            z=[factorial(n)//centralizer(p) for p in parts(n)]
            idx={p:i for i,p in enumerate(parts(n))}
            for r in range(1,min(9,n//2)+1):
                m=n//2;e=n%2;D=m+e+r;N=n*(n-1)//2
                for nu in B["risk_labels"](m,e,r):
                    j=m-nu[1];t=nu[2:];la,W0=B["one"](m,e,r,j,t)
                    if la!=nu:raise AssertionError('profile notation')
                    y=[int(x) for x in Y[idx[nu]]]
                    Q+=1
                    def f(a,b):
                        if a<0 or b<0 or a>N or b>N:return 0
                        return sum(w*c*trace[a]*trace[b] for w,c,trace in zip(z,y,G))
                    for b in range(D//2+1):
                        a=D-b
                        exact=f(a,b)-f(a+1,b-1)
                        if exact!=factorial(n)*W0[0][b]:raise AssertionError(('Schur vs character',n,nu,a,b,exact,W0[0][b]))
                        exact-=f(a-1,b-1)-f(a,b-2)
                        if exact!=factorial(n)*W0[1][b]:raise AssertionError(('modified Schur vs character',n,nu,a,b,exact,W0[1][b]))
                        W+=2
        if n>=8:print(json.dumps({'rank':n,'stripTransitionsChecked':R,'tracePolynomialsChecked':T,'crossMethodLabels':Q,'crossMethodWeights':W}),flush=True)
globals().update({k:v for k,v in A.items() if not k.startswith("__")})
cross(int(args[1]),int(args[2]))
