# The weighted Behrend conjecture in degree zero of the negative-entry statistic

Fix n≥1, 0≤l,r≤n−1. Among order-n alternating sign matrices and triangles having no −1, the inversion generating functions conditioned on the two prescribed zero sides (thresholds l,r) coincide for every q. With [j]_q=1+q+…+q^(j−1), [j]_q!=product_{i=1}^j [i]_q, and l≤r, their common polynomial is
```
0,                                              l+r≥n;
q^(l(l+1)/2) [n−r]_q! [n−r]_q^(r−l)
                     product_{v=n−l−r}^{n−r−1} [v]_q,    l+r<n.
```
For l>r use reflection and q^(binom(n,2)) times the same expression at swapped l,r and q^(−1). Taking differences in l,r proves equality for the exact joint boundaries too. The full four-statistic conjecture for arbitrary −1 counts is not proved.

## Matrix recurrence
With no negatives the matrix is a permutation. The first-row column p can be anywhere from l+1 to n−r. Its inversion contribution is p−1 because every smaller column is used later. All lower allowed intervals contain p. On deleting this row and column, the intervals compress exactly to the orders n−1 with limits max(l−1,0), max(r−1,0). Thus with Q(0,0,0)=1,
```
Q(n,l,r)=q^l [n−l−r]_q Q(n−1,max(l−1,0),max(r−1,0)).
```
Iteration gives the displayed formula.

## Triangle: support then shape path
An AST with no negatives has one 1 per row in distinct columns, including the center. For a fixed used column set S, assign the 1s bottom to top. At row i use interval I_i=[i,2n−i]. All n−i previous choices lie inside I_i; its current available choices form a contiguous block in the remaining ordered S with exactly |S∩I_i|−(n−i) positions. The inversion contribution of this choice is the number of as-yet unassigned columns larger than it (these will be in earlier rows). Thus summing over choices in the block gives [|S∩I_i|−(n−i)]_q times q^(number of S columns strictly to the right of I_i); both factors are independent of previous assignments. A nonpositive block size makes that S impossible.

In shells j=1,…,n−1 around the center, choose left bit a_j and right bit b_j depending on the used set. The heights h_j=sum_{k≤j}(a_k+b_k−1) are nonnegative, with h_0=h_(n−1)=0. The polynomial sums over these paths weighted by product [h_j+1]_q times q^(sum j b_j). Left shells are available up to L=n−1−l; right up to R=n−1−r. Assume l≤r so R≤L.

Both sides available for the first j shells give height state U_j(h). Let {j choose h}_q be the Gaussian binomial. The exact solution is
```
U_j(h) = q^(h(h+1)/2) [j+1]_q! {j choose h}_q .
```
The initial state is h=0. The recursion multiplies by [h+1]_q the sum of U_(j−1)(h+1), (1+q^j)U_(j−1)(h), and q^j U_(j−1)(h−1). To check the identity for h<j, divide by q^(h(h+1)/2)[j]_q!{j−1 choose h}_q in the field of rational functions. Suppressing q subscripts, the normalized right-hand side is
```
q^(h+1)[j−h−1] + [h+1](1+q^j)
                  + [h+1] q^(j−h)[h]/[j−h]
 = [j] + [h+1] q^(j−h)[j]/[j−h]
 = [j][j+1]/[j−h].
```
The h=j term follows by the sole increasing transition. This proves the identity as a polynomial.

In each left-only shell the transform is U'_h=[h+1](U_h+U_(h+1)). Substituting U_R and using {R+1 choose h+1}_q={R choose h}_q+q^(h+1){R choose h+1}_q shows U_R is an eigenvector with factor [R+1]_q. There are L−R=r−l such shells. In the last l shells every step is down; start at height l and multiply [l]_q!. The result is q^(l(l+1)/2)[R+1]_q!{R choose l}_q[R+1]_q^(r−l)[l]_q!, exactly the matrix product. If l+r≥n there is no feasible path or first-row slot. Column reflection changes inversions to binom(n,2) minus inversions for the zero-negative slice.

## Distributional consequence
Under the uniform law with these prescribed boundaries, the inversion number is a constant plus independent discrete uniforms of widths equal to the q-integer factors in the product. Its exact mean is (binom(n,2)+binom(l+1,2)−binom(r+1,2))/2, and its variance is ∑(width²−1)/12. The standardized statistic has a uniform O(n^(−1/2)) Gaussian approximation for all feasible boundary sequences for which W=n−max(l,r)≥2. Indeed the multiset of widths has a full run 1,…,W and |r−l| additional copies of W, and the other min(l,r)≤W−1 factors have width≤W. At least n/4 widths are ≥max(2,ceil(W/2)); hence variance ≥nW²/256. Each centered summand has magnitude at most W/2, so the sum of third absolute moments is at most (W/2) times the variance. Apply the independent-summand [Berry–Esseen inequality](https://www.math.uci.edu/~rvershyn/papers/berry-esseen.pdf). With W=1 the distribution is deterministic, so no standardization is asserted.

## Controls and unresolved scope
Exact polynomial DP reproduces 2,470 boundary triples through order 19 and 275 Gaussian-binomial identity tests. Literal top-down enumeration using the published inversion convention matches the entire four-statistic histograms through order 7 (218,348 arrays per side at order 7); independent bottom-up row generation and direct pair sums agree through order 6. These are finite checks, not all-order weighted results at positive negative-entry count. For the tight boundary l+r=n−1 with any count of negatives, the zero-insertion/180-degree map is Gangl's Lemma 2.1; since inversion minus the strict pair statistic differs by a function of μ, rotation also preserves inversion. This is a scope control, not the new method.
