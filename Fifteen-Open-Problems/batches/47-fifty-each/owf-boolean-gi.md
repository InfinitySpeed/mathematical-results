# Exact audit of 150 new scoped hypotheses: OWF surrogates, Boolean complexity, and graph fingerprints

No claim of progress on asymptotic one-way-function existence, general GI, or the general Boolean sensitivity exponent. Counts are statements, not sampled cases. Counterexamples give exact witnesses. This round is independent of previously counted hypotheses.

## OWF01–50: Bayesian surrogates, not computational hardness

Take X uniform on {0,1,2,3}, and deterministic channels a,b from that set to {0,1,2}; enumerate all 81×81 ordered pairs. The integer weight matrix lists joint masses, normalized by total mass. Metrics (ten, in ledger order): the mean optimal success probabilities for lists of sizes 1,2,3; the mean posterior power sums at exponents 2,3,4; number of nonempty outputs divided by total integer mass (a syntactic score, not a posterior invariant); min posterior best-guess success; min posterior collision probability; max posterior best-guess success. Each block below uses the same fixed ten metrics but tests a different operation and inequality.

1. OWF01–10: hidden fair mixture of a and b has score ≤ mean of the scores with branch known. H01–06 hold generally by posterior Jensen (top-k is convex as the maximum of linear forms, and power sum is convex). H07 is just union cardinality subadditivity for the specified counting normalization. H08–10 are false for this test family and refuted by explicit rows.
2. OWF11–20: simultaneous same-input observation (a(X),b(X)) cannot decrease the metric versus a(X). Exact in the uniform deterministic model: it splits fibers and each refined subfiber has cardinality no larger. This pointwise gives success and power-sum monotonicity, also for the extreme scores; output count increases.
3. OWF21–30: independent-input tensor product score equals the product of individual scores. For top one and the three power sums and their extrema this follows by factorization of posterior distributions and averaging (or taking min/max independently); output count and mass both multiply. For top two and top three this fails on all 6,561 pairs; these list sizes are fixed, not multiplied.
4. OWF31–40: deterministic output postprocessing b(a(X)) cannot increase the metric from a(X) (the same finite alphabet defines b; fourth slot unused here). This is the coarsening/fiber inverse, not assuming any efficient algorithm or adversary.
5. OWF41–50: reweight input x by 1+b(x) before observing a(X); score cannot decrease. The mixed evidence matters: top-1/top-2/average posterior collision scores can decrease because probability moves to more ambiguous outputs; worst/best extrema cannot decrease because each fiber support is unchanged and the original was uniform on it. The fixed three-guess score cannot decrease when there are four inputs: only a constant observation can have a fiber larger than three, and in that case the top three masses sum to at least 3/4. The syntactic nonempty-output score usually decreases because only its denominator increases.

