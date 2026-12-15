"""Build the two open-transfer engines and exact cylinder checks; no optimizer is needed."""
import json,math,subprocess,sys,tempfile
from pathlib import Path
from collections import defaultdict
HERE=Path(__file__).resolve().parent
M=json.loads((HERE/'cylindrical-certificates.json').read_text())
DO={'5-3':2,'7-2':5,'8-2':13}
PER={'4-3':5,'4-4':7,'5-3':6,'6-2':15,'6-3':1,'7-2':11,'8-2':26,'9-2':1}
L8={1,5,8,9,12,13,16,19,20,23,24}
more8={3,7,14,17,21,25}
less8={5,8,12}
def fulltest():
 with tempfile.TemporaryDirectory() as d:
  def run(ex,*a):
   return subprocess.check_output([d+'/'+ex,*map(str,a)],text=True).splitlines()
  for s in ['transfer','zero2','defect','language']:
   subprocess.run(['c++','-std=c++17','-O3',str(HERE/(s+'.cpp')),'-o',d+'/'+s],check=True)
  def path(key):return d+'/P'+key+'.txt'
  for key,ref in M['states'].items():
   h,k=map(int,key.split('-'));m,n,p,s,S=map(int,ref['row'][-1].split()[1:])
   assert [l.strip() for l in run('transfer',h,k,'row',n,path(key))]==[l.strip() for l in ref['row']]
   assert [l.strip() for l in run('transfer',h,k,'pair',m+1,n+1)]==[l.strip() for l in ref['pair']]
   z=[l for l in run('zero2',path(key)) if not l.startswith(('states','SEVENROOT'))]
   assert z==ref['zero']
   if key in DO:assert run('language',path(key),DO[key])==M['language'][key]
   print(key,'independently verified open and cyclic certificates',flush=True)
  for key,B,n,st,ext in M['defect']:
   assert run('defect',path(key),B,n)==[f'DEFECT {n} cap {B} min-or-sentinel {B+1} start {st} extensions {ext}']
def info(key):
 ref=M['states'][key];_,_,p,s,S=map(int,ref['row'][-1].split()[1:]);return p,s
def closedzero(key,n):
 if key=='6-3':return n not in {3,4,7,8,9,13,14,19}
 if key=='9-2':return n not in {3,4,7,8}
 return n%PER[key]==0
def compare_zero():
 for key,ref in M['states'].items():
  F=[]
  for l in ref['zero']:
   b=l.split()
   if b[0]=='CRITICAL' and b[6]=='simple':F.append((0,int(b[3]),{0}))
   if b[0]=='LANGUAGE':
    assert b[3]=='p' and b[5]=='accepted'
    start,n,p=map(int,(b[1],b[2],b[4]));assert n-start==p
    A=set(map(int,b[6:]))
    F.append((start,p,A))
  multi=math.lcm(PER[key],*(p for _,p,_ in F));check=max([40,*[a for a,_,_ in F]])+multi
  for n in range(3,check+1):
   test=any((a+(n-a)%p if n>=a else n) in A for a,p,A in F)
   assert test==closedzero(key,n),(key,n,test)
def word(h,k,N,digits):
 x=[]
 for v in digits:
  a=[]
  for j in range(h):v,z=divmod(v,k+1);a.append(z)
  assert v==0;x.append(a)
 assert len(x)==N and N>=3
 for i in range(N):
  for j in range(h):
   w=x[i][j]+x[i-1][j]+x[(i+1)%N][j]+(x[i][j-1] if j else 0)+(x[i][j+1] if j+1<h else 0)
   assert w>=k
 return sum(map(sum,x)),(tuple(x[-1]),tuple(max(0,k-x[-2][j]-x[-1][j]-(x[-1][j-1] if j else 0)-(x[-1][j+1] if j+1<h else 0)) for j in range(h)))
def formula(key,n):
 p,s=info(key);c=(s*n+p-1)//p
 if key=='4-3':return c
 if key=='4-4':return c+(n==4)
 if key=='5-3':return c+(n%6!=0 and n not in {4,5,10})
 if key=='6-2':return c+(n in {4,12})
 if key in ['6-3','9-2']:return c+(not closedzero(key,n))
 if key=='7-2':return c+(n%11 in {6,8,9,10} and n!=6)
 if key=='8-2':return c+((n%26 in L8 and n not in less8) or n in more8)
 raise ValueError(key)
def patterns():
 L=defaultdict(list)
 for key,D in M['language'].items():
  for l in D:
   if not l.startswith('PATTERN '):continue
   e,start,p,*lengths=map(int,l.split()[1:]);L[key].append((e,start,p,set(lengths)))
 return L
def allowed(L,key,d,n):
 if d==0:return closedzero(key,n)
 return any(e==d and (a+(n-a)%p if n>=a else n) in A for e,a,p,A in L[key])
def allcerts():
 compare_zero();L=patterns();X=defaultdict(list);S=defaultdict(dict)
 for key,rr in L.items():assert all(start<=250 and PER[key]%p==0 for e,start,p,A in rr)
 for l in M['literal']:
  h,k,n,Y=l['h'],l['k'],l['n'],l['rows'];key=f'{h}-{k}';base=k+1
  assert len(Y)==h and all(len(a)==n for a in Y)
  assert all(0<=v<=k for row in Y for v in row)
  a=[sum(Y[j][i]*base**j for j in range(h)) for i in range(n)]
  w,_=word(h,k,n,a); S[key][n]=min(w,S[key].get(n,10**9))
 for col in M['anchored']:
  key,z,rs=col['key'],col['L'],col['rows'];p,s=info(key);h,k=map(int,key.split('-'))
  assert s*z%p==0
  b0=next((x for x in rs if x[0]==z),None);assert b0 and b0[1]==s*z//p
  w,tag=word(h,k,z,b0[2]);assert w==b0[1]
  for n,v,d in rs:
   o,t=word(h,k,n,d);assert o==v and tag==t
   X[key].append((n,v,z,s*z//p))
 loops=0
 for key in M['states']:
  p,s=info(key)
  for n in range(3,301):
   w=formula(key,n);lo=(s*n+p-1)//p
   if key in ('4-4','6-2'):lo+=((key,n) in {('4-4',4),('6-2',4),('6-2',12)})
   elif key in ('6-3','9-2'):lo+=not closedzero(key,n)
   elif key in DO:
    c=lo;d=p*c-s*n
    while d<=DO[key] and not allowed(L,key,d,n):c+=1;d+=p
    lo=c
   assert w==lo,(key,n,w,lo)
   d=p*w-s*n
   exact=(d==0 and closedzero(key,n)) or (0<d<=DO.get(key,0) and allowed(L,key,d,n))
   w2=min([S[key].get(n,10**9)]+[v+(n-a)//z*pump for a,v,z,pump in X[key] if n>=a and (n-a)%z==0]+([w] if exact else []))
   assert w==w2,(key,n,w,w2)
   loops+=1
  for n in range(250,300):assert formula(key,n+PER[key])==formula(key,n)+s*PER[key]//p
  print(key,'all cylinder lower/upper arithmetic and witnesses checked',flush=True)
 print('total checked widths:',loops,flush=True)
if __name__=='__main__':
 allcerts()
 if '--full' in sys.argv:fulltest()
