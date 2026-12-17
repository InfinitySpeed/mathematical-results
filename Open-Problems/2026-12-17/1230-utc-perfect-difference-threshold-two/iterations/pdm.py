import itertools,json,multiprocessing,subprocess
from pathlib import Path
from solve import ps
good={z['m']:z['blocks'] for l in Path('fast.jsonl').read_text().splitlines() if (z:=json.loads(l)).get('m') and z['status']=='found'}
def get(q):
 r=q//2;R=range(-r,r+1);N=[];rows=[]
 for a in range(1,r+1):
  for b in R:
   for c in R:
    ys=[a,abs(b),abs(c),abs(a-b),abs(a-c),abs(b-c)]
    if not all(1<=n<=r for n in ys):continue
    rows.append([i*r+n-1 for i,n in enumerate(ys)])
    N.append((a,b,c))
 buf=(str(6*r)+' '+str(len(rows))+'\n'+'\n'.join(' '.join(map(str,row)) for row in rows)+'\n').encode()
 for s in (0,1,7,23):
  try:
   ans=subprocess.check_output(['./fast',str(s),'800000'],input=buf,timeout=3.0).decode().split()
  except subprocess.TimeoutExpired:continue
  if ans[0]=='found':
   z=[N[int(j)] for j in ans[2:]]
   P=[[0,0,0,0]]+[[0,sg*a,sg*b,sg*c] for a,b,c in z for sg in (-1,1)]
   assert len(P)==q
   assert all(sorted(v[j]-v[i] for v in P)==list(R) for i in range(4) for j in range(i+1,4))
   return q,P,s
  if ans[0]=='unsat':return q,None,'symmetric-unsat'
 return q,None,'bounded'
def lift(A,B,P):
 q=len(P)
 return [*A,*[[q*t+s for t,s in zip(b,col)] for b in B for col in P]]
if __name__=='__main__':
 qs=sorted(set([5,7,13,*[4*m+1 for m in good]]))
 out={}
 with multiprocessing.Pool(5) as pool:
  for q,p,s in pool.imap_unordered(get,qs):
   if p is not None:out[q]=p
   print(q,s,bool(p),flush=True)
 Path('pdm.json').write_text(json.dumps(out))
 def blocks(n):return [[j for _,j in b] for b in good[n]]
 verified=[]
 for q,P in out.items():
  k=(q-1)//4
  if k not in good:continue
  for m in good:
   W=lift(blocks(k),blocks(m),P)
   assert ps(k+q*m,2,W)
   verified.append((q,m))
 print('direct full lifts',len(verified),verified)
