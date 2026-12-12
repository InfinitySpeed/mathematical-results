"""Fix each low-core shape and exhaust all compatible marks; solver can emit cycle tapes."""
import json,re,os,subprocess,sys
from itertools import combinations
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
p=Path(__file__).resolve().parents[1];sys.path.insert(0,str(p))
from pysms.graph_builder import GraphEncodingBuilder

def solve(k,R):
 d,t=R['degree'],R['matching']
 b=40-3*d+2*t
 E=R['weighted_edges']
 assert len(E)*2==3*b
 U0=set(); n=b
 for u,v,l in E:
  a=u
  assert 0<=u<=v<b and 1<=l<=9
  for _ in range(l-1):
   U0.add(tuple(sorted((a,n))));a=n;n+=1
  U0.add(tuple(sorted((a,v))))
 assert n+3*R['triangles']==40-d
 for a in range(n,40-d,3):U0|={(a,a+1),(a+1,a+2),(a,a+2)}
 assert all(u<v for u,v in U0) and all(sum(v in e for e in U0)==(3 if v<b else 2) for v in range(40-d))
 V=range(1,d+1); U=range(d+1,41); W=range(d+1+b,41); B=GraphEncodingBuilder(41)
 def pin(u,v,on):
  a=B.var_edge(u,v);B.append([a if on else -a])
 for v in range(1,41):pin(0,v,v in V)
 for u,v in combinations(V,2):pin(u,v,u<=2*t and u%2==1 and v==u+1)
 for u,v in combinations(U,2):pin(u,v,(u-d-1,v-d-1) in U0)
 for u in range(d+1,d+1+b):
  for v in V:pin(u,v,False)
 for u in W:
  B.counterFunction([B.var_edge(u,v) for v in V],countUpto=1,atMost=1,atLeast=1)
 for v in V:
  dv=1 if v<=2*t else 2
  B.counterFunction([B.var_edge(v,u) for u in W],countUpto=dv,atMost=dv,atLeast=dv)
 # Orient each singleton-label pair by its unique mark and sort pairs by the first mark.
 for v in range(1,2*t+1,2):
  for u in W:
   for w in range(W.start,u):B.append([-B.var_edge(v,u),-B.var_edge(v+1,w)])
 for v in range(1,2*t-1,2):
  for u in W:
   for w in range(W.start,u):B.append([-B.var_edge(v,u),-B.var_edge(v+2,w)])
 # Order the double-capacity labels by smallest occupied position.
 for v in range(2*t+1,d):
  for u in W:B.append([-B.var_edge(v+1,u),*[B.var_edge(v,w) for w in range(W.start,u)]])
 dest=p/'trials'/'h1-prefix-survivors-2147'/f'd{d}-t{t}-{k:02}';dest.mkdir(exist_ok=True,parents=True)
 cnf=dest/'base.cnf'
 with cnf.open('w') as f:B.print_dimacs(f)
 env={**os.environ,'LD_LIBRARY_PATH':str(p/'lib'),'EG_CYCLE_MAX':'32','EG_CYCLE_TAPE':str(dest/'cycles')}
 cmd=[str(p/'cert-deps/smsg-tape'),'--no-SMS','--vertices','41','--all-graphs','--dimacs',str(cnf),'--frequency-forbidden-subgraphs','5']
 with (dest/'native.log').open('w') as f:r=subprocess.run(cmd,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=45).returncode
 txt=(dest/'native.log').read_text()
 assert r==20 and re.search(r'^Number of graphs:\s*0$',txt,re.M) and re.search(r'^Result:\s*20$',txt,re.M)
 lines=cnf.read_text().splitlines();_,_,n,c=lines[0].split();assert len(lines)==int(c)+1
 cut=set()
 for line in (dest/'cycles').read_text().splitlines():
  vs=list(map(int,line.split()))
  assert len(vs) in (4,8,16,32) and len(vs)==len(set(vs)) and all(0<=v<41 for v in vs)
  cut.add(tuple(sorted(-B.var_edge(u,v) for u,v in zip(vs,vs[1:]+vs[:1]))))
 poly=dest/'augmented.cnf'
 poly.write_text(f'p cnf {n} {int(c)+len(cut)}\n'+'\n'.join(lines[1:])+'\n'+''.join(' '.join(map(str,row))+' 0\n' for row in sorted(cut)))
 proof=dest/'proof.lrat'
 with (dest/'cadical.log').open('w') as f:
  r=subprocess.run([str(p/'cert-deps/plain-cadical'),'--lrat',str(poly),str(proof)],stdout=f,stderr=subprocess.STDOUT,timeout=40).returncode
 assert r==20
 with (dest/'lrat.check').open('w') as f:
  r=subprocess.run([str(p/'trials/lrat-trim'),str(poly),str(proof)],stdout=f,stderr=subprocess.STDOUT,timeout=40).returncode
 assert r==20 and 's VERIFIED' in (dest/'lrat.check').read_text()
 with (dest/'clause-audit.log').open('w') as f:
  subprocess.run(['python3',str(p/'trials/audit_trim_cycles.py'),str(cnf),str(poly)],stdout=f,check=True)
 print(d,t,k,'exact LRAT',len(cut),flush=True)

R=json.loads(Path(sys.argv[1]).read_text())
with ThreadPoolExecutor(4) as e:
 list(e.map(lambda it:solve(*it),enumerate(R)))
