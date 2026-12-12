Exact strengthened witness for #68. Local-code map is injective with 38 basis dimensions in 39 relay rows, and neither protected row unit lies in its image (verified by GF(2) elimination). Projecting away both forces a vector with both rows odd. Correcting both still yields simple minimum-degree-three suppression on 19 vertices. C4-free input, witness not a counterexample to EG. This separates from MathLab's dimension-at-least-B and ≤1 defect criteria on this input. No global numeric advance.

=== FILE protected_exact_two.py ===
from itertools import combinations,product
from collections import Counter
import json,random,math
from pathlib import Path
rng=random.Random(53334)
def edges(E):return {tuple(sorted(e)) for e in E}
def cycle_lengths(n,E):
 A=[[]for _ in range(n)]
 for u,v in E:A[u].append(v);A[v].append(u)
 seen=set()
 for s in range(n):
  def go(a,L,B):
   for j in A[a]:
    if j==s and L>=3:seen.add(L)
    if j>s and not (B>>j&1):go(j,L+1,B|1<<j)
  go(s,1,1<<s)
 return seen
def dy(s):return s>=4 and s&(s-1)==0
def lift(n,E,S):
 return edges((2*u+i,2*v+(i^(int((u,v)in S)))) for u,v in E for i in [0,1])
# 62 and 66: exact relay correspondence on Fano plane incidence.
lines=[tuple(sorted({i,(i+1)%7,(i+3)%7})) for i in range(7)]
E=edges((a,7+i) for i,R in enumerate(lines) for a in R)
label={(u,v):i for i,R in enumerate(lines) for u,v in combinations(R,2)}
assert len(label)==21
rain=[]
for a,b,c,d in product(range(7),repeat=4):
 if len({a,b,c,d})<4 or a!=min(a,b,c,d) or b>d:continue
 T=[label[tuple(sorted(e))]for e in [(a,b),(b,c),(c,d),(d,a)]]
 if len(set(T))==4:
  Q=[z for x,r in zip((a,b,c,d),T) for z in (x,7+r)]
  assert all(tuple(sorted(e)) in E for e in zip(Q,Q[1:]+Q[:1])) and len(set(Q))==8
  rain.append(Q)
assert len(rain)>0 and 8 in cycle_lengths(14,E)
bad=(0,1,3,2)
assert len({label[tuple(sorted(e))]for e in zip(bad,bad[1:]+bad[:1])})<4 # 67
# 63: exact two-seam cross lengths. H is Petersen minus a selected edge.
H=edges([(i,(i+1)%5)for i in range(5)]+[(5+i,5+(i+2)%5)for i in range(5)]+[(i,i+5)for i in range(5)])-{(0,5)}
A=[[]for _ in range(10)]
for u,v in H:A[u].append(v);A[v].append(u)
def paths(v,used,d):
 if v==5:yield d;return
 for w in A[v]:
  if w not in used:yield from paths(w,used|{w},d+1)
L=set(paths(0,{0},0))
H2=H|{(u+10,v+10)for u,v in H}|{(0,10),(5,15)}
assert cycle_lengths(20,H2)==cycle_lengths(10,H)|{2+a+b for a in L for b in L}
# 64, 65 and 68: optimal binary local d3 dimension and protected rows.
for d in range(3,41):
 r=d.bit_length()
 assert 2**(r-1)<d+1<=2**r
 assert len(set(range(1,d+1)))==d # nonzero distinct parity check columns
