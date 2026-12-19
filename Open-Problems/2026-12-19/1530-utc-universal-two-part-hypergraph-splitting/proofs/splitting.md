# Cutoff, eventual periodicity, and six-row obstructions

## Definitions and source

Let a regular binary block on j rows be a multiset of nonzero binary columns with uniform row sum N, called its degree. A split into positive target degrees is a partition of the physical columns. Let E be the positive denominator spectrum E_j in [Prajapati, Lemma 2.1 and §3](https://arxiv.org/html/2612.28495v1#S3); let D=max E, G=sum over d in E of d, and t=2^j-j. Prajapati supplies necessity for every two-part split (Appendix B). This analysis is about the residual unequal case, not his exact equal-split theorem. Use D at least two for the cutoff below. At j≤2 the original classifications suffice.

### Rank-aware floor decomposition

List b distinct present columns in A, with real rank a. Coordinate restriction onto any a independent rows is injective on the column span, so b≤2^a−1. The nonnegative normalized polytope Az=1 is bounded and has affine dimension at most b−a. Carathéodory needs at most b−a+1≤2^a−a≤t normalized vertices. As in Prajapati's Lemma 2.1, a normalized vertex has independent positive columns and scaling by its least denominator d gives an integral regular block of degree d in E. Thus the original multiplicity vector is a combination of at most t such rays with real nonnegative coefficients. Taking floors gives disjoint primitive copies plus an integral regular remainder of degree at most tD−1. The proof uses every physical column at most once.

## I. Smaller global cutoff and unequal multicolor extension

Let p≥2, q=(p−1)(D−1), and assume for each d in E at most one target is not divisible by d. If
```
N ≥ min( t D q, t D + (q−1) G )
min(targets) ≥ (t + D−1) D−1
```
then all such blocks split. Indeed if each degree has at most q−1 whole copies, the floor remainder bounds N by tD−1+(q−1)G. Alternatively each ray coefficient is strictly below q, so N<tDq. Thus some d has at least q copies, to be reserved as unit packets. On the other copies, group consecutive runs of at most d blocks with degree divisible by d: among d+1 successive prefix residues two coincide. Continue grouping remaining blocks while there are at least d. Fewer than d ungrouped copies and the floor remainder cost at most (t+d−1)D−1 degree. Rescale retained degrees by d; the reserve has at least (p−1)(D−1) ones and the other packets have size at most D.

Designate the possible nondivisible target as exceptional (otherwise choose one arbitrarily). It absorbs all discarded degree. The other targets, in units of d, total at most the retained degree. For each, consume fitting non-unit packets greedily. As long as any packets remain but none fits, the unmet amount is at most D−1. The per-target reserve suffices. If packets are exhausted, the total-volume invariant leaves enough ones for this and all later targets. The exceptional target receives the complement. This proves the theorem. A block-specific refinement only requires the actual exceptional target, or the largest target if all are divisible, to exceed the actual floor remainder plus ungrouped degree. For fixed smaller part s divisible by every d, another simple sufficient bound is N≥ts: in a rank-aware convex decomposition some ray contributes at least s in degree before flooring, and as d|s it supplies s/d whole copies. This last assertion is not a new unconditional equal-parts result.

For p=2 and j=6, the verified published E is {1,...,9}; t=58, D=9, G=45, q=8. Thus N≥837 and min≥593 (the latter already implies the former). The published generic theorem plugs H=14 and m=64 into N≥3640 and min≥1092. This comparison concerns sufficient thresholds, not claimed sharp thresholds.

## II. Exact eventual residue characterization for fixed s

Fix s>0, and call a block bad if it lacks any degree-s subblock. Let
```
K=max(s+1, 1+(s−1)tD, (t+js+D−1)D−1).
```
For every N≥K, a bad degree-N block exists **if and only if** there are d∈E with d not dividing s, a bad block B of degree b≤(t+js+d−1)D−1 with b≡N mod d, and an independent primitive degree-d ray whose every positive column type occurs at least s times in B.

**Forward.** In a rank-aware decomposition of a bad block with N>(s−1)tD, some coefficient exceeds s−1. All the positive column types of that ray have integral multiplicity at least s. Protect s physical copies of each such type, at most js physical columns. Among contained regular subblocks of degree congruent to N mod d that retain the protected copies, choose one of smallest degree b. It is bad by containment. Floor-decompose it as above. At most js whole primitive copies meet a protected column. If at least d other whole copies remain, the prefix-residue observation finds a nonempty removable packet of degree divisible by d. This contradicts minimality. So b is bounded by the floor remainder plus (js+d−1)D. If d divided s, the protected types could supply s/d copies of the ray because every primitive multiplicity is at most d: its column has a 1 in some row of degree d. This would give degree s, impossible.

**Reverse.** Append (N−b)/d copies of the chosen ray. Any degree-s subblock uses at most s copies of every nonzero column type, since some row contains it. Every added type was already available at this capacity in B. Thus the extension is still bad. This gives an explicit ultimately periodic truth set on every fixed strip, with an eventual period dividing lcm of d∈E not dividing s. Enumerating all cores and independent rays is finite, not asserted to be practically fast in j. Eventual periodicity as an abstract phenomenon follows from standard finite generation; the proof here gives a direct bounded physical-core certificate and excludes moduli dividing s.

## III. Explicit six-row witnesses

For an entry (s,L,d,w,v,i,m,x) in the JSON file, let C have six rows encoded as the six masks v, low bits first. Let u be the six-entry extra column encoded by i. The block contains x_j copies of its jth column and m extra copies of u. We check by literal multiplication that Cx+mu=(s+L)1 and Cw=d1 with nonnegative integral x and positive w. In any degree-s subblock the number r of u columns is in 0..m. The remaining basis counts must be the unique solution of C y=s1−ru; exact signed Cramer's rule rules out nonnegative integral counts for every r, even with unlimited availability of the basis columns.

The necessary divisor cover for E_6={1,...,9} says precisely that the larger part is a multiple of L=lcm{a≤9:a does not divide s}. Each listed d divides L. Adding (h−1)(L/d) w to x proves the obstruction at every larger part hL, h≥1. Larger parts not divisible by L fail the published necessary condition. For s≤7 use the five-row exact classification directly and repeat a row. The 34 new strip assertions include every 8≤s≤31 and the ten isolated values in the result. They do not assert numerically that min=32 is achieved.

**Independent check.** Discovery uses Bareiss and cofactor tables; the small witness verifier instead constructs the permutation expansion of each determinant with BigInt, replays all 191 relevant extra-column menus, verifies 408 row and scaling relations, and expands every certificate at three further totals (612 row controls). Four initial alternate certificates were also exhaustively checked by literal nonnegative type-count recursion (377,983 nodes).

## IV. Optional catalogue and failed attempts

For full-rank 6×6 positive bases only, the primitive numerator vector w has entries ≤H_5=6 by Cramer's rule with the replaced column all ones, as explained in the public Appendix B. Such a vector is primitive, so sort it and enumerate the six row masks of dot product d, 1≤d≤9. Enumeration visits 100,189 selections; 35,984 are nonsingular (the script prints the exact per-denominator counts). Column permutations are harmless. Given one additional column type u and fixed d, let o be the order of its residue in the finite basis quotient. Among copies of u with specified total class the smallest multiplicity r is in [0,o−1]. If C^{-1}(s1−ru) is nonnegative integral, unlimited basis copies supply a split of this restricted template; otherwise any higher congruent r gives another obstruction only if that smallest r is already obstructed. For finding a witness in the saturated family one may use just the least r. The exact replay searches 3,511,070 menus and 3,374,686 nonzero target residue matches, with largest obstructed s by d equal to 3,13,23,31,29,47,55,55 for d=2,...,9. This last range is only for full-rank six-column basis and one extra type with unlimited basis selection in the small-side test, not all six-row blocks. The supplementary two-extra-type bounded search visited 1,607,964 cap and residue menus with 358,871 candidate cases and found none of the targeted holes (including 32); it is not an impossibility proof for general blocks or even for larger support beyond its specified search.

Additional controls: 48,610 packet multisets and 19,253 independent attainable-degree checks; an independent literal three-row model with 15,239 hosts and 163,513 cut checks; 8,820 unequal multi-target allocations. None of these counts is a claim of independent hypotheses or of unrestricted resolution.
