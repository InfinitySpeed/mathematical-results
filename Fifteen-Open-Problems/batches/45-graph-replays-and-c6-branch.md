# Oriented covers, a cyclic-six quotient branch, and reconstruction limitations

## Orientable cycle double covers (#6)
Solved by a new direct oriented port CSP, rather than restricting to face rotations. For any cubic oriented-cover solution, the three ordered color pairs at a vertex form a loop-free balanced digraph of three arcs, necessarily a directed triangle. Thus each variable has 120 exact states formed from three distinct colors, with the three arcs assigned to its labeled ports. Edges demand the reverse ordered pair in the neighboring state. Apply arc consistency then branch on a minimum remaining domain; pin vertex 0 to a single state via global palette relabeling and reversal. The checker separately verifies actual opposite darts, distinct opposite colors and local color balance; balanced digraphs partition into directed circuits. No global proof or originality claim.

All 16 residual GP(n,k) settings from the previous 107-instance rotation experiments now have exact certificates in 10–103 nodes (one was 10; lower number rather than estimated 11). Thus all 107 original settings. Independent holdout n=26..70, excluding n even and k odd (bipartite), 776 distinct parameter settings: deterministic order solved 772; four branches at cap (57,19),(63,21),(65,13),(69,23), all solved with fixed seed 1 in 54,51,50,193 nodes respectively. Combined 883 verified parameter settings, no count of nonisomorphic graphs. Holdout outputs: {"nmin":26,"nmax":70,"pass":772,"cap":4,"unsat":0,"nodes":219998,"worst":[[57,19,30001,"CAP"],[63,21,30001,"CAP"],[65,13,30001,"CAP"],[69,23,30001,"CAP"],[51,17,11672,"SAT"],[55,11,7837,"SAT"]]}. Four retries: [{"n":57,"k":19,"nodes":54,"status":"SAT","seed":1},{"n":63,"k":21,"nodes":51,"status":"SAT","seed":1},{"n":65,"k":13,"nodes":50,"status":"SAT","seed":1},{"n":69,"k":23,"nodes":193,"status":"SAT","seed":1}].