Adeg=[6]+[4]*6+[3]*29;n=len(Adeg);B=sum(Adeg)//3
blocks=None
for _ in range(6000):
 Q=[(1,2,3),(4,5,6)];r=Adeg[:]
 for i in range(1,7):r[i]-=1
 used={p for a in Q for p in combinations(a,2)}
 while len(Q)<B:
  found=None
  for it in range(480):
   left=[i for i in range(n)if r[i]]
   if len(left)<3:break
   # Randomized priority to satisfy remaining demands without duplicate pairs.
   a=tuple(sorted(rng.choices(left,weights=[max(1,r[i]**2) for i in left],k=3)))
   if len(set(a))==3 and not (set(combinations(a,2))&used):
    found=a;break
  if found is None:break
  Q.append(found);used|=set(combinations(found,2))
  for i in found:r[i]-=1
 if len(Q)==B:
  vv=[]
  for a in range(n):
   rr=[i for i,R in enumerate(Q) if a in R]
   if a:locals0=[(1<<len(rr))-1]
   else:locals0=[k for k in range(1,1<<6) if __import__('functools').reduce(int.__xor__,(i+1 for i in range(6) if k>>i&1),0)==0]
   vv.extend(sum(1<<y for i,y in enumerate(rr) if x>>i&1) for x in locals0)
  V={}
  for x in vv:
   while x:
    b=x.bit_length()-1
    if b not in V:V[b]=x;break
    x^=V[b]
  def member(x):
   while x:
    k=x.bit_length()-1
    if k not in V:return False
    x^=V[k]
   return True
  if len(V)==B-1 and not member(1) and not member(2):blocks=Q;break
assert blocks and Counter(a for Q in blocks for a in Q)==Counter(dict(enumerate(Adeg)))
assert len({e for Q in blocks for e in combinations(Q,2)})==3*B
A=[[i for i,S in enumerate(blocks) if a in S]for a in range(n)]
def local(d,protected):
 H=list(range(1,d+1));out=[]
 for x in range(1<<d):
  if protected and x not in (0,(1<<d)-1):continue
  if not protected:
   y=0
   for i in range(d):
    if x>>i&1:y^=H[i]
   if y:continue
  out.append(x)
 return out
# Basis via incremental xor reduction across the projected row masks, keeping coefficient witness.
basis=[];meta=[]
for a,r in enumerate(A):
 V=local(len(r),1<=a<=6);known={0}
 for x in V:
  if x in known:continue
  known|={z^x for z in tuple(known)}
  meta.append((a,x));basis.append(sum(1<<b for i,b in enumerate(r)if x>>i&1))
assert len(basis)==B-1
G={};dep=None
for i,y in enumerate(basis):
 y&=~3;x=1<<i
 while y:
  j=y.bit_length()-1
  if j not in G:G[j]=(y,x);break
  v,w=G[j];y^=v;x^=w
 if y==0:dep=x;break
assert dep
S=[0]*n
for i,(a,x)in enumerate(meta):
 if dep>>i&1:S[a]^=x
I=[[]for _ in range(B)]
for a,x in enumerate(S):
 for j,b in enumerate(A[a]):
  if x>>j&1:I[b].append(a)
 assert x==0 or x.bit_count()>=3+int(1<=a<=6)
odd=[i for i,T in enumerate(I)if len(T)%2];assert set(odd)=={0,1}
for j in odd:I[j].pop()
F=edges(tuple(T)for T in I if len(T)==2)
assert all(x==0 or sum(a in e for e in F)>=3 for a,x in enumerate(S))
assert len(F)==sum(len(T)==2 for T in I)
# 65: transpose rank equality is formal. Exact rank-control over all 3×3 matrices.
def rank(rows,d):
 T={}
 for x in rows:
  while x:
   k=x.bit_length()-1
   if k not in T:T[k]=x;break
   x^=T[k]
 return len(T)
for rows in product(range(8),repeat=3):
 tr=[sum(((rows[j]>>i)&1)<<j for j in range(3))for i in range(3)]
 assert rank(rows,3)==rank(tr,3)
