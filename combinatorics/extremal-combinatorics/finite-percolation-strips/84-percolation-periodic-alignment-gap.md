# Exponential loss from rank alignment on a periodic three-row strip

Track #11, 12 December 2026, 23:45 UTC occurrence. The earlier [3-by-3 obstruction](83-percolation-minimal-alignment.md) gives a finite loss from common rank alignment. Here that loss persists exponentially in the length of a periodic three-row construction, with strictly interior, pairwise distinct entries in each column.

## Block concatenation bounds

Take k three-column blocks with the same prescribed lists, separated by k−1 one-column separators. Sites are independent. If the separator probabilities have product Q, each separator is fully open with probability Q, independent of the order of its entries. A left-to-right crossing must cross every block internally: from a crossing path extract the portion beginning at its last visit to that block's left boundary before its first visit to the right boundary. Conversely, when every separator is fully open, internal crossings in all blocks can be joined using vertical paths in the separators.

Let F_k be the optimum crossing probability over independently permuted columns. Let A_k maximize over layouts where the three data columns within each block share a common rank ordering, but its choice can differ across blocks. Separator columns can be arranged freely for both optima. Every globally rank-aligned layout is included in this more permissive A_k. For either sequence U_k we have, for m,n ≥ 1,

    Q U_m U_n ≤ U_(m+n) ≤ U_m U_n.

For the upper bound simply ignore the middle separator and use independent crossing events in the two subrectangles. The lower bound concatenates optimal layouts and requires the middle separator fully open. Thus the limits R_F = lim F_k^(1/k) and R_A = lim A_k^(1/k) exist by subadditivity of log U_k. They are positive by the lower bound. For each k the corresponding limit R_U satisfies

    (Q U_k)^(1/k) ≤ R_U ≤ U_k^(1/k),

by iteration on multiples of k and existence of the limit.

## Exact periodic example

The four successive sorted probability lists, divided by 10000, are

    (999,1000,2000), (7000,7999,8000), (4000,8000,9000), (9997,9998,9999),

where the fourth is the separator; the last block does not need a trailing separator. The first three lists have one-block optimum F_1 = 0.265312142314816 and A_1 = 0.264704795137216, as in batch 83. The separator has Q = 0.999400109994. Therefore for every k ≥ 1,

    F_k / A_k ≥ (Q F_1 / A_1)^k > (1.001)^k.

One can repeat the *same* data-block and separator arrangements with crossing probability at least F_1^k Q^(k−1); no adaptation to the strip length is needed. A valid block uses (999,1000,2000), (7000,7999,8000), (8000,4000,9000), together with separator (9997,9998,9999).

A two-block check gives an exact crossing probability W_2 = 0.070376075622855257485516898140510118027264 for that repeated arrangement; optimized blockwise rank alignment reaches A_2 = 0.070053776346966505496450465430382877220864. Since F_2 ≥ W_2, the growth rate ratio per block is at least sqrt(Q W_2/A_2) > 1.00199. The corresponding physical rectangles have width three and length 4k−1. These are ratios of exponentially decaying crossing probabilities, not growth of absolute probability.

## Verification and limits

The [replay](84a-percolation-periodic-alignment-gap.js) uses full-grid bit flood-fill and exact integer weights: 216 single-block layouts, 216 two-block aligned layouts and 36 all-open-separator factorization controls. The latter compare the direct 7-column grid evaluation with a product law. In 7 columns the replay discards only configurations lacking internal crossing in a block, which cannot cross by the necessity argument above. The proof uses no floating-point comparison. The analytic concatenation bound and the strict periodic loss are two scoped assertions, not a 500-hypothesis completion.

The distinct infinite-plane problem is unchanged: [Seung's v3 source](https://github.com/dsnsgithub/percolation-lean/blob/1900c37f3b6624e97d83e071880b4c7b7b9f3800/assets/pdf-proofs/2612_00400v3.tex) gives [0.5642, 0.6198] for the infinite square-lattice critical site probability. No bound improvement or literature priority is claimed.
