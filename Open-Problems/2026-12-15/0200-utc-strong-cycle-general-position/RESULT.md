# General position on strong products of cycles

## Results

Write g(s,t)=gp(C_s strong-product C_t). In this torus, diagonals are allowed as edges and distance is the maximum of the two circular distances. We prove:

1. **Complete diagonal.** For n≥3, g(n,n) is 4 at 4; 9 at 3, 5, 6, 8; 10 at 7, 9, 10, 12, 13, 14, 16, 18, 20; and 11 otherwise. In particular g(n,n)=11 for every n≥21, replacing the eventual threshold 121 stated in Vesel Corollary 4.13.
2. **Two complete rows.** For t≥9, g(9,t)=10 precisely for t=9,10,11,12,13,14,15,17, and is 9 otherwise. For t≥10, g(10,t)=10 precisely for t=10,11,12,13,14,15,17, and is 9 otherwise. Smaller t in these rows are already settled by Vesel's small-width results and symmetry.
3. **A general sharper exact-nine region.** For s,t≥7, if t≥10(floor(s/2)−1), then g(s,t)=9; the prior sufficient condition was strict t>15(floor(s/2)−1).
4. **A broad exact-eleven region.** If 33≤s≤t and 5s−2t≥33, then g(s,t)=11. This extends the published discrete lift families; the seed used below is credited to Vesel. Moreover, for t≥11, g(11,t)=11 exactly at t=11,13,15,17,19,21,22. At t=12,14,16,18,20,23 it is exactly 10; at t≥50 it is exactly 9. Values at width 11 and 24≤t≤49 are not settled here (9 or 10).

No unrestricted classification of unequal factors is claimed. See [the dated public baseline](STATE-OF-THE-ART.md).

## 1. Analytic thin-strip bound

Assume a ten-point general-position set S and write r=floor(s/2)−1. Use Vesel's comparison graph X on S, with an edge precisely when the x-distance strictly exceeds the y-distance. The original paper proves α(X)≤3 and ω(X)≤3 (Lemma 4.4). Thus every edge has y-distance at most r, and every component of X has graph diameter at most five: in a length-six shortest path the four vertices at even indices are independent.

Write the ten y-projections in circular order, **retaining multiplicities**, and take the ten consecutive gaps, of total t. If every gap is at most r and t≥10r, equality is forced, all gaps are r, and X is a subgraph of a 10-cycle. Its independence number is at least five, a contradiction. Otherwise cut the y-circle at a gap >r. No edge of X can use a short arc crossing this gap, and therefore endpoints of every such edge are now at linear separation at most r. Each component has unwrapped y-span at most 5r≤t/2 and sits on an isometric y-path. The component has size at most six by Vesel's path-product theorem (with one-coordinate support extended if necessary). Every component, being K4-free and of size at most six, contributes at least ceil(size/3) independent points. The sum is at least four, again a contradiction. The known Cartesian choice of 3-by-3 vertices in general position supplies nine.

A weaker gap-based step also works for t>8r in the no-large-gap branch. Indeed, the deficit sum 10r−t is <2r. An edge following two consecutive gaps can occur only where those two deficits total at least r; any two such pairs intersect, so at most two such pairs exist and they are consecutive. With no short arc traversing three gaps, this gives a 10-cycle with at most two local chords. Alternating vertices still contain an independent four-set. This alone does not handle the large-gap branch below 10r.

## 2. Analytic rounding wedge and finite diagonal

On the continuous tori, start from points (i*s/11, (4i mod 11)*t/11), i=0,...,10; the underlying order is Vesel's (11,22) witness. Put q=t/s. In units s/11, distances for cyclic index differences 1,...,5 are (4q,3q,3,5q,5) for 1≤q≤5/2. Up to permutation the possible triangle index types are 112,123,134,145,155,224,235,245,335,344. The minimum over all three oriented triangle slacks is min(1,5−2q). For proof of the lower estimate it suffices to check q=1,2,5/2, since each oriented slack is affine and the claimed lower value is affine between those three knots. Equality is attained by type 335 (slack 1) and 245 (slack 5−2q). At q≥5/2 the template itself fails by type 155: the first distance is 4q and each of the other two equals 2q, not a limitation on other witnesses.

