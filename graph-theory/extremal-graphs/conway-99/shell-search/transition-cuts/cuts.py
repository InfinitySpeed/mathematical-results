from pathlib import Path
import itertools as it
import random
import numpy as np
from shell import C,grams,supports,components
def sample(parts,seed):
 assert sum(parts)==12 and len(parts)==2 and all(u%2 for u in parts)
 rr=random.Random(seed)
 H=np.zeros((36,36),dtype=np.int16)
 def edge(i,j):H[i,j]=H[j,i]=1
 h=parts[0]; shores=[list(range(h)),list(range(h,12))]
 for xs in shores:
  ys=xs[:];zs=xs[:];rr.shuffle(ys);rr.shuffle(zs)
  for i,j,k in zip(xs,ys,zs):
   edge(i,j+12);edge(i,k+24)
  rr.shuffle(ys);rr.shuffle(zs)
  for j,k in zip(ys,zs):edge(j+12,k+24)
 for c in range(3):
  dangling=[]
  for xs in shores:
   ys=[y+12*c for y in xs];rr.shuffle(ys)
   dangling.append(ys.pop())
   for i,j in zip(ys[::2],ys[1::2]):edge(i,j)
  edge(*dangling)
 return H,np.tile(np.arange(12)<h,3).astype(np.int16)
def cut_stats(H,U):
 k=int(U.sum()); delta=int(U@(3*U-H@U))
 d=3*U-H@U;n=C.T@U
 v6=42*delta-6*int(d@d)-6*int(n@n)+2*k*k
 r=k%6;lo6=10*r*(6-r)
 return v6,lo6
def classify(seed_count=25):
 for parts in [(3,9),(5,7)]:
  successes=0
  for seed in range(3000):
   H,U=sample(parts,seed);Q=grams(H)
   if (Q<0).any() or components(H)[0]!=1:continue
   v,lo=cut_stats(H,U);assert v==lo==90
   S=supports(H);N=U[S].sum(1);m=int(U.sum())//6
   ok=(N==m)|(N==m+1); us=S[ok]
   hits=np.zeros((36,36),dtype=int)
   for i,j in it.combinations(range(6),2):np.add.at(hits,(us[:,i],us[:,j]),1)
   bad=int(np.sum(np.triu(hits<Q,1)))
   print(parts,seed,len(S),len(us),'eliminated',len(S)-len(us),'missing',bad,flush=True)
   successes+=1
   if successes>=seed_count:break
if __name__=='__main__':classify()
