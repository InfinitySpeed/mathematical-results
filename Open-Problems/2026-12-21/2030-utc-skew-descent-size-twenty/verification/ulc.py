from math import comb
from closed import closed
t=0
for L in range(2,31):
 for a in range(1,41):
  for b in range(a,41):
   W=closed(a,L,b)
   z=list(reversed(W[b:a+b+1]))
   for j in range(1,a):
    assert z[j]**2*comb(a,j-1)*comb(a,j+1)>z[j-1]*z[j+1]*comb(a,j)**2
    t+=1
print(t)
