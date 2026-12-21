# Order-41 EG: exact dense 2-degenerate graph exclusion

**Public baseline update:** Ducoffe and Dumitru certify the general case through order 40. [Cameron Lyons’s public code and proof notes](https://github.com/Cameron-Lyons/formal-math-lab/blob/a20173b3a526fa10324c936594dcb7104ca76031/erdos/64-power-of-two-cycles/notes/order-41.md) report a full exclusion through order 41, not independently replayed here. The local results below are scoped analyses, not an improvement to that reported global cutoff.

A necessary edge-count restriction, not a certificate at order 41. The unrestricted Erdős–Gyárfás bound remains 40.

## The exact graph lemma
Let F be a finite simple 2-degenerate graph with no cycle of length 4, 8 or 16. Put D(F)=2|V(F)|−3−|E(F)| for |V(F)|≥2. The exact census below proves D≥3 at order≥9, D≥4 at order≥11, D≥5 at order≥14, D≥6 at order≥16, and D≥7 at order≥19. In particular **|E(F)|≤2|V(F)|−10 for all |V(F)|≥19**. No assertion that this upper bound is sharp beyond the checked small orders.

Every 2-degenerate graph can be constructed by repeated vertex additions of backward degree d∈{0,1,2}, reversing a low-degree elimination order. Begin at two vertices with either one edge (D=0) or none (D=1). The deficit increases by exactly 2−d, so in seeking D≤6 no prefix with higher deficit needs retaining. An attachment at zero or one vertex cannot create a cycle; if its two neighbors are i,j, any newly created forbidden cycle consists of the two new edges and a simple old i–j path of length 2,6,14. Thus the growth filter is exact. Isomorphic states may be deduplicated because all attachments are attempted on a representative. The canonical routine refines a partition by adjacency-count vectors, then individualizes every possible member of a nonsingleton cell, except exact twins whose transposition is an actual automorphism. Even apart from completeness of canonicalization, a collision of leaf adjacency strings is an explicit isomorphism. The reverse-order/meet-in-middle second check uses the same sound state principle and a different forbidden path algorithm. At n=19 the states are empty, hence by prefix monotonicity no higher order can have D≤6. Both independent complete passes enumerate the same counts, including the terminal rows:

| n | D=3 | D=4 | D=5 | D=6 |
|---:|---:|---:|---:|---:|
|9|33|159|273|275|
|10|14|264|800|1053|
|11|0|245|1788|3810|
|12|0|94|2421|10539|
|13|0|10|1929|19362|
|14|0|0|852|23342|
|15|0|0|168|18814|
|16|0|0|0|9380|
|17|0|0|0|2193|
|18|0|0|0|52|
|19|0|0|0|0|

At n8, D2 has 2 classes (none at n9); lower deficits already vanish. At n10, D3 has 14, n13 D4 has 10, n15 D5 has 168, n18 D6 has 52, so those finite boundary statements are exact. No caps are hit in either D≤6 run; a hard cap of 40,000 relabeling states per layer is only a guard, not evidence.

## Order-41 global edge cap and parity consequence
Let G be a lexicographically minimal EG counterexample (minimum vertices then minimum edges); by the known order-40 theorem this may be any minimum-edge order-41 counterexample if one exists. There is a cubic vertex v, otherwise deleting an edge would preserve minimum degree at least three. Every proper subgraph of G has a vertex of degree at most two, otherwise it would be a smaller counterexample. In particular G−v is 2-degenerate. Apply the lemma to G−v (provided n−1≥19) and restore the three incident edges:
`|E(G)|≤2(n−1)−10+3=2n−9`.
Thus **it suffices to search at most 73 edges at order 41**, not the 80 from [Ducoffe–Dumitru, Theorem 3.3](https://arxiv.org/html/2609.28594); not claimed for arbitrary nonminimal counterexamples. Degree excess sum over 3 is at most 23. If a connected induced all-cubic subgraph S has size ≤n−19 and cycle rank b, delete S instead and restore `3|S|−|E(S)|=2|S|+1−b` edges, giving `|E(G)|≤2n−9−b`. Thus in the 73-edge boundary at 41 the cubic-induced graph has no cycle of length ≤22. In particular an all-cubic triangle instead forces at most 72. These constraints do not complete the global certificate.

For independent S of size s≥2 with every outside vertex touching at most three S-vertices, let w be the number of odd rows and E=Σ_{v∈S}(deg_G(v)−3). Delete one incidence per odd row then suppress each remaining degree-two outside vertex. The resulting Q is simple (parallel edges would give C4 in G), avoids C4/C8/C16 (which lift to length 8/16/32), and has m=(3s+E−w)/2 exactly. At order 41, the [established parity expansion](../two-loss-parity/README.md) implies s≤18. Thus Q has no other possible dyadic cycle length, and is 2-degenerate by Ducoffe–Dumitru Theorem 5.1 (any subgraph with minimum degree 3 would contain a forbidden cycle). Combining the census yields w≥`6−s+E+2D_min(s)`. In particular for s=16,17,18, **w≥18−s+E**. These are aggregate necessary conditions; they do not prove that the weights are realizable or that all candidates have useful S.

**Prior scope.** Ducoffe–Dumitru already introduced the cubic-deletion and 2-degeneracy framework and proved 2n−2. [Fang](https://hexagonmath.org/pdf/2612.01080v1) and related density work concern cubic components and suppression. No exact matching finite dense 2-degenerate enumeration was found in the focused check; no blanket priority claim.

## Runnable exact replays
Both outputs are JSON and must match exactly layer by layer. First DFS uses one complete path up to length 14, second splits into equally sized simple halves with interiors disjoint, and reverses the canonical orientation/refinement ordering. Neither requires native external software.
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
    if(A[i]&A[j])continue;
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

console.log(JSON.stringify(series(6,19,40000)));
```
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
    if(A[i]&A[j])continue;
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

console.log(JSON.stringify(series(6,19,40000)));
```
