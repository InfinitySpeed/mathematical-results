"""Verify bans using literal progression witnesses, not the discovery heuristic."""
import argparse, sys
p=argparse.ArgumentParser()
p.add_argument('witness',nargs='?')
a=p.parse_args()
P=617
s=[int(x%P!=0 and pow(x%P,308,P)==616) for x in range(3703)]
s[-1]=1
if a.witness:assert [int(c) for c in open(a.witness).read() if c in '01']==s
bits=sum(1<<i for i,x in enumerate(s) if x)
full=(1<<len(s))-1
for d in range(1,(len(s)-1)//6+1):
 for v in (bits,full^bits):
  assert not (v & (v>>d) & (v>>(2*d)) & (v>>(3*d)) & (v>>(4*d)) & (v>>(5*d)) & (v>>(6*d)))
print('public witness verified; progressions',sum(len(s)-6*d for d in range(1,618)))
seen=set()
stage='case'
def ap(a,d):
 assert a>=0 and d>0 and a+6*d<len(t)
 return set(range(a,a+7*d,d))
for line in sys.stdin:
 v=line.split()
 if not v:continue
 cmd,*w=v
 V=list(map(int,w))
 if cmd=='case':
  assert stage=='case'
  side,bit,R=V;assert side in (0,1) and bit in (0,1) and R>0 and (side,bit) not in seen
  seen.add((side,bit));t=([bit]+s) if side==0 else (s+[bit])
  endpoint=0 if side==0 else len(t)-1
  allowed=set(range(len(t)))-{endpoint}
  stage='between'; counts=[]; proofs=0
 elif cmd=='round':
  assert stage=='between';stage='round';rem=set()
 elif cmd=='ban':
  assert stage=='round'
  x,*z=V
  assert x in allowed and x not in rem and z and len(z)%2==0
  supports=[]
  for a,d in zip(z[::2],z[1::2]):
   e=ap(a,d);assert x in e and all(t[y]!=t[x] for y in e-{x})
   supports.append((e-{x})&allowed)
  if all(supports):
   assert len(supports)>=R and len(set.union(*supports))==sum(map(len,supports))
  else:assert len(supports)==1
  rem.add(x);proofs+=len(supports)
 elif cmd=='endround':
  assert stage=='round';stage='between'
  allowed.difference_update(rem);counts.append(len(rem))
 elif cmd=='blocked':
  assert stage=='between';stage='case'
  e=ap(*V);assert not e&allowed and len({t[x] for x in e})==1
  print(f'side={side} bit={bit} cap={R} rounds={counts} remaining={len(allowed)} arithmetic_witnesses={proofs} blocked={tuple(V)}')
 elif cmd=='unknown':
  assert stage=='between';stage='case'
  print(f'side={side} bit={bit} cap={R} UNKNOWN after rounds={counts}')
 else:raise AssertionError(cmd)
assert stage=='case' and len(seen)==4
