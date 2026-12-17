from pdm import *
def fullget(q):
 r=q//2;R=range(-r,r+1);N=[];rows=[]
 for a in R:
  for b in R:
   for c in R:
    ys=[a,b,c,a-b,a-c,b-c]
    if not all(-r<=n<=r for n in ys):continue
    rows.append([i*q+n+r for i,n in enumerate(ys)])
    N.append((a,b,c))
 buf=(str(6*q)+' '+str(len(rows))+'\n'+'\n'.join(' '.join(map(str,row)) for row in rows)+'\n').encode()
 for s in (1,7,11,23,41,101):
  try:ans=subprocess.check_output(['./fast',str(s),'2000000'],input=buf,timeout=4).decode().split()
  except subprocess.TimeoutExpired:continue
  if ans[0]=='found':
   z=[N[int(j)] for j in ans[2:]]
   P=[[0,a,b,c] for a,b,c in z]
   assert len(P)==q and all(sorted(v[j]-v[i] for v in P)==list(R) for i in range(4) for j in range(i+1,4))
   return q,P,s
  if ans[0]=='unsat':return q,None,'unsat'
 return q,None,'bounded'
if __name__=='__main__':
 out={}
 with multiprocessing.Pool(3) as pool:
  for q,p,s in pool.imap_unordered(fullget,[15,27,63,75,87,99,111]):
   if p is not None:out[q]=p
   print(q,s,bool(p),flush=True)
 Path('pdm-transfer.json').write_text(json.dumps(out))
