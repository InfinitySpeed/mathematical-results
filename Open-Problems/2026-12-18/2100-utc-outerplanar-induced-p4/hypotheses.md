# Adaptive ledger

Each row is a separate structural assertion. A census control supplements a proof; it is not its basis. The baseline was committed first (3f6be9b4e78f7de0d3486e0e141a59a2027a035f).

| Hypothesis | Stage | Test and outcome |
|---|---|---|
| H01. A lowest-degree vertex participates in at most n−2 induced P4s | 1 | Refuted by C5: all vertices have degree two and incidence four. |
| H02. Fixed endpoint multiplicity is at most two | 1 | Refuted by opposite nonadjacent corners of two squares joined along an edge. |
| H03. The balanced bipartite formula also applies to triangle-free hosts | 1 | Refuted by C5, whose five copies exceed two. |
| H04. A path between fixed endpoints uses a closest neighbor on its starting arc | 2 | Chord separation proves it; see RESULT.md. |
| H05. Two simultaneous cross-arc candidate edges are possible | 2 | Refuted: their endpoints alternate. |
| H06. Multiplicity three implies an induced domino in a bipartite host | 2 | Proved by the candidate pattern and color exclusion. |
| H07. One given edge can support two induced squares on the same side | 2 | Refuted by the closest-neighbor argument. |
| H08. A domino can explain more than two triple-endpoint pairs | 3 | Refuted by counting opposite corners in the six-vertex graph. |
| H09. Boundary-edge charge alone eliminates the surplus from triple pairs | 3 | Proved: p4 <= 2ab−2B, with B distinct outer-boundary edges. |
| H10. Tree exceptions obstruct the proposed cyclic bound at arbitrarily large orders | 3 | Refuted using uniqueness of tree paths; only (2,2) among a,b>=2. |
| H11. Disconnected inputs require an additional loss term | 3 | Refuted: join components by bridges respecting the bipartition. |
| H12. The quadrangulated fan hits equality only for balanced parts | 4 | Refuted constructively: extra leaves give equality for all fixed part sizes. |
| H13. A complete count can be obtained without endpoint-path logic | 4 | Literal induced four-subset degree patterns cross-check the middle-edge count. |

13 assessed in four rounds. H14–H50 were not tested: the following candidate directions are recorded without performance or proof claims.

14 exact unrestricted recurrence; 15 linear general error by separators; 16 constant separator deficit after counting endpoints; 17 canonical bipartite minor; 18 extremal graph editing via odd-ear deletion; 19 odd-cycle circulation; 20 stability via degree caps; 21 high-degree hub transfer; 22 independent endpoint-pair deficit injection; 23 weighted Mantel inequality; 24 charge to odd faces; 25 triangular dual trees; 26 transfer via maximal outerplane triangulations; 27 admissible low-incidence pairs; 28 optimal asymptotic additive coefficient; 29 induction with fixed cut size; 30 diameter-based classification; 31 equality classification for fixed parts; 32 uniqueness of even-order bipartite champion; 33 equality with multiple nontrivial blocks; 34 catalogue of optimal leaf attachments; 35 longest fan-free extremizers; 36 complete triangle-free formula; 37 bounds by odd girth; 38 extension to series-parallel graphs; 39 degeneracy-two without a convex embedding; 40 fixed part imbalance stability; 41 forbidden-edge exact variants; 42 five-vertex induced paths; 43 sharp endpoint Fibonacci lower constructions; 44 exact counts with prescribed outer-face length; 45 weighted vertices; 46 bounds for toroidal analogues; 47 random noncrossing hosts; 48 fine census at n=9; 49 matching-based vertex deletion certificate; 50 comparison with extremizers for non-induced paths.
