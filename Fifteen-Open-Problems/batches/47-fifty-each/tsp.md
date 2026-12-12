# TSP01–50: 10 graph generators × five independent exact guarantees

All 50 operational assertions were defined by the distinct rule-objective pair and checked. These are not 50 unrelated ideas: they share five objective guarantees, but different graph generators may preserve completely different objectives. Methods are distinct from the earlier all-but-farthest symmetric-nearest family. There are 38 falsifications in 53 exact integer-coordinate instances and 12 propositions with no tested counterexample (some proved below). Exact Held–Karp uses rational brackets for every radical and exact canonical squarefree-radical sums for coincident costs. Bottleneck uses squared-distance ordering, and minimum spanning trees compare their Kruskal sorted squared-weight profile (all MSTs share this profile; a spanning tree of the subgraph attains the complete optimum iff the profiles agree). Some examples lie in a 2D subspace, permitted in Euclidean 3D; witness index 4 spans 3D. A missing tour counts as failed additive and bottleneck preservation. 'First witness' is zero-based regenerated input index.

```csv
hypothesis,graph_generator,criterion,passes,failures,first_witness
TSP01,Mutual half-nearest,Connected,45,8,2
TSP02,Mutual half-nearest,Hamiltonian,11,42,0
TSP03,Mutual half-nearest,Exact additive optimum,8,45,0
TSP04,Mutual half-nearest,Exact bottleneck optimum,5,48,0
TSP05,Mutual half-nearest,Exact MST weight,35,18,2
TSP06,Rank-sum ≤ n,Connected,53,0,
TSP07,Rank-sum ≤ n,Hamiltonian,26,27,0
TSP08,Rank-sum ≤ n,Exact additive optimum,14,39,0
TSP09,Rank-sum ≤ n,Exact bottleneck optimum,23,30,0
TSP10,Rank-sum ≤ n,Exact MST weight,53,0,
TSP11,Weak Gabriel,Connected,53,0,
TSP12,Weak Gabriel,Hamiltonian,22,31,0
TSP13,Weak Gabriel,Exact additive optimum,21,32,0
TSP14,Weak Gabriel,Exact bottleneck optimum,19,34,0
TSP15,Weak Gabriel,Exact MST weight,53,0,
TSP16,Weak relative-neighborhood,Connected,53,0,
TSP17,Weak relative-neighborhood,Hamiltonian,4,49,0
TSP18,Weak relative-neighborhood,Exact additive optimum,4,49,0
TSP19,Weak relative-neighborhood,Exact bottleneck optimum,4,49,0
TSP20,Weak relative-neighborhood,Exact MST weight,53,0,
TSP21,Nearest per octant,Connected,53,0,
TSP22,Nearest per octant,Hamiltonian,48,5,0
TSP23,Nearest per octant,Exact additive optimum,37,16,0
TSP24,Nearest per octant,Exact bottleneck optimum,35,18,0
TSP25,Nearest per octant,Exact MST weight,52,1,4
TSP26,Mean incident squared radius,Connected,52,1,1
TSP27,Mean incident squared radius,Hamiltonian,45,8,0
TSP28,Mean incident squared radius,Exact additive optimum,31,22,0
TSP29,Mean incident squared radius,Exact bottleneck optimum,44,9,0
TSP30,Mean incident squared radius,Exact MST weight,50,3,1
TSP31,Two edge-disjoint MSFs,Connected,53,0,
TSP32,Two edge-disjoint MSFs,Hamiltonian,46,7,2
TSP33,Two edge-disjoint MSFs,Exact additive optimum,17,36,1
TSP34,Two edge-disjoint MSFs,Exact bottleneck optimum,43,10,2
TSP35,Two edge-disjoint MSFs,Exact MST weight,53,0,
TSP36,Degree-3 greedy shortest edges,Connected,43,10,2
TSP37,Degree-3 greedy shortest edges,Hamiltonian,33,20,2
TSP38,Degree-3 greedy shortest edges,Exact additive optimum,15,38,2
TSP39,Degree-3 greedy shortest edges,Exact bottleneck optimum,8,45,0
TSP40,Degree-3 greedy shortest edges,Exact MST weight,24,29,2
TSP41,Adjacent coordinate projections,Connected,53,0,
TSP42,Adjacent coordinate projections,Hamiltonian,51,2,0
TSP43,Adjacent coordinate projections,Exact additive optimum,23,30,0
TSP44,Adjacent coordinate projections,Exact bottleneck optimum,17,36,0
TSP45,Adjacent coordinate projections,Exact MST weight,26,27,5
TSP46,MST plus cut backup,Connected,53,0,
TSP47,MST plus cut backup,Hamiltonian,45,8,2
TSP48,MST plus cut backup,Exact additive optimum,20,33,1
TSP49,MST plus cut backup,Exact bottleneck optimum,41,12,2
TSP50,MST plus cut backup,Exact MST weight,53,0,
```

