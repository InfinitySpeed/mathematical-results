# Sharp cograph aggregation exponent

For every fixed allowed missing-edge fraction ε in (0,1), the worst-case optimum on n-vertex cographs is Θ(n^(ceil(1/ε)−1)). Complete multipartite cographs witness the exponent, and a refinement of the weighted cotree seed algorithm attains it. This narrows the width-zero baseline in [Bourneuf et al., Theorem 48](https://arxiv.org/html/2612.27179v1#S7), and supplies a required output exponent for their Question 10; positive twin-width is unresolved. The proof credits the original cotree framework and changes its accounting, truncation, and encoding, not the general existence theorem.

[Pre-experiment public baseline](./STATE-OF-THE-ART.md) (commit `383038e1df4d2c05ddb6298280550c35bb27bee4`). [Proof](./proofs/optimal-exponent.md). Run `node verification/replay.js` to check seeded cotrees and independently count missing edges from their adjacency matrices. A second exhaustive calculation compares every integer multipartite box profile with the balanced-profile formula. No benchmarks or novelty guarantee.

Four adaptive rounds: 19 structural questions assessed (some analytically, some also finitely), 31 not tested. See [ledger](./hypotheses.md).
