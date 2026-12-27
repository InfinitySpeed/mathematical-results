# Stationary cover time for rank-one bipartite walks

This work addresses a special case of [Aldous–Fill, Open Problem 6.30](https://www.stat.berkeley.edu/~aldous/RWG/Book_Ralph/Ch6.S6.html), not the unrestricted conjecture. See the [dated primary literature review](STATE-OF-THE-ART.md). The proofs are independent of the proposed Kron reduction and use the exact first-visit identity and holding comparison of [Goel, Lemmas 2.2 and 2.4](https://hexagonmath.org/pdf/2612.00837v1).

- For every fixed complete bipartite graph, among all positive product cross-conductances and arbitrary holding, its unique stationary-cover minimizing transition matrix is the simple loopless walk. Its exact optimal value is computed by a two-side rational recurrence.
- For N=m+n that value exceeds the universal conjectured lower bound by at least 1/2−1/N+(n−m)²/(2N), so the conclusion is strict unless N=2.
- A related exact optimizer theorem covers equal-size multipartite graphs with equal part totals, product cross-conductances and arbitrary holding. The unweighted arc-transitive special case of the conjectural inequality was already known. Unequal part sizes for r>=3 and non-product weights are not claimed.

[Complete proof](PROOF.md). Run `node verify.js` with no dependencies. All arithmetic is exact rational. Tests are verification rather than a substitute for universal arguments.

## Four adaptive rounds
1. The uniform reduction motivated the count recurrence and an independent discovery-order DP: 78 dimension-specific hypotheses checked; exact Goel identity, R>=Q, last-large probability >=1/2, and the conjectured lower bound.
2. The count-state recurrence was cross-checked against the vertex-mask model at 15 of those dimensions (these are independent validation, not additional hypotheses).
3. After the uniform controls, split the identical-coupon state model into explicit subset states and tested 42 unequal-coupon cases; every stationary value was strictly greater and the tested n>=3 fixed-start bounds held.
4. Following the holding-lift argument, inserted arbitrary selected one-vertex holding masses in 120 profiles and solved the actual lazy walk by separately eliminating the holds in its first-step equations. Every tested value was strictly greater than the loopless uniform minimum. Replayed all zero-hold controls against the embedded loopless solver.

The [ledger](hypotheses.csv) reports concrete scoped tests; this is 240 test profiles across rounds 1, 3 and 4, with round 2 an additional 15 repeat checks. These are instances, not 240 separate universal conjectures. Arbitrary non-product and unequal-total multipartite extensions were not experimentally certified or proved. A focused literature search did not locate the same product-weight extremal theorem; no priority guarantee.
