from study import *
from fractions import Fraction
import numpy as np
from scipy.optimize import linprog,milp,Bounds,LinearConstraint
from scipy.sparse import coo_matrix,vstack,csr_matrix
from concurrent.futures import ProcessPoolExecutor
def sparse(U,n):
    ii=[];jj=[];xx=[]
    for i,a in enumerate(U):
        for j,q in a.items():
            if q:ii.append(i);jj.append(j);xx.append(q)
    return coo_matrix((xx,(ii,jj)),shape=(len(U),n),dtype=np.int64).tocsr()
def check(U,B,n,I,w=None,den=1,limit=-1):
    if w is None:w={}
    z={}
    rhs=0
    assert len(set(i for i,t in I))==len(I)
    for i,t in I:
        assert type(i) is int and type(t) is int and 0<=i<len(U) and t>0
        rhs+=t*int(B[i])
        for j,q in U[i].items():z[j]=z.get(j,0)+t*q
    assert all(v>=den*w.get(j,0) for j,v in z.items())
    assert all(z.get(j,0)>=den*v for j,v in w.items())
    return rhs<den*(limit+1)
def recover(U,W,n,y,w,limit):
    for den in (100,1000,10000,1_000_000,100_000_000):
        r=[Fraction(float(z)).limit_denominator(den) for z in y]
        if any(z<0 for z in r):continue
        L=math.lcm(*(z.denominator for z in r)); I=[(i,int(z*L)) for i,z in enumerate(r) if z]
        try:
            if check(U,W,n,I,w,L,limit):return L,I
        except AssertionError:pass
    from sympy.polys.matrices import DomainMatrix
    from sympy import ZZ
    sup=np.flatnonzero(y>1e-10)
    k=len(sup)
    if not k:return None
    ds=[{} for _ in range(n)]
    for a,j in enumerate(sup):
        for i,v in U[j].items():
            if v:ds[i][a]=int(v)
    def lastsolve(data,b):
        dims=(len(data),k)
        XX=DomainMatrix.from_dod({i:d for i,d in enumerate(data) if d},dims,ZZ)
        _,_,piv=XX.transpose().rref_den()
        if len(piv)!=k:return None
        T=XX.extract(list(piv),list(range(k)))
        d={j:{0:b[i]} for j,i in enumerate(piv) if b[i]}
        try:v,den=T.solve_den(DomainMatrix.from_dod(d,(k,1),ZZ))
        except Exception:return None
        if den==0:return None
        I=[(int(sup[i]),int(row[0])*(1 if den>0 else -1)) for i,row in v.to_dod().items() if row.get(0)]
        L=abs(int(den))
        try:
            if check(U,W,n,I,w,L,limit):return L,I
        except AssertionError:pass
    for tol in (1e-9,1e-7,1e-6):
        data=[];rhs=[]
        if not w and limit==-1:
            data.append({i:int(W[j]) for i,j in enumerate(sup) if W[j]});rhs.append(-1)
        for i,d in enumerate(ds):
            if d and abs(sum(v*y[sup[j]] for j,v in d.items())-w.get(i,0))<=tol:
                data.append(d);rhs.append(w.get(i,0))
        if len(data)<k:continue
        got=lastsolve(data,rhs)
        if got:return got

def fars(A,M,B,T,aa,mm,n):
    Z=vstack((A,M,-M),format='csr')
    Y=np.r_[B,T,-T]
    U=aa+mm+[{j:-q for j,q in a.items()}for a in mm]
    for seed in range(5):
        c=np.ones(len(Y)) if seed==0 else np.random.default_rng(seed).integers(1,8,len(Y))
        p=linprog(c,A_ub=-Z.T,b_ub=np.zeros(n),A_eq=Y.reshape(1,-1),b_eq=[-1],method='highs',options={'time_limit':30})
        if p.status!=0:continue
        F=recover(U,Y,n,p.x,{},-1)
        if F:return F[1]
    return None

def test(data):
    case,ids,integer=data
    st=tuple(ids); tag='-'.join(map(str,st))+'_'+'-'.join(map(str,case))
    n,aa,b,mm,t=generate(case,st)
    A=sparse(aa,n);M=sparse(mm,n);B=np.array(b,dtype=np.int64);T=np.array(t,dtype=np.int64)
    Q=linprog(np.zeros(n),A_ub=A,b_ub=B,A_eq=M,b_eq=T,method='highs',options={'time_limit':30})
    print('LP',tag,Q.status,n,flush=True)
    if Q.status==2:
        I=fars(A,M,B,T,aa,mm,n)
        if I:
            (W/('cert-'+tag+'.json')).write_text(json.dumps([case,ids,I],separators=(',',':'))+'\n')
            print('CERT',tag,len(I),flush=True)
    if integer and Q.status==0:
        Z=vstack([A,M],format='csr')
        out=milp(c=np.zeros(n),integrality=np.ones(n),constraints=LinearConstraint(Z,np.r_[np.full(len(B),-np.inf),T],np.r_[B,T]),
                 bounds=Bounds(0,np.inf),options={'time_limit':18})
        print('MIP',tag,out.status,flush=True)
        if out.x is not None:
            v=np.rint(out.x).astype(np.int64)
            assert all(sum(a*x for j,a in r.items() if (x:=int(v[j])))<=s for r,s in zip(aa,B))
            assert all(sum(a*x for j,a in r.items() if (x:=int(v[j])))==s for r,s in zip(mm,T))
            (W/('witness-'+tag+'.json')).write_text(json.dumps([case,ids,[(i,int(x))for i,x in enumerate(v)if x]],separators=(',',':'))+'\n')
if __name__=='__main__':
    CA=remaining()
    candidates=[(case,tuple(range(1,12)),True)for case in CA]
    combos=[(case,(i,),False)for i in range(1,11) for case in CA]
    # LP scans are short; keep combinatorial integer runs as a second independent batch.
    mode=sys.argv[1] if len(sys.argv)>1 else 'single'
    s=combos if mode=='single' else candidates
    with ProcessPoolExecutor(int(os.environ.get('CW_CORES',2))) as p:list(p.map(test,s))
