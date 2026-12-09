# Exact integer domination on grid strips and cylinders
Graph labels are integers in {0,...,d}; the sum in every closed neighborhood is at least d. Objective is minimum total weight. New exact open results for all n (choose f on range 1..N+p-1, then pump by gain): 
[{"h":3,"d":4,"K":125,"L":982,"N":17,"p":9,"g":26,"f":[4,8,10,14,16,19,22,25,28,31,34,37,40,42,46,48,51,54,57,60,63,66,68,72,74,77]},{"h":4,"d":4,"K":625,"L":8382,"N":35,"p":7,"g":26,"f":[8,10,14,16,22,25,28,32,36,40,43,48,51,54,58,62,66,69,73,77,80,84,88,92,95,99,103,106,110,114,118,121,125,129,132,136,140,144,147,151,155,158]},{"h":5,"d":4,"K":3125,"L":71577,"N":42,"p":6,"g":27,"f":[8,12,16,22,26,30,34,39,44,48,52,57,62,66,70,75,80,84,89,93,98,103,107,111,116,121,125,130,134,138,143,148,152,157,161,166,170,175,179,184,188,193,197,202,206,211,215,220]},{"h":3,"d":5,"K":216,"L":2379,"N":28,"p":15,"g":54,"f":[5,10,13,17,20,24,27,31,35,38,42,46,49,53,57,60,64,68,71,75,78,82,86,89,93,96,100,104,107,111,114,118,122,125,129,132,136,140,143,147,150,154,158]},{"h":4,"d":5,"K":1296,"L":26987,"N":34,"p":7,"g":32,"f":[10,12,17,20,27,31,35,40,45,49,53,59,63,68,72,77,82,86,91,96,100,104,110,114,118,123,128,132,137,142,146,150,156,160,164,169,174,178,182,188,192]},{"h":3,"d":6,"K":343,"L":5131,"N":35,"p":6,"g":26,"f":[6,12,15,20,24,28,33,37,42,46,50,55,59,64,68,72,76,81,85,89,94,98,102,107,111,116,120,124,128,133,137,141,146,150,154,159,163,167,172,176,180]},{"h":4,"d":6,"K":2401,"L":74691,"N":47,"p":2,"g":11,"f":[12,15,20,24,32,37,42,48,54,59,64,71,76,81,86,93,98,103,109,114,120,125,131,137,142,147,153,159,164,170,175,181,186,192,197,203,208,214,219,225,230,236,241,247,252,258,263,269,274]}]
The compressed V8 implementation (next block) and independent NumPy actual-last-two-column recurrence agree for all seven cases; full vectors checked exactly at N vs N+p in V8 and N+1 vs N+p+1 in Python (the intervening scalar boundary identity also checked). Infinity remains infinity. There is no floating-point bound. Literature: Lee and Liu https://arxiv.org/abs/2502.00134 asks about demands ≥3; Chengyi Fang https://hexagonmath.org/2612.00870v1 treats h3d3/h5d2; https://hexagonmath.org/2611.01344v1 treats cylinders h5d2 only. No competing public proof found in targeted exact-parameter searches. Not a complete solution for arbitrary h,d.

New cylinder theorem for h=3,d=4, all n≥3: ceil(26n/9)+1 if n ≡ 1 or 2 mod 9, otherwise ceil(26n/9). Certificate one constructs state (last labelled column, deficits still lacking from the next column). All states and edges exact. A cycle of length n corresponds to a valid cylindrical labeling and total edge cost sum(9*w(c)-26)=9W-26n. Potentials telescope and yield nonnegative arc costs. The first Bellman potential stabilizes after 17 rounds. Any hypothetical ceil-bound witness in residues 1 or 2 has reduced cost 1 or 2. Capped length-and-cost BFS excludes such closed walks for every circumference >=3. 982 states, 59,302 edges, 54,656 BFS labels. An independent checker constructs actual ordered pairs of columns, enumerates 1,727,857 legal consecutive triples, gets another exact potential, prunes between SCCs under cost budget and checks 623 states at 43 start nodes on 45 arcs; identical exclusion. Witnesses in the first script are checked vertex by vertex. For each residue fill with B_r followed by k copies of length-nine P_r; for k=0 check where n>=3, for k>=1 every possible cyclic local triple is already in B_rP_r or B_rP_rP_r because P_r has length >=3. Weight increases 26 per full block. Thus no pending finite exceptional widths.
 
Prior six strip audit: all archived cylinder patterns checked (h6,d2 41/15; h7,d2 34/11; h8,d2 92/26; h4,d3 28/10; h5,d3 20/6; h6,d3 20/5). Original archive has stale manifest: references absent superseded cycle-h5d3n12.txt and omits included cycles.py; all lines whose files are included have matching hashes. No effect on replay.py canonical h5d3 6-column witness. The same proof scope remains limited to those circumference multiples for the older six. No external publication. Execution environment is read-only for this worker, so root can export each of the blocks to clean artifacts using its writable workspace.
 
