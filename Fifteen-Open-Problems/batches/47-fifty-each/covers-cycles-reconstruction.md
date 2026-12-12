# 150 exact graph hypotheses

This contains exactly 150 newly tested structural hypotheses, 50 apiece for orientable CDC, Erdős–Gyárfás and graph reconstruction. The test instances and method variants are not counted as separate hypotheses. No publication/record priority asserted.

## CDC01–50: port signatures realizable in a rigid 5-pole

An oriented 5-color cycle cover of a cubic graph uses a directed triangle of 3 colors at each vertex; its three ordered arcs can be assigned to that vertex's labeled ports in 120 ways. We fixed a new internally connected rigid nine-vertex fragment, with each degree-2 vertex 0..4 possessing one fixed boundary port. Internal adjacency lists: [[6,8],[2,5],[1,7],[5,7],[7,8],[1,3,6],[0,5,8],[2,3,4],[0,4,6]]. Enumerating all degree-preserving permutations proves rigidity, so labeling the five boundary ports does not duplicate hypotheses via fragment automorphisms. Global color permutation and global direction reversal are already quotiented by canonical restricted-growth strings. We take 50 different signatures, by a fixed deterministic ordering of the 112 locally balanced orbits (these configurations had not previously been tested for realizability in this fragment). Each row's hypothesis is that its prescribed orientation-pair word can actually be extended. Exact arc consistency + exhaustive branching, uncapped, gives 24 SAT and 26 UNSAT, with 1–3 nodes per case. Every positive assignment independently checks edge reversal and color balance. This is a fixed-fragment compatibility table, not a result on all 5-cuts or all Jaeger instances.

```csv
id,canonical_signature,verdict,branch_nodes
CDC01,0101101220,SAT,3
CDC02,0101122010,SAT,3
CDC03,0102102110,SAT,3
CDC04,0102201220,SAT,3
CDC05,0102211010,UNSAT,1
CDC06,0110021021,UNSAT,1
CDC07,0110100221,UNSAT,1
CDC08,0110122001,UNSAT,1
CDC09,0112012010,UNSAT,1
CDC10,0112100120,SAT,3
CDC11,0112122021,UNSAT,1
CDC12,0112200110,UNSAT,1
CDC13,0112201001,UNSAT,1
CDC14,0112202002,UNSAT,1
CDC15,0112211220,UNSAT,1
CDC16,0102102330,SAT,2
CDC17,0102132030,SAT,2
CDC18,0102201330,SAT,2
CDC19,0102231030,UNSAT,1
CDC20,0102301023,SAT,2
CDC21,0102302013,UNSAT,1
CDC22,0110022330,UNSAT,1
CDC23,0110122331,UNSAT,1
CDC24,0110230230,SAT,2
CDC25,0112032030,SAT,2
CDC26,0112102331,SAT,2
CDC27,0112132031,UNSAT,1
CDC28,0112133021,SAT,2
CDC29,0112200330,UNSAT,1
CDC30,0112202332,SAT,2
CDC31,0112203113,UNSAT,1
CDC32,0112211330,SAT,3
CDC33,0112231031,UNSAT,1
CDC34,0112233110,SAT,2
CDC35,0112300320,SAT,2
CDC36,0112302003,UNSAT,1
CDC37,0112311023,SAT,2
CDC38,0112312013,UNSAT,1
CDC39,0112322023,UNSAT,1
CDC40,0123021030,UNSAT,1
CDC41,0123100230,SAT,2
CDC42,0123121031,SAT,2
CDC43,0123123110,SAT,2
CDC44,0123133032,UNSAT,1
CDC45,0123321220,SAT,3
CDC46,0110233442,UNSAT,1
CDC47,0112233440,UNSAT,1
CDC48,0112302443,SAT,2
CDC49,0112342043,UNSAT,1
CDC50,0112344023,SAT,2
```

