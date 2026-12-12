# Graceful Tree Conjecture: rooted extensions that preserve label order

Run: 2026-12-12 01:30 UTC. Separate from the fifteen-problem programme.

## Exact problem and literature gate

Rosa's graceful tree conjecture asks whether every finite n-vertex tree admits a bijection of its vertices with 0,…,n−1 whose edge differences are exactly 1,…,n−1. No general proof was found in the literature checked for this run.

- [Fang, arXiv:1003.3045v2](https://arxiv.org/abs/1003.3045v2) reports exhaustive verification through 35 vertices. Thus a small-tree finite test here is a test of a *proof mechanism*, not a new verification range for the conjecture.
- [Superdock, arXiv:1403.1564](https://arxiv.org/abs/1403.1564), including Corollary 5.10, gives restricted diameter-six and eventual one-site leaf extension constructions. [Lapierre–McGuinness](https://combinatorialpress.com/article/jcmcc/Volume%20094/vol-094-paper%2024.pdf), Theorem 1.2 and Corollary 1.3, use bipartite graceful cores and constraints on attachments.
- [Letzter–Pokrovskiy–Williams, arXiv:2511.11331v2](https://arxiv.org/abs/2511.11331v2) prove at least (1−ε)n distinct differences for sufficiently large n, not n−1. [Okechukwu, arXiv:2611.01340](https://arxiv.org/abs/2611.01340) gives a graceful supertree with at most 2m−diam(T) edges for an m-edge tree.
- [Younso, November 25 preprint](https://hexagonmath.org/2611.01141v1), Theorem 1, reports all prescribed leaf extensions above an order-dependent polynomial threshold. [December four-anchors preprint](https://aixiv.online/abs/2612.03513) reports a linear-scale construction with specific anchor supplies, not arbitrary small prescriptions; its full theorem is not asserted Lean-verified here.
- The elementary insertion of a missing label and increasing old labels above it has [already been noted](https://mathworld.wolfram.com/GracefulTreeConjecture.html), as has failure of naive unconditional repeated insertion. We do not count these observations as a novelty.

## Residual target

Fix one existing graceful labeling and keep the old vertex order. Seek a necessary-and-sufficient criterion for inserting prescribed batches of leaves, characterize failures of elementary sequential insertion, and test whether a small finite simultaneous move set plausibly supports an all-orders induction. This is stronger than mere existence for the extended tree and may fail even when the conjecture holds. A meaningful result here is an all-orders criterion or a certified obstruction to a specific induction mechanism, not another small tree labeled gracefully.

## Outcome

Four iterations tested 50 distinct statements in total: 47 refuted and three proved, all scoped to label-order preservation. A contiguous gap filled with leaves at one root is possible at arbitrary width if and only if a one-leaf insertion at the same cut is possible. Noncontiguous slots genuinely differ: the four-vertex star gives an exact two-leaf success at a root supporting no first step. An independent enumerator also found 36 graceful labeled order-nine trees admitting insertions only at the two extreme labels. None is a counterexample to the conjecture. [Proof](proofs/interval-insertion.md) · [Ledger](hypotheses.md) · [Main replay](verification/search.js) · [Extended replay](verification/extended.js).