Round both coordinates down individually. Each coordinate distance changes by strictly less than one: differences of the two fractional parts have absolute value <1, and min of direct and complementary lengths is 1-Lipschitz. Then the max metric changes by <1 per pair. Under the wedge hypotheses the smallest real slack is at least three, so each rounded slack remains positive. This alone covers the diagonal n≥33.

For 12≤n≤32, explicit witnesses are in the standalone replay. All match Vesel's Proposition 4.1 upper bound except at n=13. For n=13 an alleged eleven points meet each seven-column cyclic window in at most six, since this window gives an isometric path product. The thirteen window counts total 77, hence twelve are six and one is five. The consecutive differences of window counts determine the column multiplicities up to adding a constant because 7 and 13 are coprime. With total eleven, one rotation normalizes the multiplicity to one in each column except 5 and 12, which are empty. This also applies to rows, which can be rotated independently. Thus an eleven-point set must be a bijection between the remaining eleven columns and rows. Exhaustive promotion of partial bijections fails (15,339 recursive nodes in the first checker, 26,539 in a different-order checker); the verified ten-point witness gives exact ten. Known smaller cases finish the diagonal.

## 3. Complete rows and width-11 upper endpoints

For each s=9,10 or 11, choose a candidate set of k points. Every length-h window of columns with h=floor(s/2)+1 contains at most six, because it is an isometric path product. It also contains at least k−6, because its complement is an isometric path product too. If a_i are column multiplicities, W_i window sizes, then a_(i+h)−a_i=W_(i+1)−W_i. Each verified lower witness is checked by graph BFS, rather than assuming the max metric in the check.

* At s=9,k=10 the deficits 6−W_i total four. Enumerating all deficit compositions and inverting the difference recurrence gives 22 multiplicity patterns modulo the dihedral group.
* At s=10,k=10 all W_i=6. Multiplicities are constant on each of the two parity classes, summing to two between classes; up to rotation the patterns are all ones or alternate zero/two.
* At s=11,k=11 all W_i=6, and coprimality forces exactly one in every column.
* All remaining long dimensions follow from the analytic thin-strip bound. For shorter dimensions, the two checks below agree on every disputed upper endpoint. A bounded extra search at width eleven gave ten-point witnesses up to 23 in the stated cases but hit a cap at t=24,...,35, and t=36,...,49 was not attempted for size ten. Neither cap nor lack of testing is an exclusion.

The first checker enumerates bounded column multiplicities, canonicalizes them by dihedral symmetry, and places points in ordered columns. A rotation in y makes the first selected y coordinate zero, and within a column the selected y values can be put in increasing order. For every pair of selected points, intersect the remaining candidate masks with the exact no-geodesic-triple condition; y window occupancy is an additional pruning rule of the same proof. The independent checker starts from window deficits (or the explicit parity alternatives), chooses the tightest current remaining column, does **not** use y window tests, and explicitly checks the three metric-additivity equalities rather than the largest-side formula. Its y-translation normalization remains valid: the first column its deterministic search chooses can be rotated to have one selected vertex at zero, and then every column can be enumerated in ascending-y order. Both searches are complete in their stated scopes; only explicitly marked optional lower attempts used a cap.

## Reproduction
```sh
g++ -O3 verification/solve.cpp -o solve
g++ -O3 -std=c++20 verification/independent.cpp -o independent
./solve 9 9 29 10 30000000
./solve 10 10 39 10 30000000
./solve 13 13 13 11 30000000
./solve 11 11 49 11 6000000
./solve 11 11 35 10 12000000
./independent 9 16 29 10
./independent 10 16 39 10
./independent 11 11 49 11
./independent 13 13 13 11
node verification/witnesses.js
```

The embedded logs allow comparison of all 78 paired decisions, and the BFS verifier checks 34 finite search witnesses plus 21 diagonal witnesses and 84 rounding-boundary examples. The independent proof and evidence concern this parameter and metric only. The hypothesis register separates 17 investigated statements in five stages from 33 that were not launched.
