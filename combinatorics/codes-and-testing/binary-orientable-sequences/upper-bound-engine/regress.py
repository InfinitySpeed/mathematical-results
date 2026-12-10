import os,re,subprocess,tempfile
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
root=Path(__file__).resolve().parent
def check(n):
 with tempfile.TemporaryDirectory() as d:
  vals=[]
  for exe in ['baseline','solve']:
   subprocess.run([root/exe,'80',str(n),'/dev/null'],cwd=d,env=os.environ|{'OMP_NUM_THREADS':'1'},
                  stdout=subprocess.DEVNULL,stderr=subprocess.PIPE,check=True)
   q=subprocess.check_output([root/'verify','port35-best.dual','/dev/null',str(n)],cwd=d,text=True)
   vals.append(int(re.search(r'M <=\s+(\d+)',q).group(1)))
  assert vals[0]==vals[1],(n,vals)
  return (n,vals[0])
with ThreadPoolExecutor(max_workers=2) as pool:
 for row in pool.map(check,range(5,29)):print(*row,flush=True)
