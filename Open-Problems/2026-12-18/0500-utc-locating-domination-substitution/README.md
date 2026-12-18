# Locating-domination under graph substitution: public baseline

2026-12-18 05:00 UTC. In a finite simple graph, a locating-dominating set gives every vertex outside it a nonempty and distinct set of neighbors in it. An LD-partition divides vertices into two such sets. A graph is twin-free if it has neither equal open neighborhoods nor equal closed neighborhoods among distinct vertices.

[Foucaud–Maniya–Paul–Pradhan, Discrete Mathematics 349 (2026), 114886](https://doi.org/10.1016/j.disc.2025.114886), Question 1, asks whether every isolate-free twin-free graph has an LD-partition. Theorems 2.1, 3.1, 4.1 and 4.2 handle distance-hereditary, maximal outerplanar, split and co-bipartite graphs; bipartite and block graphs were known earlier. Their weaker numerical bound and bipartite partition statements are distinct from this problem. The related question with two locating sets only remains discussed by [the October 2026 follow-up](https://arxiv.org/abs/2610.03131), which studies an LD-set and a dominating set, not two LD-sets.

Target here: identify rigorous composition rules for graph substitution (each vertex of a quotient is replaced by a module; quotient edges become complete joins). Searches for substitution, modular decomposition and the precise partition problem did not locate a general substitution criterion. This is a restricted attempt at Question 1; a transfer requires accounting for equality of opposite-color traces across modules and isolate handling, not just locating inside each module.

## Outcome

[Proof](proofs/exact-transfer.md): exact six-bit modular transfer and optimization; unconditional LD-partitions for arbitrary quotients with all nontrivial twin-free split factors when the host is twin-free and isolate-free; clean-factor transfer with singleton vertices. The full Question 1 remains open.

[Ledger](hypotheses.md): 9 tested, 41 deferred. [Replay](verification/replay.js): 850 exact parent catalogue comparisons against literal subsets, 3,196 state combinations, 698 eligible hosts for the arbitrary-quotient theorem, and 300 clean-factor compositions. Separate literal clean/LD census covers all labelled twin-free graphs up to 6 vertices from order 4.
