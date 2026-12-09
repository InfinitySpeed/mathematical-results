import numpy as np
from itertools import combinations_with_replacement
p=223
packed=[
 "--+-+++-++----++++--+-+--+++-+-+---++--+---++++++-++--+-+---+-+-+---++++++",
 "-+---+-++--++-++--+++-+++-+-+-++++--++-+---+---+----++--+++-++--+--+++-+++",
 "--+--++-++++-++-+++++--++--+-++-++-++-+-+-++--+++-+--+--+-++--+-+------+-+",
 "+++-+--+-------+-+++-++++--+-+---++----++++---+++++-+-++++-+-+--+-+++-++++"]
A=np.full((4,p),-1,dtype='int64')
for i,s in enumerate(packed):
 for j,c in enumerate(s):
  for u in range(3): A[i,pow(3,j+74*u,p)]=1 if c=='+' else -1
V=np.array([b for a in A for b in (a,a[(-np.arange(p))%p])])
P=[]
for i,j in combinations_with_replacement(range(8),2):
 a,b=V[i],V[j]
 P.append(np.array([a@b[(d-np.arange(p))%p] for d in range(p)]))
P=np.array(P).T

Q=1009
h=pow(3,74,p)
assert h==183 and pow(h,3,p)==1
for d in range(p):
 assert sum(int(a@a[(d+np.arange(p))%p]) for a in A)==(4*p if d==0 else 0)
def rank_mod(M):
 M=M.copy()%Q
 r=0
 for j in range(M.shape[1]):
  z=np.flatnonzero(M[r:,j])
  if not len(z):continue
  t=r+int(z[0]);M[[r,t]]=M[[t,r]]
  M[r,j:]=M[r,j:]*pow(int(M[r,j]),-1,Q)%Q
  M[r+1:,j:]=(M[r+1:,j:]-M[r+1:,j:j+1]*M[r:r+1,j:])%Q
  r+=1
  if r==M.shape[0]:return r
 return r
def rank_shifts(D):
 M=np.concatenate([np.roll(P,d,axis=0) for d in D],axis=1)
 return rank_mod((M[1:,:]-M[0,:]).T)
def main():
 print('Unshifted rank:',rank_shifts([0]))
 assert rank_shifts([0])==36
 seen={0}; reps=[]
 for d in range(1,p):
  if d not in seen:
   reps.append(d)
   seen.update(s*pow(h,j,p)*d%p for s in (-1,1) for j in range(3))
 assert len(reps)==37 and len(seen)==p
 for d in reps:
  assert rank_shifts([k*d for k in range(-2,3)])==180,d
 print('Shift ranks: 180 on each of',len(reps),'representatives')
 print('Representatives:',*reps)
if __name__=='__main__':main()

