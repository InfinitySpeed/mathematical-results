from solve import *
import subprocess,multiprocessing, time
def gen(D,T=None):
 D=sorted(D);ix={x:i for i,x in enumerate(D)}; rows=[];blocks=[];Z=(0,0)
 for a,b,c in I.combinations(D,3):
  if a>sub(c,b):continue
  B=(Z,a,b,c);ds=pairs(B)
  if len(set(ds))!=6 or any(x not in ix for x in ds):continue
  if T is not None and min(val(x,T) for x in ds)<1:continue
  rows.append([ix[x] for x in ds]);blocks.append(B)
 return (str(len(D))+' '+str(len(rows))+'\n'+'\n'.join(' '.join(map(str,row)) for row in rows)+'\n').encode(),blocks
def execute(D,T,seeds,limit):
 buf,B=gen(D,T)
 tried=[]
 for seed in seeds:
  try:
   ans=subprocess.check_output(['./fast',str(seed),str(limit)],input=buf,timeout=4).decode().split()
   verdict,n=ans[0],int(ans[1]);tried.append((seed,verdict,n))
   if verdict=='timeout':continue
   W=[B[int(j)] for j in ans[2:]] if verdict=='found' else None
   if W is not None:assert sorted(D)==sorted(x for b in W for x in pairs(b))
   return {'status':verdict,'attempts':tried,'blocks':W,'candidates':len(B)}
  except subprocess.TimeoutExpired:tried.append((seed,'wall_timeout',None))
 return {'status':'timeout','attempts':tried,'blocks':None,'candidates':len(B)}
off,d=getpaper()
def go(z):
 kind,x,r=z
 if kind=='m':
  ret=execute([(0,k) for k in range(2,6*x+2)],None,[0,3,7],250000)
  if ret['blocks'] is not None:assert ps(x,2,[[k for _,k in b] for b in ret['blocks']])
  ret.update(m=x)
 else:
  shift=x if x<8 else -1
  pool=[z for b in d[x] for z in pairs(sorted(b))]
  pool.remove((54,6*shift+2));pool.append((0,2))
  for i in list(range(1,1+r))+list(range(-1-r,-1)):
   for k,l in enumerate(CO):
    B=[(0,0)]+[(a+(0 if i>0 else j+1),(j+1)*i+off[x][3*k+j]) for j,a in enumerate(l)]
    pool.extend(pairs(sorted(B)))
  assert len(pool)==len(set(pool))
  ret=execute(pool,max(2,2*r+2),[0,4],300000)
  if ret['blocks'] is not None:
   for t in range(max(2,2*r+2),max(2,2*r+2)+80):
    B=[b for i in range(1+r,t-1-r) for b in bulk(x,t,i,off)]+[[val(q,t) for q in b] for b in ret['blocks']]
    assert ps(9*t+shift,2,B),(x,r,t)
  ret.update(x=x,r=r)
 return ret
if __name__=='__main__':
 jobs=[('a',x,r) for r in range(2) for x in range(9)]+[('m',m,0) for m in range(3,25)]
 with open('fast.jsonl','w',buffering=1) as f, multiprocessing.Pool(6) as pool:
  for ret in pool.imap_unordered(go,jobs):
   f.write(json.dumps(ret)+'\n')
   print({k:v for k,v in ret.items() if k!='blocks'},flush=True)
