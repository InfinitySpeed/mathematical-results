# Minimum order of a two-connected crumby-coloring obstruction

23:30 UTC rotation, 17 December 2026. A crumby coloring partitions vertices into blue (induced maximum degree at most one) and red (no isolated red vertex and no simple red path with three edges). The latter path need not be induced.

[Pintér, arXiv:2605.04706v1](https://arxiv.org/html/2605.04706v1), Theorem 2 and §4, gives a 40-vertex simple two-connected subcubic series-parallel counterexample and asks whether its order is minimum; the paper also gives a connected 18-vertex example. The existence conjecture is already false, not the target here. [Pintér, arXiv:2607.06515](https://arxiv.org/abs/2607.06515) subsequently proves that every subcubic outerplanar graph is crumby-colorable. The target is the minimum order over all simple two-connected subcubic $K_4$-minor-free graphs. The upper bound 40 is the strongest published explicit witness located in this literature check; an improvement requires an independently verified smaller witness, or an unrestricted lower bound. Testing descendants of the published witness cannot prove the unrestricted minimum.

## Result

[Scopes and proof of the scan criterion](hypotheses.md) and [runnable replay](verification/replay.py). Four adaptive stages: 14 tested scopes, 36 not tested. No graph of order below 40 anywhere in the scanned minor/subdivision classes or in the full class of rings of the published $Q,R$ modules with arbitrary connector lengths. The general minimum remains open; 40 is not claimed optimal outside these scopes.
