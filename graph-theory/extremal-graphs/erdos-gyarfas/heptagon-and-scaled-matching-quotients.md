# Heptagon quotients and an infinite family of marked cycle replacements

A power cycle is a simple cycle whose length is an integer power of two. The results below are uniform in the size of the graph. They are reductions for a possible smallest counterexample, not a proof of the unrestricted Erdős–Gyárfás conjecture.

## 1. Complete transition classification for a heptagon quotient

Take disjoint 7-cycles in a simple graph and a simple quotient cycle of length r=2^j≥4. Represent each of its edges by one original edge between the relevant blocks. Require its two incident edges at each block to use distinct ports. Let a,b,c count the blocks where those port distances around the heptagon (shorter arc) are 1,2,3 respectively.

The local contributions, counting one seam edge per block, are {2,7}, {3,6}, {4,5}. Choices are independent because the quotient cycle visits disjoint blocks once. Thus the only possible power lengths between the minimum and maximum are 2r and 4r. The first is possible exactly when a=r. The second is possible exactly when
```text
5x+3y+z = 2a+b,     0≤x≤a, 0≤y≤b, 0≤z≤c
```
in integers. The exact failures of both power lifts are:
```text
always:       (a,b,c)=(0,r,0)
r=±1 mod 5:   (r−2,0,2), (r−1,1,0)
r=±2 mod 5:   (r−1,0,1), (r−2,2,0)
```

**Proof of completeness.** If c≥4, move from 0 to 5a+3b by increasing x or y one step at a time; gaps are at most five, filled by z=0,…,c. If a≥2 and b≥4, take z=0. Remove neutral groups of three b-turns (one long turn in each group), so b is 4, 5 or 6. If a≥4, choose y in 0,…,4 with 3y≡2a+b (mod 5); then 0≤(2a+b−3y)/5≤a. For a=2,3 and b=4,5,6 the six pairs (x,y) are respectively (1,1),(0,3),(2,0),(2,0),(1,2),(0,4).

If a=0, feasibility reduces to b mod 3≤c; for c=1 use r mod 3 in {1,2}, and c≥2 is automatic (the residue is no larger than b). For a=1,b≥4, if c=0 choose x=1 when b≡0 mod 3 and x=0 when b≡1; b≡2 would make r divisible by three. If c≥1 the residues attainable by 5x+z with x≤1,z≤1 are all three residues modulo 3 and 2+b≥6. In the remaining domain b,c≤3, for r≥16 one has a≥10, so every 3y+z≤12 gives a nonnegative quotient x≤a whenever its difference from 2a+b is divisible by 5. Check the sixteen residue pairs (b,c) for each r mod 5 using 3y+z≡2r−b−2c (mod 5), discarding the all-distance-1 case which already lifts to 2r. For r=4,8 the same equation is checked with the bounds on x in place. This gives exactly the displayed list.

**A forced quotient in a high-girth cubic graph (corrected December 14).** Suppose a cubic graph has girth at least seven, no 8-cycle, and a spanning 7-cycle factor. It has no chords on the blocks. If two seams join the same blocks, their shorter port distances d,e lie in {1,2,3}. The short lift has length 2+d+e, necessarily seven or eight by girth. Length eight is forbidden. Thus the distances are 2 and 3. Now reverse only the arc at distance 3: its complementary arc has length 4, producing a simple 8-cycle. This is a contradiction. **The quotient is simple and 7-regular**, not merely of minimum degree four as stated in the previous version, which missed the complementary arc. In a hypothetical smallest counterexample the smaller quotient must have a power cycle, and **every** quotient power cycle must have one of the three exceptional turn profiles for its residue class. See §3 for further constraints.

## 2. Arbitrary dyadic scale via a marked perfect matching

