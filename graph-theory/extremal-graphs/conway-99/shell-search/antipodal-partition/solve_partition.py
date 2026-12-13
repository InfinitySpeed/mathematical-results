"""Full six-prism formulation: 20 ordered anonymous remote triangles."""
import argparse,itertools,json,time
import numpy as np
from ortools.sat.python import cp_model
from shell import shell,verify_A
P=argparse.ArgumentParser()
P.add_argument('--time',type=int,default=80);P.add_argument('--workers',type=int,default=5)
P.add_argument('--level',type=int,default=3);P.add_argument('--seed',type=int,default=985)
a=P.parse_args()
M=cp_model.CpModel()
J=range(6); V=range(60);Pairs=list(itertools.combinations(V,2))
X=[[[M.new_bool_var(f'x{i}_{j}_{s}') for s in J]for j in J]for i in V]
W=[[M.new_int_var(0,5,f'w{i}_{j}') for j in J]for i in V]
for i in V:
 for j in J:
  M.add_exactly_one(X[i][j]);M.add(W[i][j]==sum(s*X[i][j][s] for s in J))
 for c in range(3): M.add(sum(X[i][j][2*c]+X[i][j][2*c+1] for j in J)==2)
for j in J:
 for s in J:M.add(sum(X[i][j][s]for i in V)==10)
for j,s in enumerate([0,0,2,2,4,4]):M.add(X[0][j][s]==1)
L=[sum(6**(5-j)*W[i][j] for j in J)for i in V]
for i in range(0,60,3):
 M.add(L[i]<L[i+1]);M.add(L[i+1]<L[i+2])
 if i+3<60:M.add(L[i]<L[i+3])
def product(p,q):
 w=M.new_bool_var('')
 M.add_implication(w,p);M.add_implication(w,q)
 M.add_bool_or([p.Not(),q.Not(),w]);return w
for j,k in itertools.combinations(J,2):
 for s,t in itertools.product(J,repeat=2):
  M.add(sum(product(X[i][j][s],X[i][k][t]) for i in V)==(1 if s//2==t//2 else 2))
E=[[None]*60 for _ in V]; Z={}
for i,k in Pairs:
 zs=[]
 for j in J:
  z=M.new_bool_var('')
  M.add(W[i][j]==W[k][j]).only_enforce_if(z)
  M.add(W[i][j]!=W[k][j]).only_enforce_if(z.Not())
  zs.append(z)
 Z[i,k]=Z[k,i]=zs
 if i//3==k//3:
  M.add(sum(zs)==0)
  E[i][k]=E[k][i]=M.new_constant(1)
 else:
  M.add(sum(zs)<=2)
  e=M.new_bool_var('')
  M.add(sum(zs)==1).only_enforce_if(e)
  E[i][k]=E[k][i]=e
if a.level>=1:
 for i in V:
  M.add(sum(E[i][k]for k in V if k!=i)==8)
  for j in J:
   M.add(sum(product(E[i][k],Z[i,k][j]) for k in V if i//3!=k//3)==1)
if a.level>=2:
 # A prism vertex sees its own symbol, the two other symbols on its
 # face, and the opposite-face representative of its color.
 for i in V:
  for j in J:
   for s in J:
    M.add(sum(product(E[i][k],X[k][j][s]) for k in V if k!=i) + sum(X[i][j][t]for t in J if t%2==s%2 or t//2==s//2)==2)
if a.level>=3:
 for i,k in Pairs:
  terms=[product(E[i][v],E[k][v]) for v in V if v!=i and v!=k]
  M.add(sum(terms)+sum(Z[i,k])+E[i][k]==2)
print(json.dumps({'model_level':a.level,'vars':len(M.proto.variables),'constraints':len(M.proto.constraints),'validation':M.validate()}),flush=True)
solver=cp_model.CpSolver()
solver.parameters.max_time_in_seconds=a.time
solver.parameters.num_search_workers=a.workers
solver.parameters.random_seed=a.seed
r=solver.solve(M)
out={'status':solver.status_name(r),'time':solver.wall_time,'conflicts':solver.num_conflicts,'branches':solver.num_branches,'level':a.level}
if r in (cp_model.OPTIMAL,cp_model.FEASIBLE):
 B=np.zeros((36,60),dtype=np.int16);K=np.zeros((60,60),dtype=np.int16)
 for i in V:
  for j in J:
   s=solver.value(W[i][j]);B[12*(s//2)+2*j+s%2,i]=1
 for i,j in Pairs:K[i,j]=K[j,i]=solver.value(E[i][j])
 out['check']=verify_A(shell(prism=True),B,K)
 if a.level==3:assert all(out['check'].values())
 np.savez('candidate-'+str(a.level)+'.npz',B=B,K=K)
print(json.dumps(out),flush=True)
