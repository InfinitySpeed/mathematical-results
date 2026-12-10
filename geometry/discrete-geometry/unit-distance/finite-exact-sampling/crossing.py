from math import comb
def wedges(n,m):
 r,k=divmod(2*m,n)
 return n*r*(r-1)//2+k*r
def root(n,high,ok):
 lo,hi=0,high+1
 while hi-lo>1:
  mid=(lo+hi)//2
  if ok(mid):lo=mid
  else:hi=mid
 return lo
def ceilingDiv(x,y):return -(-x//y)
rows=[(1,3,1),(7,25,3),(37,155,9),(45,203,9),(54,266,9)]
# The last line adds slope one beyond 7(n−2) to the slope-five bound.
assert rows[-1]==(54,266,9)
def witness(n,m,sampler):
 N=n*(n-1);room=N-wedges(n,m)
 if room<0:return False
 if 100*m>=739*n and 2592*m**3>17689*n*n*room:return False
 if 30*m>=203*n and 6000*m**3>41209*n*n*room:return False
 if 100*m>=695*n and 4*m**3>29*n*n*room:return False
 for k in (range(4,n+1) if sampler else [n]):
  # Four distinct vertices determine each crossing of a good drawing.
  K=k*(k-1);a=(k-2)*(k-3);c=(n-2)*(n-3)
  for A,B,D in rows:
   lower=ceilingDiv((A*m*K-B*(k-2)*N)*c,D*K*a)
   if 4*lower>room:return False
 return True
