"""Exact disk feasibility, distinctness, and minimum areas; no optimizer dependency."""
from itertools import combinations
from functools import lru_cache
from fractions import Fraction
from decimal import Decimal
import sys,json
def public_load(file):
 d=json.load(open(file)); rows=d['points']; n=d['n']
 assert d['variant']=='circle' and d['frame']=='unit-disk' and n==len(rows)
 points=[[Decimal(x) for x in p] for p in rows]
 Q=10**max(-x.as_tuple().exponent for p in points for x in p)
 return [tuple(int(x*Q) for x in p) for p in points],Q
def ranked(p,Q):
 assert len(p)==len(set(p))
 assert all(x*x+y*y<=Q*Q for x,y in p)
 vals=[]
 for (i,(ax,ay)),(j,(bx,by)),(k,(cx,cy)) in combinations(enumerate(p),3):
  v=abs((bx-ax)*(cy-ay)-(by-ay)*(cx-ax));m=(1<<i)|(1<<j)|(1<<k)
  vals.append((v,m,(i,j,k)))
 vals.sort()
 return vals
def has_strictly_better_subset(base_file, n, target):
 p,Q=public_load(base_file)
 bad=[mask for v,mask,ijk in ranked(p,Q) if v*target.denominator<=2*Q*Q*target.numerator]
 @lru_cache(maxsize=None)
 def dfs(chosen,b):
  for mask in bad:
   if not chosen & mask:
    if b==0:return False
    while mask:
     bit=mask&-mask
     if dfs(chosen|bit,b-1):return True
     mask-=bit
    return False
  return True
 return dfs(0,len(p)-n)
def arctan_interval(q):
 # arctan(1/q) via the strictly alternating series; 48 and 49 terms give lower and upper.
 t=[Fraction((-1)**k,(2*k+1)*q**(2*k+1)) for k in range(49)]
 return sum(t[:48]),sum(t)
def pi_interval():
 # 16 arctan(1/5) - 4 arctan(1/239) = pi (Machin's formula).
 l,h=arctan_interval(5); a,b=arctan_interval(239)
 return 16*l-4*b,16*h-4*a
def verify(cert_file,bases):
 d=json.load(open(cert_file)); pts=[tuple(p) for p in d['points']];Q=d['denominator']
 assert d['variant']=='circle' and d['frame']=='unit-disk'
 assert len(pts)==d['n'] and all(len(p)==2 and all(type(x)==int for x in p) for p in pts)
 v,_,ijk=ranked(pts,Q)[0]; raw=Fraction(v,2*Q*Q)
 assert raw>0 and raw==Fraction(d['min_area_disk_radius_1_fraction'])
 assert tuple(d['witness_triple_index_0'])==ijk
 pi_l,pi_u=pi_interval()
 print('N:',len(pts),'triples:',len(pts)*(len(pts)-1)*(len(pts)-2)//6)
 print('Exact area at radius one:',raw,'attained at',ijk)
 print('Rigorous normalized lower bound: ',float(raw/pi_u))
 claimed = '0.00068017784' if cert_file.endswith('cert_refitted_93.json') else ('0.00067873058' if cert_file.endswith('subset-of-94.json') else '0.00067749125')
 assert raw/pi_u>Fraction(claimed)
 for f in bases:
  assert not has_strictly_better_subset(f,len(pts),raw)
  print('No subset of published configuration meets or exceeds the candidate:',f)
if __name__=='__main__':verify(sys.argv[1],sys.argv[2:])
