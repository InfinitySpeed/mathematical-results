# State of the art: weighted edge coloring on trees with parallel edges

Gate, 2026-12-16 21:30 UTC. Every edge has weight in (0,1]. Each color has total incident weight at most 1 at each vertex. Write B=bp(G), maximum number of bins needed at one vertex. Target: determine the least asymptotic coefficient in chi'_w≤cB+o(B) for loopless multigraphs with tree skeleton, in particular the slice in which every weight is strictly greater than 1/3 and the skeleton degree is bounded independently of B.

- [Sannyasi, arXiv:2012.15056, §4.2, Theorem 11](https://arxiv.org/abs/2012.15056): general multigraph trees 1.693B+12; simple trees have exact local-to-global alignment, as credited by the next source.
- [Gajjala–Khan, arXiv:2611.03190v1, §§5.2, 6.1 and Appendix E.6](https://arxiv.org/html/2611.03190v1#S5.SS2): (1.62+o(1))B for bipartite multigraphs; applies to trees and the restricted slice. Proposition 5.2 gives exact 4B/3 examples of maximum skeleton degree three and all weights >1/3. Its hard instance lies inside the target slice, while the paper does not give a matching upper bound for that slice.
- The paper also distinguishes the asymptotic simple-graph theorem from the multigraph lower construction and refutes the Feige–Singh exact bound in terms of weighted degree. Neither result closes this local-bin-packing ratio question.
- [Correa–Goemans, SIAM J. Comput. 37 (2007)](https://math.mit.edu/~goemans/PAPERS/CorreaGoemans-2007-SICOMP.pdf) studies earlier weighted bipartite edge coloring. General bipartite, arbitrary tree weights, and finite additive terms are different targets.

The repository rotation index contains no prior weighted-edge-coloring entry. Matching the lower coefficient for any slice that contains the full Proposition 5.2 sequence would settle its leading constant; a computational advantage on one family alone would not.
