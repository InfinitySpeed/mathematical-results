# Three weighted cases of Behrend’s ASM–AST conjecture

[Public baseline](STATE-OF-THE-ART.md) · [Hypothesis ledger](hypotheses.csv) · [Reproduction](verification/replay.mjs)

For every order and pair of prescribed margins, the two array families have exactly the same inversion polynomial **with no negative entries**, and exactly the same inversion polynomial **with the largest possible number of negative entries**. We give explicit formulas in both cases. For the one-sided margins \((n-2,0)\), and by reflection \((0,n-2)\), an explicit invertible operation preserves both statistics for **every** number of negative entries.

1. [No negative entries: product of q-integers](proofs/permutation-layer.md).
2. [One-sided Hessenberg margins: weighted hole-path bijection](proofs/hessenberg-bijection.md).
3. [Most possible negatives: exact coefficient and classification](proofs/maximal-negative-layer.md).

Example: with order 100 and left margin 80, right margin 10, both sides attain at most \(19\cdot80=1520\) negative ones, and the unique maximizer has 3240 inversions; the permutation coefficient is \(q^{3240}[20]^{70}[20]![19]!/[9]!\). For \((n-2,0)\) at \(n=12\) the weighted bijection pairs 208,012 arrays, with each individual pair preserving both weights. The unweighted equality is already in Gangl's theorem.

The four-statistic conjecture across intermediate negative-entry degrees and general margins remains open. Tight-margin half-turns, unweighted two-boundary equality, and unrestricted two-bulk-statistic equality are prior. No priority claim beyond the cited comparisons. Run node verification/replay.mjs for the finite controls; BigInt is used for exact counts.

[Martinjak–Mimica's Catalan ASM family](https://riccota2023.math.uniri.hr/wp-content/uploads/2023/07/Martinjak.pdf#page=11) is defined by a different pattern restriction; sharing Catalan/Narayana counts is not evidence that the weighted bijection is the same. The contribution asserted here is the explicit ASM–AST refinement, not the Catalan or Narayana numbers themselves.
