from experiment import *
from fractions import Fraction
H=(11,-23,-11);w=cross(U,V);P=cross(H,V);Q=cross(U,H);D=D0
area=abs(P[0]*Q[2]-P[2]*Q[0]);mt=int(Fraction((D+abs(w[0]))*abs(Q[2])+(D+abs(w[2]))*abs(Q[0]),area)); nt=int(Fraction((D+abs(w[0]))*abs(P[2])+(D+abs(w[2]))*abs(P[0]),area))
# Necessary linear constraint via the positive/negative split of f×g.
# Let M and m be the largest and smallest of (0,w0,w1,w2).
# dot(w,f×g) = 34320*(M-m) + 71760*(M-m) minus three nonnegative losses.
VECT=cross(F,G)
T=dot(w,VECT); slack=sum(x for x in VECT if x>0)*D-T
assert T>0 and slack>=0
# w0 must be within slack/34320 of min label; w1,w2 must be
# within slack/their coefficient of max. Label 0 is also close to min:
# its coefficient is -71760. Thus |w0|<=slack/34320.
cap=slack//34320
short=[]
for x in range(-mt,mt+1):
 a=w[0]+x*P[0]
 y0=max(-nt,(-cap-a+Q[0]-1)//Q[0]);y1=min(nt,(cap-a)//Q[0])
 for y in range(y0,y1+1):
  u=plus(U,H,1,x);v=plus(V,H,1,y)
  D1=max(label(u,v))
  if D1<=D and targets(u,v) is not None:short.append((D1,x,y,label(u,v),u,v))
print('bounds',mt,nt,'slack',slack,'short',len(short),flush=True)
for r in sorted(short): print('CAND',r,flush=True)
if len(sys.argv)>1:
 sets={(*k[4:],):targets(*k[4:]) for k in short}
 s=set.union(*sets.values());s|={tuple(-x for x in z) for z in s}
 W=catalogs(s);un={}
 for a in W.values():un.update(a)
 found,_=fwd({k:0 for k in un})
 bad={z for z,a in W.items() if any(m&found.get(k,0) for k,m in a.items())}
 for k in sorted(short):
  ts=sets[k[4:]]
  both=ts|{tuple(-x for x in z) for z in ts}
  print('RESULT',k,'conflicts',len(both&bad),flush=True)
