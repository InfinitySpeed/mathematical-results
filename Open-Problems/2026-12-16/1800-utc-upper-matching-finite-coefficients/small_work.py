from group import read,mul,powp,fits
from moments import match,decode
from itertools import product,combinations_with_replacement
from pathlib import Path
import sys
files=sys.argv[1:] or ['small.log','twenty.log']
d=read(*files);F=d[6];B=d[8];A=d[4]
# The two known ten-vertex bipartite paths to the upper envelope.
J=[1,15,75,145,96,12];K=[1,15,75,145,95,13]
assert all(fits(match(decode(g)),J) or fits(match(decode(g)),K) or fits(match(decode(g)),mul(F,A)) for g in Path("cub10.g6").read_text().splitlines())
assert {tuple(J),tuple(K)} <= {match(decode(g))[:6] for g in Path("cub10.g6").read_text().splitlines()}
R={r:[x for x in d if x%6==r] for r in (0,2,4)}
def poly(v):
 p=[1]
 for n in v:p=mul(p,d[n])
 return p
Z=[(x,) for x in R[0]]+list(product(R[2],R[4]))+list(combinations_with_replacement(R[2],3))+list(combinations_with_replacement(R[4],3))
for v in Z:
 p=poly(v);q=powp(F,sum(v)//6)
 assert fits(p,q),(v,p,q)
 if v!=(6,):assert all(p[k]<q[k] for k in range(4,len(q))),v
 print('zero',v,'pass')
V=[(x,) for x in R[2]]+list(combinations_with_replacement(R[4],2))
for v in V:
 p=poly(v);q=mul(B,powp(F,(sum(v)-8)//6))
 assert fits(p,q),(v,p,q)
 print('two',v,'pass')
W=[(x,) for x in R[4]]+list(combinations_with_replacement(R[2],2))
for v in W:
 n=sum(v)
 assert n%6==4
 p=poly(v)
 ref=[mul(A,powp(F,(n-4)//6))]
 if n>=10:ref.extend(mul(T,powp(F,(n-10)//6)) for T in (J,K))
 if n>=16:ref.append(mul(mul(B,B),powp(F,(n-16)//6)))
 if v==(10,):print('four',v,'individual validation above');continue
 assert any(fits(p,q) for q in ref),(v,p,ref)
 print('four',v,'pass')
# The 12-vertex exception in the six-matching theorem, for every
# simple cubic graph (not merely the triangle-free ones).
assert d[12][6]<powp(F,2)[6]
assert mul(d[4],d[8])[6]<powp(F,2)[6]
assert powp(d[4],3)[6]<powp(F,2)[6]
print(len(Z),len(V),len(W),'profiles, exact all-residue formulas') 