Replay (ordinary deterministic solver, then retry variant; no connection needed):
```js
function solver(n,k,cap=1000000){
const D=Array.from({length:2*n},(_,v)=>v<n?[(v+1)%n,(v+n-1)%n,v+n]:[n+(v-n+k)%n,n+(v-n+n-k)%n,v-n]);
const dirs=Array.from({length:2*n},(_,v)=>D[v].map(w=>D[w].indexOf(v))),L=[];
for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)for(let c=0;c<5;c++)if(c!==a&&c!==b){
for(let j of [[5*a+b,5*b+c,5*c+a],[5*a+b,5*c+a,5*b+c]])L.push(j);}
const B=L.map((_,i)=>1n<<BigInt(i)),K=Array.from({length:3},()=>Array(25).fill(0n));
for(let i=0;i<L.length;i++)for(let p=0;p<3;p++)K[p][L[i][p]]|=B[i];
const rev=x=>5*(x%5)+((x/5)|0), all=(1n<<BigInt(L.length))-1n;
function pop(x){let n=0;while(x){x&=x-1n;n++;}return n;}
let nodes=0;
function solve(X,pending){
if(++nodes>cap)return null;
for(let h=0;h<pending.length;h++){const v=pending[h], x=X[v];for(let p=0;p<3;p++){const w=D[v][p],q=dirs[v][p];let y=0n;for(let j=0;j<25;j++)if(K[p][j]&x)y|=K[q][rev(j)];y&=X[w];if(!y)return; if(y!==X[w]){X[w]=y;pending.push(w);}}}
let v=-1,nb=121;for(let i=0;i<X.length;i++)if(X[i]&(X[i]-1n)){const t=pop(X[i]);if(t<nb){v=i;nb=t;if(t===2)break;}}
if(v===-1)return X.map(x=>L[B.indexOf(x)]);
for(let j=0;j<L.length;j++)if(B[j]&X[v]){const Y=X.slice();Y[v]=B[j];const out=solve(Y,[v]);if(out!==undefined)return out;}
}
const init=Array(2*n).fill(all);init[0]=1n;const found=solve(init,[0]);
if(found){for(let v=0;v<D.length;v++){const f=Array(5).fill(0);for(let p=0;p<3;p++){const a=found[v][p],w=D[v][p];if(a%5===((a/5)|0)||found[w][dirs[v][p]]!==rev(a))throw Error('edge');f[(a/5)|0]++;f[a%5]--;}if(f.some(Boolean))throw Error('flow');}}
return {n,k,nodes,status:found?'SAT':found===null?'CAP':'UNSAT',found};}
const hard=[];
for(let n=26;n<=70;n++)for(let k=1;k<n/2;k++)if(!(n%2===0&&k%2)){
 const a=solver(n,k,30000);if(a.status!=='SAT')hard.push([n,k]);
}
console.log(JSON.stringify(hard));
const seeded=(function solver(n,k,cap=1000000,seed=1){
const D=Array.from({length:2*n},(_,v)=>v<n?[(v+1)%n,(v+n-1)%n,v+n]:[n+(v-n+k)%n,n+(v-n+n-k)%n,v-n]);
const dirs=Array.from({length:2*n},(_,v)=>D[v].map(w=>D[w].indexOf(v))),L=[];
for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)for(let c=0;c<5;c++)if(c!==a&&c!==b){
for(let j of [[5*a+b,5*b+c,5*c+a],[5*a+b,5*c+a,5*b+c]])L.push(j);}
let st=seed;const rng=()=>{st^=st<<13;st^=st>>>17;st^=st<<5;return st>>>0;};for(let i=L.length-1;i>0;i--){const j=rng()%(i+1);[L[i],L[j]]=[L[j],L[i]];}
const B=L.map((_,i)=>1n<<BigInt(i)),K=Array.from({length:3},()=>Array(25).fill(0n));
for(let i=0;i<L.length;i++)for(let p=0;p<3;p++)K[p][L[i][p]]|=B[i];
const rev=x=>5*(x%5)+((x/5)|0), all=(1n<<BigInt(L.length))-1n;
function pop(x){let n=0;while(x){x&=x-1n;n++;}return n;}
let nodes=0;
function solve(X,pending){
if(++nodes>cap)return null;
for(let h=0;h<pending.length;h++){const v=pending[h], x=X[v];for(let p=0;p<3;p++){const w=D[v][p],q=dirs[v][p];let y=0n;for(let j=0;j<25;j++)if(K[p][j]&x)y|=K[q][rev(j)];y&=X[w];if(!y)return; if(y!==X[w]){X[w]=y;pending.push(w);}}}
let v=-1,nb=121;let start=rng()%X.length;for(let iz=0;iz<X.length;iz++){const i=(iz+start)%X.length;if(X[i]&(X[i]-1n)){const t=pop(X[i]);if(t<nb){v=i;nb=t;if(t===2)break;}}}
if(v===-1)return X.map(x=>L[B.indexOf(x)]);
for(let j=0;j<L.length;j++)if(B[j]&X[v]){const Y=X.slice();Y[v]=B[j];const out=solve(Y,[v]);if(out!==undefined)return out;}
}
const init=Array(2*n).fill(all);init[0]=1n;const found=solve(init,[0]);
if(found){for(let v=0;v<D.length;v++){const f=Array(5).fill(0);for(let p=0;p<3;p++){const a=found[v][p],w=D[v][p];if(a%5===((a/5)|0)||found[w][dirs[v][p]]!==rev(a))throw Error('edge');f[(a/5)|0]++;f[a%5]--;}if(f.some(Boolean))throw Error('flow');}}
return {n,k,nodes,status:found?'SAT':found===null?'CAP':'UNSAT',found};});
for(const [n,k] of hard){const a=seeded(n,k,20000,1);if(a.status!=='SAT')throw Error('missing certificate');console.log(JSON.stringify(a));}
```

