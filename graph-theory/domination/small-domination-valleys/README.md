# 52,665 vertices: two explicit domination-polynomial valleys

The smaller counterexample problem remains open. This run gives a split graph and a bipartite graph, both on **52,665 vertices**, with
`d[27136] > d[27214] < d[27256]`.
That is 18,284 fewer vertices (25.77%) than the 70,949-vertex pair in the [closest public report, §3](https://hexagonmath.org/pdf/2612.00651v1#page=10). This is an upper bound on the minimum, not a proof of minimality. The bipartite graph has maximum degree 100. No claim concerns tree unimodality.

The block-ring graph model is taken from the public predecessor. The improvement comes from counting the entire zero/one-omission sector exactly and bounding the residual **difference** of coefficients rather than its full coefficient at the valley. Independent integer evaluations give, in units of 10^-12 times the common upper bound on total admissible sets, strict lower signed differences 6,102,348 and 5,989,633, even for the bipartite graph.

[Baseline](STATE-OF-THE-ART.md) · [Proof and construction](proofs/valley.md) · [Exact certificate and independent replay](verification/replay.js) · [Hypothesis ledger](hypotheses.md).
Four iterations; 16 tested, 34 deferred. Floating-point pilots were used only to choose parameters, never to certify a sign.