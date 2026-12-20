# Boyer et al.'s path extremality: exact subdivision transfer

Every graph that has the fewest vertices among counterexamples has no adjacent pair of degree-two vertices. Every finite cactus satisfies the conjecture. The unrestricted case remains open here.

The result actually gives a length recurrence for the count of non-forcing sets when a marked edge is replaced with a longer path in an arbitrary graph. One auxiliary count in the original graph is sufficient. The recurrence remains a lower bound even when a direct edge is kept in parallel. This is a scoped answer to the recurrence direction in §6, Question 1, not an arbitrary edge-deletion formula.

- [Public baseline](STATE-OF-THE-ART.md)
- [Self-contained subdivision proof and structural corollaries](proofs/subdivision.md)
- [Four adaptive rounds, 22 assessed, 28 untested](hypotheses.md)
- [Exact independent controls](verification/check.js), run with Node: 84,660 pattern polynomials (all labeled cores of order up to five), 609,552 coefficient identities or inequalities via sequential closure, and 75 two-cycle cactus controls up to order 15. These are finite controls, not the proof.

The usual fort, twin and leaf facts are credited to the existing literature; novelty of the exact transfer was not disproved in this search, but priority is not claimed.
