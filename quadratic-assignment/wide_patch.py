import sys,math,itertools,subprocess,hashlib,os,json
import numpy as np
from scipy import sparse as sp
from fractions import Fraction
Q,D,k,N=10**9,10000,92,256
u='https://raw.githubusercontent.com/alperkizil/JavaIslandModelQAPSolver/main/QAPData/qapdata/tai256c.dat'
raw=open(sys.argv[1],'rb').read() if len(sys.argv)>1 and sys.argv[1]!='-' else subprocess.check_output(['curl','-LsSf','--max-time','20',u])
h=hashlib.sha256(raw).hexdigest(); print('instance sha256',h,flush=True)
assert h=='e7d72083d49f4768e5a15a02ee33fde038a794e7407e5e485c3c110f1509fafd'
d=np.fromstring(raw.decode(),sep=' ',dtype=np.int64)
assert d[0]==N
a,b=d[1:].reshape(2,N,N)
assert np.all(a[:k,:k]==1) and a.sum()==k*k and (a>=0).all()
grid=np.array(list(itertools.product(range(16),repeat=2)))
delta=lambda v: np.einsum('...k,k->...',v%16,[16,1])
assert np.array_equal(b,b[0][delta(grid[:,None,:]-grid[None,:,:])])
canon=np.sort(np.minimum(grid,16-grid),axis=1)
orbit,I=np.unique(canon,axis=0,return_inverse=True)
m=len(orbit); orb=np.bincount(I)
def binc(idx,ww,nn):
 q=np.zeros(nn,dtype=np.int64);np.add.at(q,idx,ww);return q
