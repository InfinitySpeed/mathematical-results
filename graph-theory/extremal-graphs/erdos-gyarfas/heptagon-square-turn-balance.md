# A balanced-square criterion for heptagon expansions

Let G be a cubic graph with a spanning factor of disjoint 7-cycles, and suppose contracting the factor gives a simple quotient Q. Each vertex of Q has seven ports in the cyclic order inherited from its heptagon. A turn is a pair of different edges at one vertex; its distance is 1, 2 or 3 in that port order. Write a(C), b(C), c(C) for their multiplicities on a simple 4-cycle C in Q.

**Theorem.** Suppose each distance-2 turn belongs to at least two quotient 4-cycles and there are strictly positive weights w(C) with sum_C w(C)(a(C)−c(C)) ≤ 0. Then G has a simple cycle of length 8 or 16. In particular it suffices that, at each quotient vertex, every turn is in the same number of quotient 4-cycles, with that number at least two. The common number may depend on the vertex; the stronger weighted condition that all turns at each vertex have the same weighted square count also supplies balance.

## Proof
A quotient 4-cycle has four external edges. At each heptagon one may independently use either internal path of lengths (1,6), (2,5) or (3,4) according to its turn. All such lifts are simple because no heptagon repeats. Of the 15 triples (a,b,c) summing to four, the only triples for which neither 8 nor 16 occurs are (0,4,0), (2,0,2), (3,1,0) (direct subset sums, replay below). If no forbidden lift exists, every square has a−c≥0, and the balance with positive weights excludes (3,1,0). In particular a square containing any distance-2 turn has all four turns of distance 2.

