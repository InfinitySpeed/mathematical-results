# Erdős–Gyárfás general campaign, hypotheses 11–30

One exact mathematical attempt per numbered workstream; targets are concretized below, not all claims were shown to extend to minimum counterexamples. No external publication. Baselines: Ducoffe–Dumitru https://arxiv.org/html/2609.28594v1 (Theorems 2.3 and 3.8, Lemmas 3.2 and 3.5, Theorem 3.7) and Petersen-covers & pathwidth primary https://hexagonmath.org/pdf/2612.01080v1. The team's width-five theorem and stronger density deficit are independent earlier work, not counted here. No priority claim or resolution of general EG.

11. **Dyadic subdivision. Confirmed if uniform; edgewise version false.** Multiplication of all edge lengths by 2^j shifts exponent; DD Theorem 3.8 already excludes uniform dyadic subdivisions of a minimum-degree-three kernel in a minimal counterexample. An edgewise dyadic K4 has length weights 4,4,1,1,1,1 in lexicographic edge order and cycle spectrum {3,6,7,9,10}. The conceptual contraction to K4 creates a dyadic target; the weighted example has subdivided degree-two vertices and is not an EG counterexample.

12. **Universal finite poles. No constant library for arbitrary two-port exterior context.** A two-terminal path of length a has no internal cycles. For two distinct finite positive spectra A,B, choose a in their symmetric difference and a power P>2 max(A∪B); glue an exterior path of length P−a. All candidate crossing lengths lie strictly between P/2 and 2P, so only P can qualify; exactly the pole containing a accepts. This proves pairwise distinguishability for arbitrary path lengths, but does not rule out finite libraries after a horizon cut or restricted min-degree hypotheses.

13. **Two attachments. Exact cut composition.** If the two cut edges have distinct internal endpoints and distinct exterior endpoints, a simple crossing cycle uses both and traces one simple terminal path on each side. Its length equals the two cut-edge lengths plus the two path lengths. Complete spectra and an independent internal-dyadic flag therefore suffice; if an endpoint repeats, only the zero-length path on that side is legitimate (one vertex), not an arbitrary cycle based there.

14. **Three attachments. Exact cut composition.** A crossing cycle uses an even number of three cut edges, hence exactly two. Pair-indexed spectra and the internal flag suffice as above. This handles the path-length aspect; retaining min degree in a smaller ordinary reduction still requires independent proof.

15. **Weighted degree-two suppression. Exact with multigraph conventions.** In a component containing a vertex of degree other than two, replace each maximal degree-two chain by an edge weighted by its length; retain loops and parallel edges. A simple original cycle projects either to a weighted simple cycle, a weighted loop, or a two-edge cycle on parallel routes, and lifts uniquely in the other direction. Treat all-degree-two components separately. Dropping loops or parallel pairs fails, e.g. two length-two x–y paths form C4.

16. **Parity-safe contraction. Parity is insufficient.** In C6 replace a three-edge arc between two vertices by a one-edge arc. All cycles remain even, yet C6 becomes C4. This falsifies using parity alone as length safety, not a min-degree-three counterexample. DD's one-edge contraction explicitly permits a +1 lift, rather than claiming exact dyadic preservation.

17. **Exterior-dependent replacement. Exact deficit set.** For a fixed admissible positive exterior-length set R, keep D(A)∩R where D(A)={2^k−a>0 : a∈A, k≥2}. For arbitrary exterior calls equality of D on R plus internal admissibility is sufficient and necessary (single path queries witness differences). Keeping shortest only fails: {2,3} is realized by a theta fragment of two internally disjoint paths, and an exterior length 5 needs 3 to make 8.

18. **Simultaneous replacements. Exact signatures compose; locally tailored yes/no does not.** With disjoint interiors, record disjoint subpaths by occupied port matching and total length, and the internal witness flag. Replacing several signature-equivalent poles is safe by iterating single replacement. Distinct test: a cycle of length 8 made of two length-3 replaceable stretches and length-2 fixed remainder. Either stretch individually lengthened to 11 leaves dyadic existence (length 16), but both lengthened gives 24, no dyadic. Thus one-bit equivalence in the original exterior cannot be used simultaneously.