Let M≥2 be a power of two. Use disjoint cycles of length 2M−1 with three distinguished ports at positions 0,1,M, numbered from 0 around each cycle. Suppose edges between these blocks form a simple cubic quotient Q when restricted to a selected set of seams, exactly one per port. Suppose further that the seams at port M form a perfect matching E in Q (so each such seam uses port M at both ends). Contract each component of the 2-factor Q−E to a point and keep all matching edges as a multigraph R. Require R to have girth at least M−2, counting loops as length one and parallel pairs as length two. For M=2 this condition is vacuous. For M=4 it only requires that no matching edge join two vertices on the same component of Q−E.

**Theorem.** Every power cycle of Q lifts to a power cycle in the original graph. Consequently, this configuration (even on only some of the original vertices) cannot occur in a smallest unrestricted counterexample. Whenever the conjecture is already known for Q, this also proves the statement for the given expansion; in particular this applies up to 40 blocks by the Ducoffe–Dumitru bound.

**Proof.** Write r for the length of the quotient cycle. If it uses no matching edge, the ports are adjacent at every visit, so short arcs lift it to 2r. Otherwise let it use k matching edges. Their projection is a nonempty closed trail of k distinct edges in R: between successive matching edges the cycle stays in one component of Q−E. For M≥4 it follows that k≥M−2. For M=2 this same inequality is automatic. Since E is a matching, exactly c=2k visits use port M, with shorter distance M−1 and longer distance M. At the remaining a=r−c visits, the distances are 1 and 2M−2. The baseline lifted length is 2a+Mc, and flipping an arc adds 2M−3 at one of the a visits or 1 at one of the c marked visits. To reach Mr, write
```text
(M−2)a = (2M−3)x+z,     0≤z≤2M−4.
```
Euclidean division gives 0≤x≤a and z≤c. The lift with x long unmarked arcs and z long marked arcs therefore has length Mr. It is simple because quotient blocks are distinct and only one internal simple path is used in each. Both 2r and Mr are powers of two. Q is smaller than the original if the configuration appears in a counterexample, so in a smallest one Q cannot itself be a counterexample.

## 3. Local forcing in arbitrary-size heptagon systems

Take any collection of pairwise vertex-disjoint heptagons and some selected seam edges between them. The selected seams at each participating heptagon must use distinct vertices. Extra vertices and edges are allowed, and the heptagons need not cover the graph. The selected quotient admits the following unconditional finite certificates, independently of everything outside the displayed motif:

| Subgraph of the selected quotient (not necessarily induced) | Guaranteed simple cycle in the original graph |
| --- | --- |
| Complete bipartite graph K(2,4) | Length 8 or 16 |
| Complete bipartite graph K(3,3) with one edge deleted | Length 8, 16 or 32 |
| Triangular prism | **Length 16** |

Each selected simple quotient cycle lifts by choosing one of the two arcs at each visited block. A lift is simple because its blocks are disjoint, ports distinct and blocks visited only once. The exhaustive proof below rotates the first port to zero and reflects the second to 1, 2 or 3. This lists 3, 15 and 60 port assignments at degrees 2, 3 and 4, respectively. It enumerates quotient cycles as connected 2-regular edge subsets and tests literal clockwise/counterclockwise arc choices. Assign the blocks in descending index; discard a branch once all vertices of a forcing cycle have been placed. The following counts are survivors after each placement, in placement order:

| Pattern | Quotient cycles | Surviving prefixes |
| --- | ---: | --- |
| K(2,4) | 6 | 3, 9, 27, 81, 4860, 0 |
| K(3,3) minus one edge | 7 | 15, 225, 675, 10125, 525, 0 |
| Triangular prism, length 16 only | 14 | 15, 225, 1750, 26250, 21750, 0 |
| Control K(2,3) | 3 | 3, 9, 27, 405, 21 |
| Control K4 | 7 | 15, 225, 1375, 6 |

An independent replay enumerated oriented quotient paths rather than edge subsets, deduplicated local placements by their distance matrices and used integer bitsets for cycle lengths. It gave zero surviving assignments for all three forcing patterns, including the prism with target 16 alone. The negative controls show why arbitrary replacements of a small quotient cannot be assumed to preserve a power cycle.

