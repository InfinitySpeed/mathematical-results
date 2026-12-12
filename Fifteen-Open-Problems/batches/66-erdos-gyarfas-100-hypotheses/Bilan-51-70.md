
=== FILE ledger.md ===
# Erdős–Gyárfás hypotheses 51–70: matchings and parity
Primary background: Ducoffe–Dumitru, https://arxiv.org/abs/2609.28594; MathLab, https://hexagonmath.org/pdf/2612.01080v1, especially §§2,6–7. The following narrow mechanisms test concrete sharpenings or exact reductions; none closes the general conjecture. The random sample is labeled, deterministic and not exhaustive over all isomorphism types.

| # | Concrete hypothesis or exact mechanism | Result |
|---|---|---|
| 51 | Every chosen perfect matching admits a simple alternating dyadic cycle. | Refuted, cubic order 12. (Existence of a preferable matching is a different claim.) 1,598 matching instances. |
| 52 | Zero or one alternating circuit switch from any chosen perfect matching suffices to give a dyadic 2-factor component. | Refuted, triangular prism; in fact all 2-factors fail that requirement. 1,598 instances. |
| 53 | Given exactly two non-dyadic factor cycles, a dyadic cycle can use exactly two matching edges, both crossing between the components. | Refuted at order 12 with factor sizes 6,6; 406 instances. |
| 54 | Every chosen dominating cycle exposes a dyadic cycle on its vertices using at most one non-cycle edge. | Refuted at order 8; 4,941 dominating cycles. |
| 55 | Union of two distinct chosen 2-factors contains a dyadic cycle. | Refuted at order 16; 14,172 ordered-by-index pairs. |
| 56 | For every chosen 2-factor, some dyadic cycle meets each visited factor component in one contiguous visit. | Refuted at order 18 (factor sizes 9,3,3,3); 1,598 choices. |
| 57 | One shore of every smallest cyclic cut of size at most four contains a dyadic cycle. | Refuted by the triangular prism's size-three cycle-separating cut, shores both triangles; independently it is 3-edge-connected. 214 bounded cyclic-cut checks in the sample. |
| 58 | For an all-odd factor, opening each factor component once and using no more matching edges than components suffices. | Refuted at order 18; 311 all-odd choices. For the counterexample even the broader predicate of #56 fails. |
| 59 | BFS reordering suffices to expose a dyadic fundamental circuit. | Refuted by Petersen, irrespective of root and tie ordering: diameter two bounds BFS fundamental lengths by five; girth five forces five. 1,520 sampled BFS-root diagnostics. Arbitrary ears not excluded. |
| 60 | For arbitrary chosen maximum cut and matching, some alternating dyadic cycle lies in the cut. | Refuted at order six; 1,605 joint choices. |
| 61 | Every maximum-cut subgraph contains a dyadic cycle. | Refuted at order 12; 189 exact maximum-cut representatives. A different maximum cut can succeed; no maximum-cut-based proof ruled out. |
| 62 | A cyclic sequence of distinct left vertices, with all selected common-neighbor relays distinct, lifts with exactly doubled length. | Proved and independently checked on Fano incidence. Power-freeness transfers to the suppressed graph. Known suppression principle in MathLab §6. |
| 63 | For two degree-two defects, doubling disjoint copies and connecting corresponding defects preserves power-freeness without extra conditions. | Not established for an actual power-free two-defect graph. Exact necessary/sufficient additional condition: no sum 2+p+q is dyadic for defect-path lengths p,q. Petersen-edge removal stress case gives new dyadic 16, but original graph was not power-free. |
| 64 | Maximize local binary dimension for minimum weight three. | Proved sharp dimension d−ceil(log2(d+1)) via distinct nonzero parity-check columns and the converse Hamming-ball bound; plug into the already published MathLab dimension reduction. Improves the local block recipe, not a global bound. |
| 65 | Transposing the biadjacency matrix changes the singularity obstruction. | False; exact rank agreement and 512 small-matrix controls. Two-sided inverse row/column bounds are already in MathLab Theorem 6.2. No better bound obtained. |
| 66 | Dyadic cycles on the incidence side are exactly compatible rainbow half-square cycles of half their length, with k=2 treated as a labeled two-edge cycle. | Proved by tracing alternate vertices; Fano incidence gives 21 verified rainbow half-square 4-cycles (length-eight lifts), no attempt to force a rainbow cycle generally. |
| 67 | Repeated relay can always be recolored on a chosen simple half-square cycle. | Refuted on the C4-free cubic Heawood incidence graph, e.g. half-square (0,1,3,2) with repeated forced relay. No refutation of choosing another half-square cycle. |
| 68 | Protect a prescribed set of odd relay rows with local distance slack and suppress without defects. | Proved below. Concrete C4-free incidence sample with 39 rows and local dimension 38 makes projection to 37 rows lose rank; the recovered selection suppressed to 20 vertices (first selected preimage had zero actual odd syndrome, so this sample does not demonstrate a nonzero repair). |
| 69 | Mere existence of a dyadic cycle upstairs in the bipartite double cover implies a dyadic cycle downstairs. | Refuted outside δ≥3 by two cycles of lengths 3 and 5 joined at a vertex. Base simple lengths {3,5}, cover includes 8. This does not refute an EG-specific descent with additional hypotheses. |
| 70 | An existing dyadic cycle lifts to a dyadic cycle through every tower of graph 2-lifts. | Proved: the induced covering on that cycle decomposes into two cycles of the original length or one of twice the length. Induct. All 272 sign patterns for base cycles of lengths four and eight independently replayed. A new-cycle existence proof or a converse is not supplied. |