## Erdős–Gyárfás (#8): a substantial but incomplete cyclic order-six branch
Let A be abelian normal with G/A=C6. Suppose the generating set includes p projecting to a generator and t projecting to its double (reorient t if necessary). Then the Cayley graph contains a C4/C8/C16 on just those generators. Cases involving generators in A, repeated quotient cosets of order>2, and ≥3 generators projecting to the involutive coset were already handled separately, see [earlier cases](34-parallel-graph-theory.md). **We do not claim all C6**: projection support {±1,3} or {±2,3} with no helpful repetition remains outside this proof. No priority claim; a targeted search did not surface the exact branch.

Write t=a p² and z=p⁶ in A, α(x)=pxp⁻¹, a_i=α^i(a). The coset-index steps for symbols 0,1,2,3 are +1,−1,+2,−2, respectively. Include the signed wrap z. Symbol 2 adds a_i at the old coordinate, symbol 3 subtracts a_i at the new coordinate. Keep a₀,…,a₅,z symbolic. All normal-form comparisons below are from this explicit algorithm (replay prints the same-coset differences).

1. The word 0022113333112200 closes identically, and its possible collisions are a₂+a₄+z, a₀−a₄, a₀+a₂+z, a₄, a₂+z, a₀+2a₂+a₄+2z, a₀+a₂+a₄+z, a₀. If a₀ or one conjugate vanishes, or if a₂+z=0, p,t commute and give C4. If a₀+a₂+z=0 (or its translate a₂+a₄+z=0), t²=p⁻², so p p t t is a C4 through distinct quotient positions 0,1,2,4. If a₀=a₄, then α²(a)=a. If a₀+2a₂+a₄+2z=0, apply α² and subtract to get a₂=a₄, also α²(a)=a. In either situation restrict to the subgroup generated by p,t; its subgroup generated by p²,z and the orbit of a is abelian of index 2, t inside and p outside, so use the established mixed C4/C8 commutator. The remaining relation is t³=1, i.e. a₀+a₂+a₄+z=0.
2. With t³=1 we may use the even and odd orbit sums to eliminate a₄ and a₅. Word 0202131331312020 closes and has eight collision relations (given explicitly in the replay). The relations a₂=0, a₀−a₁=0, a₀+a₂+a₃+z=0, and a₁+a₃+z=0 give commuting directly (subtract the even norm or the odd norm in the latter two cases). The remaining four all imply c=a₀+a₃ is fixed by α: (i) a₀−a₁+a₂=0 implies a₀+a₃=0 by multiplying 1−X+X² by 1+X; (ii) 2a₀−a₁+a₂+a₃+z=0 gives c=α(c) on subtracting the even norm; (iii) a₀+a₃+z=0 uses z fixed; (iv) a₁−a₂+a₃+z=0 gives a₂+a₅=0 from the odd norm, implying c=0. Thus proceed with αc=c.
3. Set h=a₀−a₁+a₂. With c fixed we have a_(i+3)=c−a_i. The two norms give c=2h and z=−3h; αh=h. Express all variables in a=a₀,b=a₁,h. The word 0220200213313113 closes; its only possible collision relations are d+h,2h,d−h,h,d,2d, with d=a−b. If d=0 the generators commute. If d=±h, applying α gives a−h=±h since αd=b−a₂=a−h, so a is an integer multiple of fixed h and generators commute. If 2d=0, the word p t p⁻¹ t⁻¹ projects to a simple 4-cycle and has voltage −d, order ≤2; repeat at most twice. If 2h=0 (including h=0), the word (pt)² projects to a simple 4-cycle and has voltage −h, order ≤2; likewise repeat. Repetition of a projected simple cycle up to its voltage order is simple (different projected positions cannot collide, and within one position the translated voltage powers are distinct). This handles all collisions.

