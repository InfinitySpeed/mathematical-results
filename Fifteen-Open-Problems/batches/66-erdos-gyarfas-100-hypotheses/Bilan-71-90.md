# Erdős–Gyárfás H71–H90: algebra, exact reductions and scalability barriers

Twenty precise checks: ten established propositions and ten falsified shortcuts. None is a proof or a counterexample to the global conjecture. Distinct algebraic methods are described explicitly even where they share the same target count. Where formulas or constructions are standard they are not claimed as new. Primary baseline: [Ducoffe–Dumitru, arXiv:2609.28594](https://arxiv.org/abs/2609.28594) reports verification for all graphs of order ≤40, cubic ≤48 and bipartite ≤66, and a >2/3 degree-three fraction in any minimal counterexample. All graphs below are simple and undirected. A power cycle means a **simple** cycle of length 2^k, k≥2.

## H71–H80: algebra and exact proxies

**H71 — Established: log determinant isolates one connected spanning cycle.** Put X=diag(x_v) for vertex variables and let A be the adjacency matrix. In the formal series -log det(I-tXA) = Σ_{k≥1} t^k tr((XA)^k)/k, the coefficient of t^k ∏_{v∈S} x_v for a k-element set S, k≥3, is twice the number of simple undirected cycles with vertex set S. A closed walk contributing to that monomial visits each chosen vertex exactly once and has k start positions for each of two directions. Taking log is essential to this trace argument; ordinary determinant includes disconnected permutation-cycle covers. Replayed using exact determinant expansion, separately compared against the walk calculation.

**H72 — Established: rank-free cancellation by vertex deletion.** Without determinant algebra, compute Σ_{T⊆S}(-1)^{|S|-|T|} tr(A[T]^k); each walk contributing at a strict subset U of S cancels by the binomial identity, and each spanning walk contributes once. When k=|S|≥3 the result is 2k times the number of simple spanning cycles. This is an independently evaluable inclusion–exclusion formula using only ordinary adjacency powers; for k>|S| it does not remove repetitions.

**H73 — Refuted: nonbacktracking traces detect simple cycles of the requested length.** In C4, traverse the ring twice. It is a cyclically nonbacktracking closed walk of length 8, but the graph has no C8.

**H74 — Refuted: independently marking edge variables and requiring a squarefree edge monomial solves simplicity.** A triangle and a pentagon joined at one vertex admit a length-8 closed walk using each of their eight edges once, hence squarefree in independent edge variables, while no simple C8 exists. This obstruction uses no repeated edge (unlike H73).

**H75 — Established, with the single-exterior shortcut refuted: paired exterior algebra counts simple fixed-endpoint paths.** In the tensor product of two exterior algebras put z_v=e_v⊗e_v. The z_v commute (the two signs cancel), and z_v²=0. Multiplying along a walk therefore vanishes iff there is a repeated vertex; each simple path yields a canonical basis element with coefficient +1. A single exterior algebra can cancel two different simple paths of opposite visit order: in K4 from 0 to 3 through both 1 and 2, the vertex words 0,1,2,3 and 0,2,1,3 cancel. The tensor construction retains both.

**H76 — Refuted: one minimum nonzero class of the F2 cycle space suffices to find a power cycle.** With unit edge weights K4 has minimum nonzero cycles of size 3, but has C4. Its shortest homological representative does not reveal the power cycle. This is an obstruction to taking only a global minimum, not to richer length-constrained optimization.

**H77 — Refuted: modulo-2 counts for the full graph and every vertex-deletion card determine existence of C8.** K4,4 has 72 Hamilton cycles (4!·3!/2), an even number. Two copies of K4 joined by a single bridge form a connected minimum-degree-3 graph on eight vertices with zero C8. All one-deletion cards of both have zero C8 by size, so the complete proposed signature is identical.

**H78 — Established: exact two-separator cycle convolution.** Suppose G=G1∪G2 with edge-disjoint sides whose only common vertices are s,t. Every crossing simple cycle is formed by precisely one s–t path in each side (each separator vertex can be used once; a crossing must return). Conversely, the union of any such two paths is simple because interiors are on disjoint sides. The counting polynomial is C_G(z)=C_1(z)+C_2(z)+P_1(z)P_2(z), where P_i counts simple s–t paths by length. The assertion includes the witness length, not only parity. Replayed across all 2,048 small separator gadgets with two private vertices each and the shared edge assigned to at most one side.

**H79 — Established: exact subset sums for independent, actual detours.** Starting from a simple cycle, choose pairwise vertex-disjoint designated segments. Each alternate path has the same respective endpoints, all its internal vertices outside the original cycle, and these interiors are pairwise disjoint across different detours. Replacing any subset yields a simple cycle and adds exactly the sum of its integer length changes. In C6 replace opposite one-edge segments with two-edge detours to obtain the witnessed C8. No claim is made when detours meet or that the original cycle always supports a useful system.

**H80 — Refuted: a divisibility-only length test guarantees an actual cycle of power length.** C12 meets the predicate length≡0 mod 4 but has no power cycle. The test only filters candidate lengths; an exact target or exhaustive finite set of length targets must still be enforced. This is distinct from repeated walkers: the witness itself is a simple cycle.

## H81–H90: structural and scalable constraints

**H81 — Refuted: ordinary girth alone puts a finite upper bound on the shortest power cycle in connected cubic graphs.** For any g construct a finite cubic simple connected graph of girth at least g+1. Elementary construction: on the ball of reduced words of length ≤g in three involutory generators, extend each partial left-multiplication matching to a permutation fixing unmatched boundary words. Any reduced nonempty word of length ≤g moves the empty word, so the finite permutation group generated by these involutions has no reduced relation of length ≤g. Its Cayley graph is connected, simple and cubic (g≥2) with the required girth. Replace one vertex by a triangle, attaching the three former neighbors to distinct triangle vertices. The result is connected cubic and has girth exactly 3. Every nontriangle cycle either avoids the triangle, or crosses its three-edge boundary exactly twice and contracts to a simple cycle in the original graph without increasing length. Thus no power cycle of length ≤g exists, even though girth remains 3. This refutes the proposed requested bound without assuming a power cycle exists.

**H82 — Refuted: shorten any shortest even cycle to a power cycle using chords alone.** Petersen has shortest even cycle length 6 (the replay counts 10 such cycles) and has 15 cycles of length 8. Every 6-cycle is chordless because a chord would yield a triangle or 4-cycle, neither present. A chord-only repair of the chosen cycle fails, even though the graph satisfies EG.

**H83 — Established, already an extremal corollary: order n log n high-density guarantee.** Bondy–Simonovits' even-cycle theorem ([paper](https://renyi.hu/~miki/BondySimEven.pdf), DOI 10.1016/0095-8956(74)90052-5) ensures C_{2q} when m≥100q n^{1+1/q}. For n≥3 choose a power of two q∈[ln n,2ln n), giving n^{1/q}≤e and m≥200e n ln n sufficient. This does not approach minimum degree 3; it is specifically not a linear edge-density breakthrough.

**H84 — Refuted: forbidding only a fixed finite prefix of power lengths forces 2-degeneracy.** Fix the largest forbidden length L and use the explicit connected cubic girth >L construction from H81 with no triangle insertion. It evades every forbidden length yet its whole graph has minimum degree 3, so is not 2-degenerate. The stronger formulation where all powers are forbidden is simply equivalent to EG (all induced subgraphs inherit that prohibition); no proof of that stronger statement is claimed.

**H85 — Established: exact incremental edge-insertion rule.** If s,t are nonadjacent then adding st introduces exactly one new simple k-cycle for each old simple s–t path of length k−1. Every new cycle must use the added edge, and deleting it is the inverse map. Thus to test all requested lengths after one insertion, it suffices to count their corresponding old endpoint paths, independent of all old cycle counts. Replayed across 5,120 absent-edge insertions into all five-vertex labeled graphs.

**H86 — Refuted: a degree-preserving triangular contraction yields length-preserving lifting of each found power witness.** Contract one end triangle of a triangular prism to obtain K4. The 4-cycle through the contracted vertex and all three untouched vertices lifts, along that marked route, to lengths 5 and 6 (use the short or the long arc through the replaced triangle); neither is a power. Both graphs are cubic and EG itself holds in both; only preservation of that witness/length cutoff is refuted.

**H87 — Established, elementary minimality restriction, not a novelty claim.** In a counterexample chosen by minimizing first order and then number of edges, no edge joins two vertices of degree ≥4. Otherwise removing that edge maintains minimum degree ≥3 and cannot create any power cycle, contradicting minimality. Known stronger structure includes the Ducoffe–Dumitru >2/3 condition; this check does not supplant it.

**H88 — Refuted: three neighbors of a path endpoint force a power cycle using only those spokes and the path.** For the path 1–2–3–4–5 with an external endpoint 0 adjacent precisely to vertices 1,2,5, every simple cycle uses exactly two spokes and hence has lengths 3,5,6. The bounded hooked path contains no power, despite endpoint degree three. Enumeration verifies path length five is the first such local-hook size for three spokes with 1 included. No claim about overall minimum degree in this local gadget.

**H89 — Established: EG witness property survives any two-sheeted graph lift.** A simple C_{2^k} in the base lifts either to two disjoint copies of length 2^k (even signed sheet flips) or one simple ring of length 2^{k+1} (odd signed flips). Iteration proves the witness property for all towers of 2-lifts over a verified base; the guarantee is an upper bound doubled at most each step, not a general order-doubling induction for graphs not represented by such towers. All sixteen edge lift signatures of the square replay to eight examples of each outcome.

**H90 — Established, sharp local criterion: path-attachment density forces C4.** Let an external vertex have q distinct neighbors among the ordered vertices 1,…,L of a simple path. If q exceeds ceil(ceil(L/2)/2)+ceil(floor(L/2)/2), two neighbors differ by two, forming a simple C4 with the path. The graph of forbidden distance-two pairs is a disjoint union of two paths (one per index parity), giving the threshold as its independence number. The bound is best possible using only this local pattern: use maximum independent choices and no other edges, and each cycle uses two spokes, so there is no C4. This is only a local parameter guarantee, not a global EG result.

## Executed exact controls

`{"algebra":16384,"ins":5120,"glues":2048,"petEven":[10,15],"hookSmall":{"l":5,"n":[1,2,5]},"liftcount":[8,8],"attach":7917}`. The two algebra methods each agree with direct DFS on 16,384 table/support cases; these are not counted as additional hypotheses. The analytic proofs above apply beyond the replay size. The threshold enumeration considers 7,917 valid distance-two-free patterns in total through L=16.

```js

const assert=(x,m)=>{if(!x)throw Error(m)};
const lists=n=>Array.from({length:n},(_,i)=>i);
const edgeList=n=>lists(n).flatMap(i=>lists(n).filter(j=>j>i).map(j=>[i,j]));
const A=(n,E)=>{const a=lists(n).map(()=>Array(n).fill(0));for(const [x,y] of E)a[x][y]=a[y][x]=1;return a;};
const fromMask=(n,m)=>A(n,edgeList(n).filter((_,i)=>m>>i&1));
const cycle=(k,at=0)=>lists(k).map(i=>[at+i,at+(i+1)%k]);
function cycles(a){let h=Array(a.length+1).fill(0);for(let r=0;r<a.length;r++){
  function go(x,z,k){if(k>=3&&a[x][r])h[k]++;for(let y=r+1;y<a.length;y++)if(a[x][y]&&!(z>>y&1))go(y,z|1<<y,k+1);}
  go(r,1<<r,1);
 }return h.map(x=>x/2);}
function closed(a,w,NB=false){
 if(w[0]!==w.at(-1))return false;
 let t=w.length-1;for(let i=0;i<t;i++){if(!a[w[i]][w[i+1]])return false;if(NB&&w[(i+t-1)%t]===w[(i+1)%t])return false;}return true;
}
function permutations(xs){return xs.length?xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
const PP=lists(6).map(n=>permutations(lists(n)));
function symbolicTraces(a,k){
 let d=Array(k+1).fill(0);
 for(const p of PP[a.length]){let m=0,inv=0,alive=true;for(let i=0;i<p.length;i++){
   for(let j=0;j<i;j++)if(p[j]>p[i])inv^=1;
   if(p[i]!==i){if(!a[i][p[i]]){alive=false;break;}m++;}
 }if(alive&&m<=k)d[m]+=((m&1)^inv)?-1:1;}
 const R=Array(k+1).fill(0);for(let n=1;n<=k;n++){R[n]=-n*d[n];for(let j=1;j<n;j++)R[n]-=d[j]*R[n-j];}return R;
}
function ordinaryTraces(a,k){
 let b=a.map(r=>r.slice()),R=[0];for(let q=1;q<=k;q++){
   R.push(b.reduce((s,r,i)=>s+r[i],0));b=b.map(r=>r.map((_,j)=>r.reduce((s,x,i)=>s+x*a[i][j],0)));
 }return R;
}
function pathHist(a,s,t){
 let h=Array(a.length).fill(0);
 function go(x,vis,d){if(x===t){h[d]++;return;}for(let y=0;y<a.length;y++)if(a[x][y]&&!(vis>>y&1))go(y,vis|1<<y,d+1);}
 go(s,1<<s,0);return h;
}
function induced(a,L){return L.map(i=>L.map(j=>a[i][j]));}
function EGtests(){
 let algebra=0,ins=0;
 for(let m=0;m<1024;m++){
   const a=fromMask(5,m),S=lists(32).map(u=>lists(5).filter(i=>u>>i&1)), hi=S.map(L=>induced(a,L));
   const det=hi.map(h=>symbolicTraces(h,5)),tr=hi.map(h=>ordinaryTraces(h,5));
   for(let u=0;u<32;u++)if(S[u].length>=3){const k=S[u].length;let z1=0,z2=0;
      for(let v=u;;v=(v-1)&u){const s=(k-S[v].length)%2?-1:1;z1+=s*det[v][k];z2+=s*tr[v][k];if(!v)break;}
      const actual=2*k*cycles(hi[u])[k];assert(z1===actual&&z2===actual,'EG71/72');algebra++;
   }
   for(let [x,y] of edgeList(5))if(!a[x][y]){
      const old=cycles(a),paths=pathHist(a,x,y);a[x][y]=a[y][x]=1;const next=cycles(a);a[x][y]=a[y][x]=0;
      for(let k=3;k<=5;k++)assert(next[k]-old[k]===paths[k-1],'EG85');ins++;
   }
 }
 const c4=A(4,cycle(4)),Nb=[0,1,2,3,0,1,2,3,0];assert(closed(c4,Nb,true)&&!cycles(c4)[8],'EG73');
 const wE=[...cycle(3),...[0,3,4,5,6].map((x,i,L)=>[x,L[(i+1)%L.length]])],wA=A(7,wE),walk=[0,1,2,0,3,4,5,6,0];
 assert(closed(wA,walk)&&new Set(walk.slice(1).map((x,j)=>[x,walk[j]].sort().join(','))).size===8&&!cycles(wA)[8],'EG74');
 let wedge=0,lift=0;for(const p of [[0,1,2,3],[0,2,1,3]]){let inv=p.reduce((a,x,i)=>a+p.slice(0,i).filter(y=>y>x).length,0);wedge+=inv%2?-1:1;lift++;}assert(wedge===0&&lift===2,'EG75');
 const K4=A(4,edgeList(4));assert(cycles(K4)[3]>0&&cycles(K4)[4]>0,'EG76');
 const k44=A(8,lists(4).flatMap(i=>lists(4).map(j=>[i,j+4]))),twok4=A(8,[...edgeList(4),...edgeList(4).map(([i,j])=>[i+4,j+4]),[3,4]]);
 assert(cycles(k44)[8]===72&&cycles(twok4)[8]===0&&lists(8).every(v=>[k44,twok4].every(g=>!cycles(induced(g,lists(8).filter(i=>i!==v)))[8])),'EG77');
 let glues=0;const side1=[0,1,2,3],side2=[0,1,4,5],e1=edgeList(4).map(([i,j])=>[side1[i],side1[j]]),e2=edgeList(4).filter(([i,j])=>i!==0||j!==1).map(([i,j])=>[side2[i],side2[j]]);
 for(let m=0;m<2048;m++){let F=e1.filter((_,i)=>m>>i&1),G=e2.filter((_,i)=>m>>(i+6)&1);
   const p=A(6,F),q=A(6,G),r=A(6,F.concat(G)),h=cycles(r),x=cycles(p),y=cycles(q),P=pathHist(p,0,1),Q=pathHist(q,0,1);
   for(let k=3;k<=6;k++){let z=x[k]+y[k];for(let j=1;j<k;j++)z+=P[j]*Q[k-j];assert(z===h[k],'EG78');}glues++;
 }
 assert(cycles(A(8,[...cycle(6),[0,6],[6,1],[3,7],[7,4]]))[8]===1,'EG79');
 assert(cycles(A(12,cycle(12)))[12]===1&&!cycles(A(12,cycle(12)))[8],'EG80');
 const pet=A(10,[...cycle(5),...lists(5).map(i=>[i,i+5]),...lists(5).map(i=>[i+5,(i+2)%5+5])]);
 const pe=cycles(pet);assert(!pe[3]&&!pe[4]&&pe[6]>0&&pe[8]>0,'EG82');
 const prism=A(6,[...cycle(3),...cycle(3,3),[0,3],[1,4],[2,5]]);
 assert(closed(prism,[3,0,2,5,4,3])&&closed(prism,[3,0,1,2,5,4,3]),'EG86');
 let hookSmall=null;for(let l=3;l<=7&&!hookSmall;l++)for(let m=0;m<(1<<l);m++)if(m&1){
  const n=lists(l).filter(i=>m>>i&1).map(i=>i+1);if(n.length!==3)continue;
  const g=A(l+1,[...lists(l-1).map(i=>[i+1,i+2]),...n.map(j=>[0,j])]), c=cycles(g);
  if(!c[4]&&!c[8]){hookSmall={l,n};break;}
 }
 assert(hookSmall.l===5,'EG88');
 let liftcount=[0,0];for(let m=0;m<16;m++){
   const es=cycle(4).flatMap(([x,y],i)=>[[2*x,2*y+(m>>i&1)],[2*x+1,2*y+(1^(m>>i&1))]]);
   const h=cycles(A(8,es));assert((h[4]===2)^(h[8]===1),'EG89');liftcount[h[8]===1?1:0]++;
 }
 let attach=0;for(let l=1;l<=16;l++){let best=0;
   for(let m=0;m<1<<l;m++)if(!(m&(m>>2))){let d=lists(l).filter(i=>m>>i&1).length;best=Math.max(best,d);attach++;}
   assert(best===Math.ceil(Math.ceil(l/2)/2)+Math.ceil(Math.floor(l/2)/2),'EG90');
 }
 return{algebra,ins,glues,petEven:[pe[6],pe[8]],hookSmall,liftcount,attach};
}
return EGtests();

```

