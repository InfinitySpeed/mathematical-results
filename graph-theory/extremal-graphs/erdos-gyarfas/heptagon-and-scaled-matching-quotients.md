# Heptagon quotients and an infinite family of marked cycle replacements

A power cycle is a simple cycle whose length is an integer power of two. Two statements below are uniform in the size of the graph. They are reductions for a possible smallest counterexample, not a proof of the unrestricted Erdős–Gyárfás conjecture.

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

**A forced quotient in a high-girth cubic graph.** Suppose a cubic graph has girth at least seven, no 8-cycle, and a spanning 7-cycle factor. It has no chords on the blocks. Between two blocks there are at most two edges: any two give a cycle of length 2 plus the two shorter port distances. This must be exactly seven (girth excludes shorter lengths and 8 is absent), so the distances are 2 and 3. If there are three inter-block edges then on each block the three ports have pairwise distances at least two, hence their cyclic gaps are 2,2,3 and their distance multiset is {2,2,3}. The opposite block would have to have the complementary multiset {3,3,2}, a contradiction. So the simple quotient obtained by dropping parallel duplicates has minimum degree at least four. In a hypothetical smallest counterexample with such a factor there must be a power cycle in that smaller quotient, and **every** quotient power cycle must have one of the three exceptional turn profiles for its residue class, for any choice of representatives. This does not exclude arbitrary heptagon factors.

## 2. Arbitrary dyadic scale via a marked perfect matching

Let M≥2 be a power of two. Use disjoint cycles of length 2M−1 with three distinguished ports at positions 0,1,M, numbered from 0 around each cycle. Suppose edges between these blocks form a simple cubic quotient Q when restricted to a selected set of seams, exactly one per port. Suppose further that the seams at port M form a perfect matching E in Q (so each such seam uses port M at both ends). Contract each component of the 2-factor Q−E to a point and keep all matching edges as a multigraph R. Require R to have girth at least M−2, counting loops as length one and parallel pairs as length two. For M=2 this condition is vacuous. For M=4 it only requires that no matching edge join two vertices on the same component of Q−E.

**Theorem.** Every power cycle of Q lifts to a power cycle in the original graph. Consequently, this configuration (even on only some of the original vertices) cannot occur in a smallest unrestricted counterexample. Whenever the conjecture is already known for Q, this also proves the statement for the given expansion; in particular this applies up to 40 blocks by the Ducoffe–Dumitru bound.

**Proof.** Write r for the length of the quotient cycle. If it uses no matching edge, the ports are adjacent at every visit, so short arcs lift it to 2r. Otherwise let it use k matching edges. Their projection is a nonempty closed trail of k distinct edges in R: between successive matching edges the cycle stays in one component of Q−E. For M≥4 it follows that k≥M−2. For M=2 this same inequality is automatic. Since E is a matching, exactly c=2k visits use port M, with shorter distance M−1 and longer distance M. At the remaining a=r−c visits, the distances are 1 and 2M−2. The baseline lifted length is 2a+Mc, and flipping an arc adds 2M−3 at one of the a visits or 1 at one of the c marked visits. To reach Mr, write
```text
(M−2)a = (2M−3)x+z,     0≤z≤2M−4.
```
Euclidean division gives 0≤x≤a and z≤c. The lift with x long unmarked arcs and z long marked arcs therefore has length Mr. It is simple because quotient blocks are distinct and only one internal simple path is used in each. Both 2r and Mr are powers of two. Q is smaller than the original if the configuration appears in a counterexample, so in a smallest one Q cannot itself be a counterexample.

## Scope and reproducibility

These results extend the lift arithmetic to heptagons and a growing family of cycles; they do not prove that an arbitrary graph, or even an arbitrary high-girth cubic graph, admits such blocks and port patterns. Prior context: [Fang, §§4 and 9](https://hexagonmath.org/pdf/2612.01080v1) develops cycle-block and structured cubic constructions; [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594) give the order-40 unrestricted bound; our [mixed pentagon/thêta transition note](mixed-pentagon-block-reduction.md) and [earlier research, tests 12–15](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/68-erdos-gyarfas-closure-dossier/TWENTY-TESTS.md) already give a similar arithmetic scheme for different blocks. No matching heptagon classification or scaled matching-coset criterion was located in that check; no priority claim.

Exact controls: whole attainable-length bitsets for 11,304 dyadic heptagon profiles through r=128; independent bounded-integer interval test for 44,457 through r=256; 7,350 triple-port configurations for parallel-edge exclusion; 2,736 scaled admissible profiles. This checks the arithmetic and short port combinatorics, not the unrestricted conjecture.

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
function distance(i,j){let t=Math.abs(i-j);return Math.min(t,7-t);}
const M=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)M.push([i,j,k]);
for(let U of M)for(let W of M)for(let P of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 let ok=true;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(distance(U[i],U[j])+distance(W[P[i]],W[P[j]])!==5)ok=false;
 assert(!ok,"three parallels");triangles++;
}
for(let m=2;m<=128;m*=2)for(let r=4;r<=512;r*=2)for(let c=0;c<=r;c+=2)if(c===0||c>=2*m-4){
 let a=r-c;if(!c){assert(2*a===2*r,"unmarked");}else{
 let d=(m-2)*a,k=Math.floor(d/(2*m-3)),z=d%(2*m-3);
 assert(k>=0&&k<=a&&z>=0&&z<=c,"choices");
 assert(2*a+m*c+(2*m-3)*k+z===m*r,"uniform");
 }scales++;
}
return {bitsetProfiles:num,exceptions:bs,intervalProfiles:tt,parallelTriples:triangles,scaledProfiles:scales};

})());
```

</details>