Exact symbolic replay and cyclic presentation checks; convention no claim that presentations are pairwise nonisomorphic. Result {"presentations":1932,"cases":63080,"length4":48364,"length8":4412,"length16":10304,"failures":0}. Sharp branch example {"m":39,"k":29,"z":0,"b":"0202131331312020","c4":0,"c8":0}, with a=A's generator and order 234: direct root search gives no C4 or C8; explicit generic word gives C16.

```js
function sym(w,mode){
const off=[1,-1,2,-2],P=[Array(8).fill(0)],q=6;
for(const g0 of w){const g=Number(g0),[j,...v]=P.at(-1),y=j+off[g],r=(y+q)%q;v[q]+=(y-r)/q;if(g===2)v[j]++;if(g===3)v[r]--;P.push([r,...v]);}
function reduce(d){if(mode===0)return d;if(mode===1){const a=d[4],b=d[5];return [d[0]-a,d[1]-b,d[2]-a,d[3]-b,d[6]-a-b];}
return [d[0]-d[2]-d[3]+d[5],d[1]+d[2]-d[4]-d[5],d[2]+2*d[3]+2*d[4]+d[5]-3*d[6]];}
const D=new Set;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(P[i][0]===P[j][0]){let d=reduce(P[i].slice(1).map((u,k)=>u-P[j][k+1]));if(d.find(x=>x)<0)d=d.map(x=>-x);D.add(d.join(','));}
return {w,total:reduce(P.at(-1).slice(1)),quotient:P.at(-1)[0],differences:[...D]};
}
console.log(JSON.stringify([sym('0022113333112200',0),sym('0202131331312020',1),sym('0220200213313113',2)]));
```
```js
function run(){
const out={presentations:0,cases:0,length4:0,length8:0,length16:0,failures:0};const w=['0213','0022','0202','02020202','0022113333112200','0202131331312020','0220200213313113'];
w.push([2,0,2,1,3,0,3,1].join(''));
for(let m=2;m<=48;m++)for(let k=1;k<m;k++){
const mod=x=>(x%m+m)%m,rs=[1];for(let j=1;j<=6;j++)rs.push(mod(rs.at(-1)*k));if(rs[6]!==1)continue;
for(let z=0;z<m;z++)if(mod(k*z-z)===0){out.presentations++;
 for(let a=0;a<m;a++){out.cases++;
 function test(s){let x=0,j=0,P=new Set,off=[1,-1,2,-2];for(const g0 of s){const g=Number(g0);P.add(j*m+x);const y=j+off[g],r=(y+6)%6;x+=(y-r)/6*z;if(g===2)x+=rs[j]*a;if(g===3)x-=rs[r]*a;x=mod(x);j=r;}return !j&&!x&&P.size===s.length;}
 const b=w.find(test);if(b)out['length'+b.length]++;else{out.failures++;out.example??={m,k,z,a};}
 }
}}
return out;}
console.log(JSON.stringify(run()));
```
```js
function find(){const w=['0213','0022','0202','02020202','0022113333112200','0202131331312020','0220200213313113','20213031'],off=[1,-1,2,-2];
for(let m=2;m<=48;m++)for(let k=1;k<m;k++){
const mod=x=>(x%m+m)%m,rs=[1];for(let j=1;j<=6;j++)rs.push(mod(rs.at(-1)*k));if(rs[6]!==1||k===1)continue;
for(let z=0;z<m;z++)if(mod(k*z-z)===0){
const a=1;function step(x,j,g){let y=j+off[g],r=(y+6)%6;x+=(y-r)/6*z;if(g===2)x+=rs[j]*a;if(g===3)x-=rs[r]*a;return [mod(x),r];}
function test(s){let x=0,j=0,P=new Set;for(const g0 of s){P.add(j*m+x);[x,j]=step(x,j,+g0);}return !j&&!x&&P.size===s.length;}
const b=w.find(test);if(!b||b.length!==16)continue;
 function count(L){let n=0;const path=new Set([0]);function go(x,j,k){for(let g=0;g<4;g++){const [X,J]=step(x,j,g),key=X+m*J;if(k+1===L){if(!key)n++;continue;}if(path.has(key))continue;path.add(key);go(X,J,k+1);path.delete(key);}}go(0,0,0);return n/2;}
const c4=count(4),c8=count(8);if(!c4&&!c8)return {m,k,z,b,c4,c8};
 }}
}
console.log(JSON.stringify(find()));
```

