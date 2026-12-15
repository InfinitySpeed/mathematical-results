import json
from minima import st,INF
from fractions import Fraction as Q
D=4
def classify(h,d):
 if d<=D: return ('lo',d)
 if h-d<=D:return ('hi',h-d)
 return ('mid',d%2)
def typ(h,x):
 d=min(x,2*h+1-x)
 return (0 if x==0 else (1 if x<=h else -1),h%2,*classify(h,d))
def rows():
 data={}
 for h in range(12,27):
  A=2**(h-1); inv=A%3
  P,F=st(2*h+1,[h-1,h+1],tables=True)
  for v in range(2*h+1):
   d=min(v,2*h+1-v);s=typ(h,v)
   for z,tab in enumerate([P,F]):
    for m in range(4):
     for i in range(4):
      value=tab[v][m][(1+((i-1)*inv)%3) if i else 0]
      if value>5*A-3:value=5*A-3
      data.setdefault((s,z,m,i),[]).append((A,2**d,value))
 return data
def solve(z):
 # pick slopes for A using h extension at a fixed d, or B proportional to A at boundary
 A,B,v=z[0]; d={}
 for a,b,w in z:
  if b in d and d[b][0]!=a:
   a0,w0=d[b];m=Q(w-w0,a-a0);break
  d[b]=(a,w)
 else:
  if all(a*B==b*A for a,b,w in z):
   for a,b,w in z:
    if a!=A:
     m=Q(w-v,a-A); c=v-m*A
     return (m,0,c) if all(m*i+c==k for i,j,k in z) else None
  for a,b,w in z:
   if b!=B:return None
  return (0,0,v)
 D={b:w-m*a for a,b,w in z}
 if len(D)==1:n=0
 else:
  b1,b2=list(D)[:2];n=Q(D[b1]-D[b2],b1-b2)
 c=D[B]-n*B
 if all(m*a+n*b+c==w for a,b,w in z):return (m,n,c)
 return None
data=rows();bad=[];out=[]
for k,v in sorted(data.items()):
 a=solve(v)
 if a is None:bad.append((k,v[:7]))
 else:out.append([k,list(map(str,a))])
print('patterns',len(data),'bad',len(bad));print(*bad[:25],sep='\n');open('fits.json','w').write(json.dumps(out))