19. **Variable-scale reduction. Common scale exact; heterogeneous exponent falsified.** For chosen routes all of length 2^j, divide by the scale with DD's known argument. For arbitrary 2^j weights the 4-vertex explicit instance at #11 invalidates forgetting scale; exact search must use weighted sum or a valid simultaneous length-preserving signature. No new ordinary smaller comparison graph established.

20. **Two normal forms. Verified scope / rejected shortcut.** The biconnected vs two biconnected blocks joined at one vertex split is DD Theorem 2.3, not new. Switching it to “spanning cubic subgraph always” already fails as preprocessing: K5 has odd order, and a 3-regular graph has even order. This does not refute an unknown statement only about minimum counterexamples, nor preclude non-spanning/certified replacement approaches.

21. **Local discharging accounting. Exact additive deficit.** Write L_i for degree-three vertices with i high neighbors, D=2h−3−|L2| and S=Σ_{v∈H}(d(v)−4), h≥2. The exact equality ℓ−2h=3+D+|L0|+S follows by counting high–low incidences |L1|+2|L2|=4h+S. This is a useful exact separation into three nonnegative deficits using the known M bound, not a new unconditional density record. In particular any known deficit ≥d still adds every independently certified L0 vertex or degree surplus.

22. **Multiscale discharging. Partial proof, unrestricted aggregation not established.** At any fixed scale, an auxiliary obtained from internally disjoint equal dyadic paths in a minimal example has no 3-core, by DD Theorem 3.8. Each common branch vertex set gives the same local sparsity bound separately at each scale. Pooling allowed edge counts or replacing them by a single 2-degenerate graph needs a new cross-scale constraint; mixed-weight cycles need not lift dyadically, see explicit #11. No multiscale improvement counted.

23. **Low–high incidence arrangement. Exact distance-two packing.** For a high vertex v with d low neighbors, t of which are in L2, their two new endpoints each, other than v, are pairwise distinct (any duplicated endpoint makes C4). The t high endpoints and 2d−t low endpoints are therefore distinct within their classes, and d_M(v)=t. Within N(v), the induced graph has maximum degree one (path of length two there gives C4 through v). Thus at least 2d−t−2e(G[N(v)]) of the low second endpoints lie outside N(v). This is only a local necessary bound; no new unconditional ℓ/h claim.

24. **Low-induced components. Exact charge by cycle rank; forest shortcut rejected at relaxed scope.** For a connected degree-three-induced component with v vertices and cycle rank g, the cut size into high vertices is v+2−2g by the handshake lemma. Trees cost v+2, unicyclic components v. A C4-free cubic graph need not have forest low-induced part (Petersen: all vertices low). That is not a counterexample to forest structure under full no-dyadic assumptions; this remains untested.

25. **Two-low weighted auxiliary. New mixed triangle exclusion.** DD's length-two x–y route through a vertex in L2 can be combined with two length-three routes x→z and z→y, each using an edge in L1 and its two unique high attachments. If the two L1 vertices adjacent to z are distinct, the channels are internally disjoint: internal endpoints belonging to different high vertices cannot coincide, and L2 is disjoint from L1. Their concatenation is a simple 8-cycle. Equivalently a mixed auxiliary triangle of weights 2,3,3 is forbidden if its two z-side ports are distinct. With constant-time route labels this adds a check before weighted-cycle search. Strict illustration: take 8-cycle 0..7, rim 11-cycle 8..18, and join its cyclic vertices to base labels [0,2,4,0,3,6,1,5,7,3,6]. Degree-four set is {0,3,6}; all others degree three, graph bridgeless since the rings have multiple connectors, no C4 by full exact spectrum. M has just edge 0–6 (witness 7), but there is an 8-cycle detected by length-three channels 0–1–2–3 and 3–4–5–6. This is a control with a dyadic cycle, not a comparison of actual counterexamples.

