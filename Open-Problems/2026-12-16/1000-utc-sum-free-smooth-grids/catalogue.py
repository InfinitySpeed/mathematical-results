import re, json, math, sys, hashlib
from pathlib import Path
from collections import Counter,defaultdict
L=Path(__file__).parent
files=[
 ("solutions_2_3_5_7_11_13_17_19_23_29_31.txt",44641),
 ("solutions_2_3_5_17_257_65537.txt",65),
 ("solutions_2_3_7_31_127_8191_131071.txt",45),
 ("solutions_uptoRadical_10000000.txt",432408)]
def read(name,n):
 data=(L/name).read_bytes()
 rows=[tuple(map(int,m.groups())) for m in re.finditer(rb'^(\d+): (\d+) \+ (\d+) = (\d+) ',data,re.M)]
 assert len(rows)==n and len(set(rows))==n,(name,len(rows),n)
 assert all(a+b==c and 0<a<=b<c and math.gcd(a,b)==1 for rad,a,b,c in rows)
 print(name,len(rows),hashlib.sha256(data).hexdigest())
 return rows
def strip(x,p):
 n=0
 while x%p==0:x//=p;n+=1
 return x,n
def exp(x,P):
 C=[]
 for p in P:x,n=strip(x,p);C.append(n)
 assert x==1
 return C
def qrules(rows,q,weights):
 out=[]
 for row in rows:
  rem=[strip(x,q) for x in row[1:]]
  cols=[sum(k*b for k,b in zip(exp(x,list(weights)),weights.values()))%2 for x,e in rem]
  loc=[i for i,(x,e) in enumerate(rem) if e]
  assert len(loc)<=1
  if not loc:
   if len(set(cols))==1:return None
  else:
   i=loc[0];aa=[c for j,c in enumerate(cols) if j!=i]
   if aa[0]==aa[1]:out.append((rem[i][1],1^aa[0]^cols[i],tuple(row[1:])))
 return out
def admiss(rule):
 if rule is None:return [],0
 if not rule:return [0,1],0
 d=math.gcd(*(a for a,b,w in rule))
 return [B for B in (0,1) if all((e//d)*B%2==b for e,b,w in rule)],d
def brute_chars(rows,P):
 Z=[[sum((a%2)<<i for i,a in enumerate(exp(x,P))) for x in r[1:]] for r in rows]
 def good(k):
  return all(((a&k).bit_count()%2!=(b&k).bit_count()%2) or ((a&k).bit_count()%2!=(c&k).bit_count()%2) for a,b,c in Z)
 return [tuple(p for i,p in enumerate(P) if k>>i&1) for k in range(3,1<<len(P),4) if good(k)]
base,fer,mer,rad=(read(*x) for x in files)
P=[2,3,5,7,11,13,17,19,23,29,31]
def filterP(rows,ps):
 M=math.prod(ps);return [r for r in rows if M%r[0]==0]
for p in P[2:]:
 X=filterP(base,[2,3,p])
 print("single-small",p,len(X),qrules(X,p,{2:1,3:1}))
P1=[2,3,17,257,65537]
P2=[2,3,7,31,127,8191,131071]
for F,PP in [(fer,P1),(mer,P2)]:
 X=filterP(F,PP);print("special",PP,len(X),brute_chars(X,PP))
allC=[];obstructions=[];solution=Counter()
for i in range(1<<9):
 PP=[2,3]+[p for j,p in enumerate(P[2:]) if i>>j&1]
 X=filterP(base,PP);ins=brute_chars(X,PP)
 if 5 in PP:
  assert not ins
  continue
 W={2:1,3:1}
 for p in PP[2:]:
  z={b for a,b,w in qrules(filterP(X,[2,3,p]),p,{2:1,3:1}) if a==1}
  if z: assert len(z)==1;W[p]=z.pop()
 U=[p for p in PP if p not in W];assert len(U)<=1
 if U:
  qs=qrules(X,U[0],W);B,g=admiss(qs);possible=bool(B)
  if possible:
   assert ins or g>1
   assert not (ins and g>1 and 0 not in B)
 else:
  possible=all(len({sum(t*b for t,b in zip(exp(x,list(W)),W.values()))%2 for x in r[1:]})>1 for r in X)
 assert possible==bool(ins),(PP,possible,ins)
 if possible:allC.append(PP);solution[len(PP)]+=1
 else:
  # For recheck generate a primitive, forced conflict if one exists.
  Lx=filterP(X,list(W))
  r=next((r for r in Lx if len({sum(t*b for t,b in zip(exp(x,list(W)),W.values()))%2 for x in r[1:]})==1),None)
  if r:obstructions.append((tuple(PP),r[1:]))
mx=[x for x in allC if not any(set(x)<set(y) for y in allC)]
print("classification",len(allC),dict(solution),"maximal",mx,"largest",max(map(len,allC)),"negative_witnesses_without5",len(obstructions))
QMAX=10**7//6
s=bytearray(b'\x01')*(QMAX+1);s[:2]=b'\x00\x00'
for p in range(2,math.isqrt(QMAX)+1):
 if s[p]:s[p*p::p]=b'\x00'*(((QMAX-p*p)//p)+1)
by=defaultdict(list);baseline=[]
for r in rad:
 f,_=strip(r[0],2);f,_=strip(f,3)
 if f==1:baseline.append(r)
 elif f<=QMAX and s[f] and f>3:by[f].append(r)
assert len(baseline)==4
B=Counter();bad=[];nonlin=[];nonstep=[]
for p in range(5,QMAX+1):
 if not s[p]:continue
 rr=qrules(by[p],p,{2:1,3:1})
 vals,g=admiss(rr)
 if not vals:
  bad.append((p,rr));B['bad']+=1
 elif not rr:B['free']+=1
 elif g==1:B['rigid']+=1
 else:B['higher']+=1;nonstep.append((p,g,vals,rr))
 if vals and g>1 and 0 not in vals:nonlin.append(p)
print("large single-extra",QMAX,dict(B),"catalogue-touch",len(by),"bad",bad,"higher",nonstep,"nonmultiplicative",nonlin)

