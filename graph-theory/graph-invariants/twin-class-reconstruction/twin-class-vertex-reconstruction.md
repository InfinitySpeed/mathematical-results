# #9: ordinary vertex reconstruction of graphs with all twin classes ≥3

Use twins defined by identical neighbors outside the pair. This is equivalent to the transposition of the two vertices being an automorphism, and therefore an equivalence relation. Each class induces a clique or an independent set; between two classes adjacency is constant. Distinct classes cannot merge under deletion of one vertex from a class of size ≥3: each distinguishing witness in the removed class has a same-class backup outside the compared pair; all other witnesses survive. Thus every card of a graph with all class sizes ≥3 has the same typed quotient, no singleton, and at most one class of size two.

Recognition against any deck competitor H: for n≤5 such a graph is complete or edgeless, recognizable by edge count. For n≥6 suppose H has singleton u. For each v !=u, some other vertex witnesses the non-twin relation. For each deleted w!=u, the surviving u is not singleton, so some v has w as its sole witness. Since there are n-1 v and n-1 possible w, all v have just one witness and assignment g(v)=w is a permutation on V\{u}. Across the partition into neighbors and nonneighbors of u, symmetry of adjacency forces exactly one of g(v)=w, g(w)=v for each cross pair. Each vertex of this permutation has at most two incident directed arcs, so if both parts are nonempty then both have size at most two, impossible at n≥6. If one part is empty, the permutation is mutual pairs by the same symmetry calculation within the single part. H is isolated u plus a matching or its complement, hence odd order at least 7 and card H-u has at least three size-two classes, contradiction.

Now H has no singleton. If there are both a size-two class and a size≥3 class, deletion from a large class preserves the number k of classes, so no card of H can have a merger because all cards have that same k and every original class survives one deletion. Deleting from size-two now creates a singleton, contradiction. If H has all classes size two, each class A after one deletion must merge its survivor into some B, giving a digraph A→B with every class positive outdegree. For such an arrow, if a_A is the internal adjacency bit and c_AB the cross bit, one needs a_A != c_AB = a_B and c_AC=c_BC for every third class C. Two reverse arrows are impossible because a_A != a_B. A directed path A→B→C would imply c_AC=c_BC=a_C by the first arrow and c_BA=c_CA by the second, contradicting c_BA=a_B != a_C. No graph of positive outdegree can have neither directed two-cycle nor length-two path. Thus H also has all classes ≥3 and the exact same typed unweighted quotient Q as G.

Recover weights modulo automorphism: fix a labelling of Q and write F_w=|Aut Q|^-1 Σ_g x^(g·w) over Q, where w are class sizes. The deck determines D F_w for D=Σ_i ∂/∂x_i, as deletion in class i gives w_i copies and all remaining typed quotients are unchanged (classes ≥2 make internal type visible). If two parents have same deck, difference H=F_w−F_z satisfies D H=0 and is divisible by x_1. Taylor expansion in characteristic zero gives H(x+t1)=H(x); setting t=−x_1 gives H(x)=0. Thus the supports are the same weight orbit and parent is unique.