For each failure below the witness is [aIndex,bIndex,actual left rational,actual right rational]; the indices encode maps in base three, increasing input positions being increasing powers of 3. `fail=0` means the exact finite audit passed; it is not in itself a general theorem.
```csv
id,criterion,checks,fail,first
OWF01,best1,6561,0,"null"
OWF02,best2,6561,0,"null"
OWF03,best3,6561,0,"null"
OWF04,collision2,6561,0,"null"
OWF05,collision3,6561,0,"null"
OWF06,collision4,6561,0,"null"
OWF07,nonemptyOutputFraction,6561,0,"null"
OWF08,bestWorst,6561,1128,"[0,13,[\"7\",\"24\"],[\"1\",\"3\"]]"
OWF09,posteriorWorstCollision,6561,216,"[1,13,[\"1\",\"3\"],[\"3\",\"8\"]]"
OWF10,posteriorMaxSuccess,6561,1572,"[0,1,[\"5\",\"8\"],[\"1\",\"1\"]]"
OWF11,best1,6561,0,"null"
OWF12,best2,6561,0,"null"
OWF13,best3,6561,0,"null"
OWF14,collision2,6561,0,"null"
OWF15,collision3,6561,0,"null"
OWF16,collision4,6561,0,"null"
OWF17,nonemptyOutputFraction,6561,0,"null"
OWF18,bestWorst,6561,0,"null"
OWF19,posteriorWorstCollision,6561,0,"null"
OWF20,posteriorMaxSuccess,6561,0,"null"
OWF21,best1,6561,0,"null"
OWF22,best2,6561,6561,"[0,0,[\"1\",\"8\"],[\"1\",\"4\"]]"
OWF23,best3,6561,6561,"[0,0,[\"3\",\"16\"],[\"9\",\"16\"]]"
OWF24,collision2,6561,0,"null"
OWF25,collision3,6561,0,"null"
OWF26,collision4,6561,0,"null"
OWF27,nonemptyOutputFraction,6561,0,"null"
OWF28,bestWorst,6561,0,"null"
OWF29,posteriorWorstCollision,6561,0,"null"
OWF30,posteriorMaxSuccess,6561,0,"null"
OWF31,best1,6561,0,"null"
OWF32,best2,6561,0,"null"
OWF33,best3,6561,0,"null"
OWF34,collision2,6561,0,"null"
OWF35,collision3,6561,0,"null"
OWF36,collision4,6561,0,"null"
OWF37,nonemptyOutputFraction,6561,0,"null"
OWF38,bestWorst,6561,0,"null"
OWF39,posteriorWorstCollision,6561,0,"null"
OWF40,posteriorMaxSuccess,6561,0,"null"
OWF41,best1,6561,612,"[1,39,[\"3\",\"7\"],[\"1\",\"2\"]]"
OWF42,best2,6561,72,"[1,39,[\"5\",\"7\"],[\"3\",\"4\"]]"
OWF43,best3,6561,0,"null"
OWF44,collision2,6561,1548,"[1,12,[\"7\",\"15\"],[\"1\",\"2\"]]"
OWF45,collision3,6561,1620,"[1,3,[\"13\",\"40\"],[\"1\",\"3\"]]"
OWF46,collision4,6561,1836,"[1,3,[\"41\",\"160\"],[\"5\",\"18\"]]"
OWF47,nonemptyOutputFraction,6561,6480,"[0,1,[\"1\",\"5\"],[\"1\",\"4\"]]"
OWF48,bestWorst,6561,0,"null"
OWF49,posteriorWorstCollision,6561,0,"null"
OWF50,posteriorMaxSuccess,6561,0,"null"
```

## GI01–50: proposed completeness of invariant fingerprints

The five singles and the 45 ordered-listed pairs below are separately tested for completeness. Each pair is required to induce strictly more classes on the scanned universe than either constituent alone, so trivially redundant additions are not counted. Graphs are undirected, simple and can be disconnected. Adjacent transpositions generate all labelings; the orbit traversal covers 2,097,152 labeled graphs exactly within 1,044 orbits. Every collision between different orbit representatives is a rigorous unconditional counterexample. Five singles and 28 pairs collide immediately; 17 pairs happen to separate order seven.

All 17 local successes nevertheless fail universally. The 4×4 rook and Shrikhande graphs are both strongly regular with parameters (16,6,2,2). To replay use vertices Z4², edges joining equal row or equal column in the rook and difference in {±(1,0),±(0,1),±(1,1)} in Shrikhande. Counting common neighbors gives two for every distinct pair, and every vertex has six neighbors. Hence A²=4I+2J, so all adjacency traces, closed-walk and open-walk profiles, and (by L=6I−A) Laplacian traces agree. Degree, degree-neighborhood and WL profiles agree; diameter two gives equal distance profiles. Triangle counts per vertex and common-neighbor counts per edge agree as do induced triples (fixed edge count, two-edge path count and triangle count determine the four triple bins). Yet the rook has a 4-clique and Shrikhande does not: at any vertex the rook neighborhood induces 2K3 while the Shrikhande neighborhood induces C6. This gives counterexamples for 15 of the 17 surviving pairs, namely all those not relying on the clique or independence polynomial. For the remaining two, C8 and C4⊔C4 agree on WL and the clique polynomial (both 2-regular triangle-free, 8 vertices and 8 edges), and their complements agree on WL and the independence polynomial. Distinct connected-component structure in originals proves nonisomorphism, preserved by taking complements.

