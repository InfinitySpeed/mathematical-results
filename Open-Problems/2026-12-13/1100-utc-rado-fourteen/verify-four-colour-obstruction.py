#!/usr/bin/env python3
"""Replay the literal augmented hypergraph from a sibling compressed pure-RUP certificate."""
import base64,gzip,pathlib,sys,json,hashlib
def aug(A,V):
 a,b,c=A; ix={v:i for i,v in enumerate(V)}; e=set()
 for x in [0]+V:
  for y in [0]+V:
   s=x*a+y*b
   if s>c*V[-1]:break
   if s%c==0 and s//c in ix:
    e.add(tuple(sorted({ix[v] for v in (x,y,s//c) if v})))
 return sorted(t for t in e if len(t)<3 or not any(tuple(v for j,v in enumerate(t) if i!=j) in e for i in range(3)))
def smooth(B,primes):
 V={1}
 for p in primes:
  old=sorted(V);q=p
  while q<=B:
   V.update(q*x for x in old if q*x<=B);q*=p
 return sorted(V)
def cnf(V,E,K):
 N=len(V)
 def lit(v,k):return v*K+k+1
 def vname(p):return f'c{abs(p)}' if p>0 else f'(not c{abs(p)})'
 A=[f'(declare-fun c{v} () Bool)' for v in range(1,N*K+1)]
 C=[tuple(lit(v,k) for k in range(K)) for v in range(N)]
 C += [tuple(-lit(v,k) for v in e) for e in E for k in range(K)]
 A += ['(assert ('+'or '+' '.join(map(vname,c))+'))' for c in C]
 return C,A
class DRAT:
 def __init__(self,N):
  from collections import defaultdict
  self.N=N;self.watch=defaultdict(list);self.C=[];self.index=defaultdict(list);self.units=set();self.active=[];self.occ=defaultdict(list)
  self.rup_count=0;self.rat_count=0;self.props=0;self.ended=False
 def insert(self,c):
  p=len(self.C);c=list(c);self.C.append(c);self.active.append(True);self.index[tuple(sorted(c))].append(p)
  for z in c:self.occ[z].append(p)
  if len(c)>=2:
   self.watch[c[0]].append(p);self.watch[c[1]].append(p)
  elif c:self.units.add(p)
  else:self.ended=True
 def delete(self,c):
  key=tuple(sorted(c));ls=self.index.get(key,[])
  if ls:
   p=ls.pop();self.active[p]=False;self.units.discard(p)
 def rup(self,c):
  val=[0]*(self.N+1);queue=[];why=[None]*(self.N+1)
  self.deps=set()
  def add(x,reason=None):
   i=abs(x);y=1 if x>0 else -1
   t=val[i]
   if t:return t==y
   val[i]=y;why[i]=reason;queue.append(x);return True
  for x in c:
   if not add(-x):return True
  for p in self.units:
   if not add(self.C[p][0],p):
    self.deps={p};i=why[abs(self.C[p][0])]
    if i is not None:self.deps.add(i)
    return True
  t=0
  while t<len(queue):
   x=queue[t];t+=1;self.props+=1;l=-x;w=self.watch[l];i=0
   while i<len(w):
    p=w[i]
    if not self.active[p]:
     w[i]=w[-1];w.pop();continue
    D=self.C[p]
    if D[0]==l:D[0],D[1]=D[1],D[0]
    assert D[1]==l
    a=D[0];va=val[abs(a)]*(1 if a>0 else -1)
    if va==1:i+=1;continue
    for j in range(2,len(D)):
     b=D[j]; vb=val[abs(b)]*(1 if b>0 else -1)
     if vb>=0:
      D[1],D[j]=b,l;w[i]=w[-1];w.pop();self.watch[b].append(p);break
    else:
     if va<0 or not add(a,p):
      todo=[p]
      while todo:
       pp=todo.pop()
       if pp in self.deps:continue
       self.deps.add(pp)
       for l in self.C[pp]:
        if val[abs(l)]*(1 if l>0 else -1)<0 and why[abs(l)] is not None:todo.append(why[abs(l)])
      return True
     i+=1
  return False
 def check(self,c):
  if self.rup(c):self.rup_count+=1
  else:
   assert c, "Empty clause must be RUP"
   pivot=c[0]
   for p in self.occ[-pivot]:
    if not self.active[p]:continue
    if not self.rup(set(c[1:]) | {b for b in self.C[p] if b!=-pivot}):raise ValueError(('failed RAT',c,p))
   self.rat_count+=1
  self.insert(c)
def pairlist(A,V):
 ix={v:i for i,v in enumerate(V)}
 E=set()
 for x in (0,*V):
  for z in V:
   n=A[2]*z-A[0]*x
   if n<0 or n%A[1]:continue
   y=n//A[1]
   if y and y not in ix:continue
   E.add(tuple(sorted({ix[v] for v in (x,y,z) if v})))
 return sorted(t for t in E if len(t)<3 or not any(tuple(v for j,v in enumerate(t) if i!=j) in E for i in range(3)))

def replay(blob):
 A=[2,7,14]; V=smooth(500,[2,3,5,7]); E=aug(A,V)
 assert E==pairlist(A,V)
 assert (len(V),len(E),sum(len(e)==2 for e in E))==(104,957,199)
 initial,_=cnf(V,E,4)
 assert len(initial)==3932
 raw=gzip.decompress(base64.b64decode(blob)).decode()
 d=DRAT(4*len(V))
 for c in initial:d.insert(c)
 lines=raw.splitlines()
 assert len(lines)==9047
 for i,line in enumerate(lines):
  assert not d.ended
  L=list(map(int,line.split()))
  assert L[-1]==0 and all(0<abs(x)<=4*len(V) for x in L[:-1])
  c=tuple(L[:-1])
  assert d.rup(c),(i,c)
  d.insert(c)
 assert d.ended
 print(json.dumps({'V':len(V),'E':len(E),'binary':199,'input':len(initial),'RUP':len(lines),'propagations':d.props,'decodedSHA256':hashlib.sha256(raw.encode()).hexdigest()}))
if __name__=='__main__':
 p=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(__file__).with_name('two-seven-fourteen.rup.gz.b64')
 replay(p.read_text() if str(p)!='-' else sys.stdin.read())