## open_compressed.js
```javascript
function solve(h,d,cap){
const K=(d+1)**h,col=Array.from({length:K},(_,a)=>Array.from({length:h},(_,i)=>Math.floor(a/(d+1)**i)%(d+1)));
const W=col.map(x=>x.reduce((s,v)=>s+v,0));
const req=col.map(x=>x.map((v,i)=>Math.max(0,d-v-(i?x[i-1]:0)-(i+1<h?x[i+1]:0))));
const off=new Int32Array(K+1),str=[];for(let a=0;a<K;a++){let m=1;str.push(req[a].map(v=>{let prev=m;m*=v+1;return prev}));off[a+1]=off[a]+m;}
const L=off[K],F=new Uint32Array(K*K),R=new Uint32Array(K*K);
for(let a=0;a<K;a++)for(let b=0;b<K;b++){let f=off[b],r=off[a];for(let i=0;i<h;i++){f+=Math.max(0,req[b][i]-col[a][i])*str[b][i];r+=Math.min(req[a][i],col[b][i])*str[a][i]}F[a*K+b]=f;R[a*K+b]=r;}
let cur=new Int32Array(L),nxt=new Int32Array(L),pre=new Int32Array(L),inf=999999, hist=[], f=[];
cur.fill(inf);for(let a=0;a<K;a++)cur[off[a+1]-1]=W[a];
for(let n=1;n<=cap;n++){
let B=inf;for(let a=0;a<K;a++)B=Math.min(B,cur[off[a]]);f.push(B);
const curr=cur[off[K-1]];
for(let j=hist.length-1;j>=0;j--){let hh=hist[j],g=curr-hh[off[K-1]];
 if(g<=0)continue;let ok=true;
 for(let i=0;i<L;i++)if((cur[i]===inf)!==(hh[i]===inf)||(cur[i]!==inf&&cur[i]-hh[i]!==g)){ok=false;break}
 if(ok)return {h,d,K,L,N:j+1,p:n-j-1,g,f};
}
hist.push(cur.slice());pre.set(cur);nxt.fill(inf);
for(let a=0;a<K;a++){
for(let i=0;i<h;i++){let s=str[a][i], w=req[a][i]+1;if(w<2)continue;
for(let j=off[a];j<off[a+1];j+=w*s)
for(let t=j+s;t<j+w*s;t++)if(pre[t-s]<pre[t])pre[t]=pre[t-s];}
if(pre[off[a+1]-1]===inf)continue;
for(let i=a*K;i<(a+1)*K;i++){const u=F[i],v=pre[R[i]];if(v!==inf){const z=v+W[i-a*K];if(z<nxt[u])nxt[u]=z;}}
}
[cur,nxt]=[nxt,cur];
}
return {h,d,K,L,f};
}
```
 
## open_independent.py
```python
import numpy as np,sys
def solve(h,d,N,p,g):
 q=d+1;K=q**h;I=16380
 bi=q**np.arange(h,dtype=np.int32)
 a=np.arange(K,dtype=np.int32)[:,None]//bi%q
 needs=d-a.copy();needs[:,:-1]-=a[:,1:];needs[:,1:]-=a[:,:-1];needs=np.maximum(needs,0)
 weight=a.sum(1).astype(np.int16)
 req=np.zeros((K,K),dtype=np.int32)
 for z in range(h):req+=np.maximum(0,needs[:,z,None]-a[None,:,z])*bi[z]
 cur=np.full((K,K),I,dtype=np.int16);cur[:,0]=weight
 result=[];t=np.arange(K)[:,None]
 for it in range(1,N+p+2):
  result.append(int(cur[np.arange(K),req[:,0]].min()))
  if it==N+1: old=cur.copy()
  if it==N+p+1: 
   eq=np.array_equal(np.where(old==I,I,old+g),cur)
   assert eq
   assert result[N+p-1]==result[N-1]+g
   print((h,d,N,p,g),K*K,result,flush=True)
   return
  S=cur.reshape((K,)+(q,)*h)
  for z in range(1,h+1):
   v=[slice(None)]*(h+1);v[z]=slice(None,None,-1);V=S[tuple(v)];np.minimum.accumulate(V,axis=z,out=V)
  X=S.reshape(K,K)[t,req].T
  cur=np.minimum(I,X+weight[:,None])
for spec in sys.argv[1:]:solve(*map(int,spec.split(',')))
```
Usage args h,d,N,p,g. New: 3,4,17,9,26 4,4,35,7,26 5,4,42,6,27 3,5,28,15,54 4,5,34,7,32 3,6,35,6,26 4,6,47,2,11.
 
