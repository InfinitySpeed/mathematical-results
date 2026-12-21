from check import *
def cap_cycle(ds,cs,ceiling=1):
 # position zero is the root. Drop its copies, then the Schur complement
 # is xI - R. Cap at ceiling, including the case of non-positive A.
 import numpy as np
 vals=[]
 for i,(a,b) in enumerate(splits(ds,cs)):
  t=len(a); S=[0,t-1] if i==0 else [t-1-i]
  J=[j for j in range(t) if j not in S]
  P=np.diag(a).astype(float)
  for j,w in enumerate(b):
   P[j,j+1]=P[j+1,j]=-sqrt(w)
  D=P[np.ix_(J,J)]
  if np.linalg.eigvalsh(D)[0]<=1e-12:return ceiling
  B=P[np.ix_(J,S)]
  vals.append(np.linalg.eigvalsh(B.T@np.linalg.solve(D,B))[-1])
 return min(ceiling,max(vals))
def run():
 R=Random(10031);m=0
 for n in range(3,15):
  for _ in range(220):
   ds=[F(R.randrange(1,21),20) for j in range(n)]
   budgets=[ds[j]*ds[(j+1)%n]*F(R.randrange(17),32) for j in range(n)]
   val=cap_cycle(ds,budgets)
   if abs(float(ds[0])-val)>1e-9:
    assert cyok(ds,budgets)==(ds[0]>val); m+=1
 print('cycle Schur versus exact continuants:',m,'tests off equality, out of 2640')
if __name__=='__main__':run()
