from collections import Counter
import itertools
lines=sorted({sum(1<<(x-1) for x in (a,b,a^b)) for a in range(1,8) for b in range(a+1,8)})
def valid(A):
 return all(row.bit_count()==7 and not(row>>i&1) for i,row in enumerate(A)) and all(sum(row>>i&1 for row in A)==7 for i in range(15)) and all((A[i]^A[j]).bit_count()==4+4*((A[i]>>j&1)+(A[j]>>i&1)) for i in range(15) for j in range(i))
def d16():
 for P in itertools.permutations(lines):
  if any(P[j]>>j&1 for j in range(7)):continue
  M=[127^(1<<j)^P[j] for j in range(7)]
  Mc=[sum((M[j]>>i&1)<<j for j in range(7)) for i in range(7)]
  A=[127]+[(127^m)<<7|m for m in Mc]+[(m<<7)|m|(1<<14) for m in M]
  # order changed: coordinate 14 is partner of 0, row b0 needs move from 0 to end.
  A=A[1:]+A[:1]
  assert valid(A)
  yield A
def e88():
 # coordinate ordering: P nonzero, Q nonzero, Q origin
 D=[]
 for i in range(14):
  if i<7:
   D.append([l|((127^k)<<7) for l in lines if not(l>>i&1) for k in lines])
  else:
   D.append([l|(k<<7)|(1<<14) for l in lines for k in lines if not(k>>(i-7)&1)])
 D[0]=D[0][:1]
 B=[[(sum((v>>c&1)<<j for j,v in enumerate(D[i]))) for c in range(15)] for i in range(14)]
 C=[[None for j in range(14)] for i in range(14)]
 for i in range(14):
  for j in range(i+1,14):
   C[i][j]=[sum((int((v^w).bit_count()==4+4*((v>>j&1)+(w>>i&1))))<<k for k,w in enumerate(D[j])) for v in D[i]]
   C[j][i]=[sum((int((v^w).bit_count()==4+4*((v>>j&1)+(w>>i&1))))<<k for k,v in enumerate(D[i])) for w in D[j]]
 A=[0]*14
 init=[(1<<len(z))-1 for z in D]
 def rec(T):
  if not any(T):
   R=A+[127]
   assert valid(R);yield R;return
  i=min((i for i in range(14) if T[i]),key=lambda i:T[i].bit_count())
  a=T[i]
  while a:
   l=a&-a;k=l.bit_length()-1;a^=l; v=D[i][k]
   A[i]=v
   S=[C[i][j][k]&T[j] if j!=i and T[j] else 0 for j in range(14)]
   if any(T[j] and j!=i and not S[j] for j in range(14)):continue
   lo=[(127>>c&1)+sum(A[j]>>c&1 for j in range(14) if not S[j]) for c in range(15)]
   hi=lo[:]
   for j in range(14):
    if not S[j]:continue
    for c in range(15):
     if S[j]&B[j][c]:hi[c]+=1
     if not(S[j]&~B[j][c]):lo[c]+=1
   if any(not l<=7<=u for l,u in zip(lo,hi)):continue
   yield from rec(S)
 yield from rec(init)

import numpy as np
def rank5(A):
 W=np.eye(15,dtype=np.int64)*2
 edges=[]
 for i in range(15):
  for j in range(15):
   if A[i]>>j&1:
    W[i,j]=1;edges.append((i,j))
 assert len(edges)==105
 idx={e:k for k,e in enumerate(edges)}
 rows=[]
 for t in (0,1):
  Q=W if t==0 else W.T
  def entry(i,k):return (i,k) if t==0 else (k,i)
  for i in range(15):
   for j in range(i):
    R=[0]*105
    for k in range(15):
     coef=int(Q[i,k]*Q[j,k])
     l,r=entry(i,k),entry(j,k)
     if l in idx:R[idx[l]]+=coef
     if r in idx:R[idx[r]]-=coef
    rows.append(R)
 seen={0}
 while len(seen)<15:
  e=next((ij for ij in edges if (ij[0] in seen) != (ij[1] in seen)),None)
  assert e is not None
  seen.update(e)
  R=[0]*105;R[idx[e]]=1;rows.append(R)
 M=np.array(rows,dtype=np.int64)%5
 r=0
 for j in range(105):
  z=np.flatnonzero(M[r:,j])
  if not len(z):continue
  t=r+int(z[0]);M[[r,t]]=M[[t,r]]
  M[r,j:]=M[r,j:]*pow(int(M[r,j]),-1,5)%5
  M[r+1:,j:]=(M[r+1:,j:]-M[r+1:,j:j+1]*M[r:r+1,j:])%5
  r+=1
 return r
if __name__=='__main__':
 for name,gen,N in [('d16+',d16,144),('E8+E8',e88,384)]:
  ans=Counter(rank5(A) for A in gen())
  print(name,ans,flush=True)
  assert ans=={105:N}

