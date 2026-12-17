# Minimum pairwise distance preservers: the two-hub boundary

## Public baseline and question (2026-12-17 UTC)

For a simple undirected graph and an arbitrary list of requested pairs, minimize the number of retained edges while preserving each requested distance exactly. This is the pairwise minimum optimization problem, not the all-pairs Steiner-terminal version or the worst-case size conjecture.

* [Simonov, Soheil and Verma, arXiv:2603.21442v1](https://arxiv.org/html/2603.21442v1), Table 1, Theorem 4 and Section 5.1: NP-hard even for unweighted bipartite input graphs with vertex cover three, with every requested pair at distance two. Theorem 5 is FPT in vertex cover for the **subsetwise** problem; Theorem 3 uses treewidth plus the number of terminals for the pairwise problem. These results do not settle the polynomial boundary at vertex cover two for arbitrary demand lists.
* [Bodwin and Vassilevska Williams, arXiv:1505.05599](https://arxiv.org/abs/1505.05599), Conjecture 1, and [Green-Maimon and Parter, arXiv:2612.23379v1](https://arxiv.org/html/2612.23379v1), Theorem 1.2: latest located general size bound O(n+(np log n)^(2/3)); the log-free conjecture is distinct from exact minimization.
* Vertex cover one is the trivial star/isolates case. Searches for the cover-two boundary under minimum/pairwise distance preserver, two hubs, weighted/min-cut and citations of Simonov–Soheil–Verma found no primary source settling it. This is a scoped search, not an absolute priority claim. The rotation catalogue has no previous distance-preserver entry.

Target: a polynomial exact optimizer for all cover-two instances (including arbitrary demands, not only bipartite or distance-two). Also test the stronger version with positive rational lengths and independent nonnegative rational edge costs. No experiment results at this checkpoint.
