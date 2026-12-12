from pathlib import Path
import concurrent.futures as cf,os,re,sys,subprocess
P=Path('/tmp/eg-2147');sys.path.insert(0,str(P))
from pysms.graph_builder import GraphEncodingBuilder
out=Path(__file__).parent
def run(n):
 b=GraphEncodingBuilder(n)
 for u in range(n):
  d=2 if u<3 else 3
  b.counterFunction([b.var_edge(u,v) for v in range(n) if v!=u],countUpto=d,atLeast=d,atMost=d if u<3 else None)
 f=out/f'n{n}.cnf'
 with f.open('w') as stream:b.print_dimacs(stream)
 cmd=[str(P/'smsg'),'--vertices',str(n),'--all-graphs','--dimacs',str(f),'--initial-partition','3',str(n-3),'--connected','--frequency-forbidden-subgraphs','5']
 with f.with_suffix('.log').open('w') as o:
  try:r=subprocess.run(cmd,stdout=o,stderr=subprocess.STDOUT,env={**os.environ,'LD_LIBRARY_PATH':str(P/'lib'),'EG_CYCLE_MAX':'16'},timeout=120).returncode
  except subprocess.TimeoutExpired:r=None
 s=f.with_suffix('.log').read_text();x=re.findall(r'^Number of graphs:\s*(\d+)$',s,re.M)
 return n,r,int(x[-1]) if x and r==20 and re.search(r'^Result:\s*20$',s,re.M) else None
with cf.ThreadPoolExecutor(int(os.getenv('WORKERS','4'))) as p:
 for f in cf.as_completed([p.submit(run,n) for n in range(int(sys.argv[1]),int(sys.argv[2])+1)]):print(*f.result(),flush=True)
