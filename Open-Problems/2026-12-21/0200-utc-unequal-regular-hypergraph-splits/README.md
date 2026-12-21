# Universal unequal colour quotas in regular hypergraphs

## Baseline recorded before experiments, 2026-12-21 02:00 UTC

A j-row binary block has constant row sum N, and repeated columns are allowed. For prescribed positive integers k_1,...,k_p with sum N, ask when every such block admits a partition into p binary blocks whose row sums are respectively k_i. This differs from ordinary discrepancy and from decomposing one given input hypergraph. Write E_j for the set of least denominators of strictly positive C^(-1)1 for nonsingular binary matrices C of order at most j, and P_j for its lcm.

- [Choi and West, Decomposition of regular hypergraphs, J. Combin. 9 (2018), 21–33](https://intlpress.com/site/pub/files/_fulltext/journals/joc/2018/0009/0001/JOC-2018-0009-0001-a003.pdf): two-part exact classifications through j=5 (Theorems 3.2 and 5.2, and the introduction); the j>=6 problem was not settled for all unequal pairs. Conjecture 1.2 used a different, stronger divisibility condition, not to be presented as open unchanged.
- [Prajapati, Positive discrepancy and the denominators of binary matrices, arXiv:2612.28495v1](https://arxiv.org/html/2612.28495v1), Theorem 3.1, Theorem 3.3 and Appendix B.1: for unequal TWO-part quotas, every d in E_j must divide at least one quota (all sizes); sufficient if N>=2^j H + H^3 and min quota >=(2^j+H)H, where H is the maximal binary determinant of order at most j. For any number of EQUAL colours the exact criterion is P_j | k (common quota); not the unequal multicolour case. Appendix B computes E_1,...,E_7 with cumulative maxima 1,1,2,3,5,9,18. The paper disproves the old necessity based on the largest indecomposable degree for arbitrary j.
- [Alon–Berman, Regular Hypergraphs, Gordon's Lemma, Steinitz's Lemma and Invariant Theory](https://web.math.princeton.edu/~nalon/PDFS/Publications/Regular%20hypergraphs%2C%20Gordon%27s%20lemma%2C%20Steinitz%27s%20lemma%20and%20Invariant%20Theory.pdf), regular decompositions and indecomposable degrees. These degrees are not interchangeable with E_j.
- [Bringmann–Wellnitz, On Near-Linear-Time Algorithms for Dense Subset Sum](https://doi.org/10.1137/1.9781611976465.107), related subset-sum interval results, not an exact regular splitting criterion.

Checked alternate descriptions (d-blocks, unequal multi-splitting, prescribed colour counts, Hilbert bases, regular multihypergraph degrees) and the existing branch index. Target: derive an exact criterion for unequal quota profiles at all small row counts and for a provable large-parameter regime at any row count, with explicit exceptions and a meaningful numerical gain over the two-part sufficient cutoffs. The unsolved part is the small-quota regime at arbitrary j and unrestricted p; no claim that the two-part result is open. No experiments completed when writing this ledger.

## Outcome

[Proofs and scope](RESULT.md):

1. Necessary divisibility for every unequal quota profile; exact arbitrary-colour classification for one through five rows.
2. Better large-profile sufficient cutoffs for every row count. The six-row pair (minimum; total) improves from (657;1305) to (305;549); the seven-row pair from (5120;36864) to (1331;3762). These are not optimal cutoffs.
3. An exact finite catalogue in the dominant-quota regime, proving eventual periodicity with period dividing P_j once the smaller quotas are fixed.
4. 41 explicit six-row obstructions (33 beyond the exact five-row test), and 188 seven-row witnesses from a nine-basis bank. The concrete sizes 55 and 223 respectively can fail even with another quota an arbitrarily large positive multiple of P_j. Not a complete six- or seven-row classification.

Four rounds, [28 assessed and 22 deferred](hypotheses.md). [Literal verifier](verification/check.js) with [witness bank](verification/witnesses.json); [basis census and residue DP](verification/census.js). Both can run directly with Node.js. The authoritative comparison for the numerical cutoffs is with the printed sufficient bounds in Prajapati v1, not with hypothetical optima. No priority claim beyond the sources searched.
