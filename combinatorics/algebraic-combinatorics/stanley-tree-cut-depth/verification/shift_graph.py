from functools import lru_cache
from collections import Counter
@lru_cache(None)
def parts(n,k,m=1):
 if k==1:return ((n,),) if n>=m else ()
 return tuple((a,*b) for a in range(m,n//k+1) for b in parts(n-a,k-1,a))
def cycles(n,k,b):
 P={}
 def par(x):
  if x not in P:P[x]=x
  y=x
  while P[y]!=y:y=P[y]
  while P[x]!=x:x,P[x]=P[x],y
  return y
 count=0
 for a in parts(n,k):
  for q in set(a):
   t=list(a);t.remove(q);t.append(q+b);r=tuple(sorted(t))
   x,y=par(a),par(r)
   if x==y:count+=1
   else:P[y]=x
 return count
for k in range(2,8):
 for b in range(1,10):
  first=next((n for n in range(k,32) if cycles(n,k,b)),None)
  print(k,b,first,',', None if k==2 else k+b+3)
