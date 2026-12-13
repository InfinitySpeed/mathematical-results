# Directed triangles in tournament completions: exact spectra and complexity

Starting from [Bozóki's December 2026 fixed-arc model](https://hexagonmath.org/2612.00357v2), this dossier proves:

1. **A complete pure-vertex spectrum for every finite simple graph.** In any connected graph with a branching vertex, all source-or-sink totals from the leaf count to the maximum induced-bipartite order occur. The only possible omission is one below full order, and it occurs exactly when the graph is bipartite and has no cut vertex. Paths, cycles and disconnected graphs have explicit companion rules.
2. **Exact cubic tournament spectra and a settled decision gap.** With cubic missing pairs and equal observed outdegrees, the directed-triangle total runs through the whole attainable interval if the missing graph is nonbipartite; in the bipartite case precisely the count one above its minimum is missing. Deciding *exactly* K is NP-complete even for connected nonbipartite cubic missing graphs and equal observed outdegrees. Counting exact-K completions is #P-complete for every fixed K in the unrestricted input model.
3. **New tractability boundaries.** The *at-most* K problem is solvable in O(n²+(K+2)2^K) using original strong components and an ordering DP, with a near-K vertex kernel. For fixed exact K there is an XP algorithm, not a claimed FPT result. When the missing graph is a forest or pseudoforest, the whole histogram of counts is computable in polynomial time; bounded missing cyclomatic excess gives an FPT histogram algorithm. Even with arbitrary missing graphs, at most **3W** missing edges are active when the attainable triangle-count width is W, a sharp bound. Thus the whole exact histogram is FPT in its own uncertainty width.

The main pure-spectrum theorem is analytic, not inferred from testing. Independent exhaustive computations verified all labelled graphs through six vertices and all observed instances through five vertices, including exact cycle counts for every compatible completion.

[Primary dated baseline](STATE-OF-THE-ART.md) · [Spectrum proof](SPECTRUM.md) · [Hardness](HARDNESS.md) · [Algorithms](ALGORITHMS.md) · [60 named cases and research ledger](LEDGER.md).

## Replay

From this directory, with standard Python and a C++ compiler, run `python3 replay.py`. The C++ program independently enumerates every graph/orientation pair through order six, 100 larger test graphs, and all completions of Bozóki's Table 1 using direct cycles. The Python checks exhaust small immutable-arc inputs and their completions, exact XP cases, model counting on missing forests and small cyclomatic excess, and the explicit cubicization gadgets. Documentation, case results and exact receipts are included. No external dependencies or network are needed for replay.
