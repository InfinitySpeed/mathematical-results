# Odd-cycle graph-pebbling stacking: baseline, 2026-12-15 04:30 UTC

## Exact question
For the undirected cycle C_{2h+1}, determine the least t such that every configuration of exactly t pebbles can be moved to a configuration supported on one vertex. A legal move consumes two pebbles from one vertex and adds one at a neighbor. The terminal heap may contain more than one pebble. Do not confuse this with the clearing threshold, cover pebbling, a prescribed root, or directed cycles.

## Literature gate
- Csernák and Soukup, [Stacking and Clearing in Graph Pebbling, §11](https://arxiv.org/html/2604.22341v1#S11): exact C3, C5, C7, C9, C11 values 4, 8, 17, 37, 77; explicitly no formula conjectured. Section 2 gives the unconditional general upper bound 2|V|2^diam. Section 11 describes an exact backward exhaustive approach.
- Their [source and computational reports](https://github.com/lajossoukup/pebbling) accompany these five exact cases. Searches for odd-cycle stackability and C13/C15 values did not identify a later verified threshold.
- Csernák and Soukup, [ASH, Theorems 4.11 and 4.13](https://arxiv.org/html/2610.09650v1#S4.SS4): odd-cycle results here concern **clearing** under an almost-stacked premise, not the stacking threshold for arbitrary configurations. Graph-atlas evidence does not settle larger cycles. Their even-cycle stackability statement in Theorem 4.12 is conditional on ASH.
- [The stacking number of a tree, arXiv:2609.31811v2](https://arxiv.org/abs/2609.31811v2) proves the tree estimator and a prescribed-root decision recurrence. Thus the original tree question is not an eligible target. Deleting a cycle edge provides a sufficient stacking strategy; an equivalence is not assumed.
- [Stacking and Clearing in Directed Graph Pebbling](https://arxiv.org/abs/2606.04659) concerns moves in a single fixed direction on a directed cycle; its exact formula is not applicable.

## Advancement gate
A general formula requires matching unconditional bounds. A certified new exact cycle length, or a provable improvement for all sufficiently large odd lengths, counts separately. An explicit independently verified nonstackable configuration gives a lower bound (even without claiming a sharp threshold); testing only almost-stacked distributions gives at most a conditional threshold unless every genuine obstruction is proved almost stacked. No experiment was used to set this baseline.

## Follow-up cross-check before archiving results
- Fairfax-Ball, [critical stacking ASH counterexample, S015](https://github.com/jfairfaxball-348/Almost-Stacked-Proof/blob/5f0900c17995362155bff0e8aecd7fa67e0d8363/research/S015_G9_COUNTEREXAMPLE.md), and [pinned Lean verification record](https://github.com/jfairfaxball-348/Almost-Stacked-Proof/blob/358729c65c198db3a6a6973c666d3d9de4009bb7/formalization.yaml): the general critical ASH fails on a nine-vertex graph that is **not** a cycle. The paper's printed pointwise ASH differs from the critical variant. Neither form for odd cycles is taken as known. S015 §5 also already uses tree representations of pebbling sequences; this is prior context for any ancestry argument.
- [Sjöstrand's cover pebbling theorem](https://arxiv.org/abs/math/0410129) is a classical tool for deriving an upper bound via full coverage and one spare, not a novelty claim about cover pebbling.