26. **Neighborhood swaps. Degree sequence alone does not preserve dyadic existence.** A 2-switch cutting one edge from each disjoint cycle C4+C6 and joining endpoints crosswise yields C10. This is a degree-two control, invalidating degree-sequence/barrier assumptions, not a refutation restricted to min degree three or minimum counterexamples.

27. **Junction spacings. Sharp local cap from C4 and C8.** If v is off a fixed simple n-cycle, n≥7, neighbors on the cycle cannot occur at cyclic differences ±2 or ±6: the corresponding arc plus the two v-edges yields C4/C8. For odd n, relabel by multiplication by inverse of 2 modulo n, giving forbidden differences 1 and 3. For n=2r≥14, the even and odd positions separate, with forbidden 1 and 3 on each r-cycle. On a circle of q≥5 positions (no repeated vertex), independent selected marks have gaps ≥2 and none equal 3. For even q, maximum is q/2 by alternating marks. For odd q, (q−1)/2 selected marks would require exactly one gap 3; maximum is (q−3)/2, attained by all gaps 2 except one 5 (including the singleton cases). Thus maximum for this local restriction is (n−3)/2 for odd n, n/2−3 for n≡2 (mod 4), and n/2 for n≡0 (mod 4). Sharpness applies to this local restriction, not all dyadic constraints. Exhaustive checks for q=5..24 confirm exact maxima.

28. **Small boundary. Clean pair path spectra are insufficient at four ports.** Take either a star with spokes of length 3, or K4 with each six route edge subdivided to length 6; the four leaves or branch vertices are labeled ports. Both have exactly one clean length-6 path between every pair (clean means no other port inside). Neither pole has an internal dyadic cycle: star none and weighted K4 cycles 18 or24. Add exterior disjoint paths 0–2 length1 and 1–3 length3. In the star composite only cycle lengths 7 and 9 occur; in the other a C16 uses both exterior paths and interior 0–1 and 2–3 routes. Thus the joint realizability data is essential in a general reducer even if every marginal clean spectrum matches exactly. Stronger question for *all* pair paths (allowed to visit extra ports) remains open in this batch: exhaustive C4-free labeled controls n4..7, with nonisolated designated ports, 141,074 graphs, found no matched full spectra with different simultaneous disjoint length sums. This finite zero is not a theorem.

29. **Long-block band structure. Fixed width does not bound exact untruncated path-state diversity.** A chain of r triangles glued serially along one vertex each has width ≤2 (use each triangle as one bag), all internal cycles length 3, and two-terminal path spectrum {r,r+1,...,2r} (select direct or two-edge arc at each triangle). Distinct r have distinct spectra and by #12 distinct behavior under some exterior. This rules out universal constant size via width alone with unbounded length targets, not the existing width-five cutoff results.

30. **Alternative attachment paths. Sharp additive hole criterion.** Suppose A⊆[a,a+u], B⊆[b,b+v] are integer-length spectra on opposite sides, with h_A,h_B holes. Shift a target dyadic length by the cut length and a+b to obtain t. The full intervals have N=min(t+1,u+1,v+1,u+v−t+1) potential pairs when 0≤t≤u+v; each hole destroys at most one pair at fixed t. If N>h_A+h_B, guaranteed closure; if N≤h_A+h_B the numerical criterion cannot guarantee closure for arbitrary spectra at these hole budgets, since one can cover all N distinct candidate pairs with holes (assign enough holes to one side, then the other; extra independent holes cannot restore a pair). Useful on dense exact spectra, not a guarantee these spectra are dense in every minimum example.

