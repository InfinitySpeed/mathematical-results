# Order 28 for degree-12 internal partitions

**Result: a structural exclusion, not a solution to Problem 8.5(1).** A connected simple 12-regular graph on 28 vertices with no internal partition cannot have a partition into between two and eight nonempty blocks such that every pair of blocks is completely joined or has no edges between them. The bipartite case also always has an internal bisection. The unrestricted existence question remains open in this dossier.

The search also constructs a connected 12-regular graph on 28 vertices having **exactly one** unordered internal partition, of sizes 11 and 17. This is not a counterexample. An exhaustive branching checker and a literal pass over 133,718,550 eligible side masks agree. In this example every vertex has at least seven neighbours in its own part, so every single degree-preserving two-edge switch preserves that partition.

See [the frozen public comparison](STATE-OF-THE-ART.md), [proof and enumeration](proofs/quotient-and-bipartite.md), [50 distinct hypotheses](hypotheses.csv), and [run ledger](iterations.md). No priority claim is made for the bipartite construction. There is no new bound for general graphs.

## Reproduce

Run `node verification/quotients.js`, `node verification/bipartite.js`, and `node verification/sole-partition.js` from this folder. The latter is exhaustive and slower than the branching check. Files in `verification/` use no external packages.
