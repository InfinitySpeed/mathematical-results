# Shift-prism criterion for heptagon-factor graphs

**Theorem.** Let a finite simple cubic graph $G$ have a factor of vertex-disjoint heptagons. Its factor quotient $Q$ is assumed simple. Suppose the vertices of $Q$ are partitioned into fibers that are the orbits of an automorphism $\sigma$, every fiber has size at least two, its induced edges are exactly the pairs $x\sigma(x)$, and each vertex has at most one neighbor in any other fixed fiber. Then $G$ contains a simple cycle of length **32**. No symmetry of the heptagon port order in $G$ is required.

In particular this holds if $Q=H\square K_2$ for any simple 6-regular $H$, or $Q=H\square C_d$ for any simple 5-regular $H$ and $d\ge3$. It also holds with arbitrary cyclic voltage shifts on the inter-fiber perfect matchings and for $Q=Q_7$ (expanded graph of order 896). This is an all-order subclass, not a proof of the Erdős–Gyárfás conjecture.

## Local argument

The seven quotient edges incident to a vertex correspond bijectively to the seven ports around its heptagon. A turn is identified by its shorter cyclic port distance (1, 2 or 3). Call type 2 a $b$-turn and type 3 a $c$-turn.

An 8-cycle in $Q$ containing at least one $b$-turn and at least one $c$-turn always lifts to a simple 32-cycle. If its numbers of 1/2/3 turns are $a,b,c$, the shortest lift has length $8+a+2b+3c$ and the independent choices of the other arcs contribute increments $5,3,1$ at the respective turns. The desired increment is $32-(8+a+2b+3c)=2a+b$. If $c\ge2$, the sums $3j+k$ with $0\le j\le b,0\le k\le c$ fill $[0,3b+c]$. Since $b\ge1$, adding $5i$ fills the entire interval $[0,5a+3b+c]$. If $c=1$, $b=1,2,\ldots,7$ are realized by $(i,j,k)=(2,1,0),(1,2,1),(1,2,0),(2,0,0),(0,3,0),(1,1,0),(0,2,1)$. The arcs in distinct heptagons are vertex-disjoint and each is simple.

Call an edge within a fiber vertical, otherwise horizontal. At any vertex $u$, choose a horizontal port adjacent in the heptagon to a vertical port. Such a port exists because the one or two vertical ports are a nonempty proper subset of the cyclic port order. Denote the selected horizontal edge by $uv$. At $u$, the $b$-neighbors and $c$-neighbors of its port are two disjoint pairs, and they use at most one vertical port in total. Thus each has a horizontal candidate and at least one has two. If the opposite turn type at $v$ also has a horizontal candidate, use it and the two choices at $u$. If it does not, both ports of that type at $v$ are vertical. The other type at $v$ then has two horizontal choices, while the first type at $u$ has at least one horizontal choice. In either case choose opposite types so one end has two options and the other at least one.

The two neighbor choices at the end with two options lie in distinct fibers by hypothesis. Neither end can extend back into the other central fiber, where its unique neighbor is already on $uv$. Thus one can select endpoints $x,y$ such that $P=(x,u,v,y)$ has four distinct fibers and contains one $b$ and one $c$ turn. Since $\sigma$ stays within each fiber and has no fixed points, $P$ and $\sigma(P)$ are vertex-disjoint. Join $x$ to $\sigma(x)$ and $y$ to $\sigma(y)$ to get the required simple 8-cycle in $Q$.

The proof isolates a local sufficient condition independent of fibers: a three-edge simple path with its two turns of opposite types $b,c$, plus a disjoint parallel three-edge path joined at the corresponding endpoints.

## Relation to previous work and verification

