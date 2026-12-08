"""Check integral edge-count convex minorants. Prior module pinned in README."""
from fractions import Fraction as F
import sys
from pathlib import Path
local=Path(__file__).with_name('prior')
sys.path.insert(0,str(local if local.is_dir() else Path(__file__).resolve().parents[1]/'finite-exact-sampling'))
from check import solve

rows=[
 (134,911,131,774,961,903,1606,1583,6330),
 (138,950,133,786,976,917,1631,1692,6764),
 (193,1528,176,1218,2166,15400,87258,3595,14376),
 (239,2067,201,1393,2477,20100,114719,5793,23171),
 (243,2116,203,1407,2502,20503,117078,6011,24041),
 (246,2153,203,1407,2502,20503,117078,6177,24706),
 (251,2215,207,1435,2552,21321,121868,6461,25843),
 (286,2663,223,1547,2751,24753,141987,8638,34548),
 (291,2729,225,1561,2776,25200,144610,8978,35907)]
lines=[(1,3,1),(7,25,3),(37,155,9),(45,203,9),(54,266,9)]
ceil=lambda a,d:-(-a//d)
U=solve(291)
for n,m,k,t1,y1,t2,y2,expected,capacity in rows:
 assert U[n]==m and m>U[n-1]+2
 dx,dy=t2-t1,y2-y1
 b=y1*dx-dy*t1
 assert dx>0 and dy>0
 for t in range(k*(k-1)//2+1):
  assert b+dy*t<=dx*max(0,*(ceil(A*t-B*(k-2),D) for A,B,D in lines))
 h=(F(b,dx)+F(dy*m*k*(k-1),dx*n*(n-1)))
 p4=F(k*(k-1)*(k-2)*(k-3),n*(n-1)*(n-2)*(n-3))
 c=h/p4
 crossing=ceil(c.numerator,c.denominator)
 d,r=divmod(2*m,n)
 room=n*(n-1)-n*d*(d-1)//2-r*d
 assert (crossing,room)==(expected,capacity) and 4*crossing>room
 print(n,U[n-1],m,m-1,k,crossing,room)
