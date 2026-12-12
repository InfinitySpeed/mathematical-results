# Parallel fifteen-problem campaign, structural checks for #7 and #10

Work outside the scheduled rotation. These are exploratory notes, not a novelty, publication priority, or open-problem solution claim.

## #7: Polynomial Hirsch and a restricted diameter calculation

The general polynomial Hirsch problem is not an open target as originally phrased: the [November 24 OpenAI preprint](https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/README.md) reports simple rational polytopes of superpolynomial graph diameter in the number of facets. The restricted question tested here is how diameter behaves under vertex truncation, not a substitute for that theorem or a claim that the restricted question was itself open.

Let G be the graph of a simple polytope of dimension d≥2. Truncate a set S of vertices by sufficiently small cuts, disjoint in the vertex neighborhoods. Replace each selected vertex by the clique on its d incident ports. Each original edge remains as one edge, between appropriate ports if needed. For unselected vertices u,v, the resulting distance equals
```
min over simple u-v paths Q in G of [number of edges in Q + |V(Q) ∩ S|].
```
Proof: each old path lifts by paying one internal port-to-port edge at each selected vertex. Conversely, project a shortest new path by retaining edge transitions between old-vertex cliques. Any visit to a selected vertex along the resulting walk that comes in and out on distinct edges costs at least one internal edge. Remove closed subwalks to obtain a simple old path. This operation does not increase the required toll: newly joined arrival and departure at a selected vertex either occurred in the same visit already, or skipped an excursion, and can be joined in its clique for at most one edge. Equivalently, a shortest new path can be chosen to never leave and reenter the same clique: the outside detour is at least two edges, whereas the direct internal distance is zero or one. Unselected old vertices cannot repeat in a shortest path either.

A single truncation increases global diameter by at most one. Old to old: use the formula. Old x to a new port: follow a shortest old x-to-truncated-vertex path and take at most one final intra-clique edge. New port to new port: at most one edge. Starting at a simplex and performing t truncations yields at most 1+t=f-d, since the base diameter is 1 and each small cut adds one facet in d≥2. Simultaneous truncation of all vertices yields diameter at most 2D+1, where D is the starting diameter: lift a shortest old path, paying one port transition at each internal old vertex and at most one at each endpoint; ports within a common clique need at most one edge.

Two tested hypotheses, 22,344 subsets (simplex and its first truncation, d=2…7), 456,710 exact endpoint comparisons, and 70,970 sequential histories including base histories. These counts are not distinct conjectures nor structural isomorphism classes. No tested violation. A third hypothesis, diameter bound always attained after t truncations, fails already for d=2 and t=2 (pentagon diameter 2 rather than 3) and also in 3D t=3 (largest diameter across 192 histories is 3 rather than 4). This demonstrates an upper bound is not an exact formula for global diameter.

### Exact replay: all subsets
Node-compatible JavaScript, add `const text = console.log;` before code.
```js
function bulk(A,S){const H=[],P=A.map((row,v)=>{const a=S.has(v)?row.map(()=>H.push([])-1):[H.push([])-1]; if(S.has(v))for(const x of a)H[x].push(...a.filter(y=>x!==y));return a;});for(let v=0;v<A.length;v++)for(let j=0;j<A[v].length;j++){const u=A[v][j];H[P[v][S.has(v)?j:0]].push(P[u][S.has(u)?A[u].indexOf(v):0]);}return [H,P];}
function bfs(A,s){const d=Array(A.length).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(const u of A[q[i]])if(d[u]<0){d[u]=1+d[q[i]];q.push(u);}return d;}
function wds(A,s,S){const d=Array(A.length).fill(Infinity),seen=new Set();d[s]=0;while(seen.size<A.length){let i=-1;for(let j=0;j<A.length;j++)if(!seen.has(j)&&(i<0||d[j]<d[i]))i=j;seen.add(i);for(const j of A[i])d[j]=Math.min(d[j],d[i]+1+Number(S.has(j)));}return d;}
const rows=[];for(let d=2;d<=7;d++){const K=Array.from({length:d+1},(_,v)=>Array.from({length:d+1},(_,u)=>u).filter(u=>u!==v));let bases=[K,bulk(K,new Set([0]))[0]];let c=0,pairs=0,last=[];for(const A of bases){const n=A.length;let count=0,max=-1;for(let m=0;m<1<<n;m++){const S=new Set(A.map((_,i)=>i).filter(i=>m>>i&1));const [B,P]=bulk(A,S);for(let u=0;u<n;u++)if(!S.has(u)){const a=bfs(B,P[u][0]),b=wds(A,u,S);for(let v=u+1;v<n;v++)if(!S.has(v)){if(a[P[v][0]]!==b[v])throw "formula";pairs++;}}c++;count++;if(S.size===n)max=Math.max(...B.map((_,i)=>Math.max(...bfs(B,i))));}last.push([n,count,max]);}rows.push([d,c,pairs,last]);}text(rows);
```
### Exact replay: sequential histories
```js
function trunc(A,v){const N=A.length, ns=A[v], B=A.map(a=>[...a]); for(let j=0;j<ns.length;j++){const u=ns[j], w=j?N+j-1:v; B[u]=B[u].map(x=>x===v?w:x); B[w]=[u,...ns.map((_,k)=>k?N+k-1:v).filter(x=>x!==w)];}return B;}
function diam(A){let m=0; for(let s=0;s<A.length;s++){const d=Array(A.length).fill(-1),q=[s];d[s]=0;for(let i=0;i<q.length;i++)for(const u of A[q[i]])if(d[u]<0){d[u]=1+d[q[i]];q.push(u);}m=Math.max(m,...d);}return m;}
const out=[]; for(const [d,max] of [[2,6],[3,5],[4,4],[5,4]]){const A=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>j).filter(j=>i!==j));const levels=Array.from({length:max+1},()=>[0,-1,0,0]);function dfs(G,k,old){const D=diam(G), row=levels[k];row[0]++;row[1]=Math.max(row[1],D);row[2]+=Number(D===k+1);row[3]+=Number(D>old+1);if(k<max)for(let v=0;v<G.length;v++)dfs(trunc(G,v),k+1,D);} dfs(A,0,1);out.push({d,levels});}text(out);
```

