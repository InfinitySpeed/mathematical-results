"""Exact indexed integer rows for the strengthened joint-direction model."""
from pathlib import Path
import itertools,json
from runpy import run_path
P=Path(__file__).resolve().parent
OLD=run_path(str(P/'replay-line-budgets.py'))
rows=OLD['rows']
D=OLD['D']
G=OLD['G']
H=OLD['H']
LT=OLD['L']
last=OLD['last']
MT=[(d,i,j,i+2*j)for d in (0,)+D for i in range(d+1) for j in range(d+1-i)]
K=sorted({u for g in G for u in g[:2] if 6 in u})
def gen(b,c,k,R,n2,tri=True):
 V,_=last(b,c,k); SU,ev=rows(b,c,k)
 A=[{j:x for j,x in enumerate(a) if x} for a,r in SU];B=[r for a,r in SU]
 n=len(SU[0][0]); nz=99+n2-3*R; nvar=n+len(MT)
 y={}
 U=[];TU=[];rhs=[];aa=[];bb=[];cc=[]
 def w(key,r=0,eq=True):
  if key not in y:
   y[key]=(eq,len(rhs) if eq else len(TU))
   (rhs if eq else TU).append(r)
  return y[key]
 def e(rc,j,t):
  eq,i=rc
  if t: (aa if eq else bb).append((i,j,t))
 def tol(a):return sum(a)//1
 for j,p in enumerate(V):
  e(w(('r',),3*R),j,p[8]);e(w(('n2',),n2),j,p[8]==2)
  for d in (0,)+D:e(w(('deg',d)),j,p[2+d])
 # Optional threshold cut at r0/r1/r2 (red roots have additive, deliberately relaxed budget).
 for t in range(1,9):
  key=w(('point',t),nz*min(7,(14+n2)//t),False)
  for im,(deg,i,j,h) in enumerate(MT):
   if deg!=6 and h>=t:e(key,n+im,3)
   elif deg==6:e(key,n+im,-3*min(6,(12+n2-h)//t))
 for tau in range(9):
  key=w(('surplus',tau),nz*max(0,14+n2-tau),False)
  for im,(deg,i,j,h) in enumerate(MT):
   if deg!=6 and h>tau:e(key,n+im,3*(h-tau))
   elif deg==6:e(key,n+im,-3*max(0,12+n2-h-tau))
 # Quadratic line scores collapse to linear after line typing.
 diff=n2-nz; ssq=n2+nz; base=1386+28*diff
 lo=base-4*ssq+(2*diff*diff+10)//11
 hi=base+3*ssq+diff*diff//9
 for j,(d,i,t,h) in enumerate(MT):
  v=n+j; e(w(('deg',d)),v,-3)
  if d==6:e(w(('redmt',i,t)),v,-1)
  elif d:
   for q,count in ((1,i),(2,t)):e(w(('other',d,h,q)),v,-count)
  for q,count in ((1,i),(2,t)):e(w(('mt',d,q)),v,-count)
  coeff=h*(h-13*(d==6))
  e(w(('exactquad',),6*(R*(R+7)+6*n2)),v,coeff)
  e(w(('quadmax',),6*(R*(R+7)+6*n2-lo),False),v,coeff)
  e(w(('quadmin',),6*(hi-R*(R+7)-6*n2),False),v,-coeff)
 # A line sees its parallel red neighbors AND its perpendicular red axes in
 # the same grids. These two previous marginals cannot be chosen separately.
 for z,(d,r,g) in enumerate(LT):
  e(w(('lt',d,r,g)),n-len(LT)+z,-1)
 qr=[(d,r,g) for d,r,g in LT]
 mi={(d,i,j):n+t for t,(d,i,j,h) in enumerate(MT)}
 for j,(d,i,t,h) in enumerate(MT):
  e(w(('jtmt',d,i,t)),n+j,-1)
 for ig,(x,z,rx,rz,*_) in enumerate(G):
  ty=tuple(sorted((rx,rz)))
  if nz<=5 and ty in ((1,1),(1,2)):e(w(('Z-mixed-packing',),nz,False),len(V)+ig,4 if ty==(1,1) else 2)
  if nz<8 and ty==(1,1):e(w(('Z-type11',),nz//4,False),len(V)+ig,1)
  if k==0 and ty==(1,2):
   e(w(('type12-standard',),nz+5*(b-99+n2),False),len(V)+ig,10)
  if k==0 and ty==(1,3):
   e(w(('type12-standard',),nz+5*(b-99+n2),False),len(V)+ig,15)

  ab=rx*rz
  e(w(('red-two-edges',),0,not c),len(V)+ig,ab*(ab-1)//2)
  if nz<=5 and (u:=tuple(sorted((rx,rz)))) in ((1,1),(1,2)):
   e(w(('zero-edges',),0,False),len(V)+ig,4 if u==(1,1) else 1)

  for d in D:
   for m,pr,count in ((rx-(d==6),rz,x.count(d)),(rz-(d==6),rx,z.count(d))):
    if count:e(w(('jtgrid',d,m,pr)),len(V)+ig,-count)
 for d,r,g in qr:
  pos=3-r.count(0)
  rr=r.count(2)
  dest=w(('lt',d,r,g))
  poss=sorted(set(itertools.permutations(g)))
  for ms in itertools.combinations_with_replacement(range(3),d):
   seen=set()
   for gp in poss:
    pg=tuple(sorted(zip(ms,gp)))
    if pg in seen:continue
    seen.add(pg)
    if any((m+(d==6)>=2 and pr>=2) or (d!=6 and m>0 and pr>0 and (pr!=pos or pr>=2 and rr)) for m,pr in pg):continue
    v=nvar;nvar+=1
    e(dest,v,1)
    e(w(('exactquad',),6*(R*(R+7)+6*n2)),v,6*(sum(r)**2-sum(q*q for q in r)))
    e(w(('red-two-edges',),0,not c),v,-r.count(2)*(r.count(2)-1)//2)
    if nz<=5:e(w(('zero-edges',),0,False),v,-r.count(0)*(r.count(0)-1)//2)
    if c==0 and n2==2 and nz==2:
     e(w(('type12-special-zero','zero'),1),v,r.count(0)*(r.count(0)-1)//2)
     e(w(('type12-special-zero','cross'),0),v,r.count(0)*r.count(2))

    co=__import__('collections').Counter(pg)
    e(w(('jtmt',d,ms.count(1),ms.count(2))),v,1)
    if d==6:e(w(('jtr',ms.count(1),ms.count(2),r.count(2))),v,1)
    for (m,pr),q in co.items():e(w(('jtgrid',d,m,pr)),v,q)
    h=sum(ms)
    for a,var in ((0,nz),(1,99-nz-n2),(2,n2)):
     gct=r.count(a)
     if not gct:continue
     value=h+4-sum(r)+a
     e(w(('adjscore',a),(28-2*a)*var),v,gct*value)
     if a==2:continue
     for threshold in range(1,17):
      if d!=6:
       e(w(('adjT',a,threshold), var*min(7,28//threshold) if a==0 else 0,False),v,gct*(value>=threshold))
       e(w(('adjE',a,threshold), var*max(0,28-threshold) if a==0 else 0,False),v,gct*max(0,value-threshold))
      else:
       e(w(('adjT',a,threshold),0,False),v,-gct*min(6,(26-value)//threshold))
       e(w(('adjE',a,threshold),0,False),v,-gct*max(0,26-value-threshold))
 S={}
 act={}
 for mode in ('triple','degree'):
  for KK in range(24):
   for j in (0,) if mode=='triple' else range(1,11):
    v=nvar;nvar+=1;act[mode,KK,j]=v
    e(w(('active-cap',mode,KK,j),1,False),v,1)
    if mode=='triple':
     e(w(('active-use',mode,KK,j),0,False),v,-R*2)
     e(w(('active-supply',mode,KK,j),0,False),v,KK+1)
    else:
     e(w(('active-use',mode,KK,j),0,False),v,-R)
     e(w(('active-supply',mode,KK,j),0,False),v,j+1)

 for d,i,t,h in MT:
  if d!=6 or h>10:continue
  for s in range(min(n2,3)+1):
   low=max(0,R-37+2*s+2*h-n2);high=min(20,23-h,R-1-s-h,R-37+s+2*h+nz)
   for a in range(low,high+1):
    if a+h==23 and h!=9:continue
    kkey=h+a
    if tri and t and 2*t+1>kkey+1:continue
    if tri and t and 2*(t+2)>kkey+4:continue
    S.setdefault((h,a),set()).add((i,t,s))
    v=nvar;nvar+=1
    e(w(('redmt',i,t)),v,1)
    e(w(('jtr',i,t,s)),v,-1)
    e(w(('active-supply','triple',kkey,0),0,False),v,-1)
    for j in range(1,11):
     e(w(('active-supply','degree',kkey,j),0,False),v,-1)
     if h>=j:e(w(('active-use','degree',kkey,j),0,False),v,1)
    e(w(('i',),2*n2),v,s)
    for count,q in ((6-i-t,0),(i,1),(t,2)):
     if count:e(w(('red',h,a,q,t if q==2 and tri else -1)),v,-count)
 for j,(x,z,rx,rz,*_) in enumerate(G):
  for q in (x,z):
   if 6 in q:e(w(('grid',q)),len(V)+j,-1)
  for d in D:
   for q in (1,2):
    val=x.count(d)*(rx-(d==6)==q)+z.count(d)*(rz-(d==6)==q)
    e(w(('mt',d,q)),len(V)+j,val)
 for q in K:
  m=q.count(6)
  rs=w(('grid',q))
  rr=[j for j in range(3) if q[j]==6]
  for ds in itertools.product(*[range(0,11) if d==6 else range(m,2*(d-1)+m+1) for d in q]):
   if any(q[j]==q[j+1] and ds[j]>ds[j+1] for j in (0,1)):continue
   ws=[h-int(d==6) for d,h in zip(q,ds)]; total=sum(ws)
   av=[total-z-2 for z in ws]
   choices=[]
   for j in rr:
    F=S.get((ds[j],av[j]),())
    ts=sorted({t if m==3 and tri else -1 for i,t,s in F if (i if m==2 else t if m==3 else 6-i-t)>0})
    choices.append(ts)
   for ttt in itertools.product(*choices):
    if tri and m==3 and 2*sum(ttt)>total+3:continue # K = total-1 for every red in a red triple
    v=nvar;nvar+=1;e(rs,v,1)
    if m==3:e(w(('active-use','triple',total-1,0),0,False),v,1)
    ts=iter(ttt)
    for j,d in enumerate(q):
     if d==6:e(w(('red',ds[j],av[j],m-1,next(ts))),v,1)
     else:e(w(('other',d,ds[j],m)),v,1)
 def sparse(entries,count):
  rr=[{} for _ in range(count)]
  for i,j,x in entries:rr[i][j]=rr[i].get(j,0)+x
  return rr
 return nvar,A+sparse(bb,len(TU)),B+TU,sparse(aa,len(rhs)),rhs

def system(*case):
 n,A,B,M,N=gen(*case)
 return n,A+M+[{j:-x for j,x in d.items()} for d in M],B+N+[-x for x in N]
