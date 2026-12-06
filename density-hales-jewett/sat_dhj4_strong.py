import sys
from itertools import product
T=int(sys.argv[1]); Q=range(4)
def ix(p): return 1+sum(v*4**(3-i) for i,v in enumerate(p))
C=[tuple(ix([v if u==4 else u for u in p]) for v in Q) for p in product(range(5),repeat=4) if 4 in p]
assert len(C)==369
C.append((ix([0]*4),)); last=256
def unary(lits,cap):
 global last
 if len(lits)<=1:return lits
 h=len(lits)//2
 a=unary(lits[:h],cap); b=unary(lits[h:],cap)
 c=list(range(last+1,last+1+min(len(a)+len(b),cap)));last+=len(c)
 C.extend((-v,c[i]) for i,v in enumerate(a)); C.extend((-v,c[i]) for i,v in enumerate(b))
 C.extend((-v,-w,c[min(i+j+1,len(c)-1)]) for i,v in enumerate(a) for j,w in enumerate(b))
 return c
# By the analytic clean-slice lemma, at least two directions do not have
# any clean slice. Permute coordinates so directions 0 and 1 are such.
u=[]; reps={}
for p in product(Q,repeat=3):
    L=[ix((*p,v)) for v in Q]
    m=unary(L,4)
    one=m[1];reps[p]=one
    # Converse for >=2. If at most one literal is true, the clause
    # omitting that literal forces the threshold indicator false.
    for j in range(4): C.append(tuple([-one]+[x for h,x in enumerate(L) if h!=j]))
    u.extend(m[1:])
C.append((-unary(u,T-63)[-1],))
for axis in (0,1):
    for value in Q:
        C.append(tuple(v for p,v in reps.items() if p[axis]==value))
print('p cnf',last,len(C))
for c in C:print(*c,0)
