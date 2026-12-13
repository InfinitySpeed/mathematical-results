# Non-chain mechanism digraphs: exact spectra, word costs, and extremal laws

**13 December 2026, 11:30 UTC rotation.** This dossier addresses the mathematical part of [Poyi Liu's non-chain mechanism question, §8 Problem 1](https://hexagonmath.org/pdf/2612.00930v2). [The literature gate](STATE-OF-THE-ART.md) distinguishes the known direct-chain and cycle structures, and the known worst-case word lengths over unrestricted acyclic digraphs, from the results below. No priority claim beyond the focused literature search.

## Main results

- **Exact complexity boundary for reachability.** A desired final map can be tested in polynomial time when every directed route has at most two arcs. At **three arcs**, membership is **NP-complete**, even with a single sink and at most three outgoing arcs per vertex. A direct timing reduction from 3SAT proves this, and also gives the classification for every fixed exact height at least three. This is separate from finding a shortest word for a map already known to be reachable.

- **Complete answer at height two.** For DAGs with no directed path of three arcs, the reachable maps are exactly the functions satisfying a local evacuated-relay rule. We give their full count, exact labelled preimage and equalizer multiplicities, and image-set spectrum. This includes all diamond gadgets and multiple-sink patterns at that height. The diamond with two parallel relays has exactly 14 nonempty-word maps, or 15 including the identity.
- **Easy reachability, hard optimization, hard counting.** Membership is polynomial-time at height two. The exact shortest word splits into independent Set Cover instances, or facility-location instances for weighted arcs. Its decision form is NP-complete even for a promised reachable rank-two function with two sinks. Exact map counting is #P-complete under a one-call metric reduction even with one sink, two relay choices per source and one outgoing arc per relay. This does not claim that a complexity class separation follows. The maximum length at height two with $n$ vertices and $c$ sinks is exactly $2(n-c)-\lceil(n-c)/c\rceil$, hence $2n-2\sqrt{2n}+O(1)$ when $c$ is free.
- **All-digraph equalizer supports.** Distinct sets on which two maps agree are exactly the subsets containing all zero-outdegree vertices. This holds in the monoid and in the nonempty-word semigroup whenever there are at least two unordered edges; there are explicit one-edge and edgeless exceptions. It classifies support, not multiplicities, on arbitrary digraphs.
- **Sharp extremal laws at arbitrary fixed DAG height.** Complete forward layers maximize the number of maps. We prove an exact recurrence, $\log M_h(n)=n(\log n-\log^{(h+1)}n-1+o(1))$, and the scale of every optimal suffix. We also obtain a closed formula and an explicit extremizer for the greatest number of distinct labelled nonempty preimages at any height. These metrics differ: at height two and n=20, the layers (10,7,3) maximize monoid size, with 424,958,764,662,784 maps, while (18,1,1) maximize labelled nonempty preimage support. Polynomial-time rank and equalizer-size spectra are available on saturated layered graphs.
- **What remains open.** The local reachability rule fails already on a four-vertex height-three directed path. The exact structural multiplicity formulas are limited to height two. The complexity on cyclic arc-generated digraphs, variants with fixed budgets of arcs, and human puzzle quality are not resolved here. Number of distinct clues is not interchangeable with usability or balance.

## Check the results

[Layered proofs](LAYERED-PROOFS.md) / [Height-three hardness](HEIGHT-THREE-HARDNESS.md) / [Spectra proofs](SPECTRA-PROOFS.md) / [56 scoped investigations](https://github.com/InfinitySpeed/mathematical-results/tree/01f94cb3ae099ae4644826310d83a1ce775d818e/Open-Problems/2026-12-13/1130-utc-layered-flow-semigroups/hypotheses.md).

```sh
node verify-right.js > right.local.jsonl
diff -u right-replay.jsonl right.local.jsonl
python3 verify-left.py left-replay.json
python3 verify-height-three.py
```

These CPU-only standard-library verifiers enumerate all 12,355 topologically ordered height-two DAGs through six vertices. Independent right and left composition produce equal digests on all 554,340 map/shortest-length rows. Right enumeration compares weighted formulas to literal Dijkstra on 30,903 maps, and checks both equalizer conventions on all 4,165 loopless labelled digraphs through four vertices. The reverse powerset generator independently checks fiber support by Boolean copies. The reductions, extremal constructions, spectra and integer recurrence are additionally checked as detailed in [metrics.json](metrics.json). Finite controls are not substitutes for the analytic proofs.
