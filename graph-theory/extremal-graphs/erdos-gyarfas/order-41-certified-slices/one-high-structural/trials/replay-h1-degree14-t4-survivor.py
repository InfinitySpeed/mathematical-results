"""Reconstruct the only surviving compressed profile and enumerate all marks."""
import json,re,os,subprocess,sys
from itertools import combinations
from pathlib import Path
p=Path(__file__).resolve().parents[1];sys.path.insert(0,str(p))
from pysms.graph_builder import GraphEncodingBuilder
E=[(0,0,3),(0,1,1),(1,2,1),(1,3,1),(2,3,1),(2,4,1),(3,5,1),(4,5,2),(4,5,3)]
U0=set()
n=6
for u,v,l in E:
 a=u
 for _ in range(l-1):
  U0.add(tuple(sorted((a,n))));a=n;n+=1
 U0.add(tuple(sorted((a,v))))
assert n==11
for a in range(n,26,3):
 U0|={(a,a+1),(a+1,a+2),(a,a+2)}
V=range(1,15); U=range(15,41); B=GraphEncodingBuilder(41)
def pin(u,v,on):
 a=B.var_edge(u,v);B.append([a if on else -a])
for v in range(1,41):pin(0,v,v in V)
for u,v in combinations(V,2):pin(u,v,u<=8 and u%2==1 and v==u+1)
for u,v in combinations(U,2):pin(u,v,(u-15,v-15) in U0)
for u in range(15,21):
 for v in V:pin(u,v,False)
for u in range(21,41):
 B.counterFunction([B.var_edge(u,v) for v in V],countUpto=1,atMost=1,atLeast=1)
for v in V:
 d=1 if v<=8 else 2
 B.counterFunction([B.var_edge(v,u) for u in range(21,41)],countUpto=d,atMost=d,atLeast=d)
# All labels of the same role can be renamed; require left < right
# at each single-capacity matching pair.
for v in range(1,9,2):
 for u in range(21,41):
  for w in range(21,u):
   B.append([-B.var_edge(v,u),-B.var_edge(v+1,w)])
# Order the four pairs by the first mark in each after orienting above.
for v in range(1,7,2):
 for u in range(21,41):
  for w in range(21,u):
   B.append([-B.var_edge(v,u),-B.var_edge(v+2,w)])
# Order the six double-capacity labels by smallest occupied position:
# a mark assigned to v+1 implies v has some earlier mark.
for v in range(9,14):
 for u in range(21,41):
  B.append([-B.var_edge(v+1,u),*[B.var_edge(v,w) for w in range(21,u)]])
out=p/'trials'/'h1-degree14-t4-last';out.mkdir(exist_ok=True)
cnf=out/'survivor.cnf'
with cnf.open('w') as f:B.print_dimacs(f)
mode=sys.argv[1]
variants={'native':(p/'smsg',[]),'no-sms':(p/'smsg',['--no-SMS']),'tape':(p/'cert-deps/smsg-tape',['--no-SMS'])}
sol,opt=variants[mode]
cmd=[str(sol),'--vertices','41','--all-graphs','--dimacs',str(cnf),'--frequency-forbidden-subgraphs','5']+opt
if mode=='native':cmd += ['--initial-partition','1',*(['2']*4),'6',*(['1']*26)]
s=out/f'{mode}.log'
env={**os.environ,'LD_LIBRARY_PATH':str(p/'lib'),'EG_CYCLE_MAX':'32'}
if mode=='tape':env['EG_CYCLE_TAPE']=str(out/'survivor.cycles')
with s.open('w') as f:
 try:r=subprocess.run(cmd,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=45).returncode
 except subprocess.TimeoutExpired:r=None
a=s.read_text()
ok=r==20 and bool(re.search(r'^Number of graphs:\s*0$',a,re.M) and re.search(r'^Result:\s*20$',a,re.M))
print(mode, r, ok)
if ok:(out/f'{mode}.json').write_text(json.dumps(dict(degree=14,matching=4,mode=mode,rc=r,count=0))+'\n')
