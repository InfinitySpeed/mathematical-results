# Exact degree and time thresholds for Dirac temporal spanners

Literature gate, 2026-12-18 16:00 UTC, before testing.

## Exact target

Let n≥4 and take a chronologically ordered sequence of at least six undirected simple graph snapshots on the same n vertices. The same edge can recur. A strict journey uses strictly increasing times, and waiting is permitted. Is minimum degree ceil(n/2) in every snapshot enough for a strict spanner with exactly 2n−4 time-edges, for every n? If yes, can the number of snapshots be reduced? Do not confuse the number of time-edges with distinct underlying edges.

## Public sources checked

- Bowtell–Morrison–Ogden, [arXiv:2612.29322v1](https://arxiv.org/pdf/2612.29322v1), Thm 1.5 and §8: for each fixed positive surplus α and sufficiently large n, their construction embeds two bounded-degree spanning trees and bridges them by a two-time alternating square. The proof selects an increasing list of times of order log n; the displayed general statement should be read with attention to its implicit lifetime requirement. The result does not give the finite exact degree/lifetime target above. Their §1.5 independently credits Deng for transversal-tree universality, a different result.
- [Casteigts–Raskin–Renken–Zamaraev](https://doi.org/10.1137/22M1511916), random simple edge-time model: 2n−4 is the classical gossip lower bound; threshold results there concern a random ordering of individually labeled edges, not minimum degree of overlapping snapshots.
- [Casteigts–Peters–Schoeters](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ICALP.2019.134) and [Casteigts' December 17 status update](https://arnaudcasteigts.net/blog/open-problems.html): a single label on each edge of a complete footprint is a different model; do not equate a temporal clique with dense individual snapshots. The strong clique conjecture has a public negative result.
- [Designing Sparse Temporal Graphs Satisfying Connectivity Requirements](https://drops.dagstuhl.de/storage/00lipics/lipics-vol373-sand2026/html/LIPIcs.SAND.2026.15/LIPIcs.SAND.2026.15.html) gives optimum design results where times may be assigned rather than inherited from mandatory snapshots. It reviews the gossip lower bound and the distinction from unrestricted labeling design.
- [Casteigts–Corsini, arXiv:2312.06260](https://arxiv.org/abs/2312.06260): temporal spanning tree and bidirectional spans are not the same objective as a minimum all-pairs spanner.

Search also checked alternating four-cycles/two overlapping colors, exact Dirac minimum degree, and short lifetime/gossip spanners. No finite-threshold theorem matching the target was located; no absolute priority claim. Lower endpoint ceil(n/2) cannot be reduced uniformly without a connectivity assumption: repeat a balanced disjoint union of two cliques. What remains is the exact all-input upper theorem or a counterexample, not optimizing the already known 2n−4 lower bound.