## Exact controls, Node script A
```js

function pow(x){return x>=4&&(x&(x-1))===0}
function spectrum(n,E){let A=Array.from({length:n},()=>[]);for(let [x,y,w] of E){A[x].push([y,w]);A[y].push([x,w]);}let C=new Set;for(let u=0;u<n;u++)(function go(v,S,l,k){for(let [j,w] of A[v])if(j===u&&k>=3)C.add(l+w);else if(j>u&&!(S>>j&1))go(j,S|1<<j,l+w,k+1)})(u,1<<u,0,1);return [...C].sort((a,b)=>a-b)}
let K=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)K.push([i,j]);let W=[1,2,4,8],first;
for(let k=0;k<4**6;k++){let j=k,E=K.map(([u,v])=>{let w=W[j%4];j>>=2;return [u,v,w]});let C=spectrum(4,E);if(!C.some(pow)){first={E,C};break}}
let rim=[0,2,4,0,3,6,1,5,7,3,6],G=[];
for(let i=0;i<8;i++)G.push([i,(i+1)%8,1]);for(let i=0;i<11;i++){G.push([8+i,8+(i+1)%11,1],[8+i,rim[i],1]);}
let E1=K.map(([a,b])=>[a,b,6]),E0=[0,1,2,3].map(i=>[i,4,3]),join=[[0,2,1],[1,3,3]],J=E1.concat(join);
J=E1.filter(([a,b])=>!(a===0&&b===2||a===1&&b===3)).concat(E1.filter(([a,b])=>a===0&&b===2||a===1&&b===3).flatMap(([a,b],i)=>[[a,4+i,3],[b,4+i,3]]),join);
let eg={edgeSpecific:first,mixed:{n:19,lengths:spectrum(19,G),degrees:Array.from({length:19},(_,i)=>G.filter(e=>e.slice(0,2).includes(i)).length)},boundary:{star:spectrum(5,E0.concat(join)),complete:spectrum(6,J),internal:spectrum(4,E1)}};
function brute(p){let best=0;function go(i,S,k){if(i===p){best=Math.max(best,k);return;}go(i+1,S,k);if([1,3].every(d=>[i+d,i+p-d].every(j=>!(S>>j%p&1))))go(i+1,S|1<<i,k+1);}go(0,0,0);return best}
let caps=[];for(let p=5;p<=24;p++){let k=brute(p),a=p%2?(p-3)/2:p/2;if(k!==a)throw Error([p,k,a]);caps.push([p,k]);}
console.log({eg,caps});

```

## Exhaustive test of unrestricted marginal path spectra through 7 vertices (Node script B)
```js

function search(n){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const p=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pair=[[0,5],[1,4],[2,3]];
 let bank=new Map(),cnt=0,bad=0,ex;
 for(let h=0;h<1<<E.length;h++){
  let a=Array.from({length:n},()=>0),e=E.filter(([x,y],i)=>h>>i&1);for(let [x,y] of e){a[x]|=1<<y;a[y]|=1<<x;}
  if(a.slice(0,4).some(v=>!v))continue;
  let c4=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=a[i]&a[j];if(v&(v-1))c4=true;}
  if(c4)continue;let paths=p.map(([x,y])=>{let L=[];function go(v,S,l){if(v===y){L.push([S,l]);return;}let W=a[v]&~S;while(W){let t=W&-W;go(31-Math.clz32(t),S|t,l+1);W^=t;}}go(x,1<<x,0);return L;});
  let sig=paths.map(L=>L.reduce((b,[,l])=>b|1<<l,0)).join();
  let dis=pair.map(([i,j])=>paths[i].reduce((b,[S,l])=>paths[j].reduce((c,[T,m])=>(S&T)===0?c|1<<(l+m):c,b),0));cnt++;
  if(!bank.has(sig)){bank.set(sig,[e,dis]);continue;}let [old,ds]=bank.get(sig);if(ds.join()!==dis.join()){bad++;if(!ex)ex={sig,G:old,F:e,ds,dis};}
 }
 return {n,cnt,keys:bank.size,bad,ex}
}
console.log([4,5,6,7].map(search));
```

