# The 73-edge boundary at order 41: exactly five or six high vertices

**Public baseline update:** Ducoffe and Dumitru certify the general case through order 40. [Cameron Lyons’s public code and proof notes](https://github.com/Cameron-Lyons/formal-math-lab/blob/a20173b3a526fa10324c936594dcb7104ca76031/erdos/64-power-of-two-cycles/notes/order-41.md) report a full exclusion through order 41, not independently replayed here. The local results below are scoped analyses, not an improvement to that reported global cutoff.

A necessary condition for a minimum-edge counterexample; the unrestricted verified order remains 40.

Let G be a minimum-edge EG counterexample on 41 vertices (if one exists) with exactly 73 edges. Write H for vertices of degree at least four, h=|H|, L for induced cubic graph, ell=41−h, m_L=|E(L)|, and b its cycle rank. **Then h∈{5,6}.** The cubic-induced graph is a forest or has only one cycle, and at least two triangles occur in G. The proof first reduces h to 4,5,6 analytically and then excludes h4 by two exact finite replays. This is a global boundary restriction, not a 41 closure; the 73-edge cases h5 or h6 are not claimed to exist or be excluded wholesale.

## Inputs and exact cap
By edge and vertex minimality (and the n≤40 theorem), highs independent and every cubic vertex has a cubic neighbor; these are [Ducoffe–Dumitru, Lemma 3.2](https://arxiv.org/html/2609.28594). Their Lemma 3.5 gives a simple 2-degenerate graph M on H by suppressing each cubic vertex with two high neighbors, every cycle doubling to a cycle of G. In particular M avoids C4/C8/C16. Use the existing exact dense-degeneracy census ([pinned proof and two runnable verifiers](https://github.com/InfinitySpeed/mathematical-results/blob/51b5e02ac1c7b985646be47af1bfa947e9c1dd5d/graph-theory/extremal-graphs/erdos-gyarfas/order-41-certified-slices/dense-degenerate-edge-cap/README.md)): any 2-degenerate graph with no C4/C8/C16 and order ≥19 has at most 2n−10 edges. In a minimum-edge G, all proper induced subgraphs are 2-degenerate; if any had a subgraph minimum degree≥3 it would be a counterexample of order ≤40.

Handshake gives high degree sum D=146−3ell=23+3h. Since every cubic vertex has at most two high neighbors, D≤2ell and h≤11. The number of cubic vertices with two high neighbors is at least D−ell=4h−18, so |E(M)|≥4h−18. At h=7,8,9,10,11 the earlier exact census gives respective maximum 9,11,12,14,15; these are all smaller than 10,14,18,22,26. This eliminates h≥7. (The maxima come from D_min=2,2,3,3,4 in the 2n−3−m convention.) No new dense enumeration is assumed.

If h=0, the odd order contradicts cubic handshake. If h=1, D=26, impossible: the unique high root of degree d has only cubic neighbors, its neighborhood is a matching, and the 2d−2t second-layer vertices for t≤floor(d/2) are distinct across parents by C4-freeness. Thus n−1−d≥2d−2t≥d, i.e. d≤20. This avoids dependence on the separately published and stronger order-41 Δ≤14 witness bound.

## Cycle-space test
Any connected cubic-vertex set S of size ≤22 and cycle rank r restores exactly 3|S|−|E(G[S])|=2|S|+1−r edges after deletion. The preceding 2-degenerate edge cap on G−S gives m(G)≤73−r. In particular L has no cycle of length ≤22: apply the statement to the vertices of any such cycle, allowing all its chords. Every nonzero vector in the binary cycle space of L has even degree at every vertex; L is subcubic, so its support is a union of vertex-disjoint cycles. Two cycles would take ≥46 vertices; thus each nonzero vector is one simple cycle of length ≥23. If b≥1, the averaging identity is
`23 ≤ average nonzero support size ≤ m_L·2^(b−1)/(2^b−1),`
because any linear edge-coordinate functional contributes at most 2^(b−1) ones across the cycle-space elements. As m_L=(3ell−D)/2=50−3h and b=m_L−ell+c, where c is the number of components, the conclusions are:
- h=2 gives ell=39,m_L=44,b≥6; the right side is at most 1408/63<23. Excluded.
- h=3 gives ell=38,m_L=41,b≥4; the right side is at most 328/15<23. Excluded.
- h=4 gives ell=37,m_L=38,b≥2; b≥3 would give at most 152/7<23. Thus b=2 and c=1. The 2-core is connected subcubic with exactly two degree-three vertices, since its cycle rank is two. Suppressing degree-two vertices gives three routes between the branching pair, or two loops joined by a route; the latter implies disjoint cycles and is impossible. In the theta, all pairwise path-length sums are ≥23, so the total is at least 35; total at most 38 implies each path is at most 15 and hence each is at least 8. At most three L edges are outside the theta.
- h=5 gives ell=36,m_L=35; b≥3 would give at most 20. Thus b≤2. Equality b=2 would give c=3. Both independent cycles must be in the same component because different components would require 46 vertices. That component's connected bicyclic subcubic core is theta (a dumbbell gives disjoint cycles) and has at least 35 edges and 34 vertices. The two other components each have at least two vertices, impossible at ell=36. Thus h=5 also has b≤1. Next h=6 gives ell=35,m_L=32; b≥2 gives at most 64/3<23, so b≤1.

## Independently checkable arithmetic and scope
The auxiliary maxima are exact output rows of the two prior complete graph replays. The restrictions above are analytic. Quick equivalent integer test of the averaging obstruction: for (h,m_L,b_min)=(2,44,6),(3,41,4),(4,38,3),(5,35,3),(6,32,2), calculate 23*(2^b_min−1)−m_L*2^(b_min−1)=(41,17,9,21,5), strictly positive. The theta length range follows from the same three inequalities, with the additional exclusion of pair sum 32 used below. No reliance on a heuristic solver timeout. The earlier more elementary dominant-high route gives h≤8 but the auxiliary method is stronger and included here instead.

## Closing h=4: exact theta-label relaxation
List every unordered triple (a,b,c) of theta arm edge lengths with 8≤a≤b≤c≤15, a+b≥23, a+b+c≤38, and no pair sum 32. Exactly these 17 triples remain. Their theta has a+b+c−1 vertices, and at most 38−(a+b+c) L-edges outside it. Each degree-two theta vertex already has two cubic neighbors in the core. Exactly one further neighbor is needed in G: either a high (one of four labels) or a cubic outside the theta. Each latter possibility uses a different edge of L outside the theta. Thus we color each internal arm vertex with a high label or a hole, with at most 38−(a+b+c) holes. Degree-three branch vertices have no high attachments. We discard all off-theta vertices and ignore high degree constraints; this is a relaxation only, so zero solutions suffice.

Begin with the full theta and four isolated high labels. Add each chosen color-edge and reject if that edge creates C4/C8. Permutations of high labels are exact symmetries in this relaxation: expose labels in order of first appearance, with at most one new label per step. First replay visits complete arms in order and detects simple old paths of length 3,7 between the two edge endpoints. Independent replay interleaves the arms' vertices, and compares disjoint simple half-paths of lengths 1+2 or 3+4 with a shared midpoint. Both include hole options at each position even when using fewer than the upper cap. All branches terminate, and every count below has zero final survivors.

| Arms | Hole cap | Nodes, contiguous/full path | Nodes, interleaved/half paths |
|---|---:|---:|---:|
| 8,15,15 | 0 | 332 | 343 |
| 9,14,14 | 1 | 4811 | 3601 |
| 9,14,15 | 0 | 314 | 343 |
| 10,13,13 | 2 | 42223 | 24648 |
| 10,13,14 | 1 | 3894 | 3601 |
| 10,13,15 | 0 | 272 | 343 |
| 10,14,14 | 0 | 272 | 343 |
| 11,12,12 | 3 | 319213 | 196368 |
| 11,12,13 | 2 | 37334 | 24648 |
| 11,12,14 | 1 | 3364 | 3601 |
| 11,12,15 | 0 | 249 | 343 |
| 11,13,13 | 1 | 3364 | 3601 |
| 11,13,14 | 0 | 249 | 343 |
| 12,12,12 | 2 | 34668 | 24648 |
| 12,12,13 | 1 | 3142 | 3601 |
| 12,12,14 | 0 | 241 | 343 |
| 12,13,13 | 0 | 241 | 343 |

### First replay
```js

function search(theta,limit){
 const H=4,p=theta.reduce((s,x)=>s+x,0), maxhole=38-p;
 const A=Array.from({length:p+3},()=>[]);
 function e(u,v){A[u].push(v);A[v].push(u);}
 let atoms=[],n=6;
 for(let l of theta){let q=4;for(let j=1;j<l;j++){e(q,n);q=n++;atoms.push(q);}e(q,5);}
 if(n!==A.length)throw Error('n');
 let nodes=0,ans=0,example=null,halt=false,labels=Array(atoms.length).fill(-1);
 // Main comparison uses only C4 and C8; the core itself already avoids these.
 function test(h,v){
  let seen=Array(n).fill(false);seen[h]=true;
  function dfs(x,d){
   if(x===v)return d===3||d===7;
   if(d===7)return false;
   for(let y of A[x])if(!seen[y]){seen[y]=true;let z=dfs(y,d+1);seen[y]=false;if(z)return true;}
   return false;
  }
  return !dfs(h,0);
 }
 function f(i,k,left){
  if(++nodes>limit){halt=true;return;}
  if(i===atoms.length){ans++;if(!example)example=[...labels];return;}
  const v=atoms[i];
  for(let h=0;h<Math.min(k+1,4);h++){
   if(test(h,v)){labels[i]=h;e(h,v);f(i+1,Math.max(k,h+1),left);A[h].pop();A[v].pop();if(halt)return;}
  }
  if(left){labels[i]=-1;f(i+1,k,left-1);}
 }
 f(0,0,maxhole);return {theta,maxhole,nodes,ans,example,halt};
}

const inputs=[];
for(let a=8;a<=15;a++)for(let b=a;b<=15;b++)for(let c=b;c<=15;c++)
 if(a+b>=23&&a+b+c<=38&&![a+b,a+c,b+c].includes(32))inputs.push([a,b,c]);
const result=inputs.map(x=>search(x,2000000));
if (result.length!==17 || result.some(x=>x.halt||x.ans!==0)) throw new Error('incomplete exclusion');
console.log(JSON.stringify(result));
```
### Independent replay
```js

function search(theta,limit){
 const H=4,p=theta.reduce((s,x)=>s+x,0), maxhole=38-p;
 const A=Array.from({length:p+3},()=>[]);
 function e(u,v){A[u].push(v);A[v].push(u);}
 let atoms=[],arms=[],n=6;
 for(let l of theta){let q=4,r=[];for(let j=1;j<l;j++){e(q,n);q=n++;r.push(q);}e(q,5);arms.push(r);}
 for(let k=0;k<15;k++)for(let r of arms)if(k<r.length)atoms.push(r[k]);
 if(n!==A.length)throw Error('n');
 let nodes=0,ans=0,example=null,halt=false,labels=Array(atoms.length).fill(-1);
 // Main comparison uses only C4 and C8; the core itself already avoids these.

 function test(h,v){
  let seen=Array(n).fill(false);seen[h]=true;seen[v]=true;
  function half(w,k,j){
   if(w===k)return j===0;
   if(!j)return false;
   for(let z of A[w])if(z===k||!seen[z]){
    const old=seen[z];seen[z]=true;const q=half(z,k,j-1);seen[z]=old;if(q)return true;
   }
   return false;
  }
  function walk(w,j,t){
   if(!j)return half(h,w,t);
   for(let z of A[w])if(!seen[z]){seen[z]=true;const q=walk(z,j-1,t);seen[z]=false;if(q)return true;}
   return false;
  }
  return !walk(v,1,2)&&!walk(v,3,4);
 }
 function f(i,k,left){
  if(++nodes>limit){halt=true;return;}
  if(i===atoms.length){ans++;if(!example)example=[...labels];return;}
  const v=atoms[i];
  for(let h=0;h<Math.min(k+1,4);h++){
   if(test(h,v)){labels[i]=h;e(h,v);f(i+1,Math.max(k,h+1),left);A[h].pop();A[v].pop();if(halt)return;}
  }
  if(left){labels[i]=-1;f(i+1,k,left-1);}
 }
 f(0,0,maxhole);return {theta,maxhole,nodes,ans,example,halt};
}

const inputs=[];
for(let a=8;a<=15;a++)for(let b=a;b<=15;b++)for(let c=b;c<=15;c++)
 if(a+b>=23&&a+b+c<=38&&![a+b,a+c,b+c].includes(32))inputs.push([a,b,c]);
const result=inputs.map(x=>search(x,2000000));
if (result.length!==17 || result.some(x=>x.halt||x.ans!==0)) throw new Error('incomplete exclusion');
console.log(JSON.stringify(result));
```

## Triangle-free cap and general triangle-hitter consequence
Independently run each prior dense-degenerate enumerator with cap D≤7 and an extra rejection for adjacent proposed neighbors. That forbids triangles exactly, since a new triangle would use both new incident edges and their connecting old edge. Both outputs agree through the empty n16 layer: D7 counts 262 at n14 and 25 at n15 and no D≤7 at n16; thus all triangle-free 2-degenerate C4/C8/C16-free graphs of order≥16 have at most 2n−11 edges. In a 73-edge counterexample, if a connected nonempty all-cubic vertex set S of order at most 25 met every triangle, then G−S would be triangle-free, 2-degenerate and of order≥16. Restoring S adds at most 2|S|+1 edges, giving m(G)≤2·41−11+1=72. Therefore no such S exists. In particular at least two triangles must occur: no triangles or one triangle permit choosing a singleton cubic vertex (the latter on the triangle, since high vertices are independent). No claim that the remaining profiles occur.

Replay the two source blocks in the linked dense-degeneracy proof, replacing `if(A[i]&A[j])continue;` by `if((A[i]&A[j])||(A[i]>>j&1))continue;`, and final call `series(7,16,40000)`. Both guards remained inactive.