**All-order consequences.** In any cubic graph of girth at least seven with a spanning heptagon factor but without a power cycle, the simple 7-regular quotient Q has none of the three patterns above. If it has q vertices, every vertex pair has at most three common neighbors by the K(2,4) result. Double counting pairs through all common neighbors gives 21q≤3q(q−1)/2, so q≥15; q is even, giving q≥16. Thus all graphs under these hypotheses with fewer than **112 vertices** satisfy the conjecture.

If Q is also triangle-free then the lower bound rises to **196 original vertices**. Fix a quotient vertex v. The seven sets N(u) minus {v}, for u∈N(v), each have six entries, all outside N(v)∪{v}. Each point belongs to at most three sets. Let t,e,s count points belonging to exactly three, two or one sets. A point in three sets locks their three pairs: no other point can lie in any of those pairs, because those three vertices u together with v and the two points would give K(3,3) minus an edge. Distinct triples therefore lock disjoint pairs. Every remaining pair contains at most two points, since its two vertices already share v. Hence
```text
3t+2e+s = 42,   e ≤ 2(21−3t),   |N₂(v)| = 42−2t−e.
```
For t≤4 the first equality gives |N₂(v)| ≥ ceil((42−t)/2) ≥19. For t≥5 the second inequality gives |N₂(v)|≥4t≥20. Including v and its seven neighbors gives q≥27; evenness gives q≥28. These are scoped size floors for a counterexample, not improvements to the unrestricted bound. The motif certificates themselves apply at every order and do not assume triangle-freeness of either graph.

<details><summary>Independent of external solvers: literal exact replay (Node.js)</summary>

```js
function verify(n, edges, targets = [8,16,32]) {
  const N=Array.from({length:n},()=>[]);
  for (const [u,v] of edges) { N[u].push(v); N[v].push(u); }
  N.forEach(a=>a.sort((x,y)=>x-y));
  const ports = d => {
    const all=[];
    function extend(a) {
      if (a.length===d) {
        if (a[1]<=3) all.push(a); // rotate first port to 0; reflect second into 1..3
        return;
      }
      for(let x=1;x<7;x++) if(!a.includes(x)) extend([...a,x]);
    }
    extend([0]); return all;
  };
  const sets=N.map(a=>ports(a.length));
  const roots=Array.from({length:n},()=>[]);
  let cycleCount=0;
  // Enumerate edge subsets and accept exactly a connected 2-regular subgraph.
  for(let m=1;m<(1<<edges.length);m++){
    const G=Array.from({length:n},()=>[]);
    for(let i=0;i<edges.length;i++) if(m>>i&1){
      let [u,v]=edges[i];G[u].push(v);G[v].push(u);
    }
    if(G.some(a=>a.length&&a.length!==2)) continue;
    const V=G.flatMap((a,i)=>a.length?[i]:[]);
    let seen=new Set(),q=[V[0]];
    while(q.length){let u=q.pop();if(!seen.has(u)){seen.add(u);q.push(...G[u]);}}
    if(seen.size!==V.length) continue;
    roots[V[0]].push(V.map(v=>[v,...G[v].map(u=>N[v].indexOf(u))]));
    cycleCount++;
  }
  const assignment=[], pass=Array(n).fill(0);
  // From each actual directed arc take its clockwise or counterclockwise length.
  function hasPower(turns){
    const arc=turns.map(([v,i,j])=>(7+assignment[v][i]-assignment[v][j])%7);
    function walk(k,s){
      if(k===arc.length) return targets.includes(s);
      return walk(k+1,s+arc[k])||walk(k+1,s+7-arc[k]);
    }
    return walk(0,turns.length);
  }
  function search(v){
    if(v<0) return 1;
    let out=0;
    for(const a of sets[v]){
      assignment[v]=a;
      if(roots[v].some(hasPower)) continue;
      pass[v]++;
      out+=search(v-1);
    }
    return out;
  }
  const survivors=search(n-1);
  return {cycleCount,pass,survivors};
}
const bip=(a,b)=>Array.from({length:a*b},(_,i)=>[i%a,a+Math.floor(i/a)]);
const prism=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]];
const variants=[
  ['K2,4',6,bip(2,4),0],
  ['K3,3 minus one edge',6,bip(3,3).slice(1),0],
  ['triangular prism',6,prism,0,[16]],
  ['K2,3 control',5,bip(2,3),21],
  ['K4 control',4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],6]
];
for(const [name,n,e,expected,targets] of variants){
  const ans=verify(n,e,targets);
  if(ans.survivors!==expected)throw Error(name);
  console.log(name,ans);
}
```

