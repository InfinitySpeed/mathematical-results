import os,sys,inspect,random,math,time
from pathlib import Path
from collections import defaultdict
from itertools import product
sys.path.insert(0,str(next(Path('.').glob('four-*/verification/python'))))
import inverse,forward,word
def dot(x,y): return sum(a*b for a,b in zip(x,y))
def cross(x,y): return tuple(x[i-2]*y[i-1]-x[i-1]*y[i-2] for i in range(3))
def plus(x,y,m=1,n=1):return tuple(m*a+n*b for a,b in zip(x,y))
F,G=(59,-88,243),(331,88,147)
B,C=6757920,5338320
U=(-749,-16986,16990); V=(14419,4753,-4734)
D0=max(0,*cross(U,V))-min(0,*cross(U,V))
def label(u,v):
 w=cross(u,v);return tuple(x-min(0,*w) for x in (0,*w))
def targets(u,v):
 w=cross(u,v)
 if math.gcd(*w)!=1 or len(set((0,*w)))!=4 or dot(w,cross(F,G))==0:return None
 a,b,c,d=dot(F,u),dot(F,v),dot(G,u),dot(G,v)
 det=abs(a*d-b*c)
 M=(abs(d)*B+abs(b)*C)//det; N=(abs(c)*B+abs(a)*C)//det
 if max(M,N)>8:return None
 res=set()
 for m,n in product(range(-M,M+1),range(-N,N+1)):
  if (m,n)<=(0,0):continue
  if abs(a*m+b*n)<=B and abs(c*m+d*n)<=C:
   z=plus(u,v,m,n);z=min(z,tuple(-i for i in z));res.add((-sum(z),*z))
 return res
def scan(seeds,budget,seedn):
 rng=random.Random(seedn)
 candidates={}
 for tag,u,v in seeds:
  if targets(u,v) is not None:candidates[(u,v)]=tag
 for trial in range(25000):
  u0=rng.choice(seeds)
  kind=trial%4
  scale=rng.uniform(.65,1.1) if kind==0 else rng.uniform(.86,1.05)
  scale2=scale if kind==0 else rng.uniform(.87,1.08)
  width=(2,70,1000,5000)[kind]
  u,v=tuple(round(x*scale)+rng.randint(-width,width) for x in u0[1]),tuple(round(x*scale2)+rng.randint(-width,width) for x in u0[2])
  ts=targets(u,v)
  if ts is not None and 1<=len(ts)<=8 and max(label(u,v))<D0:candidates[u,v]=f'jitter-{kind}'
 # stratified shortlist by size / collision count
 out={}
 for count in (2,3,4,5,6,7,8):
  for k in sorted([k for k in candidates if len(targets(*k))==count],key=lambda k:max(label(*k)))[:budget]:
   out[k]=candidates[k]
 out[(U,V)]='public control'
 return out,len(candidates)

# Use the author's exact algorithms, remove only assertions specific to
# the published label and return the actual forward masks without failing.
forward_code=inspect.getsource(forward.forward)
forward_code=forward_code.replace("if conflicts:", "if False:")
forward_code="\n".join(l for l in forward_code.splitlines() if not any(k in l for k in ('== (300,1338','== (983,186','forward_bits == 42131')))
ns=dict(vars(forward));exec(forward_code,ns)
fwd=ns['forward']
def slow_catalogs(ts):
 first,second,proofs=inverse.palettes()
 ik=inverse.Inverse(word.K,(-7549,7157,659,773),118560,[first])
 ij=inverse.Inverse(word.J,(-1,17,-10,-1),135,second)
 wants={}
 for z in sorted(ts):
  midway={(t,min(a,c),b,max(a,c)) for t,a,b,c,_ in ik.lifts(z,0,0,0)}
  wanted=defaultdict(int)
  for rec in midway:
   for p,a,b,c,_ in ij.lifts(*rec):
    key=sum(p),p[1],p[3],p[2]%11
    wanted[key] |= a*inverse.spread(b,28)*inverse.spread(c,784)
    wanted[key] |= c*inverse.spread(b,28)*inverse.spread(a,784)
  wants[z]=dict(wanted)
 return wants
def catalogs(ts):
 import subprocess
 first,second,proofs=inverse.palettes()
 ik=inverse.Inverse(word.K,(-7549,7157,659,773),118560,[first])
 ij=inverse.Inverse(word.J,(-1,17,-10,-1),135,second)
 data=[]
 for cuts in ik.cuts+ij.cuts:
  data.append(str(len(cuts)))
  data.extend(' '.join(map(str,(*a,label))) for a,label,e in cuts)
 ts=sorted(ts); data.append(str(len(ts)))
 data.extend(' '.join(map(str,z)) for z in ts)
 wants={z:defaultdict(int) for z in ts}
 with open('fastcat_input_'+str(os.getpid()),'w+') as f:
  f.write('\n'.join(data)+'\n');f.seek(0)
  p=subprocess.Popen(['./fastcat'],stdin=f,stdout=subprocess.PIPE,text=True)
  for line in p.stdout:
   j,d,b,c,m,x,y,z=map(int,line.split())
   key=d,b,c,m; w=wants[ts[j]]
   w[key] |= x*inverse.spread(y,28)*inverse.spread(z,784)
   w[key] |= z*inverse.spread(y,28)*inverse.spread(x,784)
  assert p.wait()==0
 return wants
if __name__=='__main__':
 budget=int(sys.argv[1]) if len(sys.argv)>1 else 2
 shortlist,total=scan([('original',U,V)],budget,88523)
 print('generated',total,'shortlisted',len(shortlist),flush=True)
 sets={k:targets(*k) for k in shortlist}
 for k in sets:print('labels',label(*k),'basis',k,'candidates +/-',len(sets[k]),flush=True)
 signed=set.union(*sets.values())
 signed |= {tuple(-x for x in z) for z in signed}
 wants=catalogs(signed)
 union={}
 for wa in wants.values():union.update(wa)
 print('Forward demands',len(union),'targets',len(wants),flush=True)
 found,_=fwd({k:0 for k in union})
 good=[]
 bad=set()
 for z,wa in wants.items():
  if any(m&found.get(k,0) for k,m in wa.items()):bad.add(z);bad.add(tuple(-x for x in z))
 for k,ts in sets.items():
  if not (bad&ts):good.append(k)
  print('RESULT',max(label(*k)),label(*k),k,len(ts),len(bad&ts),flush=True)
 assert (U,V) in good
 print('WINNER',min(good,key=lambda k:max(label(*k))),flush=True)