# 69: bipartite double-cover descent fails absent δ>=3; 3 and 5 cactus.
C=edges([(0,1),(1,2),(2,0),(0,3),(3,4),(4,5),(5,6),(6,0)])
assert cycle_lengths(7,C)=={3,5}
D=lift(7,C,C)
assert 8 in cycle_lengths(14,D)
# 70: exhaustive one-step parity on cycle graphs length 4,8.
for n0 in (4,8):
 C0=edges((i,(i+1)%n0)for i in range(n0));ee=sorted(C0)
 for s in range(1<<n0):
  V={e for j,e in enumerate(ee)if s>>j&1}
  assert cycle_lengths(2*n0,lift(n0,C0,V))=={n0*(1+(s.bit_count()%2))}
out={'fano_rainbow_four_cycles':len(rain),'fano_forced_repeated_relay':bad,'seam_path_lengths':sorted(L),'seam_new_lengths':sorted({2+a+b for a in L for b in L}),'protected_left_degrees':Adeg,'protected_blocks':blocks,'protected_odd_rows':odd,'suppression_order':sum(bool(x)for x in S),'B':B,'D':len(basis),'base_cactus_cycles':sorted(cycle_lengths(7,C)),'cover_cactus_cycles':sorted(cycle_lengths(14,D)),'cycle_lift_signatures':272}
# D is used above for cover graph; use integer displayed in output from basis.
Path('protected_exact_two.json').write_text(json.dumps(out,indent=2));print(json.dumps({k:v for k,v in out.items()if k!='protected_blocks'}))

=== FILE protected_exact_two.json ===
{
  "fano_rainbow_four_cycles": 21,
  "fano_forced_repeated_relay": [
    0,
    1,
    3,
    2
  ],
  "seam_path_lengths": [
    4,
    5,
    7,
    8
  ],
  "seam_new_lengths": [
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18
  ],
  "protected_left_degrees": [
    6,
    4,
    4,
    4,
    4,
    4,
    4,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3,
    3
  ],
  "protected_blocks": [
    [
      1,
      2,
      3
    ],
    [
      4,
      5,
      6
    ],
    [
      6,
      7,
      18
    ],
    [
      13,
      17,
      24
    ],
    [
      20,
      23,
      35
    ],
    [
      3,
      4,
      24
    ],
    [
      1,
      12,
      21
    ],
    [
      13,
      15,
      33
    ],
    [
      9,
      33,
      35
    ],
    [
      0,
      13,
      27
    ],
    [
      20,
      22,
      34
    ],
    [
      0,
      1,
      8
    ],
    [
      7,
      10,
      31
    ],
    [
      2,
      16,
      26
    ],
    [
      9,
      18,
      23
    ],
    [
      5,
      21,
      30
    ],
    [
      1,
      11,
      17
    ],
    [
      20,
      25,
      28
    ],
    [
      3,
      6,
      16
    ],
    [
      7,
      22,
      28
    ],
    [
      0,
      14,
      15
    ],
    [
      8,
      10,
      34
    ],
    [
      5,
      19,
      27
    ],
    [
      2,
      11,
      12
    ],
    [
      2,
      4,
      29
    ],
    [
      0,
      19,
      21
    ],
    [
      0,
      23,
      31
    ],
    [
      12,
      24,
      29
    ],
    [
      25,
      27,
      33
    ],
    [
      5,
      8,
      15
    ],
    [
      19,
      30,
      32
    ],
    [
      3,
      11,
      26
    ],
    [
      14,
      16,
      30
    ],
    [
      10,
      25,
      26
    ],
    [
      14,
      18,
      28
    ],
    [
      0,
      9,
      32
    ],
    [
      4,
      17,
      35
    ],
    [
      6,
      22,
      31
    ],
    [
      29,
      32,
      34
    ]
  ],
  "protected_odd_rows": [
    0,
    1
  ],
  "suppression_order": 19,
  "B": 39,
  "D": 38,
  "base_cactus_cycles": [
    3,
    5
  ],
  "cover_cactus_cycles": [
    6,
    8,
    10
  ],
  "cycle_lift_signatures": 272
}