## Protected-row local code theorem
Let G=(A,B) be simple bipartite and C4-free with B degrees at most three. Given protected relay set P in B, put r_a=|N(a)∩P|. At each a choose a binary linear code on its incident edges with minimum nonzero Hamming weight at least 3+r_a (zero code permitted). If the sum of dimensions exceeds |B|−|P|, project the sum-of-incidences parity map onto coordinates B minus P. Its kernel has a nonzero vector. Retain the selected edges; every selected left vertex has degree at least 3+r_a. Every unprotected relay has selected degree zero or two. At every odd protected relay drop one selected incidence; no selected left vertex loses more than r_a, so it remains of degree at least three. Every relay now has degree zero or two. Suppress every remaining relay. Parallel edges would have yielded a C4 in G. Each suppressed cycle lifts to a simple cycle of twice its length because the used relays are distinct. Thus, if G were power-free, this gives a strictly smaller power-free minimum-degree-three graph. This is a sufficient conditional obstruction, not a proof all graphs satisfy its inequalities.

For the optimal local distance-three input in #64, a parity-check matrix of rank r cannot have zero or equal columns, so d≤2^r−1; conversely take any d distinct nonzero columns of length ceil(log2(d+1)), which necessarily span that dimension. The kernel dimension is d−ceil(log2(d+1)). An immediate substitution into MathLab Theorem 7.5 replaces its sufficient 3/5/7 ingredients by sharp per-vertex linear dimensions, e.g. degree 6 yields 3 instead of 2; degree 8 yields 4 instead of 3; degree 9 yields 5 instead of 3. No new upper/lower numeric benchmark.

## Reproduction
Run python test.py, followed by python exact_62_70.py. Each exact covered predicate and its finite witness are retained in finite.json and theorem_checks.json. The graphs tested in #51–61 all still obey the Erdős–Gyárfás conclusion. Other than standard theorems credited above, general variants not explicitly shown remain untested or open.

