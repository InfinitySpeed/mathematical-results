# Convex-set upper constructions satisfying exact spread regularity

**Main statement.** Put γ₀=log(17/5)/log(34/5), about 0.63841. For every fixed d≥2 and γ∈[γ₀,1), and every sufficiently large integer n, there are n points in general position in R^d having spread O(n^γ) and satisfying Definition 7 of [Antić et al.](https://arxiv.org/html/2612.29202v1#S2) with Γ=γ and its exact factor 1/3. The largest convex subset has size O(n^(1−γ)(log n)^(d−1)); in the plane it is O(n^(1−γ)). In addition, for d=2 and γ₀≤γ<2/3, define B>1 by γ=log B/log(2B). There is the improved planar upper bound
```
eta = (1−gamma) [1−log(4/B)/log 12]
O(n^eta (log n)^(log 2/log 12)).
```
These are upper constructions for Problem 14, not a matching lower bound, and not a planar improvement over Valtr for the *unrestricted* Problem 13. We found no matching primary construction with this exact regularity assumption; standard dusts, Horton sets, and the near-column perturbations in Appendix D are prior tools.

## 1. The point set, and exact regularity

Write t=log_B 2, s=1+t=1/γ. Take the grid with first coordinate in [0,M−1]∩Z, M=ceil(B^J), and second coordinate in
```
Y_J = {(B−1) sum_(i=0)^(J−1) a_i B^i : a_i ∈ {0,1}}.
```
The n_J=M 2^J points have minimum distance at least one and diameter O(B^J). Use the smallest J with n_J≥n and take any n points after the perturbations below. Since n_J/n_(J−1) is bounded and n_J is comparable to (2B)^J, the spread is O(n^γ).

For any subset Q of the unperturbed grid, let D and δ be *its own* diameter and minimum distance, and put R=D/δ. When R≥100 we prove the strict-margin bound
```
|Q| ≤ (399/400) 3^s R^s.                          (1)
```
Use the longest prefix common to the binary digits of the occupied rows, with j remaining digits. If j≥1, both highest-digit branches occur, so the vertical diameter of Q is at least (B−2) B^(j−1)+1. In particular B^j ≤ BD/(B−2). Partition the parent into 2^(j−k) subblocks with k free low digits, each of height B^k−1, with k maximal in [0,j] subject to B^k−1≤3δ/5. In any one block, two selected points have horizontal separation at least 4δ/5 (Pythagoras), hence there are at most 1+5R/4 such points. If k=j (including j=0), this already implies (1). Otherwise B^k>3δ/(5B); the number of blocks is at most
```
2 [5B/(3(B−2))]^t R^t.
```
Divide the product by (3R)^s. Since R≥100, 1/R+5/4≤63/50. Also B≥17/5 gives t≤4/7 (17^4>128·5^4), and if 5B/[9(B−2)]>1, it is no greater than 85/63. In either case [5B/(9(B−2))]^t≤19/16 by the integer comparison 85^4·16^7<63^4·19^7. Thus the normalized bound is ≤(63/25)(19/16)/3=399/400, proving (1). If R<100, disjoint open δ/2 disks about Q lie within radius D+δ/2 of any one point of Q, so |Q|≤201². Therefore every Q of the size in Definition 7 satisfies R≥100 once n is sufficiently large. This argument applies to every subset after arbitrary thinning, not just to sets whose own minimum distance is one.

Every point may be perturbed by less than 1/10000, into R^d if desired. Distances all change by at most 2/10000, so the new spread is at least R·9998/10002. The perturbation preserves the required factor because (9998/10002)^2>399/400 and 1≤s≤2. This proves exact Definition 7 on all retained subsets, since its threshold is a positive power of n.

## 2. Convex size with simultaneous line control

For any increasing finite list of abscissas one can assign heights so that no three are collinear and the largest cup or cap has O(log(2+m)) points when the list has length m. Split the list into halves, recurse, and separate the height levels enough that every high point lies above every line through two low points and every low point lies below every line through two high points. This is possible because the finite list of abscissas is fixed and adding a large common constant to the high heights only translates lines through two high points. A cup containing both kinds has at most two high points: if three high points occur, two lie on the same side of some low point in abscissa order, and those three do not form a cup. The dual argument gives the cap bound as well. Thus the longer-child bound increases by at most two per level. Every convex polygon splits into one cup and one cap; the same bound applies to every subset of these graphs.

Use such height functions g(x) and f(y), separately, and perturb each planar grid point as
```
(x,y) -> (x+epsilon^2 f(y), y+epsilon g(x)).
```
For sufficiently small positive epsilon, each originally noncollinear triple retains its orientation. On any nonvertical line, an originally collinear triple has first nonzero orientation coefficient at order epsilon, equal to the determinant of the corresponding (x,g(x)) triples. Indeed x is distinct and the original ordinate is affine in x. On a vertical line the determinant is at order epsilon^2 and is minus the determinant of the (y,f(y)) triples. All triples are therefore nonzero, and any convex subset contains O(log M) points from each original line with unit constant depending only on the two logarithmic bounds. This controls *all* line directions, including collinearities for algebraic B.

In the plane, the middle of three selected points on an original row strictly between two other occupied rows is interior to the original hull: use a point above and a point below along with the endpoints of the same-row segment. The matching horizontal line intersects the segment from above to below, which yields interior at every relative-interior point of the same-row segment. Strict interior is preserved for sufficiently small epsilon, simultaneously for every finite subset. Hence there are at most two points from every non-extreme occupied row and O(log M) from each extreme row, giving O(2^J). If d>2, replace each row by an arbitrarily close affine copy of a d-Horton set with the same equidistant longitudinal coordinates; Theorem 25 and the paragraph preceding it in [Appendix D](https://arxiv.org/html/2612.29202v1#A4) give its O((log M)^(d−1)) size bound. Within each row the order type is stable, so an arbitrarily small generic perturbation of the whole union makes it general position without changing the row bounds. Summing gives the stated higher-dimensional bound. The proof of (1) is unchanged because it is transferred by the small perturbation.

## 3. Refined planar exponent

Fix 0≤h≤J. Divide row digits into contiguous prefix blocks with h free low digits; there are 2^(J−h). For a convex selected subset after perturbation, its original points must lie on the boundary of their original hull; all violations would be strictly interior and are excluded by choosing epsilon sufficiently small. If their hull is a line, the line bound above applies. Otherwise split this weak polygon into its two y-monotone boundary chains, omitting horizontal edges on the top and bottom (O(log M) points) and vertical runs (at most two supporting lines; O(log M) points). Within each chain, at most 2^(J−h) edges with strictly increasing y cross between row blocks, because the block labels are nondecreasing. Count all the remaining edges of the two chains, not connecting endpoints across omitted runs.

Inside a row block the positive y-increment is a signed binary digit sum on h positions, so takes at most 3^h values. The x-increment magnitude is a positive integer. For a fixed positive x-magnitude and y-increment there are at most two slopes by sign. On each weak convex chain, edges with the same direction lie on a single supporting line, and there are O(log M) such edges by the simultaneous line bound. Thus the multiplicity of each positive x-magnitude is at most C 3^h log M. The sum of |Δx| along the full boundary is at most 2M, since traversal of a convex polygon is monotone in x on either side of its extreme x-coordinates. If there are k kept edges and each positive integer can occur at most L times, their sum is at least k²/(2L), by taking the smallest possible integers with multiplicity L. This yields
```
maximum convex subset ≤ C'[2^(J−h) + sqrt(M 3^h log M) + log M].
```
When B<4 choose h=floor(log_12((4/B)^J/log M)), which lies between 0 and J for all sufficiently large J. Rounding incurs only a constant. The first two terms balance, yielding
```
O(2^J (4/B)^(−J log 2/log 12) (log M)^(log 2/log 12)).
```
Since n is comparable to (2B)^J, the claim follows. B=4 and larger use Section 2. These arguments concern the maximum over every subset, not merely a particular algorithm's output.

## 4. What remains

At γ≈0.63841 the regular lower exponent (1−γ)/(1+γ) is about 0.221, and the new planar upper exponent is about 0.338 (up to the stated logarithm). Neither exponent is asserted to be optimal. We did not cover γ<γ₀, solve Problem 13, or verify publication priority beyond the checked references. The auxiliary reproducible tests check integer constants, prefix and signed-difference formulas, and literal perturbation determinants, not the asymptotic theorem by sampling.
