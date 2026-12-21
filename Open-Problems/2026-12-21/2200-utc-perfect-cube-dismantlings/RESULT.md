# Perfect cube dismantlings: exact block classification and a projection barrier

**22:00 UTC rotation, 21 December 2026.** D_n counts successful labelled order-n Latin seed squares in the ordinary box with one **adjacent** infected neighbour per axis. S_n counts those with every coordinate slice separable, regardless of three-dimensional success. F_n = S_n − D_n. See [the dated literature gate](STATE-OF-THE-ART.md). The published positive inflation construction is not claimed as new.

## 1. Exact inflation criterion and failure rate

Inflate a labelled Latin square A of order k by replacing each occupied coarse cube independently by an order-m Latin square. This gives another Latin square; the labelled data are recoverable. The result percolates **if and only if** A percolates and every inserted square percolates.

Proof. Each line starts with exactly one seed, and its infected set is always an interval. A nonseed can therefore take its required support only from the adjacent point toward that seed. Equivalently, direct all line edges away from their initial seed; a vertex is activatable when all its incoming neighbours have activated. In an occupied block every line that passes through a site of that block has its unique seed in the block. Thus the global and internal dynamics have **exactly the same closure on each occupied block**, even if the exterior becomes infected. Also the union of full blocks indexed by the coarse closure is a stable superset of the fine seeds: at any outside coarse block, one axis has neither of its immediate coarse neighbours in that closure. Every vertex of that outside block lacks support on this axis from the union. Conversely, when every occupied block fills, induct along the coarse infection order. At a new coarse block there is a filled neighbouring face in each axis, and sorting its sites by the sum of distances from these three faces fills the block. In particular with good inner squares the fine closure is **exactly** the union over the coarse closure.

Every coordinate slice of an inflated square is the permutation inflation of its coarse slice, with one internal slice per occupied coarse block. Separable permutations are closed under this operation; requiring them of the fine slices is also sufficient to recover separability of both levels, by restricting to a block or choosing one position per block and standardizing.

Consequently
`F_(km) >= S_k * S_m^(k^2) - D_k * D_m^(k^2)`.
In particular eight order-four squares pass the projection test but do not percolate, one being rows `0231 / 3102 / 1320 / 2013` (it does not even take a first step). This gives
`F_(4m) >= 8 * S_m^16`, and hence
`limsup F_n^(1/n^2) = limsup S_n^(1/n^2) = sup_(m>=2) S_m^(1/(m^2-1))`.
The first equality uses the subsequence 4m and F≤S; for the second apply the same elementary power-iteration argument used for D to S_(km)≥S_k S_m^(k²), and use that S≥1. Thus the necessary slice filter admits failures at its entire upper exponential rate, not merely isolated counterexamples. This does **not** show that most of its candidates fail, nor that its growth rate exceeds the true D rate.

## 2. Exact count of interval-decomposable squares

Say that length m is compatible if the canonical consecutive length-m partitions of rows, columns, and symbols give a well-defined smaller Latin square. Two distinct compatible lengths m<l satisfy m|l. Indeed, row mappings from columns to symbols and column mappings from rows to symbols bijectively carry every class of each partition to a class. They therefore carry classes of the common refinement bijectively too. These refinement classes all have equal size: fix an input position and vary its row, which can carry that input position to any symbol, so all symbol classes have the size of the fixed input's class. The first interval of the refinement has size m; therefore all cuts are multiples of m, including l. This proof uses only the Latin property.

For a chain `1=m0 < m1 < ... < mr<n` of divisors, the exact number of squares in all the specified block classes is
`X_(n/mr) * product_(j=1..r) X_(mj/m(j-1))^((n/mj)^2)`,
with X=D or X=S respectively. Factor by the largest compatible length and extract each successive quotient. The factors are independently chosen and, by Section 1, the appropriate property holds exactly when it holds in each factor. Incomparable lengths have empty intersection. Inclusion-exclusion over chains gives an exact count of the union for every n as a function of its smaller counts. Equivalently, if I_X(n) counts squares with no proper compatible length, then `X_n=I_X(n)+sum I_X(n/m) X_m^((n/m)^2)` over proper m>1, by the largest compatible length.

At n=8 the only two proper lengths are 2 and 4. Using D2=S2=2, D4=256, S4=264, exactly **8,604,614,656** squares in the union percolate, **9,730,269,184** pass the slice test, and **1,125,654,528** pass the slice test but fail to percolate. Their common intersection counts 2^21 in both categories. The 32 distinct reflected cyclic squares `L(i,j)=±i±j+t (mod 8)` are outside the union (the first m×m block takes 2m−1 different symbols for m=2,4). The resulting rigorous lower bound is **D8 ≥ 8,604,614,688**. It is not the exact D8; an uncapped census of the indecomposable remainder has not been achieved. This is a union of known-style construction families with the overlap computed exactly.

## 3. Exact recheck of the fixed-window upper-bound method

The [December paper, Part II §3](https://hexagonmath.org/pdf/2612.01086v1) uses the bound `Q_h(3+2√2)^(1/h)`, where `Q_h(b)=[z^h](1+C)/(1−√b C)^2`, `C=Σ B_j z^j`, `B_j=∏ (v!)^(1/v)`. With positive coefficient arithmetic and integer root enclosures, the window h=15 is in (4.768983,4.768984), and every other h≤24 exceeds 4.769. All h≥25 exceed 4.769 as well: Q_h≥B_h, the geometric means B_h^(1/h) increase, and the same exact check applies at 25. This gives the global optimum **within the reported fixed equal-window bound**, not a new method or a strict improvement over the best expression already in that paper.

## 4. Verification

The full raw prefix search and an orbit-reduced row-mask search with an independent directed-closure check reproduce (S,D)=(264,256), (2784,2688), (158930,148958), (2832016,1973056) for n=4..7, including the complete closure-size histograms. The two separability tests (recursive sum/skew decomposition and literal avoidance of 2413/3142) agree for all permutations generated, and the closure routines include literal reverse scanning. An independent JavaScript implementation agrees through n=6. Block inflation was checked on 464 instances by both literal closure and directed dependency replay: 7,373,452 cube sites and 1,314,236 occupied-block sites compared. The 47,616 order-six products of types (2,3) and (3,2) are disjoint by direct enumeration; 4,000 independently generated nested and nonnested order-eight controls confirm the double-compatibility rule. Source and logs are in [verification](verification/).

No new best global entropy expression, exact unrestricted D8 or solution to the growth-limit question. Priority for the converse and projection consequence is not asserted.