## Reconstruction (#9): exact stress test of the two-pattern compression
The prior order-eight result uses an eligible card, degree quotas, triangle count and two induced 4-vertex counts (edgeless and P4). On deterministic random data (5,000 graphs/order at n=9,10,11,12), found respectively 0,0,0,3 failures. This disproves global sufficiency of this compressed certificate, not Kelly–Ulam or a general graph reconstruction algorithm. No claim 12 is minimal. Every failure has for each card at least one alternative attachment with the same quotas and pattern counts and no card automorphism relating it to the correct attachment. Exact isomorphism search uses degree-preserving permutations with membership in actual versus proposed set added as a binary color constraint. To reproduce a witness, run:
```js
function run(seed=9231571,max=5000){
let st=seed;function rng(){st^=st<<13;st^=st>>>17;st^=st<<5;return st>>>0;}
function test(adj){
const n=adj.length,d=adj.map(x=>x.reduce((s,y)=>s+y,0));
function cardWorks(v){
 const vs=[];for(let i=0;i<n;i++)if(i!==v)vs.push(i);
 const D=vs.map(i=>d[i]-adj[i][v]),N=vs.length,ref=vs.reduce((s,i,j)=>s|adj[i][v]<<j,0),A=vs.map(i=>vs.map(j=>adj[i][j]));
 const quota=Array(n).fill(0);for(let i=0;i<N;i++)quota[D[i]]+=((ref>>i)&1);
 function feat(e){let tri=0,ind=0,p4=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(A[i][j]&&(e>>i&1)&&(e>>j&1))tri++;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){
 const ei=e>>i&1,ej=e>>j&1,ek=e>>k&1,ij=A[i][j],ik=A[i][k],jk=A[j][k];const sz=ei+ej+ek+ij+ik+jk;
 if(sz===0)ind++;
 if(sz===3){const q=[ei+ej+ek,ei+ij+ik,ej+ij+jk,ek+ik+jk];if(q.every(x=>x===1||x===2))p4++;}
 }return [tri,ind,p4].join(',');
 }
 const sig=feat(ref);
 function iso(e){const cand=Array.from({length:N},(_,i)=>vs.map((_,j)=>j).filter(j=>D[i]===D[j]&&((ref>>i)&1)===((e>>j)&1)));
 const order=vs.map((_,i)=>i).sort((a,b)=>cand[a].length-cand[b].length);const f=Array(N).fill(-1);
 function rec(k,m){if(k===N)return true;const i=order[k];for(const j of cand[i])if(!(m>>j&1)&&f.every((x,l)=>x<0||A[i][l]===A[j][x])){f[i]=j;if(rec(k+1,m|1<<j))return true;f[i]=-1;}return false;}return rec(0,0);}
 for(let e=0;e<1<<N;e++){if(e===ref)continue;const q=Array(n).fill(0);for(let i=0;i<N;i++)if(e>>i&1)q[D[i]]++;if(!q.every((x,i)=>x===quota[i]))continue;
 if(feat(e)===sig&&!iso(e))return {v,e,ref,vs,sig};
 }return null;}
 const bad=[];for(let v=0;v<n;v++){const z=cardWorks(v);if(!z)return null;bad.push(z);}return bad;
}
let stats=[];for(let n=9;n<=12;n++){let misses=0,witness=null,masked=0;for(let z=0;z<max;z++){
 const p=15+rng()%71,adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(rng()%100<p)adj[i][j]=adj[j][i]=1;
 const r=test(adj);if(r){misses++;if(!witness){let E=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(adj[i][j])E.push([i,j]);witness={E,r};}}
}
stats.push({n,tried:max,misses,witness});if(misses)break;}
return stats;}
console.log(JSON.stringify(run()));
```
