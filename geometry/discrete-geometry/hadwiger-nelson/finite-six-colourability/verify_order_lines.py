from fractions import Fraction as F
from functools import lru_cache
from math import comb
from pathlib import Path
import json
@lru_cache(maxsize=None)
def eval(a,p,k):
 q=p*p
 t=int(a)
 T=(t+1)*(a-F(t,2))
 return sum(comb(k,i)*q**i*(1-q)**(k-i)*(a-F(i,2) if i<=t else T/(i+1)) for i in range(k+1))
def check(name):
 a=F(5);b=F(203,9)
 if name=='full':
  r=F(93,100);c=F(160,23)
  a,b=a/r**2+(6-a)*r**10, F(45,2)/r**3+c*r**10
 data=json.loads(Path(f'ordering_{name}.json').read_text())
 for row in data:
  p=F(row['p']); q=F(row['outer_p']); k=row['k']
  assert 0<p<1 and 0<q<=1 and k>=0
  gap=eval(a,p,k)-eval(a,p,k+1)
  assert gap>0
  A=(F(k,2)+eval(a,p,k)/(2*gap))/q**2
  B=b/(2*p*gap*q**3)
  assert F(row['A_lower'],10**14)<=A and F(row['B_upper'],10**14)>=B
  assert row['A_lower']>10**14
 print(name,len(data),'independently recomputed exact crossing-ordering inequalities',flush=True)
if __name__=='__main__':
 for name in ('pub','full'):check(name)