- Our previous [square-turn criterion](heptagon-square-turn-balance.md) required each distance-2 turn to lie in at least two squares as well as a balance condition; this new proof uses a quotient octagon instead. In particular $Q_7$ has exactly one square on each turn, so that criterion did not apply.
- Ducoffe–Dumitru, [arXiv:2609.28594](https://arxiv.org/abs/2609.28594), give the public general verification through order 40. Fang, [Hexagon 2612.01080v1](https://hexagonmath.org/pdf/2612.01080v1), uses local length adjusters for other structured classes. The general upper order verified here remains **40**; no novelty claim beyond the sources checked and no new order-41 exclusion is asserted.
- The finite secondary checks below enumerate 147 local masks and 28 eight-cycle profiles and construct 1,024 literal 32-cycles in randomly port-labeled cyclic voltage examples of expanded orders from 112 to 5,152. They are controls; the theorem is the proof above.

<details><summary>Standalone exact replay (Node.js)</summary>

```js
// Check all local masks and independently construct literal cycles in random voltage examples.
'use strict';
const assert=require('node:assert/strict');
const distance=(i,j)=>Math.min(Math.abs(i-j),7-Math.abs(i-j));
const masks=(d)=>Array.from({length:64},(_,i)=>i<<1).filter(m=>Array.from({length:7},(_,i)=>m>>i&1).reduce((a,b)=>a+b)===d);
const count=(m,d)=>Array.from({length:7},(_,i)=>i).filter(i=>!(m>>i&1)&&distance(i,0)===d).length;
let local=0, profiles=0;
for(let d of [1,2])for(let u of masks(d))if(u&((1<<1)|(1<<6)))for(let v of masks(d)){
 let a=count(u,2),b=count(u,3),c=count(v,2),e=count(v,3);
 assert((a>0&&e>0&&Math.max(a,e)>=2)||(b>0&&c>0&&Math.max(b,c)>=2));
 local++;
}
for(let b=1;b<=7;b++)for(let c=1;c<=8-b;c++){
 let a=8-b-c, hit=false;
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++)
 if(8+a+2*b+3*c+5*i+3*j+k===32)hit=true;
 assert(hit);profiles++;
}
let seed=576313;
const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const list=d=>Array.from({length:d},(_,i)=>i);
let examples=0,minN=1e9,maxN=0;
for(let test=0;test<1024;test++){
 const d=2+test%15, N=8+2*rand(20), near=d===2?[1,2,3]:[1,2,N/2];
 const q=Array.from({length:N*d},()=>new Set());
 const edge=(x,y)=>{assert.notEqual(x,y);q[x].add(y);q[y].add(x);};
 const shift=x=>Math.floor(x/d)*d+(x+1)%d, fiber=x=>Math.floor(x/d);
 for(let x=0;x<N*d;x++)edge(x,shift(x));
 for(let u=0;u<N;u++)for(let v=u+1;v<N;v++)if(near.includes(Math.min(v-u,N-(v-u)))){
  let s=rand(d);for(let t=0;t<d;t++)edge(u*d+t,v*d+(t+s)%d);
 }
 assert(q.every(x=>x.size===7));
 const ports=q.map(a=>shuffle([...a]));
 const h=(v,w)=>fiber(v)!==fiber(w);
 const D=(v,u,w)=>distance(ports[v].indexOf(u),ports[v].indexOf(w));
 // Find a local b/c path by literal adjacency and port reads, not by using the mask test.
 let path;
 for(let u=0;u<q.length&&!path;u++)for(let v of q[u])if(h(u,v))
 for(let a of q[u])if(fiber(a)!==fiber(u)&&fiber(a)!==fiber(v))
 for(let b of q[v])if(fiber(b)!==fiber(v)&&fiber(b)!==fiber(a)&&fiber(b)!==fiber(u))
 if(D(u,a,v)+D(v,u,b)===5&&Math.abs(D(u,a,v)-D(v,u,b))===1)path=[a,u,v,b];
 assert(path);
 const cycle=[...path,...path.slice().reverse().map(shift)];
 assert.equal(new Set(cycle).size,8);
 assert(cycle.every((x,i)=>q[x].has(cycle[(i+1)%8])));
 const choices=list(8).map(i=>D(cycle[i],cycle[(i+7)%8],cycle[(i+1)%8]));
 let final=null;
 for(let s=0;s<256&&!final;s++){
  const lens=choices.map((r,i)=>(s>>i&1)?7-r:r);
  if(lens.reduce((a,b)=>a+b,8)!==32)continue;
  const walk=[];
  for(let i=0;i<8;i++){
   const x=cycle[i], left=cycle[(i+7)%8], right=cycle[(i+1)%8];
   const start=ports[x].indexOf(left), end=ports[x].indexOf(right);
   const sign=(end-start+7)%7===lens[i]?1:-1;
   for(let j=0;j<=lens[i];j++)walk.push(x*7+(start+sign*j+7)%7);
  }
  final=walk;
 }
 assert.equal(final.length,32);assert.equal(new Set(final).size,32);
 for(let i=0;i<32;i++){
  const x=final[i],y=final[(i+1)%32],u=Math.floor(x/7),v=Math.floor(y/7);
  assert(u===v?distance(x%7,y%7)===1:ports[u][x%7]===v&&ports[v][y%7]===u);
 }
 examples++;minN=Math.min(minN,7*N*d);maxN=Math.max(maxN,7*N*d);
}
console.log({local,profiles,examples,minN,maxN});
```

</details>