```js
function findGraph(){
let z=117366573;function rand(){z^=z<<13;z^=z>>>17;z^=z<<5;return z>>>0;}
for(let t=0;t<100000;t++){const n=9,L=[];for(let i=0;i<n;i++)for(let j=0;j<(i<5?2:3);j++)L.push(i);for(let i=L.length-1;i>0;i--){const j=rand()%(i+1);[L[i],L[j]]=[L[j],L[i]];}
const A=Array.from({length:n},()=>[]);let ok=true;
for(let i=0;i<L.length;i+=2){const a=L[i],b=L[i+1];if(a===b||A[a].includes(b)){ok=false;break;}A[a].push(b);A[b].push(a);}
if(!ok)continue;const done=new Set([0]);for(const x of done)for(const y of A[x])done.add(y);if(done.size!==n)continue;
const f=Array(n).fill(-1);let ns=0;function go(k,mask){if(k===n){ns++;return;}for(let j=0;j<n;j++)if(!(mask>>j&1)&&A[k].length===A[j].length&&f.every((x,l)=>x<0||A[k].includes(l)===A[j].includes(x))){f[k]=j;go(k+1,mask|1<<j);f[k]=-1;}}go(0,0);
if(ns===1)return A.map(r=>r.sort((a,b)=>a-b));}}
function run(H){
const n=H.length,L=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)for(let c=0;c<5;c++)if(c!==a&&c!==b)for(const e of [[5*a+b,5*b+c,5*c+a],[5*a+b,5*c+a,5*b+c]])L.push(e);
const F=L.map((_,i)=>1n<<BigInt(i)),K=Array.from({length:3},()=>Array(25).fill(0n));
for(let i=0;i<L.length;i++)for(let p=0;p<3;p++)K[p][L[i][p]]|=F[i];
const rev=x=>5*(x%5)+((x/5)|0), all=(1n<<BigInt(L.length))-1n;
function norm(a,flip){const M=new Map,B=[];for(let [x,y] of a){if(flip)[x,y]=[y,x];for(const k of [x,y]){if(!M.has(k))M.set(k,M.size);B.push(M.get(k));}}return B.join('');}
const O=new Set,W=Array(5).fill(0);function orbit(a){if(a.length===5){if(W.some(Boolean))return;const x=norm(a,false),y=norm(a,true);O.add(x<y?x:y);return;}
for(let x=0;x<5;x++)for(let y=0;y<5;y++)if(x!==y){W[x]++;W[y]--;a.push([x,y]);orbit(a);a.pop();W[x]--;W[y]++;}}orbit([]);
const sorted=[...O].sort((a,b)=>Math.max(...a)-Math.max(...b)||a.localeCompare(b));const choices=sorted.filter((_,i)=>i%2===0).slice(0,50);
const output=[];
for(let w=0;w<choices.length;w++){
 const w0=choices[w],sig=Array.from({length:5},(_,i)=>5*Number(w0[2*i])+Number(w0[2*i+1]));
 const X=Array(n).fill(all);for(let i=0;i<5;i++)X[i]=K[2][sig[i]];let nodes=0;
 function dfs(V,q){nodes++;for(let t=0;t<q.length;t++){const v=q[t];for(let p=0;p<H[v].length;p++){const u=H[v][p],r=H[u].indexOf(v);let m=0n;for(let c=0;c<25;c++)if(V[v]&K[p][c])m|=K[r][rev(c)];m&=V[u];if(!m)return;if(m!==V[u]){V[u]=m;q.push(u);}}}
 let j=V.findIndex(x=>x&(x-1n));if(j<0)return V.map(x=>L[F.indexOf(x)]);
 for(let i=0;i<L.length;i++)if(F[i]&V[j]){const U=V.slice();U[j]=F[i];const a=dfs(U,[j]);if(a)return a;}
 }
 const witness=dfs(X,[0,1,2,3,4]);if(witness){for(let v=0;v<n;v++){let f=Array(5).fill(0);for(let p=0;p<3;p++){const z=witness[v][p];f[z%5]--;f[(z/5)|0]++;if(p<H[v].length){const u=H[v][p];if(witness[u][H[u].indexOf(v)]!==rev(z))throw Error('edge');}else if(z!==sig[v])throw Error('port');}if(f.some(Boolean))throw Error('flow');}}
 output.push({id:`CDC${String(w+1).padStart(2,'0')}`,signature:w0,feasible:!!witness,nodes,witness});
}
return {boundaryOrbits:O.size,graph:H,results:output};}
console.log(JSON.stringify(run(findGraph())));
```

