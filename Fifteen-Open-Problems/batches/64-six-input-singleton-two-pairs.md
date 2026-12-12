# 07:45 follow-up: six-input roots with one singleton and two active lateral pairs

At a root with exactly one singleton sensitive block, the exact capacity-weighted squared spectral bound is now proved for the lateral support orbit [10,13,18,25,28] for arbitrary nonnegative real weights. The two pair blocks correspond to masks 10 and 18; the other three are triples. Masks are on five lateral directions. The assertion is local to this support (at an optimum it certifies its value, regardless of any extra unused blocks). This semialgebraic parameter space is covered exactly, not by grid samples.

The weighted setup and degree filter are defined in the [preceding one-pair batch](61-six-input-singleton-one-pair.md). Primary comparison: [Aaronson et al.](https://arxiv.org/abs/2010.12629) relates degree to spectral sensitivity after Huang; [Meiburg](https://arxiv.org/abs/2608.00851) refutes the unqualified quadratic block-sensitivity claim, including a 30-variable exact example. The local six-input weighted capacity comparisons here do not claim priority, nor a positive asymptotic result.

The derivative-degree screen leaves exactly 380,364 table/support pairs; 367,168 are certified by a star and 11,266 by a quadratic principal minor globally. For the other 1,930, examine all 720 total orders of the six masses; every one of the resulting 1,389,600 table/order pairs has an exact scalar/quadratic coefficient certificate. The exact degree, lower-slice, principal-minor and ordered-increment arguments appear in the preceding one-pair batch. They apply unchanged here.

## Self-contained JavaScript replay

The standalone replay defines all helpers and replays the global pass and the 720 order cones. For speed `go` only runs ordered checks itself when there are fewer than 200 global misses, so the final explicit loop is necessary.
[Standalone exact replay](64a-six-input-singleton-two-pairs.js).

## A second full orbit: [10,12,19,25]

This orbit has two pairs (10 and 12) and two triples (19 and 25). It leaves 1,333,232 derivative-degree residual tables: 1,308,404 global stars, 22,658 global pair determinants. All 120 orders of the five masses were checked on the remaining 2,170, yielding 260,400 exact table/order tests. Ordered first/second minors leave 1,563 cones on 511 tables. Testing all multilinear monomials against each particular order (rather than only globally transversal singleton monomials) leaves 1,299 cones. Cubics leave 34 cones, one each for 34 tables. All 34 close by quartic principal-minor certificates on their original mass order; none needs extra subdivision. We independently verified the explicit quartic witnesses with BigInt polynomial arithmetic, generating each entry by graph two-walk enumeration, avoiding reliance on the quartic search code.

**Why the quartic verifier is exact.** On positive capacities, start with symmetric square-root weighted adjacency and conjugate by the diagonal whose entry at cube vertex x is the product of sqrt(w_i) over 1-bits of x. The transformed Q has weight w_i on each increasing sensitive step and weight 1 on each decreasing sensitive step. Hence T I−Q² is diagonally similar to symmetric T I−A_w² under the same diagonal even after taking any principal submatrix. For a fixed mass order substitute packed masses as cumulative sums of nonnegative increments. Every closed determinant cycle has balanced up/down directions; each degree-four determinant is therefore a polynomial in the increments (exact expansion below). All coefficients nonpositive ensure it never has positive determinant on that cone. If spectral bound were false, the symmetric shifted square would be positive definite, and every such principal determinant positive, a contradiction. Zero coordinate capacities follow by continuity.

Fourth-minor witnesses are encoded [truth-slice masks, order index, four cube vertices]. Order indices follow recursively removing choices from [0,1,2,3,4], matching the order in the scanner. All 34 rows use order 93 (32 rows) or 95 (2 rows); the four vertex sets are explicit below; no numerical eigenvalue or spectral approximation used.

### 07:45 replay extension
The standalone replay also tests the second support and the 34 explicit quartic witnesses.
[Standalone exact replay](64a-six-input-singleton-two-pairs.js).
