"""Point-root Conway incidence model with all port supply and coarse triangle count."""
from itertools import combinations
import argparse,json
import numpy as np
from ortools.sat.python import cp_model
p=argparse.ArgumentParser()
p.add_argument('--time',type=int,default=50)
p.add_argument('--full',action='store_true')
p.add_argument('--workers',type=int,default=2)
a=p.parse_args()
B=[(i,j)for i,j in combinations(range(14),2) if i//2!=j//2]
assert len(B)==84
S=[set(i)for i in B]; IX=list(range(84));PP=list(combinations(IX,2))
F=[[v for v in IX if i in S[v]]for i in range(14)]
m=cp_model.CpModel()
X=[[None]*84 for _ in IX]
for i,j in PP:X[i][j]=X[j][i]=m.new_bool_var('')
for i in IX:
 for s in range(14):m.add(sum(X[i][j]for j in F[s] if i!=j)==2-int(s in S[i])-int((s^1) in S[i]))
 m.add(sum(X[i][j]for j in IX if i!=j)==12)
# Each three-word K triangle must use six distinct actual ports.
# If a triangle is present, all three vertex pairs already have one K common neighbor;
# the remaining capacities are enforced in the full model.
def prod(x,y):
 z=m.new_bool_var('');m.add_bool_or([x.Not(),y.Not(),z]);m.add_implication(z,x);m.add_implication(z,y);return z
if a.full:
 for i,j in PP:
  m.add(sum(prod(X[i][t],X[j][t])for t in IX if t!=i and t!=j)+X[i][j]==2-len(S[i]&S[j]))
else:
 # Remote edges sharing a port have that port as their unique common
 # neighbor, so they cannot be in an entirely remote triangle.
 for i,j,k in combinations(IX,3):
  if S[i]&S[j] or S[i]&S[k] or S[j]&S[k]:
   m.add_bool_or([X[i][j].Not(),X[i][k].Not(),X[j][k].Not()])
 # Exact global triangle inventory gives a distinct, coarse constraint
 # beyond each edge's degree and port supplies.
 t=[]
 for i,j,k in combinations(IX,3):
  if S[i]&S[j] or S[i]&S[k] or S[j]&S[k]:continue
  z=m.new_bool_var('');t.append(z)
  xs=[X[i][j],X[i][k],X[j][k]]
  for x in xs:m.add_implication(z,x)
  m.add_bool_or([x.Not()for x in xs]+[z])
 m.add(sum(t)==140)
print(json.dumps({'full':a.full,'vars':len(m.proto.variables),'constraints':len(m.proto.constraints),'validation':m.validate()}),flush=True)
s=cp_model.CpSolver();s.parameters.max_time_in_seconds=a.time;s.parameters.num_search_workers=a.workers;s.parameters.random_seed=781
r=s.solve(m);out={'status':s.status_name(r),'time':s.wall_time,'conflicts':s.num_conflicts,'branches':s.num_branches,'full':a.full}
if r in (cp_model.OPTIMAL,cp_model.FEASIBLE):
 G=np.zeros((99,99),dtype=np.int16)
 def edge(i,j):G[i,j]=G[j,i]=1
 for z in range(14):edge(0,z+1);edge(z+1,(z^1)+1)
 for v,t in enumerate(B,15):
  for z in t:edge(v,z+1)
 for i,j in PP:
  if s.value(X[i][j]):edge(i+15,j+15)
 good=bool(np.all(G.sum(1)==14) and np.array_equal(G@G,12*np.eye(99,dtype=np.int16)-G+2))
 out['independent_full_check']=good
 if a.full:assert good
 np.save('partial-'+str(a.full)+'.npy',G)
print(json.dumps(out),flush=True)
