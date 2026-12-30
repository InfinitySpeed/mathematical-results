# Integer-scaled literal unit intervals. For all n,W<=100, verify constructive extremizer for max FirstFit colors under clique cap W.
import itertools
checks=0
for W in range(1,101):
 for n in range(1,101):
  w=min(W,n);t=min(w-1,(n-w)//2);m=w+2*t;scale=2*w*(w-1) if w>1 else 1;step=2*w-1 if w>1 else 2
  # step/scale lies strictly between 1/w and 1/(w-1)
  xs=[j*step for j in range(m)]+[(m+2+j)*(scale+step) for j in range(n-m)]
  classes=[(i,w+t+i) for i in range(t)]+[(j,) for j in range(t,t+w)]+[(j,) for j in range(m,n)]
  col={}
  for group in classes:
   for v in group:
    forb={c for u,c in col.items() if abs(xs[u]-xs[v])<=scale};c=1
    while c in forb:c+=1
    col[v]=c
  assert len(col)==n
  assert max(col.values())==min(2*w-1,(n+w)//2),(n,W,col)
  assert max(sum(x<=y<=x+scale for y in xs) for x in xs)==w
  checks+=1
print('FirstFit construction direct literal replay',checks,'parameter pairs through n,W=100')
