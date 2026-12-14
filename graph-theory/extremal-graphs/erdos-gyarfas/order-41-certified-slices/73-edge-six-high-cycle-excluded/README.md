# Excluding the six-high cubic cycle at the 73-edge boundary
Companion to the [five-high forest exclusion](https://github.com/InfinitySpeed/mathematical-results/blob/d7cdf45caaef58523d8525370ae78767bcb88394/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/73-edge-five-high-forest-excluded/README.md). If G is minimum-edge at 41 vertices and has 73 edges and h=6 high vertices, L induced by cubic vertices has 35 vertices and 32 edges, minimum degree at least one, and is either forest or unicyclic in one component. In the latter branch it has four components, so the sole cycle k lies in 23…29 (at least three distinct tree-component edges; prior no short cubic cycles). The count of L leaves equals number of L-degree-three vertices plus six, by degree sum. Those leaves inject into the edges of a C4-free auxiliary on six highs, with ≤7 edges (two finite proofs below). Thus at most one L branch, so at most one cycle vertex has an extra cubic neighbor. Every other cycle vertex receives one high edge, with six possible labels, labels allowed unused; discard all other vertices and edges. This relaxation suffices for elimination.

Fix the full C_k and 6 isolated label vertices. Run both no-hole case and hole at vertex zero (all single holes rotation-equivalent), and fill remaining vertices in cyclic order with one label, exposing labels in order of first appearance. Reject a new C4/C8 precisely if there is an old simple endpoint path of length 3/7. In each remaining complete seed, check for C16/C32 as well. Method A tests simple old paths of length 3/7 and checks C16/C32 by looking for an alternate simple path of length 15/31 between endpoints of each full existing edge (target endpoint only permitted at final step; hence alternate path never uses this edge). Method B splits every incremental 3/7 path into two disjoint halves and checks long cycles by enumerating every simple rooted cycle with its least vertex as root. No cap hit in A. In increasing k=23…29, A counts 245134,256126,263968,268444,271172,273140,273884 states, C4/C8-only survivors 118,50,4,0,0,0,0 and zero final survivors. The independent replay agrees in every case. This removes the complete six-high unicyclic boundary case; only h6 forest and h5 unicyclic still live at the 73-edge boundary. This does not close 41.

## Literal A
```js
function run(k,h,q,limit=5000000,cycle=true) {
 const A=Array.from({length:cycle?k+h:40+h},()=>[]), K=cycle?k:40;
 function add(a,b){A[a].push(b);A[b].push(a)}
 function del(a,b){A[a].pop();A[b].pop()}
 for(let i=1;i<K;i++)add(i-1,i);
 if(cycle)add(K-1,0);
 const U=new Uint8Array(K+h);
 function path(a,b,d){
  if(a===b)return d===0;if(d===0)return false;
  U[a]=1;for(let j of A[a])if(!U[j]&&path(j,b,d-1)){U[a]=0;return true;}U[a]=0;return false;
 }
 let nodes=0,surv=0,best=0;
 function go(i,m,q){
  if(++nodes>limit)return;
  best=Math.max(best,i);if(i===K){for(let a=0;a<K+h;a++)for(let b of A[a])if(b>a){if(path(a,b,15)||path(a,b,31))return;}surv++;return;}
  for(let v=K;v<=Math.min(K+h-1,m);v++){
   if(path(i,v,3)||path(i,v,7))continue;
   add(i,v);go(i+1,Math.max(m,v+1),q);del(i,v);if(nodes>limit)return;
  }
  if(q)go(i+1,m,q-1);
 }
 if(cycle){go(0,K,0);if(q)go(1,K,q-1);}else go(0,K,q);
 return {k,h,q,nodes,surv,best,complete:nodes<=limit};
}

for(let k=23;k<=29;k++)console.log(run(k,6,1,1000000,true));
```

## Self-contained finite auxiliary bound on six vertices
If h=6, cubic L has 35 vertices and 32 edges, no isolate, and leaves = L-branch count +6. The L leaves again give distinct edges of a C4-free high auxiliary M, now on 6 vertices. Exact mask checks verify M has ≤7 edges. Thus h=6 gives at most one L-branch vertex. Forest candidates: three paths, or two paths plus one tripod. Unicyclic candidates: simple cycle with three paths; or a cycle plus one pendant arm and three paths; or simple cycle, two paths and one tripod. A nontrivial path is required for every tree component (no isolates). The sole L-cycle has at most one high-free attachment hole. This uses all 6 vertices of M including possible isolate labels.
 
Two independent exact checks: all 32,768 edge masks permitted by C4 via common-neighbor intersections give 2,680 admissible masks with six edges, 900 with seven, none with eight or more. Separately all 6,435 masks of exactly eight edges tested against explicit list of 45 labeled four-cycles give zero. No larger graph is possible by edge deletion monotonicity. Witness of seven edges is two triangles joined by a bridge. The 900 seven-edge labeled masks form four classes, canonical mask 671,761,1881,5907, multiplicities 90,360,360,90 under lexicographically indexed edge bits with smallest integer representative (permutations of all 6 vertices).
```js
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const C=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)for(let [x,y,z] of [[b,c,d],[b,d,c],[c,b,d]]){
 let mask=0;for(let [u,v] of [[a,x],[x,y],[y,z],[z,a]])mask|=1<<E.findIndex(([i,j])=>i===Math.min(u,v)&&j===Math.max(u,v));
 C.push(mask);
}
const pop=m=>{let k=0;while(m){m&=m-1;k++}return k};
let R={},tested8=0,passed8=0;
for(let m=0;m<32768;m++){
 let n=pop(m);if(n<6)continue;
 let A=Array(6).fill(0);
 for(let k=0;k<15;k++)if(m>>k&1){let[i,j]=E[k];A[i]|=1<<j;A[j]|=1<<i}
 let ok=true;for(let i=0;i<6;i++)for(let j=0;j<i;j++){let v=A[i]&A[j];if(v&(v-1))ok=false}
 if(ok)R[n]=(R[n]||0)+1;
 if(n===8){tested8++;passed8+=C.every(c=>(m&c)!==c)}
}
console.log(R,tested8,passed8,C.length);
```

## Final independent B
Completed for each k=23…29, matching all A node counts for a total of 1,851,868 per method, 0 survivors and 0 caps in both. Thus the h=6, m=73 unicyclic cubic graph is wholly excluded. Remaining 73-edge profiles only h=5 unicyclic and h=6 forest, with h=6 at most one L branch. No closure or change of edge cap is claimed.
```js
function ring(k,q,limit=3000000){const A=Array.from({length:k+6},()=>new Set);function add(a,b){A[a].add(b);A[b].add(a)}function del(a,b){A[a].delete(b);A[b].delete(a)}for(let i=0;i<k;i++)add(i,(i+1)%k);
function find(u,v,l){let P=[];function dfs(x,n,W,L){if(n==0){if(L)P.push([x,W]);else return P.some(([y,V])=>x===y&&(V&W)==(1n<<BigInt(x)));return false;}for(let y of A[x]){let bit=1n<<BigInt(y);if(!(W&bit)&&y!=(L?v:u)&&dfs(y,n-1,W|bit,L))return true;}return false;}let h=(l-1)/2;dfs(u,h,1n<<BigInt(u),true);return dfs(v,h+1,1n<<BigInt(v),false);}
let nodes=0,surv=0;function go(i,m,h){if(++nodes>limit)return;if(i==k){let W=new Uint8Array(k+6);for(let r=0;r<k+6;r++){W[r]=1;function C(u,d){for(let v of A[u]){if(v===r&&d>=2&&(d===15||d===31))return true;if(v>r&&!W[v]&&d<31){W[v]=1;let hit=C(v,d+1);W[v]=0;if(hit)return true;}}return false}if(C(r,0))return;W[r]=0;}surv++;return;}for(let v=k;v<=Math.min(k+5,m);v++){if(find(i,v,3)||find(i,v,7))continue;add(i,v);go(i+1,Math.max(m,v+1),h);del(i,v);if(nodes>limit)return;}if(h)go(i+1,m,h-1);}
go(0,k,0);if(q)go(1,k,q-1);return {k,q,nodes,surv,complete:nodes<=limit};}

for(let k=23;k<=29;k++)console.log(ring(k,1,1000000));
```
