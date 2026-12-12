"""Audit the remaining low profiles through explicit pairs of conflicting paths."""
import json
from pathlib import Path
p=Path(__file__).parent
records=json.loads((p/'h1-prefix-profiles-2147.json').read_text())
witnesses=json.loads((p/'h1-prefix-path-witnesses-2147.json').read_text())
assert len(records)==len(witnesses)==7
for i,(r,(D,T,label,ea,ne)) in enumerate(zip(records,witnesses)):
 d,t=r['degree'],r['matching']
 assert (D,T,label)==(d,t,'equal-and-different')
 b=40-3*d+2*t
 graph=set();vnext=b
 for u,v,k in r['weighted_edges']:
  z=[u,*range(vnext,vnext+k-1),v];vnext+=k-1
  for a,c in zip(z,z[1:]):
   edge=tuple(sorted((a,c)))
   assert a!=c and edge not in graph
   graph.add(edge)
 for _ in range(r['triangles']):
  a,c,e=range(vnext,vnext+3);vnext+=3
  graph|={(a,c),(a,e),(c,e)}
 assert vnext==40-d and list(sum(x in ab for ab in graph) for x in range(vnext))==[3]*b+[2]*(vnext-b)
 assert ea[0]>=b and ea[-1]>=b and {ea[0],ea[-1]}=={ne[0],ne[-1]}
 assert len(ea)-1 in (4,12) and len(ne)-1 in (2,6)
 for path in (ea,ne):
  assert len(path)==len(set(path)) and all(tuple(sorted(t)) in graph for t in zip(path,path[1:]))
 print(f'd={d}, t={t}, profile={i}: exact equal and unequal requirements ({len(ea)-1}, {len(ne)-1})')
