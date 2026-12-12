"""One exact graph formula; no split by number of high-degree vertices."""
from itertools import combinations
from pathlib import Path
import os,subprocess,sys
P=Path(os.environ.get("EG_ROOT","/tmp/eg-2147"))
sys.path.insert(0,str(P))
from sms_lh import build_encoding
n=int(sys.argv[1])
if n%2==0 or n<17 or n>41:raise ValueError("odd order 17..41")
out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
b=build_encoding(n,{"hh","ln","hcap","l2cap"})
b.append([b.dbg_geq4[0]])
if os.getenv("EG_STRONG_CAPS"):
 # e(M) bounds: h<=4 by no C4; exact h=6..9 caps and inherited h>=10.
 caps={1:0,2:1,3:3,4:4,5:7,6:7,7:9,8:11,9:12,10:14,11:15,12:17}
 mh=b.counterFunction(list(b.dbg_geq4.values()),countUpto=13)
 for h,m in caps.items():
  b.append([-mh[h-1],mh[h],-b.dbg_outl2[m]])
 if n==41:b.append([-mh[11]]) # n>=5h-e(M) >= 43 when h=12
if n==41:
 for u in range(n):
  D=15 if os.getenv("EG_STRONG_CAPS") else 19
  du=b.counterFunction([b.var_edge(u,v) for v in range(n) if v!=u],countUpto=D)
  b.append([-du[D-1]])
for u in range(1,5):
 b.append([b.var_edge(0,u)])
 b.append([-b.dbg_geq4[u]])
aux=[]
for u in range(1,n):
 t=b.id();aux.append(t)
 eu=b.var_edge(0,u); l=b.dbg_l2[u]
 b.append([-t,eu]);b.append([-t,l]);b.append([t,-eu,-l])
b.counterFunction(aux,countUpto=2,atMost=2)
for u,w in [(1,5),(2,6)]:
 b.append([-b.dbg_l2[u]])
 b.append([-b.dbg_geq4[w]])
 b.append([b.var_edge(u,w)])
 b.append([-b.var_edge(0,w)])
for i in range(7,n-1):b.append([-b.var_edge(0,i),b.var_edge(0,i+1)])
for a,c,d,e in combinations(range(n),4):
 for C in [(a,c,d,e),(a,c,e,d),(a,d,c,e)]:
  b.append([-b.var_edge(u,v) for u,v in zip(C,C[1:]+C[:1])])
if os.getenv('EG_RESUME_DIRS'):
 from audit_checkpoint import valid_clauses
 resumed=set()
 for path in os.environ['EG_RESUME_DIRS'].split(os.pathsep):
  resumed |= valid_clauses(path,n)[0]
  if os.getenv('EG_CERTIFIABLE'):
   from audit_symmetry import clauses
   resumed |= clauses(Path(path)/'sym.json',n,[1,1,1,2,1,1,n-7])[0]
 for row in sorted(resumed):b.append(list(row))
 print("REUSED_AUDITED_CLAUSES",len(resumed),flush=True)
f=out/'global.cnf'
with f.open('w') as stream:b.print_dimacs(stream)
solver=os.getenv('EG_BINARY',str(Path(__file__).resolve().parents[1]/'smsg-global'))
cmd=[solver,'--vertices',str(n),'--all-graphs','--dimacs',str(f),'--initial-partition','1','1','1','2','1','1',str(n-7),'--frequency-forbidden-subgraphs','4']
if os.getenv('EG_CERTIFIABLE'):
 cmd += ['--sym-break-clauses',str(out/'sym.json')]
else:
 cmd += ['--connected']
env={**os.environ,"LD_LIBRARY_PATH":str(P/'lib'),"EG_CYCLE_MAX":str(1<<(n.bit_length()-1)),"EG_PROPER_CORE":"1","EG_SMALL_CORE_TAPE":str(out/'cores.tape'),"EG_CYCLE_TAPE":str(out/'cycles.tape')}
if os.getenv('EG_CERTIFIABLE'):env.pop('EG_PROPER_CORE',None)
with (out/'run.log').open('w',buffering=1) as log:
 try:
  r=subprocess.run(['stdbuf','-oL','-eL']+cmd,env=env,stdout=log,stderr=subprocess.STDOUT,timeout=int(os.getenv("TIMEOUT","90")))
  print("NATIVE_EXIT",r.returncode,file=log,flush=True)
 except subprocess.TimeoutExpired:print("TIMEOUT_NO_VERDICT",file=log,flush=True)
print((out/'run.log').read_text())
