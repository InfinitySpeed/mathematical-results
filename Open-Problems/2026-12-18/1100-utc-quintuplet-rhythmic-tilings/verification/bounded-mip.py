import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds
from scipy.sparse import coo_matrix
import sys, time
for arg in sys.argv[1:]:
 n,g=map(int,arg.split(':'));N=5*n;K=(N-1)//4;rows=[];cols=[];aps=[]
 for d in range(1,K+1):
  if not g and d%5==0:continue
  for a in range(N-4*d):
   if not g and d==K and a>(N-1-4*d)//2:continue
   aps.append((a,d));j=len(aps)-1
   touches=[a+i*d for i in range(5)]+[N+d-1]
   if d%5==0:touches.append(N+K+a%5)
   rows+=touches;cols += [j]*len(touches)
 M=coo_matrix((np.ones(len(rows)),(rows,cols)),shape=(N+K+5,len(aps))).tocsc()
 lo=np.array([1]*N+[0]*K+[g]*5);hi=np.array([1]*(N+K)+[g]*5)
 start=time.monotonic()
 z=milp(c=np.zeros(len(aps)),bounds=Bounds(np.zeros(len(aps)),np.ones(len(aps))),integrality=np.ones(len(aps)),constraints=LinearConstraint(M,lo,hi),options={'time_limit':65.0,'mip_rel_gap':0.0,'threads':1,'random_seed':303072+n+g})
 if z.x is not None:
  s=[aps[j] for j,i in enumerate(z.x) if i>.5];p=[a+d*i for a,d in s for i in range(5)]
  if len(s)==n and len(set(d for a,d in s))==n and sorted(p)==list(range(N)):
   print('SAT',n,g,s,flush=True);break
 print('NO_WITNESS',n,g,z.status,round(time.monotonic()-start,2), flush=True)