## #10: Fixed-dimensional Euclidean TSP

[Kisfaludi-Bak, Nederlof and Węgrzycki](https://arxiv.org/abs/2011.03778) give a fixed-dimension approximation scheme in time 2^{O(1/ε^{d−1})} n log n, and show that a subexponential dependence in that exponent would refute Gap-ETH. The narrower tested hypothesis is exact or near-exact pruning using only symmetric nearest-neighbor ranks.

A unique longest edge can be mandatory in every optimum in full-dimensional 3D, for every n≥5. Set R=100n², A=(−R,0,0), B=(R,0,0) and q_i=(i,6R/5+(i mod 2),i mod 3), 0≤i≤n−3. A,B,q_0,q_1 span 3D. A-q or B-q distances lie strictly between 1.5R and 1.6R by direct squaring, and q-q distances are <n+3. AB is uniquely longest, hence omitted by the undirected union of both endpoints' k-nearest candidate edges for every k≤n−2. Any tour omitting AB uses four distinct edges between {A,B} and the q cluster, and hence has length >6R. The displayed tour A-B-q_0-…-q_{n−3}-A has length < 5.2R+(n−3)(n+3)<5.3R. Thus no fixed k, adaptive k<n−1 on every instance, or even universally k=n−2 can guarantee an exact optimum using just this pruning. This does not refute Delaunay or other sparsification rules.

The witness mechanism additionally gives limiting approximation loss at least 4/3 for this pruning: put the cluster near (0,hR,0) with fixed rational h<√3 and diameter=o(R/n), holding A,B at ±R. All inter-group lengths are (√(1+h²)+o(1))R, so all four forced edges without AB cost ≥(4√(1+h²)−o(1))R. A tour using AB has length ≤(2+2√(1+h²)+o(1))R. Take h→√3 from below, ensuring AB remains uniquely longest. In this conclusion the restricted optimization may be infeasible, which only strengthens the lower bound. This is a falsification of a concrete algorithmic assumption, not a literature priority statement or a new general PTAS impossibility.

Checked rounded exact Held–Karp intervals for the 11 deterministic instances n=5…15. Integer binary square-root bounds computed with BigInt at scale 100,000; all subsequent additions are integers below Number.MAX_SAFE_INTEGER. n=15: optimum ≤115308.22054; optimum without AB ≥140597.11518. Two universal hypotheses (exact preservation, approximation factors <4/3), both falsified by analytic construction; 11 instances as verification of first construction, not 11 hypotheses.

```js
function isqrt(x){if(x<2n)return x;let r=1n<<BigInt(Math.ceil(x.toString(2).length/2)); for(;;){let s=(r+x/r)>>1n;if(s>=r)return r;r=s;}}
function hk(D,ban){const n=D.length,m=1<<(n-1),F=new Float64Array(m*n).fill(Infinity);F[0]=0;for(let s=0;s<m;s++)for(let u=0;u<n;u++)if(F[s*n+u]<Infinity)for(let v=1;v<n;v++)if(!(s&(1<<(v-1)))&&!(ban&&u===0&&v===1)){const t=(s|(1<<(v-1)))*n+v;F[t]=Math.min(F[t],F[s*n+u]+D[u][v]);}return Math.min(...D[0].map((x,u)=>u>0&&!(ban&&u===1)?F[(m-1)*n+u]+x:Infinity));}
const out=[]; for(let n=5;n<=15;n++){const R=100*n*n, P=[[-R,0,0],[R,0,0],...Array.from({length:n-2},(_,i)=>[i,120*n*n+(i%2),i%3])];let S=P.map(a=>P.map(b=>a.reduce((s,x,j)=>s+(x-b[j])**2,0))); if(S[0][1]!==Math.max(...S.flat())||S.flat().filter(x=>x===S[0][1]).length!==2)throw "not unique";const L=S.map(a=>a.map(x=>Number(isqrt(BigInt(x)*10000000000n)))); const U=L.map(a=>a.map(x=>x+1)); const allow=hk(U,false),ban=hk(L,true); if(!(allow<ban))throw "gap failure";out.push([n,allow,ban]);}text(out);
```
