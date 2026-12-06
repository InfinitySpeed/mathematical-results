#!/usr/bin/env python3
"""Check all 40 published Spence support designs for a Z/3 lift.

Pass a downloaded copy of the public matrix text as the only argument:
  https://www.maths.gla.ac.uk/~es/symmdes/25-9-3
The script ignores metadata, checking the 1000 incidence rows themselves.
Requires NumPy; all arithmetic below is exact modular integer arithmetic.
"""
from pathlib import Path
import re,sys
from collections import Counter
import numpy as np

def rank3(M):
 M=np.asarray(M,dtype=np.int64)%3
 r=0
 for j in range(M.shape[1]):
  z=np.flatnonzero(M[r:,j])
  if not len(z):continue
  t=r+int(z[0]);M[[r,t]]=M[[t,r]]
  M[r,j:]=M[r,j:]*pow(int(M[r,j]),-1,3)%3
  M[r+1:,j:]=(M[r+1:,j:]-M[r+1:,j:j+1]*M[r:r+1,j:])%3
  r+=1
  if r==M.shape[0]:return r
 return r
def lift_rank(A):
 target=np.eye(25,dtype=np.int64)*6+3
 assert np.array_equal(A@A.T,target) and np.array_equal(A.T@A,target)
 edges=[(i,j+25) for i in range(25) for j in range(25) if A[i,j]]
 assert len(edges)==225
 idx={e:k for k,e in enumerate(edges)}
 rows=[]
 for t in (0,1):
  Q=A if t==0 else A.T
  def edge(i,k):return(i,k+25) if t==0 else(k,i+25)
  for i in range(25):
   for j in range(i):
    R=[0]*225
    for k in range(25):
     if Q[i,k] and Q[j,k]:
      R[idx[edge(i,k)]]+=1;R[idx[edge(j,k)]]-=1
    rows.append(R)
 seen={0}
 while len(seen)<50:
  e=next((ij for ij in edges if (ij[0] in seen)!=(ij[1] in seen)),None)
  assert e is not None
  seen.update(e)
  R=[0]*225;R[idx[e]]=1;rows.append(R)
 return rank3(rows)
def run(raw):
 s=re.findall(r"^\s*([01]{25})\s*$",raw,re.M)
 assert len(s)==1000,len(s)
 As=np.array([[int(v) for v in x] for x in s],dtype=np.int64).reshape(-1,25,25)
 outcome=Counter(lift_rank(A) for A in As)
 print("Spence symmetric (25,9,3) designs, lift ranks:",outcome)
 assert outcome=={225:40}
if __name__=="__main__":
 run(Path(sys.argv[1]).read_text() if len(sys.argv)>1 else sys.stdin.read())

