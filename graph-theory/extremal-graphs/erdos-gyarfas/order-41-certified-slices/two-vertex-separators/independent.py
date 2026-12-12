"""Alternative direct degree CNF and separate exact simple-cycle recheck."""
import ast, concurrent.futures as cf, itertools as it, os, re, subprocess, sys
from pathlib import Path
out=Path(__file__).parent/"independent";out.mkdir(exist_ok=True)
P=Path(os.environ.get("EG_ROOT","/tmp/eg-2147"))
def enc(u,v,n):
 u,v=sorted((u,v))
 return sum(n-1-j for j in range(u)) + v-u
def check(edges,n,k):
 assert len(edges)==len(set(edges)) and all(0<=u<v<n for u,v in edges)
 A=[set() for _ in range(n)]
 for u,v in edges:A[u].add(v);A[v].add(u)
 assert all(len(A[u])==2 if u<k else len(A[u])>=3 for u in range(n))
 def cycle(m):
  for s in range(n-m+1):
   def rec(path):
    u=path[-1]
    if len(path)==m:return path if s in A[u] else None
    for v in A[u].difference(path):
     if v<=s:continue
     hit=rec(path+[v])
     if hit:return hit
   hit=rec([s])
   if hit:return hit
 assert not cycle(4) and not cycle(8)
 return cycle(16)
def go(job):
 k,n=job;prefix=out/f"d{k}-n{n}"; clauses=[]
 for v in range(n):
  d=2 if v<k else 3
  E=[enc(u,v,n) for u in range(n) if u!=v]
  # At least d selected: cannot place all but d-1 in the rejected set.
  for subset in it.combinations(E,d-1):
   S=set(subset);clauses.append([e for e in E if e not in S])
  if v<k:
   for subset in it.combinations(E,3):clauses.append([-e for e in subset])
 for a,b,c,d in it.combinations(range(n),4):
  for C in [(a,b,c,d),(a,b,d,c),(a,c,b,d)]:
   clauses.append([-enc(u,v,n) for u,v in zip(C,C[1:]+C[:1])])
 cnf=prefix.with_suffix(".cnf")
 with cnf.open("w") as f:
  print("p cnf",n*(n-1)//2,len(clauses),file=f)
  for c in clauses:print(*c,0,file=f)
 cmd=[str(P/"smsg"),"--vertices",str(n),"--all-graphs","--dimacs",str(cnf),"--initial-partition",str(k),str(n-k),"--frequency-forbidden-subgraphs","3"]
 log=prefix.with_suffix(".log")
 with log.open("w") as f:
  try:r=subprocess.run(cmd,stdout=f,stderr=subprocess.STDOUT,env={**os.environ,"LD_LIBRARY_PATH":str(P/"lib"),"EG_CYCLE_MAX":"8"},timeout=95)
  except subprocess.TimeoutExpired:return (k,n,"TIMEOUT")
 txt=log.read_text(); cnt=re.findall(r"^Number of graphs:\s*(\d+)$",txt,re.M)
 assert r.returncode==20 and len(cnt)==1 and re.search(r"^Result:\s*20$",txt,re.M)
 hits=0;base=[]
 for s in txt.splitlines():
  if not s.startswith("[("):continue
  edges=ast.literal_eval(s); hit=check(edges,n,k);hits+=bool(hit);base.append({"edges":edges,"C16":hit})
 assert len(base)==int(cnt[0])
 prefix.with_suffix(".witnesses.json").write_text(__import__("json").dumps(base,indent=2)+"\n")
 return (k,n,len(base),hits,len(base)-hits)
if __name__=="__main__":
 jobs=list(it.product([1,2],range(int(sys.argv[1]),int(sys.argv[2])+1)))
 with cf.ThreadPoolExecutor(int(os.getenv("WORKERS","4"))) as p:
  for f in cf.as_completed([p.submit(go,j) for j in jobs]):print(*f.result(),flush=True)