</details>

## Scope and reproducibility

These results extend the lift arithmetic to heptagons and a growing family of cycles; they do not prove that an arbitrary graph, or even an arbitrary high-girth cubic graph, admits such blocks and port patterns. Prior context: [Fang, §§4 and 9](https://hexagonmath.org/pdf/2612.01080v1) develops cycle-block and structured cubic constructions; [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594) give the order-40 unrestricted bound; our [mixed pentagon/thêta transition note](mixed-pentagon-block-reduction.md) and [earlier research, tests 12–15](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/68-erdos-gyarfas-closure-dossier/TWENTY-TESTS.md) already give a similar arithmetic scheme for different blocks. No matching heptagon classification or scaled matching-coset criterion was located in that check; no priority claim.

Exact controls: whole attainable-length bitsets for 11,304 dyadic heptagon profiles through r=128; independent bounded-integer interval test for 44,457 through r=256; nine exact distance-pair profiles for the corrected parallel-edge exclusion; 2,736 scaled admissible profiles. This checks the arithmetic and short port combinatorics, not the unrestricted conjecture.

<details><summary>JavaScript exact replay (Node.js)</summary>

```js
console.log((()=>{
const assert=(x,s)=>{if(!x)throw Error(s);};
const ex=(r,a,b,c)=>b===r||([1,4].includes(r%5)?(b===0&&c===2||b===1&&c===0):(b===0&&c===1||b===2&&c===0));
let num=0,bs=0,tt=0,triangles=0,scales=0;
for(let r=4;r<=128;r*=2)for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){
 let c=r-a-b,n=1n;
 for(let [times,x,y] of [[a,2,7],[b,3,6],[c,4,5]])for(let k=0;k<times;k++)n=n<<BigInt(x)|n<<BigInt(y);
 let ok=false;for(let p=1;p<=7*r;p*=2)if(n>>BigInt(p)&1n)ok=true;
 assert(ok===!ex(r,a,b,c),[r,a,b,c].join(','));num++;if(!ok)bs++;
}
for(let r=4;r<=256;r*=2)for(let a=0;a<=r;a++)for(let b=0;b<=r-a;b++){
 let c=r-a-b,t=2*a+b,ok=a===r;
 for(let x=0;x<=a&&!ok&&5*x<=t;x++){let v=t-5*x;if(Math.max(0,Math.ceil((v-c)/3))<=Math.min(b,Math.floor(v/3)))ok=true;}
 assert(ok===!ex(r,a,b,c),"second");tt++;
}
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++){
 if(a+b>=5)assert([2+a+b,2+7-a+b,2+a+7-b,16-a-b].includes(8),"two parallels");
 triangles++;
}
for(let m=2;m<=128;m*=2)for(let r=4;r<=512;r*=2)for(let c=0;c<=r;c+=2)if(c===0||c>=2*m-4){
 let a=r-c;if(!c){assert(2*a===2*r,"unmarked");}else{
 let d=(m-2)*a,k=Math.floor(d/(2*m-3)),z=d%(2*m-3);
 assert(k>=0&&k<=a&&z>=0&&z<=c,"choices");
 assert(2*a+m*c+(2*m-3)*k+z===m*r,"uniform");
 }scales++;
}
return {bitsetProfiles:num,exceptions:bs,intervalProfiles:tt,parallelDistancePairs:triangles,scaledProfiles:scales};

})());
```

</details>