assert all(int(b[0,u])==int(b[0,np.flatnonzero(I==I[u])[0]]) for u in range(N)) and b[0,0]==0
cc=binc(I,b[0],m)
r2=math.isqrt(2*Q*Q); f=lambda x: math.isqrt(x)//2
lo=[Q,f(2*Q*Q+Q*r2),r2//2,f(2*Q*Q-Q*(r2+1)),0]
hi=[Q,f(2*Q*Q+Q*(r2+1))+1,(r2+1)//2+1,f(2*Q*Q-Q*r2)+1,0]
C=[hi[j] if j<=4 else -lo[8-j] for j in [min(i,16-i) for i in range(16)]]
UB={}
for t in grid: UB[tuple(binc(I,-np.take(C,(grid@t)%16),m))]=0
for u,v in itertools.combinations(range(1,256),2):
 row=np.zeros(m,dtype=np.int64); row[I[u]]+=Q; row[I[v]]+=Q; row[I[delta(grid[u]-grid[v])]]-=Q
 UB[tuple(row)]=k*Q
 row=-row; row[I[delta(grid[u]-grid[v])]]-=2*Q
 UB[tuple(row)]=(N-3*k)*Q
UA=np.array(sorted(UB),dtype=np.int64); UY=np.array([UB[tuple(row)] for row in UA],dtype=np.int64)

def make(W,H):
 cells=np.array(list(itertools.product(range(W),range(H))));P=len(cells)
 words=np.arange(1<<P)
 bits=((words[:,None]>>np.arange(P)[None,:])&1)
 sym=[]
 for switch in ((False,True) if W==H else (False,)):
  for flip0,flip1 in itertools.product((False,True),repeat=2):
   perm=[(W-1-i if flip0 else i)*H+(H-1-j if flip1 else j) for i,j in (cells[:,::-1] if switch else cells)]
   sym.append(bits[:,perm]@(1<<np.arange(P)))
 trans=np.array(sym); keep=words==trans.min(0); trans=trans[:,keep];G=trans.shape[0]
 nb=trans.shape[1]; print('orbits',W,H,nb,flush=True)
 M=sp.csc_matrix((np.ones(trans.size,dtype=np.int64),(trans.ravel(),np.tile(np.arange(nb),G))),shape=(len(words),nb))
 i,j=np.triu_indices(P,k=1)
 which=I[delta(cells[i]-cells[j])]; support=np.unique(which)
 columns=[np.ones(nb,dtype=np.int64),bits[keep].sum(1)]
 E=np.zeros((2+len(support),m),dtype=np.int64)
 Y=[N,k*P]+[0]*len(support)
 for t,h in enumerate(support):
  hit=np.flatnonzero(which==h); E[t+2,h]=-len(hit)
  columns.append((bits[keep][:,i[hit]]*bits[keep][:,j[hit]]).sum(1))
 def proj(ix):
  wt=1<<np.arange(len(ix)); U=bits[:,ix]@wt
  return (sp.csc_matrix((np.ones(len(words),dtype=np.int64),(U,words)),shape=(1<<len(ix),len(words)))@M)
 def marginal(axis):
  ix=np.flatnonzero(cells[:,axis]!=0);jx=np.flatnonzero(cells[:,axis]!=(W,H)[axis]-1)
  return (N//G)*(proj(ix)-proj(jx))
 u,v=marginal(0),marginal(1)
 core=sp.vstack([sp.csc_matrix(N*np.array(columns)),u,v],format='csr')
 E=sp.vstack([sp.csr_matrix(E),sp.csr_matrix((u.shape[0]+v.shape[0],m),dtype=np.int64)],format='csr')
 Y=np.r_[Y,np.zeros(u.shape[0]+v.shape[0],dtype=np.int64)]
 # 4 x 3 window (cut common from both patch types).
 link=proj(np.flatnonzero((cells[:,0]<4)&(cells[:,1]<3)))*(N//G)
 return E,core,Y,link
base=np.zeros((2,m),dtype=np.int64);base[0,0]=N;base[1]=N*orb
EA0,P0,Y0,C0=make(4,4);EA1,P1,Y1,C1=make(5,3)
nb=P0.shape[1]+P1.shape[1]
EA=sp.bmat([[sp.csr_matrix(base),sp.csr_matrix((2,P0.shape[1]),dtype=np.int64),sp.csr_matrix((2,P1.shape[1]),dtype=np.int64)],[EA0,P0,None],[EA1,None,P1],[sp.csr_matrix((C0.shape[0],m),dtype=np.int64),C0,-C1]],format='csr')
EY=np.r_[[N*k,N*k*k],Y0,Y1,np.zeros(C0.shape[0],dtype=np.int64)]
US=sp.hstack([sp.csr_matrix(UA),sp.csr_matrix((len(UA),nb),dtype=np.int64)],format='csr')
objective=np.r_[cc,np.zeros(nb,dtype=np.int64)]
if len(sys.argv)>2:
 with open(sys.argv[2]) as F: z=json.load(F)
 LQ=[0]*EA.shape[0]; UQ=[0]*US.shape[0]
 for i,v in z['eq']: LQ[i]=v
 for i,v in z['ub']: UQ[i]=v
else:
 from scipy.optimize import linprog
 result=linprog(objective,A_eq=EA/N,b_eq=EY/N,A_ub=US/Q,b_ub=UY/Q,bounds=(0,None),method='highs')
 print('numerical',result.message,result.fun,flush=True)
 assert result.success
 LQ=np.rint(D*result.eqlin.marginals).astype(np.int64).tolist()
 UQ=np.minimum(0,np.rint(D*result.ineqlin.marginals)).astype(np.int64).tolist()
 print('DUAL_COUNTS',sum(x!=0 for x in LQ),sum(x!=0 for x in UQ),flush=True)
 if os.environ.get('PRINT_DUAL')=='1':print('DUAL_JSON',json.dumps({'eq':[[i,x] for i,x in enumerate(LQ) if x], 'ub':[[i,x] for i,x in enumerate(UQ) if x]},separators=(',',':')),flush=True)
assert len(LQ)==EA.shape[0] and len(UQ)==US.shape[0] and all(type(x)==int for x in LQ+UQ)
assert all(x<=0 for x in UQ)
den=D*Q
reduced=[int(x)*den for x in objective]; bound=0
for matrix,rhs,lam,scale in ((EA,EY,LQ,Q//N),(US,UY,UQ,1)):
 for r,lamr in enumerate(lam):
  if not lamr:continue
  weight=lamr*scale; bound+=weight*int(rhs[r])
  for p in range(matrix.indptr[r],matrix.indptr[r+1]):
   reduced[matrix.indices[p]]-=weight*int(matrix.data[p])
bound+=k*sum(min(x,0) for x in reduced[:m])+min(0,min(reduced[m:m+P0.shape[1]]))+min(0,min(reduced[m+P0.shape[1]:]))
br=Fraction(bound,den)
print('CERTIFIED exact lower rational',br,float(br),flush=True)
print('CERTIFIED even integer lower',-2*((-br.numerator)//(2*br.denominator)),flush=True)
