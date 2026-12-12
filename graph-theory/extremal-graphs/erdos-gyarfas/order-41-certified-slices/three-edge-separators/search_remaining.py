"""One fixed-shore exact search covering the three nontriangle 3-cut cases."""
import os,subprocess,sys,json
from pathlib import Path
from itertools import combinations
P=Path(os.environ.get("EG_ROOT","/tmp/eg-2147"))
sys.path.insert(0,str(P))
from sms_lh import build_encoding
src=Path(__file__).parent
out=Path(sys.argv[1]).resolve();out.mkdir(exist_ok=True,parents=True)
G=json.loads((src/"catalogue.json").read_text())
n=41; b=build_encoding(n,{"hh","ln","hcap","l2cap"})
tags=[]
for j in (0,1,3):
 c=G[j];s=c["n"];w=b.id();tags.append(w)
 E={tuple(e) for e in c["E"]}|{(0,8),(1,9),(2,10)}
 for x,y in combinations(range(n),2):
  if x<s:b.append([-w,b.var_edge(x,y) if (x,y) in E else -b.var_edge(x,y)])
b.append(tags)
for a,c,d,e in combinations(range(n),4):
 for C in [(a,c,d,e),(a,c,e,d),(a,d,c,e)]:
  b.append([-b.var_edge(u,v) for u,v in zip(C,C[1:]+C[:1])])
f=out/"global.cnf"
with f.open("w") as stream:b.print_dimacs(stream)
solver=os.environ["EG_BINARY"]
cmd=[solver,"--vertices","41","--all-graphs","--dimacs",str(f),"--initial-partition"]+['1']*11+['30','--frequency-forbidden-subgraphs','4','--sym-break-clauses',str(out/'sym.json')]
env={**os.environ,"LD_LIBRARY_PATH":str(P/"lib"),"EG_CYCLE_MAX":"32","EG_CYCLE_TAPE":str(out/'cycles.tape'),"EG_SMALL_CORE_FREQ":"45","EG_SMALL_CORE_PAIRS":"36","EG_SMALL_CORE_TAPE":str(out/'cores.tape')}
env.pop('EG_PROPER_CORE',None)
with (out/'run.log').open('w',buffering=1) as log:
 try:
  r=subprocess.run(['stdbuf','-oL','-eL']+cmd,env=env,stdout=log,stderr=subprocess.STDOUT,timeout=int(os.getenv("TIMEOUT","90")))
  print("NATIVE_EXIT",r.returncode,file=log,flush=True)
 except subprocess.TimeoutExpired:print("TIMEOUT_NO_VERDICT",file=log,flush=True)
print((out/'run.log').read_text())