Bits encode undirected edges in the order (0,1),(0,2),...,(5,6). Pairs are unordered pairs of different orbits, not labeled graph pairs.
```csv
id,fingerprint,distinct7,collisionPairs7,first
GI01,degree,342,3282,"[202,2248]"
GI02,adjacency_trace,988,58,"[15,198]"
GI03,laplacian_trace,976,74,"[2296,2544]"
GI04,one_WL,1022,22,"[6808,39441]"
GI05,distance_rows,705,896,"[462,2381]"
GI06,degree+adjacency_trace,1044,0,"null"
GI07,degree+laplacian_trace,1006,38,"[2296,2544]"
GI08,degree+induced_triples,622,904,"[216,2321]"
GI09,degree+triangles_per_vertex,860,302,"[216,2321]"
GI10,degree+independent_polynomial,686,730,"[2265,2390]"
GI11,degree+clique_polynomial,686,730,"[216,2321]"
GI12,degree+edge_common_neighbors,836,337,"[216,2321]"
GI13,degree+edge_triangle_signature,965,114,"[216,2321]"
GI14,adjacency_trace+laplacian_trace,1044,0,"null"
GI15,adjacency_trace+one_WL,1044,0,"null"
GI16,adjacency_trace+distance_rows,1044,0,"null"
GI17,adjacency_trace+induced_triples,1015,29,"[92,202]"
GI18,adjacency_trace+degree_joint_edges,1044,0,"null"
GI19,adjacency_trace+neighborhood_degrees,1044,0,"null"
GI20,adjacency_trace+triangles_per_vertex,1022,23,"[15,198]"
GI21,adjacency_trace+independent_polynomial,1023,21,"[2547,2875]"
GI22,adjacency_trace+clique_polynomial,998,47,"[15,198]"
GI23,adjacency_trace+edge_common_neighbors,1018,27,"[15,198]"
GI24,adjacency_trace+vertex_open_walk_rows,1044,0,"null"
GI25,adjacency_trace+edge_triangle_signature,1031,14,"[15,198]"
GI26,laplacian_trace+one_WL,1044,0,"null"
GI27,laplacian_trace+distance_rows,1031,13,"[40573,40574]"
GI28,laplacian_trace+induced_triples,1006,38,"[2296,2544]"
GI29,laplacian_trace+degree_joint_edges,1044,0,"null"
GI30,laplacian_trace+neighborhood_degrees,1044,0,"null"
GI31,laplacian_trace+triangles_per_vertex,1026,18,"[2296,2544]"
GI32,laplacian_trace+independent_polynomial,1020,24,"[2936,6577]"
GI33,laplacian_trace+clique_polynomial,1020,24,"[2296,2544]"
GI34,laplacian_trace+edge_common_neighbors,1026,18,"[2296,2544]"
GI35,laplacian_trace+vertex_open_walk_rows,1044,0,"null"
GI36,laplacian_trace+edge_triangle_signature,1038,6,"[2296,2544]"
GI37,one_WL+distance_rows,1030,14,"[7068,39509]"
GI38,one_WL+induced_triples,1044,0,"null"
GI39,one_WL+triangles_per_vertex,1044,0,"null"
GI40,one_WL+independent_polynomial,1044,0,"null"
GI41,one_WL+clique_polynomial,1044,0,"null"
GI42,one_WL+edge_common_neighbors,1044,0,"null"
GI43,one_WL+edge_triangle_signature,1044,0,"null"
GI44,distance_rows+induced_triples,894,238,"[7093,39542]"
GI45,distance_rows+degree_joint_edges,933,149,"[7068,39509]"
GI46,distance_rows+neighborhood_degrees,1000,50,"[7068,39509]"
GI47,distance_rows+triangles_per_vertex,1026,18,"[7093,39542]"
GI48,distance_rows+independent_polynomial,901,231,"[39517,39642]"
GI49,distance_rows+clique_polynomial,945,140,"[7093,39542]"
GI50,distance_rows+edge_common_neighbors,1012,33,"[7093,39542]"
```

## Exact replay: JavaScript

