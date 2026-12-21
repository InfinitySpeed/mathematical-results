from itertools import combinations
from functools import lru_cache

def seed(s,t,j):
 n=s+t+j
 A=range(s);B=range(s,s+t);C=range(s+t,n);H={}
 def put(x,y):H[min(x,y),max(x,y)]=1
 for x,y in combinations(A,2):put(x,y)
 for x,y in combinations(range(s+j+2,s+t),2):put(x,y)
 for x in A:
  for y in B:
   if (x,y)!=(0,s):put(x,y)
 for x in list(B)[1:]:
  for y in C:put(x,y)
 put(s,s+j+2)
 return H

def closure(s,t,j):
 n=s+t+j; E=list(combinations(range(n),2)); index={e:i for i,e in enumerate(E)}
 F=seed(s,t,j); H=sum(1<<index[e] for e in E if e not in F); orig=H
 assert H.bit_count()==j*(s+t-2)+2*t-3
 cuts=[]
 for S in combinations(range(n),s):
  T0=set(range(n))-set(S)
  for X in combinations(sorted(T0),j):
   T=T0-set(X)
   cross=sum(1<<index[tuple(sorted((a,b)))] for a in S for b in T)
   cuts.append(cross)
 free=all(c&orig for c in cuts)
 rounds=[]
 while True:
  erase=0
  for c in cuts:
   v=c&H
   if v and not (v&(v-1)):erase|=v
  if not erase:break
  rounds.append(erase.bit_count()); H^=erase
 return free,orig.bit_count(),rounds,H.bit_count(),len(cuts)

if __name__=='__main__':
 for s,t,j in [(3,5,2),(4,7,2),(3,9,2),(3,10,2),(3,11,2),(4,12,2),(3,12,2),(3,15,2),(3,18,3)]:
  F,e,st,l,cc=closure(s,t,j)
  print(s,t,j,F,e,st,l,cc,'cap',(j+1)*(s+t+j)-(j+2)*(j+1)//2,flush=True)