## EG01–50: C32 template viability in the C6 involution case

A substantial new obstruction: a **connected cubic Cayley graph on 912 vertices** has abelian normal subgroup and cyclic quotient C6 but no C4 or C8 or C16; it has C32. Present A=Z/152, α(x)=69x, p⁶=z=114, and t=a p³ with a=1. Use S={p,p^-1,t}. α⁶=1 and α(z)=z, and α³(a)=37 gives t²=a+37+114=0, so t is an involution. This defines the group by coordinates (x,i), with multiplication (x,i)(y,j)=(x+αⁱy+[i+j≥6]z, i+j mod6); normality, associativity and involution are direct, and a=t p^-3 generates A. Exact meet-in-middle search enumerates all simple half-paths of length 2,4,8 from the identity. Two such paths with same endpoint and disjoint interiors are equivalent to a simple cycle of twice that length. Translation symmetry makes the test global. No matches at 4/8/16; explicit C32 word 11111111111111112021111202111111 (0=p,1=p^-1,2=t). No minimality or priority claim. In a separate rank-four model, A=(Z/37)^4, α(a0)=a1, α(a1)=a2, α(a2)=−a0−z, αz=z, p⁶=z, t=a0 p³. The same normal-form enumeration over the integer free A finds no 4/8/16 words; all differences along closed paths of length≤32 have coordinate absolute values≤32, so reduction mod37 preserves these tests and the generic C32 witness. The finite cyclic 912 example is the smaller result.

