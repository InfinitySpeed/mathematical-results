from pathlib import Path
import concurrent.futures as cf, os,re,sys,subprocess
root=Path(os.environ.get("EG_ROOT","/tmp/eg-2147"))
sys.path.insert(0,str(root))
from pysms.graph_builder import GraphEncodingBuilder
dest=Path(__file__).parent
def run(job):
 n,k=job; b=GraphEncodingBuilder(n)
 for u in range(n):
  d=2 if u<k else 3
  b.counterFunction([b.var_edge(u,v) for v in range(n) if v!=u],countUpto=d,atLeast=d,atMost=d if u<k else None)
 base=dest/f"d{k}-n{n}"
 with base.with_suffix(".cnf").open("w") as f:b.print_dimacs(f)
 exe=str(root/"smsg"); args=["--initial-partition",str(k),str(n-k),"--connected"]
 if os.getenv("PLAIN"):
  if os.getenv("TAPE"):
   exe=str(root/"cert-deps"/"smsg-tape")
  base=base.with_name(base.name+"-plain"); args=["--no-SMS"]
  # The no-SMS replay does not rely on a connectivity constraint.
  cmdcnf=dest/f"d{k}-n{n}.cnf"
 else:cmdcnf=base.with_suffix(".cnf")
 cmd=[exe,"--vertices",str(n),"--all-graphs","--dimacs",str(cmdcnf),"--frequency-forbidden-subgraphs","5"]+args
 env={**os.environ,"LD_LIBRARY_PATH":str(root/"lib"),"EG_CYCLE_MAX":"16"}
 if os.getenv("TAPE"):env["EG_CYCLE_TAPE"]=str(base.with_suffix(".tape"))
 with base.with_suffix(".log").open("w") as f:
  try:rc=subprocess.run(cmd,stdout=f,stderr=subprocess.STDOUT,env=env,timeout=int(os.getenv("TIMEOUT","180"))).returncode
  except subprocess.TimeoutExpired:rc=None
 t=base.with_suffix(".log").read_text()
 c=re.findall(r"^Number of graphs:\s*(\d+)$",t,re.M)
 return (k,n,rc,int(c[-1]) if c else None,bool(re.search(r"^Result:\s*20$",t,re.M)))
if __name__=="__main__":
 jobs=[(n,int(sys.argv[1])) for n in range(int(sys.argv[2]),int(sys.argv[3])+1)]
 with cf.ThreadPoolExecutor(int(os.getenv("WORKERS","5"))) as p:
  for f in cf.as_completed([p.submit(run,j) for j in jobs]):print(*f.result(),flush=True)
