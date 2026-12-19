# Clique queries without constructing the aggregator

We answer the comparability-graph query posed in §1.5 of [Bourneuf et al., arXiv:2612.27179v1](https://arxiv.org/html/2612.27179v1#S1.SS5). Given a clique in a comparability graph, return a containing dense induced graph from a fixed polynomial family **without enumerating that family**. With the poset's order available, the deterministic query takes \(O(n\log n+\varepsilon^{-1}\log^2 n)\) time. Every returned set is also uniformly strong: each of its vertices has at most an \(\varepsilon\) fraction of nonneighbors inside.

For \(k=\lceil4/\varepsilon\rceil\), a direct encoding gives \(O(n^{2k+1})\) family members, or \(O(n^3(n+m_{\rm cov})^{k-1}+n^{k+1})\) when the number of cover edges is small. This replaces the quadratic-in-\(1/\varepsilon\) exponent of the published comparability construction by a linear one; it is a bound comparison, not a measured runtime ratio or a lower bound. The threshold method also solves a general discrete balanced partition problem for inclusion-monotone integer interval tables.

[Public baseline](STATE-OF-THE-ART.md) · [Proof and query algorithm](proofs/constructive.md) · [Four rounds](iterations.md) · [Hypothesis ledger](hypotheses.csv)

Run the exact controls with node verification/replay.mjs and compare to verification/expected.json. The authorial proof of polynomial-size ordinary aggregation for comparability graphs is prior; the new claims here concern a direct query, explicit parameter bound, and the degree condition. No solution is claimed for arbitrary strict hereditary classes, or for the different bounded twin-width question.
