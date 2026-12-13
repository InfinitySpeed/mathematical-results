
import json
from itertools import permutations
s=open("native48.out").read().splitlines()
E=[tuple(map(int,t.split(","))) for t in s[1].split()[1:]]
ops=[tuple(map(int,t.split(","))) for t in s[2].split()[1:]]
A=[set() for _ in range(33)]; u=set()
for a,b in E:
 assert a!=b and frozenset((a,b)) not in u
 u.add(frozenset((a,b)));A[a].add(b);A[b].add(a)
assert min(map(len,A))==3
P=list(permutations(range(4)));a=[0,1,2,3]; replay=set()
m,_,p=ops[0];k=0
for y in range(1,4):
 for x in range(y):
  if m>>k&1:replay.add(frozenset((x,y)))
  k+=1
a=[a[j] for j in P[p]]
for v,(m,f,p) in enumerate(ops[1:],4):
 for j,u in enumerate(a):
  if m>>j&1: replay.add(frozenset((u,v)))
 a.append(v);a.pop(f);a=[a[j] for j in P[p]]
assert replay=={frozenset(e) for e in E}
counts={4:0,8:0,16:0};w={}
for a in range(33):
 def visit(p,S):
  v=p[-1]
  if len(p) in counts and a in A[v] and p[1]<v:counts[len(p)]+=1;w.setdefault(len(p),p)
  if len(p)<16:
   for y in A[v]:
    if y>a and y not in S:visit(p+[y],S|{y})
 visit([a],{a})
assert counts[4]==counts[8]==0 and counts[16]>0
print(json.dumps(dict(vertices=33,edges=E,degree_counts={d:sum(len(l)==d for l in A) for d in set(map(len,A))},cycle_counts=counts,witness=w[16],ordering=ops),indent=2))