Execute each block separately (Node.js works, wrap in `console.log((()=>{ ... })())` because replay ends with return).
### OWF
```js

const n=4,A=Array.from({length:81},(_,k)=>Array.from({length:n},(_,i)=>Math.floor(k/3**i)%3)), names=["best1","best2","best3","collision2","collision3","collision4","nonemptyOutputFraction","bestWorst","posteriorWorstCollision","posteriorMaxSuccess"];
function g(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);const d=g(a,b);return [a/d,b/d];}
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d),mul=([a,b],[c,d])=>rat(a*c,b*d),cmp=([a,b],[c,d])=>a*d===b*c?0:(a*d>b*c?1:-1);
function measures(mat){
 const cols=mat[0].map((_,o)=>mat.map(row=>row[o]).sort((a,b)=>b-a)).filter(c=>c[0]>0),tot=cols.reduce((t,c)=>t+c.reduce((a,b)=>a+b),0);
 const ss=cols.map(c=>c.reduce((a,b)=>a+b));
 const f=[],sum=k=>cols.reduce((a,c)=>a+c.slice(0,k).reduce((a,b)=>a+b,0),0);
 for(let k=1;k<=3;k++)f.push(rat(sum(k),tot));
 for(let k=2;k<=4;k++){let a=rat(0);cols.forEach((c,j)=>a=add(a,rat(c.reduce((a,v)=>a+BigInt(v)**BigInt(k),0n),BigInt(tot)*BigInt(ss[j])**BigInt(k-1))));f.push(a);}
 f.push(rat(cols.length,tot));const r=cols.map((c,j)=>rat(c[0],ss[j])).sort(cmp);
 f.push(r[0]);f.push(cols.map((c,j)=>rat(c.reduce((a,v)=>a+v*v,0),ss[j]**2)).sort(cmp)[0]);f.push(r.at(-1));return f;
}
const stats=Array.from({length:5},()=>names.map(name=>({name,n:0,fail:0,first:null})));
function ck(t,i,j,as,bs,exact=false){as.forEach((a,k)=>{const s=stats[t][k];s.n++;const d=cmp(a,bs[k]);if(exact?d!==0:d<0){s.fail++;if(!s.first)s.first=[i,j,a.map(String),bs[k].map(String)];}});}
const chan=A.map(a=>a.map(x=>Array.from({length:3},(_,k)=>+(k===x)))),base=chan.map(measures);
for(let i=0;i<81;i++)for(let j=0;j<81;j++){
 const a=A[i],b=A[j];
 const mix=measures(a.map((x,k)=>Array.from({length:3},(_,o)=>+(o===x)+(o===b[k]))));
 ck(0,i,j,base[i].map((x,k)=>mul(add(x,base[j][k]),rat(1,2))),mix);
 const joint=measures(a.map((x,k)=>Array.from({length:9},(_,o)=>+(o===3*x+b[k]))));
 ck(1,i,j,joint,base[i]);
 const tensor=measures(a.flatMap(x=>b.map(y=>Array.from({length:9},(_,o)=>+(o===3*x+y)))));
 ck(2,i,j,tensor,base[i].map((x,k)=>mul(x,base[j][k])),true);
 const merge=measures(a.map((x,k)=>Array.from({length:3},(_,o)=>+(o===b[x])))); ck(3,i,j,base[i],merge);
 const reweight=measures(a.map((x,k)=>Array.from({length:3},(_,o)=>+(o===x)*(1+b[k]))));ck(4,i,j,reweight,base[i]);
}
return stats;
```
### GI
```js

const n=7,L=[],ib=Array.from({length:n},()=>Array(n).fill(0));
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){ib[a][b]=ib[b][a]=1<<L.length;L.push([a,b]);}
const N=1<<L.length, vis=new Uint8Array(N);
const trans=Array.from({length:n-1},(_,i)=>L.map(([a,b])=>ib[a===i?i+1:a===i+1?i:a][b===i?i+1:b===i+1?i:b]));
function orbit(m){const q=[m];vis[m]=1;for(let i=0;i<q.length;i++)for(const p of trans){let z=0;for(let x=q[i];x;x&=x-1)z|=p[31-Math.clz32(x&-x)];if(!vis[z]) {vis[z]=1;q.push(z);}}return q.length;}
const labels=['degree','adjacency_trace','laplacian_trace','one_WL','distance_rows','induced_triples','degree_joint_edges','neighborhood_degrees','triangles_per_vertex','closed_walk_rows','independent_polynomial','clique_polynomial','edge_common_neighbors','vertex_open_walk_rows','edge_triangle_signature'];
const ps=labels.map((_,i)=>[i]);for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++)ps.push([i,j]);
const st=ps.map(p=>({p:p.map(i=>labels[i]),m:new Map(),pairs:0,first:null}));
const idx=()=>Array.from({length:n},(_,i)=>i), sort=v=>v.sort((a,b)=>a-b), ss=v=>v.sort().join(';');
const multiply=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));
function walk(a){let p=a,diag=a.map(()=>[]),tr=[];for(let k=1;k<=n;k++){let s=0;for(let i=0;i<n;i++){diag[i].push(p[i][i]);s+=p[i][i];}tr.push(s);if(k<n)p=multiply(p,a);}return [tr.join(','),ss(diag.map(x=>x.join(','))),diag.map(x=>x[2]/2)];}
let reps=0,labelsCovered=0;
for(let m=0;m<N;m++)if(!vis[m]){
 labelsCovered+=orbit(m);reps++;
 const a=idx().map(i=>idx().map(j=>+(!!(m&ib[i][j])))),d=a.map(r=>r.reduce((s,v)=>s+v,0));
 const l=a.map((r,i)=>r.map((v,j)=>i===j?d[i]:-v)), aw=walk(a),lw=walk(l);
 const dist=a.map((r,i)=>r.map((v,j)=>i===j?0:v?1:n));for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++) dist[i][j]=Math.min(dist[i][j],dist[i][k]+dist[k][j]);
 let color=d.slice(); const hist=[];for(let t=0;t<n;t++){
    // Canonical color names for this graph + preserve the full signature vocabulary.
    const km=a.map((r,i)=>color[i]+'|'+sort(color.filter((_,j)=>r[j])).join(','));
    const vocab=[...new Set(km)].sort();hist.push(ss(km.slice()));color=km.map(s=>vocab.indexOf(s));
 }
 const triple=[0,0,0,0];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)triple[a[i][j]+a[i][k]+a[j][k]]++;
 const ind=Array(n+1).fill(0),cli=ind.slice();
 for(let mask=0;mask<1<<n;mask++){const ids=idx().filter(i=>(mask>>i)&1);let x=0;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)x+=a[ids[i]][ids[j]];if(!x)ind[ids.length]++;if(2*x===ids.length*(ids.length-1))cli[ids.length]++;}
 const ec=L.filter(([i,j])=>a[i][j]).map(([i,j])=>[i,j,a[i].reduce((s,v,k)=>s+v*a[j][k],0)]);
 let vv=d.slice(),ow=d.map(()=>[]);for(let t=0;t<n;t++){vv.forEach((v,i)=>ow[i].push(v));vv=a.map(r=>r.reduce((s,v,i)=>s+v*vv[i],0));}
 const f=[sort(d.slice()).join(','),aw[0],lw[0],hist.join('/'),ss(dist.map(r=>sort(r).join(','))),triple.join(','),ss(L.filter(([i,j])=>a[i][j]).map(([i,j])=>sort([d[i],d[j]]).join(','))),ss(a.map((r,i)=>d[i]+'|'+sort(d.filter((_,j)=>r[j])).join(','))),sort(aw[2]).join(','),aw[1],ind.join(','),cli.join(','),sort(ec.map(x=>x[2])).join(','),ss(ow.map(x=>x.join(','))),ss(ec.map(([i,j,k])=>sort([aw[2][i],aw[2][j]]).join(',')+'|'+k))];
 ps.forEach((p,k)=>{const s=st[k],key=p.map(i=>f[i]).join('#');let e=s.m.get(key);if(!e){e=[0,m];s.m.set(key,e);}else if(!s.first)s.first=[e[1],m];s.pairs+=e[0]++;});
}
const use=st.slice(0,5).concat(st.slice(labels.length).filter((s,k)=>ps[k+labels.length].every(i=>s.m.size>st[i].m.size)).slice(0,45));
if(use.length!==50)throw Error('only '+use.length);
return {reps,labelsCovered,stats:use.map(({p,m,pairs,first})=>({p,distinct:m.size,pairs,first}))};
```

