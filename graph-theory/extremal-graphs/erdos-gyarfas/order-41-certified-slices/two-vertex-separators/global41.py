"""One global order-41 search; a timeout is not a verdict."""
from itertools import combinations
from pathlib import Path
import os,subprocess,sys
P=Path(os.environ.get("EG_ROOT","/tmp/eg-2147"))
sys.path.insert(0,str(P))
from sms_lh import build_encoding
n=41
b=build_encoding(n,{"hh","ln","hcap","l2cap"})
b.append([b.dbg_geq4[0]])
S=[]
for u in range(n):
 S.append(b.counterFunction([b.var_edge(u,v) for v in range(n) if v!=u],countUpto=19))
 b.append([-S[u][18]])
for u in range(1,n):
 for i in range(4,18):
  b.append([-S[u][i],S[0][i]])
for u in range(1,5):
 b.append([b.var_edge(0,u)])
 b.append([-b.dbg_geq4[u]])
for a,c,d,e in combinations(range(n),4):
 for C in [(a,c,d,e),(a,c,e,d),(a,d,c,e)]:
  b.append([-b.var_edge(u,v) for u,v in zip(C,C[1:]+C[:1])])
d=Path(__file__).parent
f=d/'global41.cnf'
with f.open('w') as stream:b.print_dimacs(stream)
cmd=[str(P/'cert-deps'/'smsg-core'),'--vertices','41','--all-graphs','--dimacs',str(f),'--initial-partition','1','4','36','--connected','--frequency-forbidden-subgraphs','4']
env={**os.environ,"LD_LIBRARY_PATH":str(P/'lib'),"EG_CYCLE_MAX":"32","EG_PROPER_CORE":"1"}
try:
 r=subprocess.run(cmd,env=env,timeout=int(os.getenv("TIMEOUT","90")))
 print("NATIVE_EXIT",r.returncode,flush=True)
except subprocess.TimeoutExpired:print("TIMEOUT_NO_VERDICT",flush=True)
