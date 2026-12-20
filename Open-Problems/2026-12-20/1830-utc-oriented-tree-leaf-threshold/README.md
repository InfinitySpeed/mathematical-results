# The n+k-2 tournament threshold for oriented trees

Baseline gate, 2026-12-20 18:30 UTC. Exact target: for given leaf count k, the smallest order threshold after which every n-vertex oriented tree with k leaves embeds in every tournament on n+k-2 vertices. We seek transparent sufficient structural conditions that achieve n+k-2 at every order, not an unconditional all-tree claim.

[Liu–Gao, arXiv:2612.28847v1](https://arxiv.org/html/2612.28847v1#S1), Theorem 1.1, establishes n>=Ck for an absolute constant; its introduction records Benford–Montgomery's earlier k^{O(k)} threshold and an extremal forward broom for n+k-3. Theorem 1.2 and 1.3 concern asymptotic savings controlled by leaf distribution and orientation; they do not supply a sharp cutoff for individual signed caterpillars. The oriented path and the three-leaf results cited there are not research claims in this folder. [Dross–Havet](https://doi.org/10.1016/j.jctb.2021.06.003) show n+k-1 for all arborescences. Sumner is a separate size-only statement. Searches for signed directed-spine caterpillars and local matching conditions found no identical all-order statement; that is not a priority guarantee.

Planned check: use median-order feedback and decide which intervals between successive spine vertices can be extended in either direction without losing the n+k-2 budget.