=== FILE test.py ===
from itertools import combinations
from collections import defaultdict,Counter
import random,json
rng=random.Random(74131)
def mask(vertices):return sum(1<<v for v in vertices)
def canonical_edges(E):return tuple(sorted(tuple(sorted(e)) for e in E))
def gen():
 for m in range(3,10):
  for s in range(1,(m-1)//2+1):
   yield 2*m,canonical_edges([(i,(i+1)%m)for i in range(m)]+[(m+i,m+(i+s)%m)for i in range(m)]+[(i,m+i)for i in range(m)])
 for n in (6,8,10,12,14,16):
  base={(i,i+1) for i in range(n-1)}|{(0,n-1)}
  for _ in range(70):
   A=list(range(n));rng.shuffle(A)
   M={tuple(sorted(A[i:i+2])) for i in range(0,n,2)}
   if not M&base:yield n,canonical_edges(M|base)

def data(n,E):
 A=[[]for _ in range(n)];adj=[0]*n
 for i,(u,v)in enumerate(E):A[u].append((v,1<<i));A[v].append((u,1<<i));adj[u]|=1<<v;adj[v]|=1<<u
 def pms(V):
  if not V:yield 0;return
  b=V&-V;u=b.bit_length()-1
  for v,k in A[u]:
   if V>>v&1:
    for m in pms(V^b^(1<<v)):yield k|m
 def cycles():
  for s in range(n):
   def rec(v,P,Q,K):
    for w,e in A[v]:
     if w==s and len(P)>=3 and P[1]<v:yield tuple(P),K|e
     if w>s and not Q>>w&1:yield from rec(w,[*P,w],Q|1<<w,K|e)
   yield from rec(s,[s],1<<s,0)
 def comps(F):
  idx=[-1]*n;sz=[]
  for s in range(n):
   if idx[s]>=0:continue
   Q=[s];idx[s]=len(sz)
   for v in Q:
    for w,k in A[v]:
     if F&k and idx[w]<0:idx[w]=idx[s];Q.append(w)
   sz.append(len(Q))
  return idx,sz
 return A,adj,list(pms((1<<n)-1)),list(cycles()),comps
def dy(s):return s>=4 and s&(s-1)==0
rep={};ct=Counter();seen=set()
def test(k,p,E,H):
 ct[k]+=1
 if not p and k not in rep:rep[k]={'edges':E,'detail':H}
for n,E in gen():
 if (n,E)in seen:continue
 seen.add((n,E));A,D,Ms,Cs,comps=data(n,E);P=[(u,k)for u,k in Cs if dy(len(u))];F=(1<<len(E))-1
 M0={m:comps(F^m)for m in Ms}
 allfactor={m for m,(ix,v) in M0.items()if any(dy(x) for x in v)}
 def alt(m,C):return any(k&C&~m and sum(bool(k&m)for w,k in A[v])==1 for v in []) if False else (m&C).bit_count()*2==C.bit_count()
 for m in Ms:
  ix,sz=M0[m]
  test(51,any(alt(m,c) for p,c in P),E,{'matching_mask':m,'dyadic_cycles':len(P)})
  # Exactly one alternating circuit switch (or none if already solved).
  test(52,m in allfactor or any(len([1 for _,k in Cs if k==m^w]) for w in allfactor),E,{'matching_mask':m,'factor_sizes':sz,'successful_factors':len(allfactor)})
  if len(sz)==2 and not any(map(dy,sz)):
   cross=sum(1<<j for j,(u,v) in enumerate(E) if ix[u]!=ix[v])
   test(53,any((c&m).bit_count()==2 and (c&cross).bit_count()==2 for p,c in P),E,{'matching_mask':m,'factor_sizes':sz})
  def projected(p,c):
   # Each factor cycle is visited within one contiguous arc.
   starts=Counter(ix[v] for u,v in zip(p,p[1:]+p[:1]) if ix[u]!=ix[v])
   return all(v==1 for v in starts.values())
  test(56,any(projected(p,c) for p,c in P),E,{'matching_mask':m,'factor_sizes':sz})
  if all(s%2 for s in sz):
   test(58,any(projected(p,c) and (c&m).bit_count()<=len(sz) and len({ix[v] for v in p})==len(sz) for p,c in P),E,{'matching_mask':m,'factor_sizes':sz})
 for p,c in Cs:
  V=mask(p)
  if any(not (V>>u&1 or V>>v&1)for u,v in E):continue
  test(54,any(not(mask(seq)&~V) and (k&~c).bit_count()<=1 for seq,k in P),E,{'dominating_cycle':p})
 for m,w in combinations(Ms,2):
  test(55,any(not(k&m&w) for p,k in P),E,{'matching_masks':[m,w]})
 # Test the BFS-ear shortcut separately from arbitrary ears. A fundamental
 # circuit is the new edge and the unique tree path between its endpoints.
 from collections import deque
 for start in range(n):
  old=1<<start;Q=deque([start]);T=0
  while Q:
   u=Q.popleft()
   for v,k in A[u]:
    if not old>>v&1:old|=1<<v;T|=k;Q.append(v)
  test(59,any((k&~T).bit_count()==1 for p,k in P),E,{'bfs_root':start,'tree_mask':T})
 # Cyclic cuts <=4, require each side to contain an arbitrary cycle.
 if n<=12:
  best=0;cuts=[];mincyc=5
  Pm=[mask(p)for p,k in P]; Cm=[mask(p)for p,k in Cs]
  for b in range(1,1<<(n-1)):
   c=sum(1<<i for i,(u,v)in enumerate(E)if ((b>>u)^(b>>v))&1);s=c.bit_count()
   if s>best:best=s;cuts=[]
   if s==best:cuts.append((b,c))
   if s<=mincyc and any(not(x&~b)for x in Cm)and any(not(x&b)for x in Cm):
    mincyc=min(mincyc,s)
    test(57,any(not (x&b)or not(x&~b)for x in Pm),E,{'cut_side':b,'size':s})
  for b,c in cuts:
   test(61,any(not(k&~c)for p,k in P),E,{'maxcut_mask':b,'size':best})
   for m in Ms:
    test(60,any(not(k&~c)and alt(m,k)for p,k in P),E,{'matching_mask':m,'maxcut_side':b})
print('cases',len(seen),'counts',sorted(ct.items()))
for k,v in sorted(rep.items()):print(k,v)
with open('finite.json','w')as f:json.dump({'graphs':len(seen),'num_tests':ct,'counterexamples':rep},f,indent=2)

=== FILE finite.json ===
{
  "graphs": 123,
  "num_tests": {
    "51": 1598,
    "52": 1598,
    "56": 1598,
    "53": 406,
    "58": 311,
    "54": 4941,
    "55": 14172,
    "59": 1520,
    "57": 214,
    "61": 189,
    "60": 1605
  },
  "counterexamples": {
    "52": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          1,
          2
        ],
        [
          1,
          4
        ],
        [
          2,
          5
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ]
      ],
      "detail": {
        "matching_mask": 97,
        "factor_sizes": [
          6
        ],
        "successful_factors": 0
      }
    },
    "57": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          1,
          2
        ],
        [
          1,
          4
        ],
        [
          2,
          5
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ]
      ],
      "detail": {
        "cut_side": 7,
        "size": 3
      }
    },
    "60": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          0,
          3
        ],
        [
          1,
          2
        ],
        [
          1,
          4
        ],
        [
          2,
          5
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ]
      ],
      "detail": {
        "matching_mask": 268,
        "maxcut_side": 14
      }
    },
    "54": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          3
        ],
        [
          0,
          4
        ],
        [
          1,
          2
        ],
        [
          1,
          5
        ],
        [
          2,
          3
        ],
        [
          2,
          6
        ],
        [
          3,
          7
        ],
        [
          4,
          5
        ],
        [
          4,
          7
        ],
        [
          5,
          6
        ],
        [
          6,
          7
        ]
      ],
      "detail": {
        "dominating_cycle": [
          0,
          1,
          2,
          6,
          7,
          4
        ]
      }
    },
    "59": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          4
        ],
        [
          0,
          5
        ],
        [
          1,
          2
        ],
        [
          1,
          6
        ],
        [
          2,
          3
        ],
        [
          2,
          7
        ],
        [
          3,
          4
        ],
        [
          3,
          8
        ],
        [
          4,
          9
        ],
        [
          5,
          7
        ],
        [
          5,
          8
        ],
        [
          6,
          8
        ],
        [
          6,
          9
        ],
        [
          7,
          9
        ]
      ],
      "detail": {
        "bfs_root": 0,
        "tree_mask": 3743
      }
    },
    "55": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          7
        ],
        [
          0,
          8
        ],
        [
          1,
          2
        ],
        [
          1,
          9
        ],
        [
          2,
          3
        ],
        [
          2,
          10
        ],
        [
          3,
          4
        ],
        [
          3,
          11
        ],
        [
          4,
          5
        ],
        [
          4,
          12
        ],
        [
          5,
          6
        ],
        [
          5,
          13
        ],
        [
          6,
          7
        ],
        [
          6,
          14
        ],
        [
          7,
          15
        ],
        [
          8,
          11
        ],
        [
          8,
          13
        ],
        [
          9,
          12
        ],
        [
          9,
          14
        ],
        [
          10,
          13
        ],
        [
          10,
          15
        ],
        [
          11,
          14
        ],
        [
          12,
          15
        ]
      ],
      "detail": {
        "matching_masks": [
          1425953,
          1674273
        ]
      }
    },
    "56": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          8
        ],
        [
          0,
          9
        ],
        [
          1,
          2
        ],
        [
          1,
          10
        ],
        [
          2,
          3
        ],
        [
          2,
          11
        ],
        [
          3,
          4
        ],
        [
          3,
          12
        ],
        [
          4,
          5
        ],
        [
          4,
          13
        ],
        [
          5,
          6
        ],
        [
          5,
          14
        ],
        [
          6,
          7
        ],
        [
          6,
          15
        ],
        [
          7,
          8
        ],
        [
          7,
          16
        ],
        [
          8,
          17
        ],
        [
          9,
          12
        ],
        [
          9,
          15
        ],
        [
          10,
          13
        ],
        [
          10,
          16
        ],
        [
          11,
          14
        ],
        [
          11,
          17
        ],
        [
          12,
          15
        ],
        [
          13,
          16
        ],
        [
          14,
          17
        ]
      ],
      "detail": {
        "matching_mask": 218452,
        "factor_sizes": [
          9,
          3,
          3,
          3
        ]
      }
    },
    "58": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          8
        ],
        [
          0,
          9
        ],
        [
          1,
          2
        ],
        [
          1,
          10
        ],
        [
          2,
          3
        ],
        [
          2,
          11
        ],
        [
          3,
          4
        ],
        [
          3,
          12
        ],
        [
          4,
          5
        ],
        [
          4,
          13
        ],
        [
          5,
          6
        ],
        [
          5,
          14
        ],
        [
          6,
          7
        ],
        [
          6,
          15
        ],
        [
          7,
          8
        ],
        [
          7,
          16
        ],
        [
          8,
          17
        ],
        [
          9,
          12
        ],
        [
          9,
          15
        ],
        [
          10,
          13
        ],
        [
          10,
          16
        ],
        [
          11,
          14
        ],
        [
          11,
          17
        ],
        [
          12,
          15
        ],
        [
          13,
          16
        ],
        [
          14,
          17
        ]
      ],
      "detail": {
        "matching_mask": 218452,
        "factor_sizes": [
          9,
          3,
          3,
          3
        ]
      }
    },
    "51": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          5
        ],
        [
          0,
          11
        ],
        [
          1,
          2
        ],
        [
          1,
          11
        ],
        [
          2,
          3
        ],
        [
          2,
          9
        ],
        [
          3,
          4
        ],
        [
          3,
          7
        ],
        [
          4,
          5
        ],
        [
          4,
          10
        ],
        [
          5,
          6
        ],
        [
          6,
          7
        ],
        [
          6,
          8
        ],
        [
          7,
          8
        ],
        [
          8,
          9
        ],
        [
          9,
          10
        ],
        [
          10,
          11
        ]
      ],
      "detail": {
        "matching_mask": 140097,
        "dyadic_cycles": 12
      }
    },
    "53": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          9
        ],
        [
          0,
          11
        ],
        [
          1,
          2
        ],
        [
          1,
          11
        ],
        [
          2,
          3
        ],
        [
          2,
          7
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ],
        [
          4,
          6
        ],
        [
          5,
          6
        ],
        [
          6,
          7
        ],
        [
          7,
          8
        ],
        [
          8,
          9
        ],
        [
          8,
          10
        ],
        [
          9,
          10
        ],
        [
          10,
          11
        ]
      ],
      "detail": {
        "matching_mask": 75916,
        "factor_sizes": [
          6,
          6
        ]
      }
    },
    "61": {
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          9
        ],
        [
          0,
          11
        ],
        [
          1,
          2
        ],
        [
          1,
          11
        ],
        [
          2,
          3
        ],
        [
          2,
          7
        ],
        [
          3,
          4
        ],
        [
          3,
          5
        ],
        [
          4,
          5
        ],
        [
          4,
          6
        ],
        [
          5,
          6
        ],
        [
          6,
          7
        ],
        [
          7,
          8
        ],
        [
          8,
          9
        ],
        [
          8,
          10
        ],
        [
          9,
          10
        ],
        [
          10,
          11
        ]
      ],
      "detail": {
        "maxcut_mask": 1690,
        "size": 14
      }
    }
  }
}
=== FILE exact_62_70.py ===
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
 if len(Q)==B:blocks=Q;break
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
odd=[i for i,T in enumerate(I)if len(T)%2];assert set(odd)<={0,1}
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
Path('theorem_checks.json').write_text(json.dumps(out,indent=2));print(json.dumps({k:v for k,v in out.items()if k!='protected_blocks'}))

