from fractions import Fraction as F
from itertools import product
checks=0
def ck(xs):return max((sum(x<=y<=x+1 for y in xs) for x in xs),default=0)
# A phase2 pattern is a legal sequence of the two kinds of colors (novel/original); unique within the clique.
# Once the novel quota is achieved, phase2 stops. Replay every such binary path; use rational midpoint placement.
for W in range(1,11):
 for t in range(W//2+1):
  b=W-t
  for l in range(b,W+1):
   for seq in product((0,1),repeat=l-1):
    seq=seq+(1,)
    if sum(seq)!=b or len(seq)-sum(seq)>t:continue
    lo,hi=F(5,4),F(7,4);second=[]
    for bit in seq:
     x=(lo+hi)/2;second.append((x,bit))
     if bit:lo=x
     else:hi=x
    x=max(z for z,new in second if new);initial=[F(0)]*t;final=[x-1]*t;allstarts=initial+[z for z,_ in second]+final
    assert all(0<=z<2 for z in allstarts);assert ck(allstarts)<=W;assert len(allstarts)<=W+2*t
    assert all(abs(z)<2 for z in allstarts)
    if t:
     assert all(abs(z-(x-1))<=1 for z in initial)
     assert all((abs(z-(x-1))<=1)==bool(new) for z,new in second)
    checks+=1
print('horizon separation exact rational binary branches',checks,'widths 1..10 all t<=floor(W/2)')
