from math import comb
from scan import check
from long_row import formula
def closed(a,L,b):
 W=[0]*(a+L+b)
 for j in range(min(a,b)+1):
  W[a+b-j]=comb(L+j-2,j)*comb(L+a-1,a-j)*comb(L+b-1,b-j)
 return W
if __name__=='__main__':
 tests=0
 for n in range(2,31):
  for L in range(2,n+1):
   for a in range(n-L+1):
    b=n-L-a
    assert closed(a,L,b)==formula(a,L,b);tests+=1
 print('closed formula controls',tests)
 for L in range(2,7):
  first=None
  for n in range(L,106):
   bad=[]
   for a in range((n-L)//2+1):
    b=n-L-a
    if not check(closed(a,L,b)):bad.append((a,b))
   if bad:
    print('first',L,n,bad,flush=True)
    first=n;break
  if first is None:print('no failures through 105',L,flush=True)
