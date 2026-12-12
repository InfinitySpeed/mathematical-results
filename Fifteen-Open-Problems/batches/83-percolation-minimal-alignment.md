# A minimal obstruction to rank alignment in site-percolation rectangles

Track #11, 12 December 2026, 22:45 UTC occurrence. Independent site indicators and the usual undirected rectangular grid. Each column has a prescribed multiset of probabilities and can be permuted independently. A rank-aligned layout applies the same row permutation to all sorted lists. The event is open connection from left to right.

The width-four obstruction in [batch 82](82-percolation-final-column.md) can be tightened: **three rows and three columns are the smallest dimensions in which alignment can fail**, even with pairwise distinct probabilities in every column. No priority claim. This finite-rectangle result does not improve the infinite-lattice critical-threshold interval [0.5642, 0.6198] in [Seung v3](https://github.com/dsnsgithub/percolation-lean/blob/1900c37f3b6624e97d83e071880b4c7b7b9f3800/assets/pdf-proofs/2612_00400v3.tex).

## Fewer than three columns

One column crosses iff at least one site is open, independent of order. In two columns, crossing holds iff at least one horizontal edge has both sites open. With probabilities a and b in the two columns, failure is the product over rows of (1 − a_i b_i). For a ≤ A and b ≤ B, the product of the two aligned factors minus the crossed product equals −(A−a)(B−b) ≤ 0. Sorting by adjacent swaps therefore produces an optimum for every width, including zero and one probabilities. A one-row rectangle has no ordering freedom, and the two-row result for every length is [batch 80](80-percolation-ladder-alignment.md).

## Three columns

Condition on the occupied middle-column mask. Its maximal consecutive runs S are disjoint. A crossing exists iff one run touches at least one open site on the left and at least one on the right. To see necessity, extract a subpath from the last left-column site before the first right-column site; all its interior vertices are in a single middle run. Sufficiency follows by walking within the run. For each S the success probability is

    (1 − product_{i in S}(1 − a_i)) (1 − product_{i in S}(1 − c_i)).

The run success events are conditionally independent, since they use disjoint left and right sites. Thus multiply their failure probabilities and average over the middle mask.

## Exact witnesses

Sorted column lists (entries divided by 10) are (1,1,2), (7,8,8), (4,8,9). An unrestricted maximizing layout has columns (1,1,2), (7,8,8), (8,4,9), with probability 0.265371648. The best common ordering reaches only 0.264763648; the gap is 0.000608.

For strictly distinct entries use sorted column lists (999,1000,2000), (7000,7999,8000), (4000,8000,9000), divided by 10000. Relative to the first instance the first two columns each change one list probability by 0.0001. For each labeled permutation, couple each site using the same uniform random variable in both layouts. The crossing-probability change is at most 0.0002 by the union bound. This holds for every candidate in each of the two optimization domains, so the gap stays at least 0.000208. Exact replay gives unrestricted maximum 0.265312142314816 and aligned maximum 0.264704795137216.

## Reproduction and accounting

Run the [standalone Node.js replay](83a-percolation-minimal-alignment.js). It compares exact integer numerator calculations from the middle-run formula and independent full-grid bit flood-fill on every distinct orientation of each witness (54 + 216 = 270 comparisons). The scoped assertions are two-column optimality and the minimal 3-by-3 obstruction; layouts are controls, not additional hypotheses. No unrestricted threshold or 500-per-problem completion is claimed.