**Positive conclusions.** Rank sum at most n (nearest ranks count from 1, common deterministic edge tie ordering) retains the Kruskal MST. For each of its edges, look at its fundamental cut. That edge is least under global Kruskal ordering on the cut. Earlier incident edges at either endpoint all go to its own side, giving two ranks with sum ≤n. Thus connectivity and MST preservation are theorem for this rule. Relative-neighborhood MST containment is classical [Toussaint](https://doi.org/10.1016/0031-3203(80)90066-7), and this weak relative-neighborhood graph is contained in the weak Gabriel graph: if a point is strictly inside the Gabriel diameter ball, both distances to endpoints are shorter. MSF unions, the route joining neighbors by x-coordinate, and augmenting an MST with cut backups preserve connectivity by construction. Octant nearest retained connectivity in all runs but no general proof is given here.

**Targeted negative result.** The nearest-per-octant graph can lose an exact Euclidean MST even in full-dimensional 3D. Points A=(0,0,0), B=(10,1,2), C=(1,9,1), D=(9,−8,0). A ranks C ahead of B in their common octant, and B ranks D ahead of A in their common octant; hence AB is omitted. For the cut {A,C}|{B,D}, the squared weights are AB=105, AD=145, CB=146, CD=354, so AB is uniquely lightest and required by every MST. These four points are affinely independent (determinant −89), and exact test confirms failure. This does not claim failure of small-angle cone algorithms.

Scope: no improvement to [fixed-dimensional Euclidean TSP approximation](https://arxiv.org/abs/2011.03778) or [practical exact edge elimination](https://doi.org/10.1007/s12532-024-00262-y). Full witness coordinates are archived in the first-failure array. None of the observed acceptances are claimed universal without independent proof.

```json
[[{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]}],[null,{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},null],[null,{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},null],[null,{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},null],[null,{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":4,"P":[[0,0,0],[10,1,2],[1,9,1],[9,-8,0]]}],[{"j":1,"P":[[0,0,0],[0,1,0],[1,0,0],[25,0,0],[25,1,0],[24,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":1,"P":[[0,0,0],[0,1,0],[1,0,0],[25,0,0],[25,1,0],[24,0,0]]}],[null,{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":1,"P":[[0,0,0],[0,1,0],[1,0,0],[25,0,0],[25,1,0],[24,0,0]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},null],[{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]}],[null,{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":0,"P":[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]]},{"j":5,"P":[[7,5,7],[0,5,6],[2,7,9],[6,9,6],[8,1,2],[9,5,0],[10,2,0],[4,3,6]]}],[null,{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},{"j":1,"P":[[0,0,0],[0,1,0],[1,0,0],[25,0,0],[25,1,0],[24,0,0]]},{"j":2,"P":[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]]},null]]
```

Exact Node replay; prepend const text = console.log; and remove final store(...) or replace it with a no-op.
```js
const outNames=['mutual_half','rank_sum','Gabriel','relative_neighborhood','octant_nearest','mean_squared_radius','two_MSF','degree3_greedy','coordinate_projections','MST_cut_backups'];const obs=['connected','Hamiltonian','exact_additive','exact_bottleneck','exact_MST'];
const mats=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const dist=(a,b)=>a.reduce((s,x,i)=>s+(x-b[i])**2,0);
function prim(D,B){const n=D.length,E=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(B[u][v])E.push([u,v]);E.sort(([u,v],[p,q])=>D[u][v]-D[p][q]||u-p||v-q);const Q=Array.from({length:n},(_,i)=>i),F=[];function root(x){return Q[x]===x?x:Q[x]=root(Q[x]);}for(const [u,v] of E)if(root(u)!==root(v)){Q[root(u)]=root(v);F.push([u,v]);}return F;}
function gen(P,D){const n=P.length,all=mats(n,(u,v)=>u!==v),R=D.map((a,u)=>a.map((_,v)=>1+a.filter((w,i)=>i!==u&& (w<a[v]||w===a[v]&&i<v)).length)), H=Math.ceil(n/2), E=prim(D,all);
const G=[];G.push(mats(n,(u,v)=>u!==v&&R[u][v]<=H&&R[v][u]<=H));G.push(mats(n,(u,v)=>u!==v&&R[u][v]+R[v][u]<=n));G.push(mats(n,(u,v)=>u!==v&&P.every((_,j)=>j===u||j===v||D[u][j]+D[v][j]>=D[u][v])));G.push(mats(n,(u,v)=>u!==v&&P.every((_,j)=>j===u||j===v||Math.max(D[u][j],D[v][j])>=D[u][v])));
const oct=(u,v)=>P[u].reduce((s,x,k)=>s+((P[v][k]>=x)?1<<k:0),0);const Q=mats(n,(u,v)=>u!==v&&!P.some((_,k)=>k!==u&&k!==v&&oct(u,k)===oct(u,v)&&(D[u][k]<D[u][v]||D[u][k]===D[u][v]&&k<v)));G.push(mats(n,(u,v)=>Q[u][v]||Q[v][u]));
const sums=D.map(x=>x.reduce((a,b)=>a+b));G.push(mats(n,(u,v)=>u!==v&&(n-1)*D[u][v]<=Math.max(sums[u],sums[v])));
const B=mats(n,(u,v)=>false),M=mats(n,(u,v)=>u!==v);for(const[u,v] of E){B[u][v]=B[v][u]=true;M[u][v]=M[v][u]=false;}for(const[u,v] of prim(D,M))B[u][v]=B[v][u]=true;G.push(B);
const U=mats(n,()=>false),deg=Array(n).fill(0),sort=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)sort.push([u,v]);sort.sort(([u,v],[p,q])=>D[u][v]-D[p][q]||u-p||v-q);for(const[u,v]of sort)if(deg[u]<3&&deg[v]<3){U[u][v]=U[v][u]=true;deg[u]++;deg[v]++;}G.push(U);
const Y=mats(n,()=>false);for(let z=0;z<3;z++){const I=P.map((_,i)=>i).sort((a,b)=>P[a][z]-P[b][z]||a-b);for(let i=1;i<n;i++)Y[I[i-1]][I[i]]=Y[I[i]][I[i-1]]=true;}G.push(Y);
const X=mats(n,()=>false);for(const[u,v]of E)X[u][v]=X[v][u]=true;for(const[a,b]of E){const R=new Set([a]);let change=true;while(change){change=false;for(const [u,v] of E)if(!(u===a&&v===b)&&R.has(u)!==R.has(v)){R.add(u);R.add(v);change=true;}}const C=sort.find(([u,v])=>!X[u][v]&&R.has(u)!==R.has(v));if(C){const[u,v]=C;X[u][v]=X[v][u]=true;}}G.push(X);return [all,...G];}
function isqrt(x){if(x<2n)return x;let r=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let s=(r+x/r)>>1n;if(s>=r)return r;r=s;}}
function key(k){let m=1;for(let f=2;f*f<=k;f++)while(k%(f*f)===0){k/=f*f;m*=f;}return[k,m];}
function tour(D,B,type){const n=D.length,m=1<<(n-1),DP=Array(m*n).fill(null),W=D.map(row=>row.map(x=>type===1?[x,0,null]:[Number(isqrt(BigInt(x)*1000000000000000000n)),1,key(x)]));DP[0]=[0,0,[]];const F=(a,b)=>type===1?[Math.max(a[0],b[0]),0,[]]:[a[0]+b[0],a[1]+b[1],[...a[2],b[2]]];
function canon(x){const R={};for(const[k,m]of x)R[k]=(R[k]||0)+m;return JSON.stringify(R);}
function cmp(a,b){if(!b)return -1;if(type===1)return a[0]-b[0];if(a[0]+a[1]<b[0])return -1;if(b[0]+b[1]<a[0])return 1;if(canon(a[2])===canon(b[2]))return 0;throw "thin overlap";}
for(let s=0;s<m;s++)for(let u=0;u<n;u++)if(DP[s*n+u])for(let v=1;v<n;v++)if(!(s&(1<<(v-1)))&&B[u][v]){const x=F(DP[s*n+u],W[u][v]), t=(s|1<<(v-1))*n+v;if(cmp(x,DP[t])<0)DP[t]=x;}let y=null;for(let u=1;u<n;u++)if(DP[(m-1)*n+u]&&B[u][0]){const x=F(DP[(m-1)*n+u],W[u][0]);if(cmp(x,y)<0)y=x;}if(!y)return null;return type===1?String(y[0]):canon(y[2]);}
const profile=outNames.map(()=>obs.map(()=>({pass:0,fail:0,witness:null})));let seed=9182736;function rnd(x){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%x;}const P0=[[[0,0,0],[1,0,0],[2,0,0],[6,0,0],[7,0,0],[8,0,0]],[[0,0,0],[0,1,0],[1,0,0],[25,0,0],[25,1,0],[24,0,0]],[[0,0,0],[4,0,0],[4,4,0],[0,4,0],[2,2,1],[2,2,-1]],[[0,0,0],[1,1,0],[3,2,0],[4,4,1],[8,8,2],[-1,-1,0]],[[0,0,0],[10,1,2],[1,9,1],[9,-8,0]]];
for(let j=0;j<53;j++){const P=j<5?P0[j]:[];if(j>=5){const n=6+(j%3);while(P.length<n){const p=[rnd(15),rnd(13),j%4===0?0:rnd(11)];if(!P.some(x=>x.join()===p.join()))P.push(p);}}const n=P.length,D=P.map(p=>P.map(q=>dist(p,q))),G=gen(P,D);const ao=tour(D,G[0],0),bo=tour(D,G[0],1),mst=prim(D,G[0]).map(([u,v])=>D[u][v]).sort((a,b)=>a-b).join();G.slice(1).forEach((B,i)=>{const a=tour(D,B,0),b=tour(D,B,1),e=prim(D,B),v=[e.length===n-1,a!==null,a===ao,b===bo,e.map(([u,v])=>D[u][v]).sort((a,b)=>a-b).join()===mst];v.forEach((ok,k)=>{const z=profile[i][k];if(ok)z.pass++;else{z.fail++;if(z.witness===null)z.witness={j,P};}});});}
text(outNames.map((x,i)=>[x,...profile[i].map(z=>[z.pass,z.fail,z.witness?.j])]));store("tsp50metrics",profile);
```
