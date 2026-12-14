# Cubic P3-isolation: baseline

Checked 2026-12-14 UTC. For a finite simple cubic graph G, iota_1(G) is the smallest size of a vertex set S such that G-N[S] has maximum degree at most one. Copies of P3 need not be induced. By additivity it suffices to study connected graphs.

* Yin, An and Wu: conjecture iota_1(G) <= floor(|V(G)|/4) for all cubic graphs; theorem proves the claw-free case. The statement and precise credit are in [Büyükçolak–Yetgin, Conjecture 3 and reference 6](https://arxiv.org/pdf/2611.39474#page=3).
* [Büyükçolak–Yetgin Theorem 4](https://arxiv.org/pdf/2611.39474#page=3) proves every triangle-free cubic case, and the general lower bound ceil(n/7). Their introduction also summarizes the induced-C6-free, bipartite, and girth-based results. The general upper bound from Zhang–Wu quoted there is floor(2n/7), not n/4.
* The remaining general case must contain an induced claw, a triangle and an induced six-cycle and be nonbipartite. A fully triangle-expanded cubic graph is claw-free, so attaining n/4 for that family is **not novel**. An exact quotient formula or stronger numerical constant for this subclass is a distinct, scoped target; neither would close the general conjecture.
* A targeted search for the full conjecture and for exact P3-isolation under triangle expansion found no comparable exact quotient formula or claimed global resolution. This is a literature search, not a proof of priority.
