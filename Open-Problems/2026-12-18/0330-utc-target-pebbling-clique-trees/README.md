# Target pebbling on windmills and block graphs

We give a linear-time formula (arithmetic operations) for any nonzero integral demand on a windmill of arbitrary cliques. It implies the Strong Target inequality on these graphs. We also give a signed-transfer recurrence and a pseudopolynomial worst-configuration algorithm on arbitrary block graphs. This does not settle all of the [pyramid-free chordal conjecture](STATE-OF-THE-ART.md).

## Exact formula for a common center

Let all blocks be cliques with a common center o, and write B_i for the noncenter vertices of block i. Let d0 be the demand at o, T_i the total demand in B_i, T their sum, Z the number of zero demands outside o, and mu_i the minimum demand in B_i. For a nonzero demand D, the answer is
```
pi(G,D) = d0 + 2T + Z
          + max(0, max_i [d0 - 1 + 2(T - T_i) - max(0, mu_i - 1)]).
```
For no blocks omit the inner maximum. Zero demand has threshold zero.

### Signed transfer on cliques

A multiset of directed moves is feasible if its final linear balances are nonnegative after all demands; a directed cycle of moves can be canceled, increasing the final balance at each vertex on that cycle, so feasibility implies an executable acyclic ordering. This criterion also allows elimination of vertices with signed effective balances.

In a block graph root the blocks and vertices at o. Let b(v) be the effective surplus or deficit after processing child blocks. Put H(x)=floor(x/2) for x>=0 and H(x)=x for x<0. A child block B attached at c contributes Phi(sum H(b(v))) over v in that block except c, where Phi(x)=x for x>=0 and 2x for x<0. Then b(c)=C(c)-D(c) plus child-block contributions. The configuration is solvable exactly when b(o)>=0.

Indeed inside a clique relay moves u→v→w can be replaced by u→w, or removed if u=w. This improves the balance at v and leaves the endpoints' balance effects unchanged. After such simplification each vertex only sends or only receives, so the other vertices supply sum floor(b(v)/2) over positive balances, pay all their negative balances, and send the excess to c; if short, c pays twice the shortage. This maximizes the balance contributed to c. Child blocks interact with the rest only at their parent vertex; replacing their incident moves by the optimal balance offset independently is valid for the linear feasibility system, whose realizability follows by canceling directed cycles. This proves the recurrence in both directions.

### Maximize the size of a failing configuration

For one clique's raw contribution x=sum H(C(v)-D(v)), let f_i(x) be the largest total supply on its outside vertices with that x, on feasible x only. Fix the set J of negative contributors, with a single negative vertex needing at most D(v) units. Put b equal to their total deficit. On a nonnegative contributor giving a units, its maximum initial supply is D(v)+2a+1. If J is proper and x+b>=0, the largest supply for this choice is T_i+2x+|B_i|+b-|J|. For fixed J take b=sum_{v in J}D(v). Maximizing with a nonnegative donor gives J all positive-demand vertices except the donor, and the donor may be chosen with minimum demand. This maximizes both b and the objective, so also retains feasibility whenever a proper-negative choice is possible. Therefore in the mixed regime f_i(x)=2x+2T_i+z_i-max(0,mu_i-1), where z_i counts zero demands in B_i. For the all-negative regime the supply is T_i+x; it does not beat the mixed value when mixed choices are feasible. Indeed if all demands are positive, the mixed regime begins at x=-T_i+mu_i, and at or above that threshold the difference is x+T_i-mu_i+1>0. If any demand is zero, the all-negative case is unavailable.

Put g_i=2T_i+z_i. It follows that f_i(x)-Phi(x)<=g_i for x<=0, with equality at x=-T_i. For x>=0 its value is g_i+x-max(0,mu_i-1). A failing starting configuration has center supply at most d0-1-sum Phi(x_i). Apart from the base d0-1+sum g_i, its gain is at most sum over P of [x_i-max(0,mu_i-1)], where P is the set of positive x_i. The center constraint gives sum_{i in P}x_i<=d0-1+2sum_{i not in P}T_i. Thus when P is nonempty the gain is bounded by the best single positive source term in the formula. All non-source blocks can take x=-T_i, and the best source can attain exactly its allowable nonnegative transfer. The no-source base is attainable since d0+T>0. The maximal failing size plus one proves the formula.

## Strong Target inequality and more general algorithm

For a windmill with at least two blocks and total demand t>0, the single-vertex maximum is pi_t=4t+n−3: a leaf target attains it using a different source block, while the sole-center target needs 2t+n−2. If the support size is s, the displayed formula is at most 4t+n−2−s. Indeed Z=n−1−s+[d0>0]. When the improvement is positive, drop T_i and its penalty to bound pi by 2d0+4T+Z−1; the claimed inequality follows from [d0>0]<=2d0. When there is no improvement, substitute Z directly and use 3d0+2T>=1+[d0>0]. For a single clique the formula gives the same Strong Target inequality with pi_t=2t+n−2 when n>=2, since the improvement is at most max(0,d0−1). For a singleton it is an equality. This proves the [Strong Target Conjecture as formulated by Alcón–Gutierrez–Hurlbert](https://arxiv.org/abs/2112.09753) on these windmills only.

For larger block trees, store at every vertex the minimum balance for each supplied total from 0 to U. Use min-plus convolution over child supply budgets; the monotone maps H and Phi allow minima to be propagated independently. A root with minimum balance <0 at budget s has some failing configuration of that size. The first nonnegative root minimum gives the answer. U=n(t2^diam−1)+1 suffices by pigeonholing a stack capable of routing every requested pebble. The algorithm uses O(nU²) arithmetic operations on the rooted block tree. This is pseudopolynomial in arbitrary demands, polynomial for bounded diameter and unary demand, and not an algorithm polynomial in binary demand size for general block graphs.

## Verification

The independent state-space oracle tries all legal moves and memoizes states of decreasing total supply. It checked 488 nonzero demand instances for windmills, with 2,329,615 configurations at the two predicted threshold budgets and exact inequalities, plus 142,428 configurations on a block tree with no common center for the signed-transfer solver. The exhaustive checks are controls, not substitutes for the all-demand proof.
