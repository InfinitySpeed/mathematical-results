# Exact ternary double covers in dimension four

Let f(d) be the minimum number of occurrences in an exact double cover of {0,1,2}^d by products of nonempty **proper** coordinate sets. Duplicate boxes are allowed.

**Results.** f(4)=21, f(5)≥38, f(6)≥68, f(7)≥120, and f(8)≥206. The d=7/8 bounds are implications of the lower-dimensional results, not independent exact endpoints. The general 2^d threshold remains open starting in dimension 7, and even the exact values above dimension 4 are not determined here.

Reference baseline frozen before testing at f82dfa9eea66aa0981a75780ee57c3fd663fee28; only the journal DOI typo in its copy here has been corrected. [White, arXiv:2607.09014v1](https://arxiv.org/html/2607.09014v1) gives 19≤f(4)≤21, 33≤f(5)≤41 and 60≤f(6)≤81, plus higher-dimension slicing and constructive bounds. [TrureTuring's later dimension-six proof](https://www.trureturing.org/research/white-2026-ternary-six-cube-double-covers/) gives f(6)≥64. The same convex slicing formula with that latest previous input gives f(7)≥110 and f(8)≥188; those are conservative comparable implications, not claims about every source. This is the ternary specialization of [Leader–Milićević–Tan Q4](https://doi.org/10.1016/j.jcta.2017.08.008) and [PatternBoost Q4.1](https://arxiv.org/abs/2411.00566), not the single-cover partition problem. No equivalent exact f(4) source was found in the dated primary-source gate; no absolute priority claim.

## Filters and two identities

A k-box has k pair sides and d−k singleton sides; x_k counts such occurrences. The volume relation is sum 2^k x_k = 2·3^d. Write m=sum x_k. Slicing at a direction contributes m+b_i boxes across each of its three slices, where b_i counts boxes with pair side in direction i. Hence sum kx_k ≥ d(3L−m) whenever f(d−1)≥L.

Let H=sum (3k−2d)2^k x_k / 6, and A=sum binom(d−k,2)2^k x_k. Apply [White's crossing rigidity, Lemma 5.1](https://arxiv.org/html/2607.09014v1#S5.SS2) to all axis-planes. If T is the total number of pair-only lines, the line count gives T≥H: a line with P active pair traces has P≤3; P=3 iff the line is pair-only, so 1_pair-only≥P−2. Every point lies on q pair-only lines and sum q=3T. White's lemma gives sum binom(q,2)≤2A. Thus for each integer s=0,…,d−1,
 
  s sum (3k−2d) 2^k x_k − s(s+1)3^d ≤ 4A.

The doubled inequality uses only integers. The independently enumerated 84,102 labeled 2D multiset covers reproduce the local crossing lemma's inequality.

For a test vector t in the ternary cube, assign weight −1 at t_i and +1 at both other symbols of each axis, and take the product weight. The sum of the weight over the double cover is 2. A k-box contributes zero unless the test symbol is excluded by every pair side, in which case it contributes ±2^k. Modulo 4 look at the 0-boxes and the active 1-boxes. The point count x_0 is even. When there are no point boxes the number of active 1-boxes is odd for every test vector. A 1-box is active on the single test value equal to its omission in its one pair coordinate. On each coordinate the three omission counts must have the same parity (vary that test coordinate); the number of coordinates with all three counts odd is odd. Hence x_1 is odd and at least three. In the case x_1=3 all three use the same pair coordinate c and omit its three distinct values. In an axis without any 1-box pair sides, and without point boxes, all its slices require at least three projected 1-boxes each. A box can give such a trace only as a 1-box with a singleton side on that axis (one trace), or a 2-box with a pair side there (two traces). Thus if x_1=3 all d−1 non-c axes have at least three 2-box pair sides.

With exactly two point boxes at points u,v, the same mod-4 formula says the active 1-box parity equals the sum of the equality tests against u and v. For each of the h=dist(u,v) differing coordinates the right side is a nonconstant unary function, requiring at least one 1-box in that direction. With x_0=2, x_1 is even by the volume identity modulo 4. Thus x_1≥2 ceil(h/2); in particular, if x_1=0 the points coincide. Every other symbol slice on any fixed axis then has no point traces and needs at least three projected 1-boxes. With no original 1-boxes this requires at least three 2-box pair sides on every axis, or x_2≥ceil(3d/2).

## Exact d=4 proof

The known lower 19 leaves just 19 and 20 to exclude. Of the 19-box profiles satisfying volume and f(3)=11 slicing there are two; crossing kills both. At 20 there are 22 profiles, of which eight pass crossing. Mod 4 leaves exactly (x_0,…,x_4) = (0,3,3,10,4), (0,3,5,7,5), (0,3,7,4,6). Only the stripped distributions of the three 1-boxes and the 2-boxes are still relevant.

Normalize c=0 and index the three 1-boxes by the symbol they omit in c. On each other axis, their three singleton values may be normalized under symbol relabeling to one of 000,001,010,011,012; order the three remaining axes by this list. For each unordered pair of axes i,j, form a 3×3 nonnegative integer matrix whose entry (a,b) records the number of 2-boxes paired on i,j and omitting symbols a,b respectively. Its other singleton values are forgotten, a relaxation.

For each non-c axis i and symbol u the slice has no point trace. For each j≠i its parity vector over the three omissions consists of the column sums of the i,j matrix over rows other than u, plus the 1-box contributions if j=c (or with transposed matrix depending on ordering). By the mod-4 identity each such vector is constant, and the XOR of their three constant bits over j is 1. Encode the bits on the three u as a 3-bit mask for each incidence (i,j). In a c-slice the two surviving 1-boxes give two point traces. Their distance is known from the singleton patterns, so apply x_1 ≥ 2 ceil(h/2) to the projected 1-box count (twice-pair 2-boxes trace singly). Enumerating all six small matrices of total size x_2 under these necessary conditions leaves no possibilities for x_2=3 or 5, and exactly 13 normalized literal matrix lists for x_2=7. No hidden geometry from forgotten singleton values is assumed.

For each of those 13 matrices and each axis, let e be the number of the four k=3 boxes having a pair side there. In a symbol slice:
* Type 0 trace count is 2 on c and 0 otherwise.
* Type 1 trace count is determined by the matrices and singleton patterns.
* Type 2 trace count comprises the unknown singleton allocation of the 7−b_{i,2} 2-boxes, plus e minus the excluded color count among the 3-boxes paired in this axis.
* Type 3 trace count comprises 6 minus the excluded color count of the 4-boxes, plus the singleton allocation of the 4−e remaining 3-boxes.

Per axis, enumerate the three omission counts of 4-boxes (sum 6), the three omission counts of paired 3-boxes (sum e), and the singleton counts of the other 3-boxes (sum 4−e). The slice volume 54 solves for each unknown type 2 singleton count; require integer nonnegative counts with the correct sum. Finally impose known f(3)≥11, f(2)≥6 slicing in that slice, and the crossing inequality. Six matrix lists have no possible e at c. In each of the other seven lists the four minimum e values are 4,3,3,4 in some order; their sum 14 exceeds the unavoidable total 3·4=12. Therefore 20 is impossible, too.

The upper bound 21 is the special case r=1 of White's leapfrog construction. The replay constructs all 21 occurrences and directly verifies multiplicity 2 at all 81 points.

## Propagation, with no new upper bounds

The useful convex inequality is k≤(q−1)+2^(k−q). White's slicing formula is therefore
`m ≥ ceil((3 d L 2^q − 2·3^d)/((d+q−1)2^q))`.
It gives at least 37 for d=5 from L=21. At 37, exact volume/slicing plus crossing and mod 4 leave four profiles. Three have x_0=0,x_1=3 and x_2≤2, contradicting x_2≥6; the remaining one has x_0=2,x_1=0,x_2=1, contradicting x_2≥8. Thus f(5)≥38.

For d=6 from L=38 convexity gives ≥66. At 66, the q=4 total convex slack allows only k≥3 (slack 18, while k≤2 costs at least 20); its volume 1458 is not a multiple of 8. At 67 the exact filters leave 25 profiles; all have x_0=0,x_1=3,x_2≤3 or x_0=2,x_1=0,x_2≤2, contradicting the respective minimum x_2 of 8 and 9. Thus f(6)≥68.

For d=7 the q=5 convex bound from 68 is ≥118. Compute the slack as V−2^q[d(3L−m)−(q−1)m]; each k other than q,q+1 has positive cost 2^k−2^q(k−q+1). Enumerate these off-layer counts and solve the two central counts by total count and volume. At 118 there are three profiles and none survives crossing/parity/slice filters. At 119 there are 455 profiles, of which just 13 survive those same filters and the general low-type inequalities in the verifier. All 13 have x_0=2,x_1=2,x_2=0: choose an axis not the pair axis of either 1-box and a symbol avoiding both point boxes. That slice receives at most two projected 1-boxes and no point boxes, contradicting its mod-4 minimum of three. Hence f(7)≥120. Convex slicing off 120 gives f(8)≥206.

## Replays and scope

Run `node verify.mjs` and `node independent.mjs`, dependency-free. The former counts integer profiles, omission matrices, all local slice completions and the constructive witness. The second explicitly enumerates all 2D covers, independently generates omission matrices as binary parity supports plus even excess rather than by bounded nonnegative compositions, and checks all 52 matrix/axis feasibility instances using a separate ordering (slice profiles first, then 3-/4-box population splits). The matrix combination hashes join six verified omission signatures; no external solver or floating point threshold is used. Numerical inequalities use exact small integers.
 
Actual adaptive stages: primary prior gate; volume/plane-profile check; modular tests; constrained omission/slice calculus; independent replay and propagation. Named tight cases and exact finite profile counts are reported here, not inflated into independent conjectures. No non-ternary state of the art is asserted.
