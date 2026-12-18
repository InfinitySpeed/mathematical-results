# Exact Dirac threshold for optimal temporal spanners

Every six snapshots on the same n≥4 vertices with minimum degree floor(n/2) have an all-pairs strict spanner with 2n−4 time-edges, except that n=5 needs degree 3. The degree threshold is sharp even given arbitrarily many snapshots. Six is a sufficient lifetime, not claimed optimal. This strengthens the checked fixed-positive-surplus asymptotic result [arXiv:2612.29322v1, Thm 1.5 and §8](https://arxiv.org/pdf/2612.29322v1) in the repeated-edge, undirected snapshot model; not a result about temporal cliques with one label per edge. The 2n−4-edge lower bound is classical gossip theory.

- [Dated public literature gate](STATE-OF-THE-ART.md)
- [Full short proof and comparison](proofs/six-snapshots.md)
- [Four adaptive passes, 18 assessed / 32 deferred](hypotheses.md)
- Replay with `node verification/replay.js`: exhaustive 92,067 small graph pairs meeting the degree-sum test range (including 12,580 in the asymmetric guarantee), 2,400 larger full spanners (665 at tight middle degree sum), 1,980 odd-endpoint full spanners and 15,625 sequential C5 controls. Square existence is tested by two algorithms; spanner reachability uses strict per-time updates independent of the construction.

Status: finite sharp-degree theorem proved for six snapshots; minimum lifetime remains open here. No priority, publication, or external-contact claim.
