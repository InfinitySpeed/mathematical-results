# Three triangles and cycle restrictions at the 73-edge boundary
The [previous structural proof](https://github.com/InfinitySpeed/mathematical-results/blob/cb02382c3bb98f5988c50bced90331acbd29ee3d/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/73-edge-equality-structure/README.md) restricts a hypothetical minimum-edge order-41 counterexample on the 73-edge boundary to five or six vertices of degree at least four. Here the verified unrestricted order remains 40 ([Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594)). Let F be finite simple, 2-degenerate, and C3/C4/C8/C16-free. Put D(F)=2n−3−m. Two independent complete finite graph censuses prove D≥9 for n≥18, hence m≤2n−12. All unlabeled classes at D=8 in orders 14,15,16,17,18 number 5222,3760,1209,78,0 respectively. Lower losses already vanish by 16. The history before that is reproduced by the code. No state cap is hit.

Start from both two-vertex graphs. Reverse a 2-degenerate peeling order to attach each new vertex at zero, one or two old neighbors. Loss D is nondecreasing. New cycles use the two incident new edges, so reject endpoints adjacent, sharing a neighbor, or joined by a simple old path of length 6 or 14. Canonicalization uses equitable refinement and exhaustive search of individualized cells, with sound exact-twin omission; canonical string collisions only between relabelings. First replay detects full simple paths, second uses disjoint half-paths and a distinct expansion order and refinement ordering. Empty state at n18 rules out every larger order at D≤8 by prefix monotonicity.

Let G be a minimum-edge EG counterexample on 41 vertices and S a set meeting all triangles. Write c and b for component count and cycle rank of G[S]. Deleting S removes Σ_{v∈S}deg_G(v)−|E(G[S])|=2|S|+c−b+Σ_{v∈S}(deg_G(v)−3) edges. The remainder is triangle-free and 2-degenerate. If |S|≤23, apply improved cap to obtain m(G)≤70+c−b+Σ_{v∈S}(deg_G(v)−3). Thus m=73 requires c−b+Σ excess≥3; in particular no all-cubic triangle hitter with at most two connected components and |S|≤23. Earlier connected-hitter exclusion through size 25 is unchanged. Every triangle has a cubic vertex (highs independent), so one or two triangles would give a forbidden all-cubic hitter with ≤2 vertices. Consequently m=73 requires at least three triangles. This does not close order 41.

### Replay A
```js


function canon(A){
 let n=A.length, g=[Array.from({length:n},(_,i)=>i)];
 function ref(P){
  while(true){let T=[];
   for(let C of P){
    let h=new Map;
    for(let i of C){let v=P.map(D=>D.reduce((z,j)=>z+((A[i]>>j)&1),0)).join(',');
    if(!h.has(v))h.set(v,[]);h.get(v).push(i);}
    for(let k of [...h.keys()].sort())T.push(h.get(k));
   }
   if(T.length===P.length)return T;P=T;
  }
 }
 function f(P){ P=ref(P);let i=P.findIndex(c=>c.length>1);
 if(i<0){let a=P.map(c=>c[0]),s='';for(let x=0;x<n;x++)for(let y=0;y<x;y++)s+=(A[a[x]]>>a[y])&1;return s;}
 let best=null, cell=P[i], seen=[];
 for(let z of cell){
  if(seen.some(j=>((A[z]^A[j])&~((1<<z)|(1<<j)))===0))continue;
  seen.push(z);
  let q=f([...P.slice(0,i),[z],cell.filter(x=>x!==z),...P.slice(i+1)]);
  if(best===null||q<best)best=q;
 }
 return best;
 }
 return f(g);
}
function series(cap,maxn,limit){
 let R=cap===0?[[0,[[2,1]]]]:[[0,[[2,1]]],[1,[[0,0]]]],res=[];
 for(let n=2;R.length&&n<=maxn;n++){
  res.push([n,R.map(([i,a])=>[i,a.length])]);if(n===maxn)break;
  let O=Array.from({length:cap+1},()=>new Map);
  function put(loss,B){let k=canon(B);if(!O[loss].has(k))O[loss].set(k,B);}
  for(let [loss,arr] of R)for(let A of arr){
   if(loss+2<=cap)put(loss+2,[...A,0]);
   if(loss+1<=cap)for(let x=0;x<n;x++){let B=A.slice();B[x]|=1<<n;B.push(1<<x);put(loss+1,B);}
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    if(((A[i]>>j)&1)||(A[i]&A[j]))continue;
    function p(v,W,d){if(v===j)return d===6||d===14;if(d===Math.min(n-1,14))return false;
     let B=A[v]&~W;while(B){let l=B&-B;B^=l;if(p(Math.log2(l),W|l,d+1))return true;}return false;}
    if(n>=7&&p(i,1<<i,0))continue;
    let B=A.slice();B[i]|=1<<n;B[j]|=1<<n;B.push((1<<i)|(1<<j));put(loss,B);
   }
   if(O.reduce((z,a)=>z+a.size,0)>limit)return {res,result:'limited'};
  }
  R=O.map((x,i)=>[i,[...x.values()]]).filter(x=>x[1].length);
 }
 return {cap,res,result:'complete'};
}

console.log(JSON.stringify(series(8,20,60000)));

```
### Replay B
```js


function canon(A){
 let n=A.length, g=[Array.from({length:n},(_,i)=>i)];
 function ref(P){
  while(true){let T=[];
   for(let C of P){
    let h=new Map;
    for(let i of C){let v=P.map(D=>D.reduce((z,j)=>z+((A[i]>>j)&1),0)).join(',');
    if(!h.has(v))h.set(v,[]);h.get(v).push(i);}
    for(let k of [...h.keys()].sort().reverse())T.push(h.get(k));
   }
   if(T.length===P.length)return T;P=T;
  }
 }
 function f(P){ P=ref(P);let i=P.findIndex(c=>c.length>1);
 if(i<0){let a=P.map(c=>c[0]),s='';for(let x=0;x<n;x++)for(let y=0;y<x;y++)s+=(A[a[x]]>>a[y])&1;return s;}
 let best=null, cell=P[i], seen=[];
 for(let z of cell){
  if(seen.some(j=>((A[z]^A[j])&~((1<<z)|(1<<j)))===0))continue;
  seen.push(z);
  let q=f([...P.slice(0,i),[z],cell.filter(x=>x!==z),...P.slice(i+1)]);
  if(best===null||q>best)best=q;
 }
 return best;
 }
 return f(g);
}
function series(cap,maxn,limit){
 let R=cap===0?[[0,[[2,1]]]]:[[0,[[2,1]]],[1,[[0,0]]]],res=[];
 for(let n=2;R.length&&n<=maxn;n++){
  res.push([n,R.map(([i,a])=>[i,a.length])]);if(n===maxn)break;
  let O=Array.from({length:cap+1},()=>new Map);
  function put(loss,B){let k=canon(B);if(!O[loss].has(k))O[loss].set(k,B);}
  for(let [loss,arr] of R)for(let A of arr){
   if(loss+2<=cap)put(loss+2,[...A,0]);
   if(loss+1<=cap)for(let x=0;x<n;x++){let B=A.slice();B[x]|=1<<n;B.push(1<<x);put(loss+1,B);}
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    if(((A[i]>>j)&1)||(A[i]&A[j]))continue;
    function pathHalf(k){
      let Q=Array.from({length:n},()=>new Set());
      function walk(v,W,d,end){
        if(!d){if(end==null)Q[v].add(W);else for(let X of Q[v])if((X&W)===(1<<v))return true;return false;}
        let T=A[v]&~W;while(T){let bit=T&-T;T^=bit;let u=Math.log2(bit);if(u!==end&&walk(u,W|bit,d-1,end))return true;}return false;
      }
      // Exclude the opposite terminal on the first half, via the initial mask.
      walk(i,(1<<i)|(1<<j),k,null);
      for(let Q0 of Q)if(Q0.size){let old=[...Q0];Q0.clear();for(let x of old)Q0.add(x^(1<<j));}
      return walk(j,1<<j,k,i);
    }
    if(n>=7&&pathHalf(3)||n>=15&&pathHalf(7))continue;
    let B=A.slice();B[i]|=1<<n;B[j]|=1<<n;B.push((1<<i)|(1<<j));put(loss,B);
   }
   if(O.reduce((z,a)=>z+a.size,0)>limit)return {res,result:'limited'};
  }
  R=O.map((x,i)=>[i,[...x.values()]]).filter(x=>x[1].length);
 }
 return {cap,res,result:'complete'};
}

console.log(JSON.stringify(series(8,20,60000)));

```

## Separate h=5 unicyclic restriction
If L has a unique cycle and h=5, it has 35 edges and exactly two components: a unicyclic component with cycle length k, and a tree with t≥2 vertices. Every cycle vertex has exactly one additional neighbor in G. Those that are cubic consume distinct off-cycle edges in the unicyclic component; hence the number of such holes is at most 35−k−(t−1)=36−k−t≤34−k. All other cycle vertices carry one of five high labels, giving one edge to the corresponding high. Ignore all other edges and vertices. A path relaxation (delete a cycle edge, retaining labels and holes) excludes all runs of 19, 23, or 26 vertices when there are at most 0, 1, or 2 holes respectively. The exact maxima are 18, 22, 25. Thus any k=23–25 needs at least two holes, k≥26 needs at least three, and k≥32 is excluded. Before using the ring test for k=31, this proves k≤31; k=32 was also forbidden already by the original conjecture counterexample assumption. The independent ring replays for k=34/33/32 find zero survivors in 3,111 / 6,222 / 75,005 nodes.

Ring improvement k=31, q=3: 1,070,460 nodes, zero survivors, so k≤30. For any nonzero hole count rotation places one hole at vertex zero. Separate no-hole case visits from zero. High labels use first-occurrence normalization. Every edge is tested against all simple old endpoint paths of lengths 3 and 7 (the only relevant new C4/C8). Disjoint half-paths detect these exactly. We do not use C16/C32 to obtain the exclusions. For h=6, the elementary upper bound is k≤29 by 32 L-edges minus three separate nontrivial trees.
```js
function ring(k,q,limit=3000000){const A=Array.from({length:k+5},()=>new Set);function add(a,b){A[a].add(b);A[b].add(a)}function del(a,b){A[a].delete(b);A[b].delete(a)}for(let i=0;i<k;i++)add(i,(i+1)%k);
function find(u,v,l){let P=[];function dfs(x,n,W,L){if(n==0){if(L)P.push([x,W]);else return P.some(([y,V])=>x===y&&(V&W)==(1n<<BigInt(x)));return false;}for(let y of A[x]){let bit=1n<<BigInt(y);if(!(W&bit)&&y!=(L?v:u)&&dfs(y,n-1,W|bit,L))return true;}return false;}let h=(l-1)/2;dfs(u,h,1n<<BigInt(u),true);return dfs(v,h+1,1n<<BigInt(v),false);}
let nodes=0,surv=0;function go(i,m,h){if(++nodes>limit)return;if(i==k){surv++;return;}for(let v=k;v<=Math.min(k+4,m);v++){if(find(i,v,3)||find(i,v,7))continue;add(i,v);go(i+1,Math.max(m,v+1),h);del(i,v);if(nodes>limit)return;}if(h)go(i+1,m,h-1);}
go(0,k,0);if(q)go(1,k,q-1);return {k,q,nodes,surv,complete:nodes<=limit};}
for(let k of [34,33,32,31])console.log(ring(k,34-k));
```

Second independent C4/C8 ring replay below directly enumerates full simple paths, reproducing the k=31 node count 1,070,460 and zero survivors. Run all four cases for the same result. No claims for k≤30. For h=5 forest the sole cubic tree has 36 vertices and 35 edges. For any path between two leaves, a degree-two vertex in L carries one high label, either leaf may keep one of its two labels, and degree-three vertices in L are the only holes. With zero branches the whole tree is an impossible 36-vertex q=0 path. With exactly one branch, all three arm pair sums are ≤21 edges (q=1), hence the three arms sum ≤31 edges, impossible. With exactly two branches separated by s edges, the four arms sum 35−s, so choosing the largest arm on each side gives cross path length ≥s+(35−s)/2. Since q=2 implies at most 24 edges, s≤13. These statements do not close remaining h=5 tree shapes.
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
  best=Math.max(best,i);if(i===K){surv++;return;}
  for(let v=K;v<=Math.min(K+h-1,m);v++){
   if(path(i,v,3)||path(i,v,7))continue;
   add(i,v);go(i+1,Math.max(m,v+1),q);del(i,v);if(nodes>limit)return;
  }
  if(q)go(i+1,m,q-1);
 }
 if(cycle){go(0,K,0);if(q)go(1,K,q-1);}else go(0,K,q);
 return {k,h,q,nodes,surv,best,complete:nodes<=limit};
}
for(let q=0;q<=2;q++)console.log(run(40,5,q,3000000,false));
console.log(run(31,5,3));
// Secondary observation: h=6, q=0 path max 27 in 137,103 nodes.
// Hence k=29 h=6 is excluded by this path replay (zero holes), without a separately completed ring replay.
console.log(run(40,6,0,3000000,false));
```
The case of at most 72 edges and the remaining 73-edge profiles are not closed by this note. Larger-deficit and other ring explorations are not used in the proof.
