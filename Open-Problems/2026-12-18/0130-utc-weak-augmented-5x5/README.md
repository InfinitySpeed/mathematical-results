# Exact weak limited augmented Zarankiewicz number on a 5 by 5 grid

**Result: z_wL(5,5) = 16.** This is the weak limited invariant of [Qi–Cui–Xu, Definition 1](https://arxiv.org/html/2607.07071#S2.SS2). It is not the original limited number (14), the published recursive-line limited number (17), or the unrestricted SOS rank. See [the dated literature gate](STATE-OF-THE-ART.md).

## Reduction to two classical bases

The 1-edges must form a C4-free matrix of maximum classical size. Use row supports as subsets of the five columns; intersections between distinct rows have size at most one. A full row of size five bounds the total at nine. A row of size four uses all column pairs within its support, so each of the four other rows has at most two entries: at most 12 overall. Equality in this case gives that full size-four row and four distinct pairs through its omitted column. If every row has at most three entries, at most two rows can have size three: three size-three supports of pairwise intersection at most one would have union at least six. Equality at 12 thus has two triples and three pairs. The triples meet in one point, and the pairs are three distinct edges of the complete bipartite graph between their two disjoint two-element differences. All three-edge subsets of that bipartite graph are isomorphic. Thus there are precisely two bases up to row and column permutations.

Use 0-based row-major cell IDs from 0 to 24. The row bit masks of the two bases are [6,10,13,19,20] and [15,17,18,20,24]. The latter has a valid four-pair augmentation:
`[[6,18],[8,16],[10,22],[12,20]]`.
Each of the two pairs of complementary 2-edges gives an allowed directed 2-cycle; all (W3) cross-cell tests pass.

## Upper bound and verification

Deleting 2-edges preserves all four weak constraints: it only empties cells, removes dependency arcs, and removes edge pairs to be tested. Hence excluding five 2-edges suffices. Both scripts check each base:
- `verification/pruned.js` regenerates the classical bases by ordered row masks and column permutations, then searches matching choices in two pivot orders while pruning occupied-cell violations.
- `verification/literal.js` independently enumerates subsets of used cells and all perfect matchings on them, without the pruning. Its final checker uses direct cross-cell tests and directed reachability.

Together they distinguish the two classical base types, reproduce the upper-bound exclusion, and cover a literal extremal witness. Apart from the number of tested profiles referenced in the ledger, no broader four-column, five-column or SOS-rank theorem is claimed.
