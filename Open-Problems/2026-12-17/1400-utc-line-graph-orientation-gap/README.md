# Additive gap between line-graph equivalence covers and orientation covers

## Literature gate, 2026-12-17 UTC

All graphs here are finite simple undirected graphs. Let e(G) be the least number of spanning disjoint unions of cliques whose union is the line graph L(G); isolated vertices of a layer can be inserted freely. Let s(G) be the least number of orientations of G needed so that each pair of edges meeting at v points out of v simultaneously in at least one orientation.

* [Esperet–Gimbel–King, Discrete Applied Mathematics 158 (2010), 1902–1907, arXiv:1006.3692](https://arxiv.org/abs/1006.3692), Observation 2, Proposition 3, Theorem 4 and Section 5: each line-graph clique of size at least two comes from a star or a triangle in G; e(G) ≤ s(G) ≤ 3e(G); equality for triangle-free G. Their sharper speculation after Proposition 3 is s(G) ≤ e(G)+1 for connected G other than K3. K3 has (e,s)=(1,3), and their triangle-with-pendant-vertex example has (2,3). Section 5 also asks for a universal additive constant.
* [West's problem page](https://www.dwest.web.illinois.edu/regs/eqcov.html), Conjecture 2, records the +1 question but omits the K3 exception stated in the paper. We use the paper's nontrivial formulation, not the literal easily refuted broad wording.
* [Janzer, Discrete Applied Mathematics 304 (2021), 349–351](https://arxiv.org/html/2010.04450v1) solves the *different* chromatic question, s(G)=s(K_chi(G)) under the positive-cover convention (Theorem 2), and determines the clique thresholds by maximal intersecting families. His thesis, Chapter 13, still summarizes the bound 3e(G): [primary thesis](https://api.repository.cam.ac.uk/server/api/core/bitstreams/8d9c782b-f6e1-4de5-9505-54ac2d6a7627/content).
* The targeted searches used line-graph equivalence covering, orientation covering, the author names, additive gap/+1/+2, triangle-block conversion, and the distinction from Høsten–Morris thresholds. No primary later proof of the additive bound was located; this is not an absolute-priority claim. No preceding run of this rotation addresses the gap.

Targets: a uniform additive bound in the original problem, followed by conditions for the sharper connected +1 question. The baseline-only version was pinned before running experiments at cfc272b56a3c14c97802a20f0c227dc6d88e42f5.

## Results

[Proof](proofs/additive-gap.md): every graph has s(G)≤e(G)+2, with equality on K3, settling the sharp universal additive constant. The sharper connected +1 bound is proved when e(G)≤2, hence also for chromatic number at most 12 when G≠K3, and when e(G)≤3 with vertex-disjoint actual triangles. The full connected +1 claim stays open.

[Four rounds](iterations/summary.md), [14 tests and 36 deferred](hypotheses.md). [JavaScript replay](verification/verify.js): 1,098 exact small graph instances, 600 covering portfolios and 240 attached-triangle repair fixtures. Run with `node verification/verify.js`.