## cyl3d4_exact.py
```python
import numpy as np
from itertools import product
from collections import deque
from math import ceil
h,d,p,g=3,4,9,26
cols=list(product(range(d+1),repeat=h))
def inside(x,i):return x[i]+(x[i-1] if i>0 else 0)+(x[i+1] if i<h-1 else 0)
req={x:tuple(max(0,d-inside(x,i)) for i in range(h)) for x in cols}
def sub(z,x):return tuple(max(0,u-v) for u,v in zip(z,x))
S=[(x,r) for x in cols for r in product(*(range(v+1) for v in req[x]))];ID={s:i for i,s in enumerate(S)}
E=[]
for i,(x,r) in enumerate(S):
 for y in cols:
  if all(u>=v for u,v in zip(y,r)):E.append((i,ID[y,sub(req[y],x)],p*sum(y)-g))
A,B,C=np.asarray(E,dtype=np.int32).T
H=np.zeros(len(S),dtype=np.int32)
for phase in range(len(S)):
 T=H.copy();np.minimum.at(T,B,H[A]+C)
 if np.array_equal(T,H):break
 H=T
else:raise AssertionError('no stable potential')
V=C+H[A]-H[B];assert min(V)>=0
# Any closed path with total reduced cost <=2 uses only these edges.
adj=[[] for _ in S]
for i,j,w in zip(A.tolist(),B.tolist(),V.tolist()):
 if w<=2:adj[i].append((j,w))
# states also track length capped at 3. Exclude positive-cost closed walks
# after reaching a valid cylinder circumference (simple C_n, n>=3).
checked=0
for s in range(len(S)):
 Q=deque([(s,0,0)]);seen=set(Q)
 while Q:
  u,c,l=Q.popleft();checked+=1
  assert not(u==s and 1<=c<=2 and l>=3)
  for v,w in adj[u]:
   t=(v,c+w,min(3,l+1))
   if t[1]<=2 and t not in seen:seen.add(t);Q.append(t)
print('exhaustive lower certificate',len(S),len(E),phase,checked)
patterns={
0:([], ["011","111","201","102","111","110","112","101","211"]),
1:(["211"], ["011","111","201","102","111","110","112","101","211"]),
2:(["111","211"], ["011","111","201","102","111","110","112","101","211"]),
3:(["111","112","110"], ["111","102","201","111","011","211","101","112","110"]),
4:(["211","101","112","101"], ["211","011","111","201","102","111","110","112","101"]),
5:(["111","102","201","112","110"], ["111","102","201","111","011","211","101","112","110"]),
6:(["112","011","210","102","112","200"], ["112","011","210","102","102","210","011","112","200"]),
7:(["111","102","201","111","111","112","110"], ["111","102","201","111","011","211","101","112","110"]),
8:(["112","101","211","011","111","201","112","200"], ["112","011","210","102","102","210","011","112","200"]),
}
def witness(W):
 n=len(W);assert n>=3;W=[tuple(map(int,x)) for x in W];assert all(x in cols for x in W)
 assert all(W[j-1][i]+inside(W[j],i)+W[(j+1)%n][i]>=d for j in range(n) for i in range(h))
 return sum(map(sum,W))
for r,(base,period) in patterns.items():
 assert len(base)==r and len(period)==9 and witness(period)==26
 start=0 if r>=3 else 1
 for k in range(start,4):
  n=9*k+r
  assert witness(base+period*k)==(26*n+8)//9+int(r in (1,2))
 print(r,base,period)
print('All n>=3: ceil(26 n/9)+1 if n=1,2 mod9, otherwise ceil(26 n/9)')
```
 
## cyl3d4_independent.py
```python
import numpy as np
from itertools import product
from collections import deque
K=125
P=np.array(list(product(range(5),repeat=3)),dtype=np.int16)
G=P.copy(); G[:,:-1]+=P[:,1:];G[:,1:]+=P[:,:-1]
W=P.sum(1)
A=[];B=[];C=[]
for a in range(K):
 for b in range(K):
  z=np.flatnonzero(np.min(P+P[a]+G[b],axis=1)>=4)
  A.extend([a*K+b]*len(z));B.extend((b*K+z).tolist());C.extend((9*W[z]-26).tolist())
A,B,C=np.asarray(A,np.int32),np.asarray(B,np.int32),np.asarray(C,np.int32)
H=np.zeros(K*K,np.int32)
for phase in range(K*K):
 T=H.copy(); np.minimum.at(T,B,H[A]+C)
 if (H==T).all():break
 H=T
else:raise AssertionError
R=C+H[A]-H[B];assert min(R)>=0
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components
keep=R<=2;a,b,r=A[keep],B[keep],R[keep]
nlab,lab=connected_components(csr_matrix((np.ones(len(a)),(a,b)),shape=(K*K,K*K)),directed=True,connection='strong')
use=lab[a]==lab[b];adj={}
for u,v,c in zip(a[use].tolist(),b[use].tolist(),r[use].tolist()):adj.setdefault(u,[]).append((v,c))
count=0
for s in adj:
 Q=deque([(s,0,0)]);S=set(Q)
 while Q:
  u,c,l=Q.popleft();count+=1
  assert u!=s or l<3 or c==0
  for v,w in adj.get(u,()):
   z=(v,c+w,min(3,l+1))
   if z[1]<=2 and z not in S: S.add(z);Q.append(z)
print('Independent full actual-column-pair cylinder certificate',K*K,len(R),phase,len(adj),sum(map(len,adj.values())),count)
```