Fix an edge uv. Each end has exactly two possible distance-2 partners for this edge. Let x,y be the two partners at u, naming the corresponding other endpoints. Every square containing the turn x,u,v closes through a distance-2 partner at v. There are exactly two such partners, and at least two squares by hypothesis, so both must work. The same holds for y,u,v. Thus the label N(x)∩N(v) equals the label N(y)∩N(v): both consist of u and the same two other vertices. There cannot be further common neighbors because they would give further squares, none all distance-2. At u the graph of distance-2 port pairs is a single 7-cycle. The equality of the labels on the two pairs incident to any one port therefore propagates around this cycle. All seven labels are the same triple {u,u',u''}. It follows that u,u',u'' have the same seven neighbors, since they are all adjacent to every port of u and all have degree seven.

For any one common neighbor v, the two distance-2 partners at v of port vu are necessarily vu' and vu'', as shown by a distance-2 turn at u containing uv. Apply the same argument to vu' (which also has two distance-2 partners at u'): the two partners at v have to be vu and vu''. Hence ports vu,vu',vu'' form a triangle in the distance-2 port graph at v. This contradicts that this local graph is a 7-cycle.

For the unweighted corollary, exactly seven of the 21 turns at each vertex have each distance. Thus summing equally weighted cycles gives sum a = sum c under the stated local uniformity.

## Consequences and limits
Covers, for example, all expansions of the incidence graph of points and planes of PG(3,2), regardless of the attachments (quotient order 30, expanded order 210). A direct model has 15 nonzero binary vectors indexing points and 15 nonzero linear forms indexing planes, adjacent on evaluation zero. Two distinct points on a plane are contained in exactly three planes, and dually for plane-pairs. Consequently every turn occurs in two squares. It also covers the crown graph K8,8 minus a perfect matching, with five squares per turn. K8 and K7,7 are earlier special cases of the turn-count argument. The new proof handles the previously missing regime of precisely two squares per turn, without assuming the quotient is bipartite or equal to one of these examples.

This is conditional on the existence of the heptagon factor, simplicity of its quotient, and the turn hypotheses; it does not assert these for all cubic graphs or all counterexamples. Quotients with at most one square per turn are not covered by the theorem. [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594) still provides the unrestricted order-40 comparator; this result does not change it. For related block-lift ideas see [Fang](https://hexagonmath.org/pdf/2612.01080v1). The source check did not locate this criterion but is not a priority guarantee.

## Exact checks
The proof is analytic once the 15 profiles are checked. The script below separately checks the profiles, computes local turn counts both by common-neighbor intersections and by listing explicit squares, and validates actual lifted simple cycles on 200 test port orders per example. These finite controls do not replace the universal proof.

```js

const powers=new Set([8,16]);
function byArcs(a,b,c){let d=[0];for(let i=0;i<4;i++){let p=i<a?1:i<a+b?2:3;d=d.flatMap(q=>[q+p,q+7-p]);}return d.some(x=>powers.has(4+x));}
const bad=[];
for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++){let c=4-a-b;if(!byArcs(a,b,c))bad.push([a,b,c].join(","));}
if(bad.sort().join(";")!=="0,4,0;2,0,2;3,1,0")throw Error("profile");
function graph(n,f){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&f(i,j)));}
function pop(x){let z=0;for(;x;x&=x-1)z^=1;return z;}
const gs=[
 ["K8",graph(8,()=>true),5],
 ["K7,7",graph(14,(a,b)=>(a<7)!==(b<7)),6],
 ["crown",graph(16,(a,b)=>(a<8)!==(b<8)&&a%8!==b%8),5],
 ["PG(3,2)",graph(30,(a,b)=>(a<15)!==(b<15)&&!pop((a%15+1)&(b%15+1))),2]
];
function cycles(G){const R=[];for(let i=0;i<G.length;i++)for(let a of G[i])if(a>i)for(let b of G[i])if(b>a)for(let c of G[a])if(c>i&&c!==b&&G[b].includes(c))R.push([i,a,c,b]);return R;}
function checkGs(){
 let z=123719;function rand(k){z=(Math.imul(z,1664525)+1013904223)|0;return (z>>>0)%k;}
 return gs.map(([name,G,q])=>{
  const C=cycles(G), H=new Map();
  for(let u=0;u<G.length;u++){if(G[u].length!==7)throw Error("degree");
   for(const a of G[u])for(const b of G[u])if(a<b){if(G[a].filter(x=>G[b].includes(x)&&x!==u).length!==q)throw Error("turn count");H.set([u,a,b].join(),0);}
  }
  for(const d of C)for(let i=0;i<4;i++){const a=d[(i+1)%4],b=d[(i+3)%4],k=[d[i],Math.min(a,b),Math.max(a,b)].join();H.set(k,H.get(k)+1);}
  if([...H.values()].some(x=>x!==q))throw Error("cycle count");
  let minima=Infinity;
  for(let t=0;t<200;t++){
   const P=G.map(N=>{let U=[...N];for(let i=6;i>0;i--){let j=rand(i+1);[U[i],U[j]]=[U[j],U[i]];}return U;});
   let cc=0,dc=[0,0,0];
   for(const d of C){let h=[0,0,0];for(let i=0;i<4;i++){const l=P[d[i]], a=l.indexOf(d[(i+1)%4]),b=l.indexOf(d[(i+3)%4]);const delta=Math.abs(a-b);h[Math.min(delta,7-delta)-1]++;}for(let i=0;i<3;i++)dc[i]+=h[i];
    if(byArcs(...h))cc++;
   }
   if(!cc||new Set(dc).size!==1)throw Error("test graph");
   let witness=null;
   for(const d of C){if(witness)break;for(let mask=0;mask<16;mask++){
    let L=[];
    for(let i=0;i<4;i++){const u=d[i],a=P[u].indexOf(d[(i+3)%4]),b=P[u].indexOf(d[(i+1)%4]);let j=a,sign=(mask>>i)&1?1:-1;while(j!==b){L.push(7*u+j);j=(j+7+sign)%7;}L.push(7*u+b);}
    if(powers.has(L.length)){witness=L;break;}
   }}
   if(!witness||new Set(witness).size!==witness.length)throw Error("literal lift");
   for(let i=0;i<witness.length;i++){
    const a=witness[i],b=witness[(i+1)%witness.length],u=Math.floor(a/7),v=Math.floor(b/7);
    if(u===v? ![1,6].includes(Math.abs(a%7-b%7)) : P[u][a%7]!==v||P[v][b%7]!==u)throw Error("bad literal edge");
   }
   minima=Math.min(minima,cc);
  }
  return {name,cycles:C.length,turns:H.size,minima};
 });
}
console.log(JSON.stringify({bad,graphs:checkGs()}));

```