## BOOL01–50: exact four-input complexity comparisons

Enumerate all 65,536 four-input truth tables, bit x being f(x). The first 45 claims each compare two measures from a fixed ten-measure basis, taken once in the direction displayed. Last five are targeted tests versus lambda squared, the square of the maximum singular value of the even-to-odd sensitivity adjacency matrix B. For an integer threshold t, lambda squared < t exactly if tI−BB^T is positive definite; use Sylvester's criterion and fraction-free BigInt elimination on the leading principal minors. This avoids numerical uncertainty. The truth-table measures are maximum sensitivity s, maximum block sensitivity bs (exact dynamic programming over all disjoint blocks), multilinear degrees over R and F2, maximum certificate complexity conditioned on output 0 or 1 (zero when absent), minimum certificate complexity, optimal worst-case deterministic decision tree depth D, essential-variable count, average sensitivity, then Fourier sparsity of the sign function (-1)^f and the size of a maximum matching of the sensitivity graph.

19 inequalities have no counterexample in four inputs. 31 are exactly refuted. In particular every four-input decision tree satisfies D≤λ², and so do both output-specific certificate costs. This statement is a finite exhaustive result, not a universal bound on D. Fourier sparsity is not bounded by λ² even for a constant function (one nonzero Fourier coefficient and λ=0). The matching bound fails even for dictatorship (perfect matching on the full cube, λ=1). Familiar relationships such as s≤bs, degrees≤D and D≤number of essential variables are standard controls, not claimed novel.