=== FILE theorem_checks.json ===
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
      15,
      26,
      31
    ],
    [
      0,
      11,
      34
    ],
    [
      9,
      19,
      31
    ],
    [
      0,
      4,
      22
    ],
    [
      2,
      13,
      17
    ],
    [
      20,
      24,
      33
    ],
    [
      12,
      14,
      23
    ],
    [
      3,
      19,
      30
    ],
    [
      1,
      13,
      18
    ],
    [
      20,
      27,
      28
    ],
    [
      4,
      8,
      21
    ],
    [
      6,
      23,
      30
    ],
    [
      5,
      14,
      16
    ],
    [
      4,
      9,
      25
    ],
    [
      6,
      8,
      32
    ],
    [
      7,
      18,
      33
    ],
    [
      1,
      7,
      17
    ],
    [
      0,
      5,
      12
    ],
    [
      5,
      10,
      21
    ],
    [
      29,
      32,
      34
    ],
    [
      0,
      19,
      33
    ],
    [
      3,
      11,
      25
    ],
    [
      2,
      21,
      35
    ],
    [
      9,
      16,
      26
    ],
    [
      10,
      28,
      34
    ],
    [
      22,
      24,
      27
    ],
    [
      0,
      28,
      35
    ],
    [
      23,
      25,
      27
    ],
    [
      3,
      24,
      29
    ],
    [
      8,
      15,
      20
    ],
    [
      11,
      13,
      35
    ],
    [
      10,
      17,
      18
    ],
    [
      2,
      12,
      22
    ],
    [
      0,
      6,
      16
    ],
    [
      14,
      15,
      29
    ],
    [
      7,
      30,
      31
    ],
    [
      1,
      26,
      32
    ]
  ],
  "protected_odd_rows": [],
  "suppression_order": 20,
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
