"""Exact principal Schur tests for the emitted local star witnesses."""
from fractions import Fraction
from itertools import combinations
from pathlib import Path
import numpy as np
from exact_diag import C,items
def psd(A):
 A=[[Fraction(int(x)) for x in row] for row in A]
 while A:
  d=A[0][0]
  if d<0 or (d==0 and any(A[0])):return False
  A=[[x[i]-(x[0]*A[0][i]/d if d else 0) for i in range(1,len(A))] for x in A[1:]]
 return True
def read_validate(line,H,S):
 left,right=line.split('|');f,y,_,nodes,*ns=left.split()
 assert y=='Y'
 ix=list(map(int,[f]+ns)); assert len(ix)==len(set(ix))==9
 b=np.zeros((36,9),dtype=np.int64);b[S[ix].T,np.arange(9)]=1
 d=2-(H@b[:,0]+b[:,0]);assert np.array_equal(d,b[:,1:].sum(axis=1))
 X=b.T@b
 assert np.max(X[np.triu_indices(9,1)])<=1
 lookup={t:j for j,t in enumerate(ix)}
 pairs=[tuple(lookup[int(i)] for i in s.split(',')) for s in right.split()]
 noB={i for i in range(1,9) if X[0,i]==0}
 assert sorted(i for p in pairs for i in p)==sorted(noB)
 K=np.zeros((9,9),dtype=np.int64);K[0,1:]=K[1:,0]=1
 for i,j in pairs:
  assert X[i,j]==0
  K[i,j]=K[j,i]=1
 assert np.max(H@b+b+b@K)<=2
 return ix,K
for p in sorted(Path('.').glob('*.pilot')):
 data=np.load('../inputs/'+p.stem+'.npz'); H,S=data['H'],data['supports']
 packet=[read_validate(l,H,S) for l in p.read_text().splitlines() if l.split()[1]=='Y']
 spectrum=[]
 used=sorted({i for ix,K in packet for i in ix}); rank={i:j for j,i in enumerate(used)}
 for q in (3,4):
  D,n,g,s,o,Y,U,v=items(H,S[used],q)
  failures=[]
  for ix,K in packet:
   ix=[rank[i] for i in ix]
   R=n*(g*np.eye(9,dtype=object)+s*K.astype(object)+o)-Y[ix].astype(object)@U[ix].T.astype(object)
   null=[4]+[1]*8 if q==3 else [-3]+[1]*8
   # With either nonprincipal projector, the full-graph annihilating
   # vector is supported on this stored local neighborhood.
   assert not any(R@null),(q,p.stem,ix)
   failures.append(not psd(R))
  spectrum.append(failures)
 print(p.stem,'verified',len(packet),'negative projector rejects',sum(spectrum[0]),'positive projector rejects',sum(spectrum[1]),'either rejects',sum(a or b for a,b in zip(*spectrum)),flush=True)
