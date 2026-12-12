import json
import itertools as I, collections as C, numpy as np
from scipy.optimize import milp,Bounds,LinearConstraint
from scipy.sparse import lil_matrix
P=list(I.permutations(range(4)))
F=[p for p in P if all(p[i]!=i and p[p[i]]==i for i in range(4))]
symbols={}
count=C.Counter()
for a,b,c in I.product(F,repeat=3):
 for p in P:
  count['raw']+=1
  K=np.zeros((12,12),dtype=int)
  def e(i,j):K[i,j]=K[j,i]=1
  for i in range(4):
   e(i,a[i]);e(4+i,4+b[i]);e(8+i,8+c[i])
   e(i,4+i);e(4+i,8+i);e(8+i,p[i])
  seen={0}
  while True:
   nex=seen|{j for i in seen for j in np.flatnonzero(K[i])}
   if nex==seen:break
   seen=nex
  if len(seen)!=12: count['disconnected']+=1;continue
  S=np.equal.outer(np.arange(12)//4,np.arange(12)//4).astype(int)
  B=12*np.eye(12,dtype=int)+2-np.add(K,K@K)-S
  if np.min(B)<0:count['negative']+=1;continue
  assert np.diag(B).tolist()==[10]*12 and np.sum(B-np.diag(np.diag(B)),axis=1).tolist()==[10]*12
  count['valid']+=1
  reps=[]
  for t in I.permutations(range(3)):
   for digits in P:
    L=[4*q+i for q in t for i in digits]
    reps.append(K[np.ix_(L,L)].tobytes())
  # This is deliberately a subgroup of the full colored-graph equivalence;
  # no over-merging from permutation canonicalization.
  sig=min(reps)
  if sig not in symbols:symbols[sig]=[K,B,0]
  symbols[sig][2]+=1
print('raw',count,'subgroup classes',len(symbols),flush=True)
ledger=[]
art=[]
for ident,(K,B,w) in enumerate(symbols.values()):
 edges=[(i,j,m)for i in range(12)for j in range(i+1,12)if (m:=B[i,j])]
 within=sum(m for i,j,m in edges if i//4==j//4)
 assert sum(w for _,_,w in edges)==60 and len(edges)>=30 and within==12
 A=lil_matrix((len(edges)+6*12,6*len(edges)))
 target=[m for _,_,m in edges]+[1 if i//4==k//2 else 2 for k in range(6)for i in range(12)]
 cap=[]
 for z,(u,v,m) in enumerate(edges):
  for k in range(6):
   q=6*z+k;A[z,q]=A[len(edges)+12*k+u,q]=A[len(edges)+12*k+v,q]=1
   cap.append(0 if u//4==v//4==k//2 else m)
 sol=milp(np.zeros(len(cap)),integrality=np.ones(len(cap)),bounds=Bounds(np.zeros(len(cap)),cap),constraints=LinearConstraint(A.tocsr(),target,target),options={'time_limit':1.})
 result=sol.status
 if sol.x is not None:
  T=np.rint(sol.x).astype(int)
  assert (A@T==target).all() and (T>=0).all() and (T<=cap).all()
  result=0
  art.append({"K":K.tolist(),"multiplicity":w,"edges":edges,"assignment":T.tolist()})
 count[('factor',result)]+=w
 C3=int(np.trace(K@K@K)//6)
 E=np.linalg.eigvalsh(K)
 det=int(round(np.linalg.det(K)))
 ledger.append((ident,w,C3,det,result))
 print(ledger[-1],flush=True)
print('totals',count,'distinct triangles and det',C.Counter((x[2],x[3])for x in ledger))
json.dump(art,open('witnesses.json','w'),separators=(',',':'),default=int)
