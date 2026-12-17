import re, json, itertools, collections, sys
from pathlib import Path
I=itertools
def st(s):
 s=s.strip().replace(' ','').replace('−','-')
 if 't' not in s:return 0,int(s)
 a,b=s.split('t');return (int(a+'1') if a in ('','+','-') else int(a),int(b or 0))
def pairs(b):return [(b[j][0]-b[i][0],b[j][1]-b[i][1]) for j in range(1,len(b)) for i in range(j)]
def sub(x,y):return x[0]-y[0],x[1]-y[1]
def val(x,t):return x[0]*t+x[1]
def xcover(D,limit,T=None,rev=False):
 # D lists distinct affine forms all positive in the intended region.
 D=sorted(D,reverse=rev)
 indices={x:i for i,x in enumerate(D)}
 by=[[] for _ in D];n=0;nodes=0
 Z=(0,0)
 # Choose the span, then any two marks. Lexicographic comparisons are eventual.
 for a,b,c in I.combinations(sorted(D),3):
  B=(Z,a,b,c);ds=pairs(B)
  if a>sub(c,b):continue # choose one reflection using the shorter first gap
  if len(set(ds))!=6 or any(x not in indices for x in ds):continue
  if T is not None and min(val(x,T) for x in ds)<1:continue
  idx=[indices[x] for x in ds];mask=sum(1<<j for j in idx)
  for j in idx:by[j].append((mask,B))
  n+=1
 def rec(target):
  nonlocal nodes
  nodes+=1
  if nodes>limit:raise TimeoutError
  if not target:return []
  candidate=None
  t=target
  while t:
   j=t&-t;t^=j
   pool=[(m,b) for m,b in by[j.bit_length()-1] if m&target==m]
   if not pool:return None
   if candidate is None or len(pool)<len(candidate):
    candidate=pool
    if len(pool)==1:break
  for m,b in candidate:
   z=rec(target^m)
   if z is not None:return [b,*z]
  return None
 try:
  z=rec((1<<len(D))-1)
  if z is not None:assert sorted(D)==sorted(x for b in z for x in pairs(b))
  return {'status':'found' if z is not None else 'unsat','nodes':nodes,'candidates':n,'blocks':z}
 except TimeoutError:return {'status':'timeout','nodes':nodes,'candidates':n,'blocks':None}

def getpaper():
 raw=Path('paper.html').read_text()
 def between(a,b):return raw.split(a,1)[1].split(b,1)[0]
 A=between('<section id="A2"','<section id="A3"')
 vals=re.findall(r'alttext="([^"]+)"',A)
 d={};x=None
 for z in vals:
  if re.fullmatch(r'x=[0-7]',z):x=int(z[-1]);d[x]=[]
  elif z.startswith(r'\{0,'):d[x].append(tuple(st(k) for k in z[2:-2].split(',')))
 T=between('<table id="S4.T6.2"','</table>').split('<tbody',1)[1]
 off=[]
 for z in re.findall(r'<tr\b.*?</tr>',T,re.S):
  vs=list(map(int,re.findall(r'alttext="([+-]?\d+)"',z)))
  assert len(vs)==28 and vs[0]==len(off),vs
  off.append(vs[1:])
 assert len(off)==8
 t=between('id="S4.Thmlemma2','where') if False else raw
 # Lemma 4.2 sporadic blocks (m=9t-1).
 d[8]=[tuple(st(z) for z in b.split(',')) for b in
 '0,4t-1,15t-1,38t-7;0,14t-3,30t-3,53t-8;0,3t-3,38t-5,48t-7;0,4t+1,45t-3,54t-4;0,3t-2,19t-3,44t-7;0,5t,25t-1,53t-5;0,4t,42t-4,48t-4;0,11t-1,30t-2,53t-6;0,3t,35t-3,54t-5;0,14t-2,29t-4,54t-6;0,11t-2,38t-6,50t-6;0,8t-2,35t-5,53t-7;0,3t-1,32t-4,50t-7;0,12t-1,20t-2,44t-6;0,14t-1,23t-3,48t-6;0,7t-1,35t-4,51t-6;0,6t-1,30t-4,40t-5'.split(';')]
 off.append([-2,-5,0,-5,-3,1,-5,-3,2,-4,-2,-2,-4,-5,-1,-6,-4,-3,0,-4,-3,0,-4,-2,-3,-6,-4])
 assert [len(d[i]) for i in range(9)]==[*range(18,26),17]
 return off,d
CO=[(18,42,0),(50,30,0),(53,45,0),(34,25,20),(38,48,20),(47,32,20),(3,42,35),(5,45,35),(23,51,35)]
def bulk(x,t,i,off):
 return [[0]+[a*t+(j+1)*i+off[x][3*k+j] for j,a in enumerate(l)] for k,l in enumerate(CO)]
def orig(x,t,off,d):
 return [b for i in range(1,t-1) for b in bulk(x,t,i,off)]+[[val(v,t) for v in b] for b in d[x]]
def dif(B):
 return sorted(abs(u-v) for b in B for u,v in I.combinations(b,2))
def ps(number,threshold,B):
 return len(B)==number and dif(B)==list(range(threshold,threshold+6*number))
def affine(x,r,off,d,limit=250000):
 shift=x if x<8 else -1
 pool=[z for b in d[x] for z in pairs(sorted(b))]
 assert len(set(pool))==len(pool) and pool.count((54,6*shift+2))==1
 pool.remove((54,6*shift+2));pool.append((0,2))
 # expand the repair pool by trading away matching slices at both ends.
 for i in list(range(1,1+r))+list(range(-1-r,-1)):
  for k,l in enumerate(CO):
   B=[(0,0)]+[(a+(0 if i>0 else j+1),(j+1)*i+off[x][3*k+j]) for j,a in enumerate(l)]
   pool.extend(pairs(sorted(B)))
 assert len(pool)==len(set(pool)),(x,r)
 out=xcover(pool,limit,max(2,2*r+2));out.update(x=x,r=r)
 if out['blocks'] is not None:
  for t in range(max(2,2*r+2),max(2,2*r+2)+15):
   B=[b for i in range(1+r,t-1-r) for b in bulk(x,t,i,off)]+[[val(q,t) for q in b] for b in out['blocks']]
   assert ps(9*t+shift,2,B),(x,r,t)
 return out

if __name__=='__main__':
 off,d=getpaper()
 assert all(ps(9*t+(x if x<8 else -1),3,orig(x,t,off,d)) for x in range(9) for t in range(2,12))
 P=Path('check_orig.json');P.write_text(json.dumps({'offs':off,'tails':d}))
 with open('results.jsonl','w',buffering=1) as f:
  def record(o):f.write(json.dumps(o)+'\n');print({k:v for k,v in o.items() if k!='blocks'},flush=True)
  for m in range(1,21):
   z=xcover([(0,k) for k in range(2,6*m+2)],18000)
   if z['blocks'] is not None:assert ps(m,2,[[k for _,k in b] for b in z['blocks']])
   record(dict(m=m,**z))
  todo=list(range(9))
  for r in range(3):
   for x in todo[:]:
    z=affine(x,r,off,d,50000)
    record(z)
    if z['status']=='found':todo.remove(x)
