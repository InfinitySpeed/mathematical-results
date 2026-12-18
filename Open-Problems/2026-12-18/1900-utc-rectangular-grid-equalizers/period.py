from check import *
from math import lcm
def pforms(p):
 return sorted({sum(1<<b for b in {i,(i+d)%p,(i+(d//2))%p,(i+(d//2)+1)%p})
  for i in range(p) for d in range(3,4*lcm(2,p)+3,4)})
def lifted(p,x,N=48):
 return sum(1<<j for j in range(N) if x>>(j%p)&1)
def cover(p):
 E=pforms(p)
 good=[]
 for m in range(1<<p):
  if all(e&m for e in E):
   if not good or m.bit_count()<good[0].bit_count():good=[m]
   elif good[0].bit_count()==m.bit_count():good.append(m)
 return good
for p in range(1,19):
 good=cover(p)
 assert all(literal(48,lifted(p,m)) for m in good[:2])
 print(p,good[0].bit_count(),len(good),hex(good[0]),flush=True)