CSV first is the smallest function bitmask refuting the row; -1 is no violation.
```csv
id,left,right,checks,fail,first
BOOL01,s,bs,65536,0,-1
BOOL02,s,degreeR,65536,3792,24
BOOL03,s,degree2,65536,18798,6
BOOL04,s,C0,65536,16828,1
BOOL05,s,C1,65536,16828,127
BOOL06,s,minC,65536,63368,1
BOOL07,s,D,65536,0,-1
BOOL08,s,ess,65536,0,-1
BOOL09,s,avgS,65536,65480,1
BOOL10,bs,degreeR,65536,3816,24
BOOL11,bs,degree2,65536,18822,6
BOOL12,bs,C0,65536,16828,1
BOOL13,bs,C1,65536,16828,127
BOOL14,bs,minC,65536,63368,1
BOOL15,bs,D,65536,0,-1
BOOL16,bs,ess,65536,0,-1
BOOL17,bs,avgS,65536,65504,1
BOOL18,degreeR,degree2,65536,20558,6
BOOL19,degreeR,C0,65536,33716,1
BOOL20,degreeR,C1,65536,33716,7
BOOL21,degreeR,minC,65536,64104,1
BOOL22,degreeR,D,65536,0,-1
BOOL23,degreeR,ess,65536,0,-1
BOOL24,degreeR,avgS,65536,65480,1
BOOL25,degree2,C0,65536,23440,1
BOOL26,degree2,C1,65536,23440,7
BOOL27,degree2,minC,65536,60000,1
BOOL28,degree2,D,65536,0,-1
BOOL29,degree2,ess,65536,0,-1
BOOL30,degree2,avgS,65536,63552,1
BOOL31,C0,C1,65536,16828,127
BOOL32,C0,minC,65536,59380,6
BOOL33,C0,D,65536,0,-1
BOOL34,C0,ess,65536,0,-1
BOOL35,C0,avgS,65536,65412,1
BOOL36,C1,minC,65536,59380,1
BOOL37,C1,D,65536,0,-1
BOOL38,C1,ess,65536,0,-1
BOOL39,C1,avgS,65536,65412,1
BOOL40,minC,D,65536,0,-1
BOOL41,minC,ess,65536,0,-1
BOOL42,minC,avgS,65536,26536,1
BOOL43,D,ess,65536,0,-1
BOOL44,D,avgS,65536,65504,1
BOOL45,ess,avgS,65536,65504,1
BOOL46,C0,lambdaSquared,65536,0,-1
BOOL47,C1,lambdaSquared,65536,0,-1
BOOL48,D,lambdaSquared,65536,0,-1
BOOL49,fourierSparsity,lambdaSquared,65536,62754,0
BOOL50,maxMatching,lambdaSquared,65536,25484,15
```
### BOOL exact replay
```js

const pop=x=>x===0?0:1+pop(x&(x-1));
const labels=["s","bs","degreeR","degree2","C0","C1","minC","D","ess","avgS","monoCompMax","monoCompCount","fourierSparsity","maxMatching","lambdaSquared"];
const M=[],pairs=[];
for(let i=0;i<10;i++) for(let j=i+1;j<10;j++)pairs.push([i,j]);
for(const p of [[4,14],[5,14],[7,14],[12,14],[13,14]])pairs.push(p);
const stats=pairs.map(([i,j])=>[labels[i],labels[j],0,-1]);
for(let f=0;f<65536;f++){
  const y=Array.from({length:16},(_,x)=>(f>>x)&1), s0=y.map((v,x)=>[1,2,4,8].filter(a=>y[x^a]!==v).length);
  let b=0,c0=0,c1=0,cmin=4,ess=0;
  for(let x=0;x<16;x++){ 
    const dp=Array(16).fill(0);
    for(let m=1;m<16;m++)for(let q=m;q;q=(q-1)&m) if(y[x^q]!==y[x])dp[m]=Math.max(dp[m],1+dp[m^q]);
    b=Math.max(b,dp[15]); let c=4;
    for(let m=0;m<16;m++){let good=true;for(let q=m;;q=(q-1)&m){if(y[x^q]!==y[x]) {good=false;break;} if(!q)break;}if(good)c=Math.min(c,4-pop(m));}
    if(y[x])c1=Math.max(c1,c);else c0=Math.max(c0,c);cmin=Math.min(cmin,c);
    for(const a of [1,2,4,8]) if(y[x^a]!==y[x])ess|=a;
  }
  let co=y.slice();for(const a of [1,2,4,8])for(let x=0;x<16;x++)if(x&a)co[x]-=co[x^a];
  const dR=Math.max(0,...co.map((v,m)=>v?pop(m):0)),d2=Math.max(0,...co.map((v,m)=>(v&1)?pop(m):0));
  const memo={};function tree(x,m){const k=x+16*m;if(k in memo)return memo[k];let same=true;for(let q=m;;q=(q-1)&m){if(y[x^q]!==y[x]){same=false;break;}if(!q)break;}if(same)return memo[k]=0;let v=4;for(const a of [1,2,4,8])if(m&a)v=Math.min(v,1+Math.max(tree(x,m^a),tree(x^a,m^a)));return memo[k]=v;}
  const seen=new Set();let mc=0,cc=0;
  for(let x=0;x<16;x++)if(!seen.has(x)){cc++;const stack=[x];seen.add(x);for(let z=0;z<stack.length;z++)for(const a of [1,2,4,8]){const u=stack[z]^a;if(y[u]===y[x]&&!seen.has(u)){stack.push(u);seen.add(u);}}mc=Math.max(mc,stack.length);}
  let four=0;for(let m=0;m<16;m++){let w=0;for(let x=0;x<16;x++)w+=((y[x]+pop(x&m))&1)?-1:1;if(w)four++;}
  const dest=Array(16).fill(-1);function match(x,ss){for(const a of [1,2,4,8]){const z=x^a;if(y[x]===y[z]||ss.has(z))continue;ss.add(z);if(dest[z]<0||match(dest[z],ss)){dest[z]=x;return true;}}return false;}
  let ma=0;for(let x=0;x<16;x++)if(!(pop(x)&1)&&match(x,new Set()))ma++;
  const v=[Math.max(...s0),b,dR,d2,c0,c1,cmin,tree(0,15),pop(ess),s0.reduce((a,b)=>a+b)/16,mc,cc,four,ma];

  const ev=[0,3,5,6,9,10,12,15], od=[1,2,4,7,8,11,13,14];
  const B=ev.map(x=>od.map(z=>+(pop(x^z)===1&&y[x]!==y[z])));
  const G=B.map(u=>B.map(w=>u.reduce((a,b,i)=>a+b*w[i],0)));
  const checked={};
  function spectralFail(t){
    if(t in checked)return checked[t];
    const A=G.map((r,i)=>r.map((v,j)=>BigInt(i===j?t-v:-v)));
    let old=1n;
    for(let k=0;k<8;k++){const a=A[k][k];if(a<=0)return checked[t]=false;
      for(let i=k+1;i<8;i++)for(let j=k+1;j<8;j++){
        const num=a*A[i][j]-A[i][k]*A[k][j];
        if(num%old!==0n)throw Error('inexact determinant division');
        A[i][j]=num/old;
      }
      old=a;
    }
    return checked[t]=true;
  }
  pairs.forEach(([a,b],k)=>{if(b===14?spectralFail(v[a]):v[a]>v[b]){stats[k][2]++;if(stats[k][3]<0)stats[k][3]=f;}});
}
return stats;
```
