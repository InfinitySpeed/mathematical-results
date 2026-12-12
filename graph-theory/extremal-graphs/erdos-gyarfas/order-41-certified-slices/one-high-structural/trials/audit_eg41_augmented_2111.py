"""Independently verify that all additional CNF clauses are forbidding one simple dyadic cycle."""
import itertools,sys
def read(path):
 with open(path) as f:
  h=f.readline().split();assert h[:2]==['p','cnf']; N,M=map(int,h[2:])
  clauses=[]
  for line in f:
   a=tuple(map(int,line.split()))
   assert a[-1]==0 and all(0<abs(x)<=N for x in a[:-1]);clauses.append(tuple(sorted(a[:-1])))
  assert len(clauses)==M
 return N,clauses
N,rows=read(sys.argv[1]);allowed=set(rows)
U,fs=read(sys.argv[2]);assert U==N and allowed.issubset(set(fs))
inv=list(itertools.combinations(range(41),2))
stats={4:0,8:0,16:0,32:0}
for c in fs:
 if c in allowed:continue
 assert len(c) in stats and len(set(c))==len(c) and all(-820<=x<=-1 for x in c)
 A={}
 for idx in c:
  a,b=inv[-idx-1];A.setdefault(a,[]).append(b);A.setdefault(b,[]).append(a)
 assert len(A)==len(c) and all(len(L)==2 for L in A.values())
 v=next(iter(A));T=[v];S={v}
 for u in T:
  for w in A[u]:
   if w not in S:T.append(w);S.add(w)
 assert len(S)==len(A)
 stats[len(c)]+=1
print({'base_or_derived_cycle':len(fs),'base':len(fs)-sum(stats.values()),'cycles':stats})
