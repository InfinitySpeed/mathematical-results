from pathlib import Path
import math
import numpy as np
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
C=(np.arange(36)[:,None]//12==np.arange(3)[None,:]).astype(np.int64)
def exact_matrices(H,q):
 A=np.block([[np.ones((3,3),dtype=np.int64)-np.eye(3,dtype=np.int64),C.T],[C,H]])
 g,s,o=(27,-9,1) if q==3 else (44,11,-2)
 P=g*np.eye(39,dtype=np.int64)+s*A+o
 _,ix=Matrix(P).rref()
 M=P[np.ix_(ix,ix)];D,n=DomainMatrix.from_Matrix(Matrix(M)).inv_den(method='rref')
 n=int(n);D=np.array(D.to_Matrix()).astype(object)
 c=math.gcd(n,math.gcd(*map(int,D.flat)))
 D=D//c;n//=c
 if n<0:D=-D;n=-n
 assert np.array_equal(M.astype(object)@D,n*np.eye(len(ix),dtype=object))
 return P,ix,D,n,g,s,o
def items(H,S,q):
 P,ix,D,n,g,s,o=exact_matrices(H,q)
 # Independent certificate of PSD/rank of the base block and its span.
 k=len(ix);M=Matrix(P[np.ix_(ix,ix)])
 L,Ld=M.LDLdecomposition(hermitian=False); assert all(Ld[i,i]>0 for i in range(k))
 assert np.array_equal(P[:,ix].astype(object)@D@P[list(ix),:].astype(object),n*P.astype(object))
 V=np.zeros((len(S),39),dtype=np.int64);V[np.arange(len(S))[:,None],S+3]=1
 Y=s*V+o
 # Exact integer check: prove intermediate products and their sum fit int64, else use Python BigInts.
 cap=max(map(abs,map(int,D.flat))); yy=max(abs(o),abs(o+s))
 typ=np.int64 if max(39*k*cap*yy*max(abs(int(P.min())),abs(int(P.max()))),k*k*cap*yy*yy,abs(n)*(g+abs(o)+abs(s)))<2**62 else object
 D=D.astype(typ);Y=Y.astype(typ);Y0=Y[:,ix]
 rowmap=np.full(39,k,dtype=int);rowmap[list(ix)]=np.arange(k)
 selected=rowmap[S+3]
 def lift(M):
  add=np.vstack((s*M,np.zeros((1,M.shape[1]),dtype=typ)))
  Z=np.tile(o*np.sum(M,axis=0),(len(S),1))
  for j in range(6):Z+=add[selected[:,j]]
  return Z
 # Sparse multiply evaluated from the six nonconstant entries in each column.
 assert np.array_equal(lift(D@P[list(ix),:].astype(typ)),n*Y)
 U=lift(D)
 U1=np.column_stack((U,np.zeros(len(S),dtype=typ)))
 v=n*(g+o)-o*U.sum(axis=1)-s*U1[np.arange(len(S))[:,None],selected].sum(axis=1)
 return D,n,g,s,o,Y0,U,v
if __name__=='__main__':
 for p in sorted(Path('../inputs').glob('*.npz')):
  data=np.load(p);H,S=data['H'],data['supports'];ok=np.ones(len(S),dtype=bool)
  for q in (3,):
   D,n,g,s,o,Y,U,v=items(H,S,q)
   ok&=v>=0
   print(p.stem,q,'rank',len(D),'den',n,'dtype',D.dtype,'removed',np.sum(v<0),'zero',np.sum(v==0),'min/max',v.min(),v.max(),flush=True)
  print('retained',ok.sum(),flush=True); np.save(p.stem+'.allowed.npy',ok)
