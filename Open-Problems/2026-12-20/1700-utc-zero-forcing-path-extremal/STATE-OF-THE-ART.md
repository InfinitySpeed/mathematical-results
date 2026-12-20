# Public baseline — 20 December 2026 UTC

Target: Boyer et al.'s coefficientwise inequality for ordinary zero forcing, for every finite simple graph G of order n and every k: z(G;k) ≤ binom(n,k) − binom(n−k−1,k), with the usual boundary conventions (the empty graph is not under study). A blue vertex may force its sole white neighbor. The path attains the right side.

* [Boyer et al., The Zero Forcing Polynomial of a Graph](https://arxiv.org/abs/1801.08910), Conjecture 2 in §6 and Propositions 5, 17–19: exact path formula; forests, Hamiltonian-path graphs, and a small-fort sufficient condition are covered.
* [Curtis et al., Zero Forcing with Random Sets](https://arxiv.org/abs/2208.12899): weaker per-probability conjecture, tree proof and coefficient bounds under minimum-degree hypotheses; do not identify these with full coefficientwise closure.
* [German, v2 (12 Nov 2026)](https://arxiv.org/html/2605.10836v2), Theorems 3.1, 4.1, 4.2: distance-hereditary graphs; split composition with any number of prime bags of order ≤6 and possibly one additional hereditarily path-extremal prime label. The earlier one-prime-only baseline is stale. The universal singleton/pair bounds and the established leaf and twin reductions are controls.
* [Approximation via pathwidth](https://doi.org/10.1016/j.dam.2025.12.013) concerns minimum cardinality, not coefficientwise enumeration. [Mukherjee–Ray's connected variant](https://arxiv.org/abs/2611.10985) and non-unimodality results do not settle ordinary path extremality.

No unrestricted solution or general reduction on chains of degree-two vertices was located in this pass. Proposed progress: an exact local rule for non-forcing sets under subdivisions, tested against small cores then proved with scope stated; rederiving a known family alone does not improve the gate.

Boyer et al., §6 Question 1, also explicitly ask about linear recurrences and splitting formulas. A recurrence for insertion along a fixed marked edge would address one scope of that question, not a graph-polynomial recurrence for arbitrary edges and graphs.