The 50 explicit universal normal-form C32 words below are inequivalent under cyclic shifts, reversal of orientation and simultaneous p↔p^-1 (fixed t). They are all simple in the free normal-form model. To test distinct structural templates, each hypothesis asks whether its fixed word survives as a simple cycle in every finite cyclic-kernel presentation in a declared bank: a=1, m=6..168, α scalar k with k^6=1, k³≠1 and z=−1−k³ fixed. 817 presentations; no word survives all 817. However, complete half-path searches show that exactly four bank cases have no simpler dyadic cycle 4/8/16: (m,k,z)=(152,69,114),(152,141,114),(168,5,42),(168,101,42). **Every one of the 50 survives all four hard cases**. Thus every one of the 817 bank presentations has a dyadic cycle ≤32. This is a bounded test, not a general C6 theorem and not 817 hypotheses. No prior priority claimed. Closest literature for overlap is [Burkhart](https://arxiv.org/abs/2611.05060), which does not establish a uniform ≤16 bound on this family.

```csv
id,generic_closed_cycle_word,finite_pass,finite_fail,hard_four_pass
EG01,00000000000000211111211112111112,379,438,4
EG02,00000000000002111111111120211112,126,691,4
EG03,00000000000002111112111121212112,126,691,4
EG04,00000000000002111112112121211112,126,691,4
EG05,00000000000020021111111111112112,126,691,4
EG06,00000000000020021111112111111112,126,691,4
EG07,00000000000020211111111212112112,126,691,4
EG08,00000000000020211111112112121112,378,439,4
EG09,00000000000020211111211111121212,364,453,4
EG10,00000000000020211112111111211212,378,439,4
EG11,00000000000020211121111112111212,378,439,4
EG12,00000000000020211211111112112112,126,691,4
EG13,00000000000020211211111121111212,378,439,4
EG14,00000000000020211212111111112112,126,691,4
EG15,00000000000020211212112111111112,126,691,4
EG16,00000000000020212111111112121112,378,439,4
EG17,00000000000020212111111211111212,378,439,4
EG18,00000000000020212112111111121112,378,439,4
EG19,00000000000020212112121111111112,378,439,4
EG20,00000000000021111120211111121212,365,452,4
EG21,00000000000021111121211111120212,378,439,4
EG22,00000000000021111121212112121212,324,493,4
EG23,00000000000021111202111111212112,126,691,4
EG24,00000000000021111211112021111212,126,691,4
EG25,00000000000021111212111111202112,126,691,4
EG26,00000000000021111212121121212112,126,691,4
EG27,00000000000021112021111112121112,379,438,4
EG28,00000000000021112021111211111212,379,438,4
EG29,00000000000021112111112111120212,378,439,4
EG30,00000000000021112111120211112112,126,691,4
EG31,00000000000021112121121121121212,365,452,4
EG32,00000000000021112121211112121212,324,493,4
EG33,00000000000021112121211212121112,338,479,4
EG34,00000000000021120211112111112112,126,691,4
EG35,00000000000021121121211121121212,112,705,4
EG36,00000000000021121212111121212112,126,691,4
EG37,00000000000021211121211211121212,324,493,4
EG38,00000000000021211211211211211212,379,438,4
EG39,00000000000021211211212111121212,365,452,4
EG40,00000000000021212121111112121212,324,493,4
EG41,00000000000200212112112111111112,160,657,4
EG42,00000000000200212121111211111112,412,405,4
EG43,00000000000211111111112020211212,146,671,4
EG44,00000000000211111111112121200212,146,671,4
EG45,00000000000211111111202021111212,146,671,4
EG46,00000000000211111112002121211112,160,657,4
EG47,00000000000211111112111120202112,160,657,4
EG48,00000000000211111112112020211112,160,657,4
EG49,00000000000211111211212120211212,146,671,4
EG50,00000000000211111212112120212112,160,657,4
```

Standalone exact data generation and verification (no randomness):
```js
function find(L,limit=1e9){
 const off=[1,-1,3],q=6,a=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[-1,0,0,-1],[0,-1,0,-1],[0,0,-1,-1]],inv=[1,0,2];
 function step([j,...v],g){let x=j+off[g],r=(x+q)%q;v[3]+=(x-r)/q;if(g===2)v=v.map((u,k)=>u+a[j][k]);return [r,...v];}
 function norm(x){return x.join(',');}const B=new Map,zero=[0,0,0,0,0],rows=new Map;
 function canon(w){let b=w.join('');for(const wr of [w,[...w].reverse().map(x=>inv[x])])for(const sw of [wr,wr.map(x=>inv[x])])for(let i=0;i<w.length;i++){const z=[...sw.slice(i),...sw.slice(0,i)].join('');if(z<b)b=z;}return b;}
 function go(P,V,W){if(rows.size>=limit)return;const x=P.at(-1),id=norm(x);if(W.length===L){const bank=B.get(id)??[];for(const [G,F] of bank){if(F.slice(1,-1).some(y=>V.has(norm(y))))continue;const w=[...W,...[...G].reverse().map(g=>inv[g])];const key=canon(w);if(!rows.has(key))rows.set(key,1);if(rows.size>=limit)break;}bank.push([W,P]);B.set(id,bank);return;}
 for(let g=0;g<3;g++){const y=step(x,g),r=norm(y);if(!V.has(r)){V.add(r);go([...P,y],V,[...W,g]);V.delete(r);}}}
go([zero],new Set([norm(zero)]),[]);return [...rows.keys()].sort();}
const G=find(16,50);
console.log(JSON.stringify([2,4,8].map(x=>[x,find(x)])));
function run(words){
 const out=words.map((w,i)=>({id:`EG${String(i+1).padStart(2,'0')}`,word:w,prediction:"simple C32 in all tested cyclic-kernel presentations",pass:0,fail:0,firstFail:null,hardPass:0,hardFail:0}));
 const cases=[];for(let m=6;m<=168;m++)for(let k=1;k<m;k++){
const mod=x=>(x%m+m)%m,rs=[1];for(let j=1;j<=6;j++)rs.push(mod(k*rs.at(-1)));if(rs[6]!==1||rs[3]===1)continue;
const z=mod(-1-rs[3]);if(mod(k*z-z)!==0)continue;cases.push({m,k,z,rs});
}
const H=[[152,69],[152,141],[168,5],[168,101]];
for(const {m,k,z,rs} of cases){const mod=x=>(x%m+m)%m;const hard=H.some(([a,b])=>m===a&&k===b);
for(const o of out){const P=new Set;let x=0,j=0;for(const c of o.word){P.add(j*m+x);const y=j+[1,-1,3][Number(c)],r=(y+6)%6;x=mod(x+(y-r)/6*z+(c==='2'?rs[j]:0));j=r;}
if(j||x||P.size!==32){o.fail++;o.firstFail??={m,k,z};if(hard)o.hardFail++;}else{o.pass++;if(hard)o.hardPass++;}}
}
return {cases:cases.length,results:out};
}
console.log(JSON.stringify(run(G)));
```
For exact hard-set classification rerun separately:
```js
function find(N=400){
const outs=[];
for(let m=2;m<=N;m++)for(let k=1;k<m;k++){
const mod=x=>(x%m+m)%m,rs=[1];for(let j=1;j<=6;j++)rs.push(mod(k*rs.at(-1)));if(rs[6]!==1||rs[3]===1)continue;
const z=mod(-1-rs[3]);if(mod(k*z-z)!==0)continue;
function walk(L){const D=new Map,V=new Set([0]),off=[1,-1,3],inv=[1,0,2];
function go(i,x,w,S){const q=i*m+x;if(w.length===L){const old=D.get(q)??[];for(const [t,C] of old)if(C.slice(1,-1).every(y=>!V.has(y)))return [...w,...[...t].reverse().map(c=>inv[c])].join('');old.push([w,S]);D.set(q,old);return null;}
for(let c=0;c<3;c++){let j=i+off[c],r=(j+6)%6,y=mod(x+(j-r)/6*z+(c===2?rs[i]:0)),f=r*m+y;if(!V.has(f)){V.add(f);const ans=go(r,y,[...w,c],[...S,f]);if(ans)return ans;V.delete(f);}}return null;}
return go(0,0,[],[0]);}
if(walk(2)||walk(4)||walk(8))continue;outs.push({m,k,z,n:6*m});
}
return outs;}
console.log(JSON.stringify(find(168)));
```
For explicit C32 witness search on the first cases rerun separately:
```js
function find(N=400){
const outs=[];
for(let m=2;m<=N;m++)for(let k=1;k<m;k++){
const mod=x=>(x%m+m)%m,rs=[1];for(let j=1;j<=6;j++)rs.push(mod(k*rs.at(-1)));if(rs[6]!==1||rs[3]===1)continue;
const z=mod(-1-rs[3]);if(mod(k*z-z)!==0)continue;
function walk(L){const D=new Map,V=new Set([0]),off=[1,-1,3],inv=[1,0,2];
function go(i,x,w,S){const q=i*m+x;if(w.length===L){const old=D.get(q)??[];for(const [t,C] of old)if(C.slice(1,-1).every(y=>!V.has(y)))return [...w,...[...t].reverse().map(c=>inv[c])].join('');old.push([w,S]);D.set(q,old);return null;}
for(let c=0;c<3;c++){let j=i+off[c],r=(j+6)%6,y=mod(x+(j-r)/6*z+(c===2?rs[i]:0)),f=r*m+y;if(!V.has(f)){V.add(f);const ans=go(r,y,[...w,c],[...S,f]);if(ans)return ans;V.delete(f);}}return null;}
return go(0,0,[],[0]);}
if(walk(2)||walk(4)||walk(8))continue;const w=walk(16);outs.push({m,k,z,n:6*m,w});if(outs.length>=4)return outs;
}
return outs;}
console.log(JSON.stringify(find(168)));
```

## RECON01–50: add a single induced motif on the three certified order-12 obstructions

Baseline uses degree quotas at one card, triangles there, induced independent 4-sets and P4 counts. From the deck Kelly's lemma determines any induced smaller-pattern count; subtract count in the card to constrain the new chosen attachment. Earlier exact witnesses show the baseline fails on all cards of three explicit input graphs. Each new hypothesis adds one selected induced pattern, either one of **all 34 nonisomorphic 5-vertex patterns** or one of **16 distinct 6-vertex patterns**, two each selected in increasing canonical edge-mask order from edge-count bands 6..13. Success for an input means at least one of its cards has exactly one orbit of viable attachment sets under card automorphisms: for every viable wrong-orbit completion, the hypothesized extra motif count disagrees. This is a finite **conditional certificate** comparison, not a reconstruction record. Exact result: 14 motifs repair all three, 3 repair two, 9 repair one, 24 repair none. Simplest successful type is RECON34, induced K5. A row's card indices are zero-based, −1 means no card certified it. Graph adjacency bit masks are [[4078,3037,3451,2807,3822,2013,3007,1915,1767,3579,2997,1631],[2006,3445,3763,4080,3567,4062,3515,893,2811,3501,2687,1918],[3834,3569,3560,3765,3019,3791,4023,3455,3798,1401,1007,511]] (binary bit i denotes edge to vertex i), included also in executable replay. Motif edge mask bit j(j−1)/2+i for edge {i,j}, i<j.

```csv
id,motif_order,canonical_edge_mask,graphs_certified,graphs_not_certified,successful_card_by_graph
RECON01,5,0,0,3,-1:-1:-1
RECON02,5,160,0,3,-1:-1:-1
RECON03,5,224,0,3,-1:-1:-1
RECON04,5,236,2,1,3:-1:3
RECON05,5,368,0,3,-1:-1:-1
RECON06,5,432,0,3,-1:-1:-1
RECON07,5,496,1,2,-1:-1:1
RECON08,5,504,1,2,-1:-1:1
RECON09,5,508,3,0,0:2:1
RECON10,5,512,0,3,-1:-1:-1
RECON11,5,672,0,3,-1:-1:-1
RECON12,5,736,0,3,-1:-1:-1
RECON13,5,748,3,0,0:2:1
RECON14,5,768,0,3,-1:-1:-1
RECON15,5,800,0,3,-1:-1:-1
RECON16,5,801,0,3,-1:-1:-1
RECON17,5,880,1,2,-1:-1:1
RECON18,5,884,2,1,5:-1:1
RECON19,5,896,0,3,-1:-1:-1
RECON20,5,908,0,3,-1:-1:-1
RECON21,5,928,0,3,-1:-1:-1
RECON22,5,944,1,2,-1:-1:1
RECON23,5,948,1,2,-1:-1:1
RECON24,5,960,0,3,-1:-1:-1
RECON25,5,972,0,3,-1:-1:-1
RECON26,5,990,3,0,0:2:1
RECON27,5,992,0,3,-1:-1:-1
RECON28,5,1004,3,0,0:2:1
RECON29,5,1008,1,2,-1:-1:1
RECON30,5,1012,2,1,5:-1:1
RECON31,5,1016,1,2,-1:-1:1
RECON32,5,1020,3,0,0:2:1
RECON33,5,1022,3,0,0:2:1
RECON34,5,1023,3,0,0:2:1
RECON35,6,3440,0,3,-1:-1:-1
RECON36,6,3873,0,3,-1:-1:-1
RECON37,6,7904,0,3,-1:-1:-1
RECON38,6,12192,0,3,-1:-1:-1
RECON39,6,8048,1,2,-1:-1:1
RECON40,6,8112,0,3,-1:-1:-1
RECON41,6,7672,0,3,-1:-1:-1
RECON42,6,7916,3,0,3:0:3
RECON43,6,16332,0,3,-1:-1:-1
RECON44,6,16368,1,2,-1:-1:1
RECON45,6,16364,3,0,0:1:0
RECON46,6,16372,3,0,0:2:1
RECON47,6,16350,3,0,0:0:0
RECON48,6,32252,3,0,0:0:0
RECON49,6,32734,3,0,0:0:0
RECON50,6,32764,3,0,0:0:0
```

```js
function A(){
function edges(n){let out=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)out.push([i,j]);return out;}
const es=Array.from({length:9},(_,i)=>edges(i)), ib=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?0:1<<(Math.max(i,j)*(Math.max(i,j)-1)/2+Math.min(i,j))));
function canon(n,g,full){let deg=new Uint8Array(n), V=[];for(let i=0;i<n;i++){V.push(i);for(let j=0;j<n;j++)if(ib[i][j]&g)deg[i]++;}V.sort((a,b)=>deg[a]-deg[b]);let best=1<<es[n].length, perms=[];let p=new Uint8Array(n);
function go(i,used,mask){if(i===n){if(mask<best){best=mask;perms=[];}if(full&&mask===best)perms.push([...p]);return;}
for(const j of V){if(deg[j]<deg[V[i]])continue;if(deg[j]>deg[V[i]])break;if((used>>j)&1)continue;p[i]=j;let m=mask;for(let h=0;h<i;h++)if(ib[p[h]][j]&g)m|=ib[h][i];go(i+1,used|1<<j,m);}}
go(0,0,0);return {best,perms};}
const reps=[new Set([0])];for(let n=1;n<=0;n++){const s=new Set;for(const g of reps.at(-1))for(let v=0;v<(1<<(n-1));v++)s.add(canon(n,g|(v<<(es[n-1].length)),false).best);reps.push(s);}
return {es,ib,canon,reps};}
function run(G,canon,ib){
const B5=Array.from({length:1024},(_,i)=>canon(5,i,false).best),B6=Array.from({length:32768},(_,i)=>canon(6,i,false).best),pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const M5=[...new Set(B5)].sort((a,b)=>a-b),M6=[...new Set(B6)].sort((a,b)=>a-b);
const tested=M5.map(x=>[5,x]);for(let d=6;d<=13;d++)for(const g of M6.filter(x=>pop(x)===d).slice(0,2))tested.push([6,g]);if(tested.length!==50)throw Error('not fifty');
const out=tested.map(([order,mask],i)=>({id:`RECON${String(i+1).padStart(2,'0')}`,order,mask,pass:0,fail:0,graphs:[]}));
for(let gi=0;gi<G.length;gi++){const adj=G[gi],n=adj.length,d=adj.map(x=>x.reduce((s,y)=>s+y,0)),hit=Array(50).fill(-1);
for(let v=0;v<n;v++){
const vs=[];for(let i=0;i<n;i++)if(i!==v)vs.push(i);
const D=vs.map(i=>d[i]-adj[i][v]),N=vs.length,ref=vs.reduce((s,i,j)=>s|adj[i][v]<<j,0),A=vs.map(i=>vs.map(j=>adj[i][j]));
const quota=Array(n).fill(0);for(let i=0;i<N;i++)quota[D[i]]+=((ref>>i)&1);
function feat(e){let tri=0,ind=0,p4=0;
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(A[i][j]&&(e>>i&1)&&(e>>j&1))tri++;
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){const ei=e>>i&1,ej=e>>j&1,ek=e>>k&1,ij=A[i][j],ik=A[i][k],jk=A[j][k],sz=ei+ej+ek+ij+ik+jk;if(sz===0)ind++;if(sz===3&&[ei+ej+ek,ei+ij+ik,ej+ij+jk,ek+ik+jk].every(x=>x===1||x===2))p4++;}return [tri,ind,p4].join(',');}
function iso(e){const cand=Array.from({length:N},(_,i)=>vs.map((_,j)=>j).filter(j=>D[i]===D[j]&&((ref>>i)&1)===((e>>j)&1)));const order=vs.map((_,i)=>i).sort((a,b)=>cand[a].length-cand[b].length),f=Array(N).fill(-1);
function go(k,m){if(k===N)return true;const i=order[k];for(const j of cand[i])if(!(m>>j&1)&&f.every((x,l)=>x<0||A[i][l]===A[j][x])){f[i]=j;if(go(k+1,m|1<<j))return true;f[i]=-1;}return false;}return go(0,0);}
const bad=[],target=feat(ref);
for(let e=0;e<1<<N;e++){if(e===ref)continue;const q=Array(n).fill(0);for(let i=0;i<N;i++)if((e>>i)&1)q[D[i]]++;if(!q.every((x,i)=>x===quota[i])||feat(e)!==target||iso(e))continue;bad.push(e);}
if(!bad.length)throw Error("reported obstruction was not one");
function subsetTable(s){const S=[];function go(k,L){if(L.length===s-1){let g=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(A[L[i]][L[j]])g|=ib[i][j];S.push([L,g]);return;}for(let i=k;i<N;i++)go(i+1,[...L,i]);}go(0,[]);return S;}
const A5=subsetTable(5),A6=subsetTable(6);
function signature(e){const c5=new Map,c6=new Map;
for(const [S,g] of A5){let x=g;for(let i=0;i<S.length;i++)if((e>>S[i])&1)x|=ib[i][4];const z=B5[x];c5.set(z,(c5.get(z)??0)+1);}
for(const [S,g] of A6){let x=g;for(let i=0;i<S.length;i++)if((e>>S[i])&1)x|=ib[i][5];const z=B6[x];c6.set(z,(c6.get(z)??0)+1);}
return tested.map(([s,m])=>(s===5?c5:c6).get(m)??0);}
const gold=signature(ref), errors=bad.map(signature);
for(let i=0;i<50;i++)if(hit[i]<0&&errors.every(r=>r[i]!==gold[i]))hit[i]=v;
}
for(let i=0;i<50;i++){if(hit[i]<0)out[i].fail++;else out[i].pass++;out[i].graphs.push(hit[i]);}
}
return {graphs:G.length,out};}
const G=[[4078,3037,3451,2807,3822,2013,3007,1915,1767,3579,2997,1631],[2006,3445,3763,4080,3567,4062,3515,893,2811,3501,2687,1918],[3834,3569,3560,3765,3019,3791,4023,3455,3798,1401,1007,511]].map(B=>B.map(x=>Array.from({length:12},(_,i)=>x>>i&1)));
const {canon,ib}=A();
console.log(JSON.stringify(run(G,canon,ib)));
```

### EG additional prior-art check

The order-912 witness is bipartite (projected parity), and the half-path code at lengths 2,3,4,5,6 first succeeds at half-length 6 (C12 word 111202002021), so its girth is exactly 12. It therefore falls into Jonas Gebendorfer's deposited classification of the 16 cubic vertex-transitive bipartite girth-12 graphs through 1280 vertices without C16 ([primary DOI 10.5281/zenodo.21277743](https://doi.org/10.5281/zenodo.21277743)). Our independent explicit cyclic-group presentation and proof receipts are valuable as an obstruction to the attempted general C6 bound, but not a new unclassified graph or record. Iso matching to a particular census ID not checked. The parametric rank-four presentation need not stay within that finite census.


## Independent check of the order-912 example

The matching count is zero for lengths 4, 8 and 16 (6, 24 and 384 rooted half-paths), and the word traces 32 distinct vertices before closing. The group is cubic and transitive, so rooting at identity entails no loss. The example is in a scope already treated by the [girth-twelve vertex-transitive census](https://doi.org/10.5281/zenodo.21277743); no first-discovery or minimality claim.

```js
function cage912(){const m=152,k=69,z=114,t=1,mod=x=>(x%m+m)%m,po=[1];for(let j=1;j<=6;j++)po.push(mod(k*po.at(-1)));
 if(po[6]!==1||mod(k*z)!==z||mod(t+po[3]*t+z)!==0)throw Error("bad group");
 function step(p,g){let i=(p/m)|0,a=p%m;let j=i+(g===0?1:g===1?-1:3);let c=(j+6)%6;return c*m+mod(a+(j-c)/6*z+(g===2?po[i]*t:0));}
 let out=[];
 for(let L of [4,8,16]){
  const bucket=new Map();let total=0,matching=0;
  function go(p,path){if(path.length===L/2+1){const group=bucket.get(p)||[];let internal=path.slice(1,-1);for(let t of group)if(internal.every(x=>!t.includes(x)))matching++;group.push(internal);bucket.set(p,group);total++;return;}
   for(let g of [0,1,2]){let q=step(p,g);if(!path.includes(q))go(q,[...path,q]);}
  }go(0,[0]);out.push({L,total,matching});
 }
 let w="11111111111111112021111202111111",p=0,S=new Set();
 for(const x of w){S.add(p);p=step(p,+x);}
 return {out,length:w.length,distinct:S.size,closed:p===0,po,w};
}
console.log(cage912());
```