Prior-art check: McKay (https://arxiv.org/abs/2102.01942) proves all graphs up to 13, independent of this all-order restricted theorem. Heinrich–Kiyomi–Otachi–Schweitzer (https://arxiv.org/html/2504.02353v1) use twin techniques for interval graphs; this theorem is not restricted to intervals, but no priority statement is made. Dailly–Lehtilä's subgraph-composition work uses a different observation channel. Fresh analytic result + negative control (isolated vertex plus matching) demonstrate that min card class≥2 alone is insufficient to recognize absence of singletons.

Finite independent replay: all 33,864 labelled graphs n=3..6; 154 with no card singleton, 36 with hidden parent singleton, 6 at n=3 and 30 at n=5. Concrete quotient replay 1,024 ordered C5 blowup weightings in [3,6]^5, 136 dihedral orbits, no weighted-deck collision. These are controls, not hypotheses. JS function body:
```js

function twins(A,V){const groups=[];const eq=(i,j)=>V.every(k=>k===i||k===j||A[i][k]===A[j][k]);for(const x of V){const g=groups.find(g=>eq(x,g[0]));if(g)g.push(x);else groups.push([x]);}return groups;}
function run(){let all=0,allCardsNoSingles=0,hidden=0,recognized=0,safe=0;const hist={};for(let n=3;n<=6;n++){const V=Array.from({length:n},(_,i)=>i),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const A=V.map(()=>Array(n));for(let b=0;b<1<<E.length;b++){all++;E.forEach(([i,j],k)=>A[i][j]=A[j][i]=b>>k&1);let G=twins(A,V),cs=V.map(x=>twins(A,V.filter(y=>y!==x)));let no=cs.every(c=>c.every(p=>p.length>1));if(!no)continue;allCardsNoSingles++;if(G.some(g=>g.length===1)){hidden++;hist[n]=(hist[n]??0)+1;let u=G.find(g=>g.length===1)[0],F=V.filter(x=>x!==u),ds=F.map(v=>F.filter(w=>w!==v&&A[u][w]!==A[v][w]));if(ds.some(a=>a.length!==1)||new Set(ds.flat()).size!==n-1)throw Error('witness permutation');}let sig=cs.every(c=>c.filter(p=>p.length===2).length<=1)&&new Set(cs.map(c=>c.length)).size===1;if(sig){recognized++;if(G.every(g=>g.length>=3))safe++;}}}
const N=5,P=[];for(let shift=0;shift<N;shift++)for(const r of [-1,1])P.push(Array.from({length:N},(_,i)=>(shift+r*i+N)%N));const canon=w=>P.map(p=>p.map(i=>w[i]).join('')).sort()[0];const decks=new Map();let orbit=0,raw=0;function gen(w){if(w.length<5){for(let k=3;k<=6;k++)gen(w.concat(k));return;}raw++;let k=canon(w);if(k!==w.join(''))return;orbit++;let d=[];for(let i=0;i<N;i++){const c=[...w];c[i]--;for(let j=0;j<w[i];j++)d.push(canon(c));}d.sort();let s=d.join(';');if(decks.has(s)&&decks.get(s)!==k)throw Error('weighted collision');decks.set(s,k);}
gen([]);return {all,allCardsNoSingles,hidden,hist,recognized,safe,raw,orbit};}
return run();
```

## Optional t-deletion extension
For an integer t≥1, any graph with min twin-class size ≥3t+2 is reconstructible from the multiset of all n−t induced cards against arbitrary competitors. These cards have classes of size ≥2t+2, and the typed quotient is unchanged. For a hypothetical competitor H with class A of size a≤t+1, fix u∈A. Examine all t-sets of deleted vertices disjoint from A. For each v outside A choose one vertex witnessing that u,v are not twins. If the witness lies in A, v cannot join u's twin class under this deletion. Otherwise v can survive and become its member in at most C(n−a−2,t−1) deletion sets. The average over all C(n−a,t) deletion sets of the number of such outsiders joining A is therefore at most (n−a) C(n−a−2,t−1)/C(n−a,t) = t(n−a−t)/(n−a−1) ≤ t. The card class of u must instead have at least 2t+2−a≥t+1 joining outsiders in every such card, a contradiction. Thus H also has all classes≥t+2. No t-deletions can lose or merge those initial classes: original witnesses in any class have enough same-class copies even after excluding the two compared vertices and t deletions. More precisely, if a witness is in one compared vertex's class, there are at least t+1 candidates, and otherwise there are at least t+2. All class types remain visible, since sizes after deletion are at least two.

The t-deck encodes D^t F_w/t!, with weight coefficients ∏_i C(w_i,r_i) for any deletion pattern r summing to t. If difference H of two orbit polynomials has D^t H=0, H(x+s·1) has degree less than t in s. Since H is divisible by x_1^t, H(x+s·1) vanishes to order at least t at s=−x_1, so it is zero. This also proves weight recovery whenever both candidate parents are known to have stable typed quotients and min class size≥t+2. For t=1 the preceding stronger theorem has threshold 3 instead of 5. Separate analytic extension, no novelty guarantee.

**Tighter threshold for t≥2:** 3t+1 suffices, not only 3t+2. With this threshold each card class has size at least 2t+1 and an offending A of size at most t+1 would require at least t outsiders in every considered card. The displayed average is strictly below t when t≥2 because n−a−t<n−a−1. For t=1 use the separate elementary threshold 3 theorem. Primary publication closest in scope: Groenland–Johnston–Scott–Tan, [Reconstruction from smaller cards](https://arxiv.org/abs/2103.13359), [journal DOI](https://doi.org/10.1007/s11856-025-2858-3), establishes tree reconstruction and recognizability results from smaller decks, not a twin-quotient result on the cited evidence. Searches for twin blow-ups, weighted quotient and smaller decks surfaced no identical result; novelty remains unclaimed.

Independent t-deletion controls: 243 ordered vectors, 39 dihedral orbits per t; 585, 1,365, and 2,730 weighted deletion patterns, no collisions. These finite controls test weight recovery, not recognition against arbitrary competitors (proved above).

```js
const size=5, G=[];
for(let i=0;i<size;i++)for(let d of [1,-1])G.push(Array.from({length:size},(_,j)=>(i+d*j+size)%size));
const canonical=w=>G.map(p=>p.map(i=>w[i]).join(',')).sort()[0];
function count(t){
  const n=3*t+1, seen=new Map(), types=new Set();let weights=0, patterns=0;
  function loop(w){
    if(w.length<size){for(let v=n;v<=n+2;v++)loop(w.concat(v));return;}
    weights++;
    const key=canonical(w);if(types.has(key))return;types.add(key);
    const deck=new Map(),nCk=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return r;};
    function del(i,b,V,c){
      if(i===size){if(!b){const a=canonical(V);deck.set(a,(deck.get(a)??0)+c);patterns++;}return;}
      for(let j=0;j<=b;j++)del(i+1,b-j,V.concat(w[i]-j),c*nCk(w[i],j));
    }
    del(0,t,[],1);
    const g=[...deck].sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x.join(':')).join(';');
    if(seen.has(g))throw Error('deck collision');
    seen.set(g,key);
  }
  loop([]);
  return {t,weights,orbits:types.size,patterns};
}
console.log(JSON.stringify([2,3,4].map(count)));
```
