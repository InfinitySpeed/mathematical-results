from math import isqrt
import sys
from pathlib import Path
src=Path(sys.argv[1]).read_text().splitlines();sol=Path(sys.argv[2]).read_text().splitlines()
sections={};data={};q=None
for l in src:
 v=l.strip()
 if not v: continue
 if ':' in v:
  a,b=v.split(':',1);data[a.strip()]=b.strip()
 elif v.endswith('_SECTION'):q=v;sections[q]={}
 elif v=='EOF':break
 elif q:
  idx,*val=map(int,v.split());sections[q][idx-1]=val
assert data['EDGE_WEIGHT_TYPE']=='EUC_2D' and 0 in sections['DEPOT_SECTION']
routes=[list(map(int,l.split(':',1)[1].split())) for l in sol if l.startswith('Route')]
assert sorted(x for r in routes for x in r)==list(range(1,int(data['DIMENSION'])))
X=sections['NODE_COORD_SECTION'];T=sections['TIME_WINDOW_SECTION'];D=sections['DEMAND_SECTION'];S=sections['SERVICE_TIME_SECTION']
def metric(i,j):
 dx=X[i][0]-X[j][0];dy=X[i][1]-X[j][1];s=dx*dx+dy*dy
 a=isqrt(4*s)
 return (a+1)//2
total=0
for r in routes:
 assert r and sum(D[x][0] for x in r)<=int(data['CAPACITY'])
 now=T[0][0];p=0
 for u in r+[0]:
  now+=S[p][0]+metric(p,u)
  now=max(now,T[u][0]);assert now<=T[u][1]
  total+=metric(p,u);p=u
printed=int(next(l.split()[1] for l in sol if l.startswith('Cost')))
assert total==printed
print(len(routes),total)
